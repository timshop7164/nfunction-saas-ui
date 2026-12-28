import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'

// Site-only palette from src/site-brand.css. Shared neutral white is a standard
// theme color, so it is intentionally excluded from this policy.
export const siteOnlyBrandColors = Object.freeze([
  '#f8faff', '#101a3a', '#eef2fb', '#56607c', '#ebf0ff', '#dfe5f2', '#8390ac',
  '#1238d6', '#d97a00', '#0b1020', '#f1f4fd', '#131a30', '#1e2743', '#a9b4d0',
  '#1d2a55', '#2d3857', '#6f7ea6', '#10172b', '#9db4ff', '#0b1433', '#ffb44d',
])
const siteOnly = new Set(siteOnlyBrandColors)
const themePath = 'src/theme.css'

function rgbHex(value) {
  const [channels] = value.split('/')
  const parts = channels.trim().split(/\s*,\s*|\s+/)
  if (parts.length !== 3 && parts.length !== 4) return
  const rgb = parts.slice(0, 3).map(part => {
    if (!/^\d+(?:\.\d+)?%?$/.test(part)) return NaN
    const number = Number(part.replace(/%$/, ''))
    return part.endsWith('%') ? number * 255 / 100 : number
  })
  if (rgb.some(channel => !Number.isFinite(channel) || channel > 255)) return
  return '#' + rgb.map(channel => Math.round(channel).toString(16).padStart(2, '0')).join('')
}

export function findSiteBrandColors(css) {
  const found = new Set()
  const source = css.replace(/\/\*[\s\S]*?\*\//g, '')
  for (const match of source.matchAll(/#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})(?![\w-])|\brgba?\(([^()]*)\)/gi)) {
    let color
    if (match[1]) {
      const hex = match[1].toLowerCase()
      color = '#' + (hex.length < 5 ? [...hex.slice(0, 3)].map(c => c + c).join('') : hex.slice(0, 6))
    } else {
      color = rgbHex(match[2])
    }
    if (siteOnly.has(color)) found.add(color)
  }
  return [...found].sort()
}

export async function verifyRegistryBrandColors({ output, npmTheme }) {
  const json = async path => JSON.parse(await readFile(resolve(output, path), 'utf8'))
  const locate = item => item?.files.find(file => file.target === themePath)?.content
  const [index, item, names] = await Promise.all([
    json('r/registry.json'), json('r/saas-ui-theme.json'), readdir(resolve(output, 'r/bundles')),
  ])
  const themes = [
    ['npm source src/theme.css', npmTheme],
    ['Registry index src/theme.css', locate(index.items.find(entry => entry.name === 'saas-ui-theme'))],
    ['Registry theme item src/theme.css', locate(item)],
  ]
  for (const [location, css] of themes) assert.equal(typeof css, 'string', 'Missing ' + location)
  const bundles = await Promise.all(names.filter(name => name.endsWith('.json')).map(async name => [
    name, locate(await json('r/bundles/' + name)),
  ]))
  assert(bundles.some(([name, css]) => name === 'saas-ui-theme.json' && typeof css === 'string'), 'Missing Registry theme bundle')
  const problems = themes.flatMap(([location, css]) => {
    const colors = findSiteBrandColors(css)
    return colors.length ? [`${location}: ${colors.join(', ')}`] : []
  })
  const affected = bundles.filter(([, css]) => css && findSiteBrandColors(css).length)
  if (affected.length) problems.push(`Registry bundles with site-only colors in src/theme.css: ${affected.length}`)
  if (problems.length) throw Error('Site-only brand colors found in the release theme:\n' + problems.join('\n'))
  console.log('Brand color check passed: npm source and generated Registry theme files')
}
