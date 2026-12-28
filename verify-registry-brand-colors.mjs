import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'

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

function literalColors(css) {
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
    if (color) found.add(color)
  }
  return found
}

export function readSiteOnlyColors(brandCss) {
  const colors = literalColors(brandCss)
  // Shared neutral white is a standard theme color.
  colors.delete('#ffffff')
  assert(colors.size > 0, 'Site brand stylesheet has no supported site-only color values')
  return colors
}

export function findSiteBrandColors(css, siteOnly) {
  return [...literalColors(css)].filter(color => siteOnly.has(color)).sort()
}

export async function verifyRegistryBrandColors({ output, npmTheme, brandCss }) {
  const siteOnly = readSiteOnlyColors(brandCss)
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
    const colors = findSiteBrandColors(css, siteOnly)
    return colors.length ? [`${location}: ${colors.length} site-only color value(s)`] : []
  })
  const affected = bundles.filter(([, css]) => css && findSiteBrandColors(css, siteOnly).length)
  if (affected.length) problems.push(`Registry bundles with site-only colors in src/theme.css: ${affected.length}`)
  if (problems.length) throw Error('Site-only brand colors found in the release theme:\n' + problems.join('\n'))
  console.log(`Brand color check passed: npm source and generated Registry theme files (${siteOnly.size} colors read from the site stylesheet)`)
}
