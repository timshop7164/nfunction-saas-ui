import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createBrandPolicy } from './verify-registry-brand-colors.mjs'

const [, , action, packagePath, outputPath] = process.argv
assert.equal(process.env.GITHUB_REF, 'refs/heads/test/automatic-brand-palette-deploy-gate')
assert.equal(resolve(packagePath), resolve(process.env.RUNNER_TEMP, 'package'))
const catalogPath = resolve(packagePath, 'data/catalog.json')
const json = async path => JSON.parse(await readFile(path, 'utf8'))
const catalog = await json(catalogPath)
const theme = catalog.entries.find(item => item.name === 'saas-ui-theme').files.find(file => file.path === 'src/theme.css')
const original = catalog.blobs[theme.blob]
const colors = [
  ['--theme-primary-light: #171717;', '--theme-primary-light: #5638D7;'],
  ['--theme-primary-dark: #fafafa;', '--theme-primary-dark: rgb(133 77 191);'],
]
assert(!original.includes('site-brand.css'))
if (action === 'inject') {
  let dirty = original
  for (const [before, after] of colors) {
    assert.equal(dirty.split(before).length, 2)
    dirty = dirty.replace(before, after)
  }
  const old = theme.blob
  const next = createHash('sha256').update(dirty).digest('hex')
  catalog.blobs[next] = dirty
  for (const entry of catalog.entries) {
    for (const file of entry.files) {
      if (file.path === 'src/theme.css' && file.blob === old) file.blob = next
    }
  }
  const encoded = JSON.stringify(catalog) + '\n'
  await writeFile(catalogPath, encoded)
  const manifestPath = resolve(packagePath, 'data/manifest.json')
  const manifest = await json(manifestPath)
  manifest.catalogSha256 = createHash('sha256').update(encoded).digest('hex')
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
  const brandCss = `
:root { --primary: #5638d7; --accent: #1238d6; }
.dark { --primary: #854dbf; }
`
  const { version } = await json(resolve(packagePath, 'package.json'))
  const policy = createBrandPolicy(brandCss, version)
  assert.equal(policy.colorFingerprints.length, 3)
  await writeFile(resolve(process.env.RUNNER_TEMP, 'registry-brand-policy.json'), JSON.stringify(policy))
  console.log('Test fixture only: added two new palette colors to the site stylesheet and extracted npm theme.')
} else if (action === 'compare') {
  assert.equal(resolve(outputPath), resolve(process.env.RUNNER_TEMP, 'public-registry'))
  const publicItem = await json(resolve(outputPath, 'r/saas-ui-theme.json'))
  const bundle = await json(resolve(outputPath, 'r/bundles/saas-ui-theme.json'))
  for (const candidate of [publicItem, bundle]) {
    assert.equal(candidate.files.find(file => file.target === 'src/theme.css').content, original)
  }
  assert(colors.every(([, dirty]) => original.includes(dirty)))
  console.log('Extracted npm theme and both Registry theme files match byte-for-byte and contain both new site colors.')
} else {
  throw Error('Use inject or compare')
}
