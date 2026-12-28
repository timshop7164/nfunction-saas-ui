import assert from 'node:assert/strict'
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { basename, resolve } from 'node:path'

assert.equal(process.env.GITHUB_REF, 'refs/heads/test/site-brand-theme-deploy-gate')
const candidate = resolve(process.argv[2])
assert.equal(basename(candidate), 'public-registry')
assert.equal(candidate, resolve(process.env.RUNNER_TEMP, 'public-registry'))
const themePath = resolve(candidate, 'r/saas-ui-theme.json')
const indexPath = resolve(candidate, 'r/registry.json')
const json = async path => JSON.parse(await readFile(path, 'utf8'))
const save = (path, data) => writeFile(path, JSON.stringify(data, null, 2) + '\n')
function inject(files) {
  const theme = files.find(file => file.target === 'src/theme.css')
  if (!theme) return false
  assert(!theme.content.includes('site-brand.css'))
  theme.content = '@import "./site-brand.css";\n' + theme.content
  return true
}
const theme = await json(themePath)
assert.equal(theme.name, 'saas-ui-theme')
assert(inject(theme.files))
const index = await json(indexPath)
const themeEntry = index.items.find(item => item.name === theme.name)
assert(inject(themeEntry.files))
await save(themePath, theme)
await save(indexPath, index)
const directory = resolve(candidate, 'r/bundles')
let affected = 0
for (const filename of await readdir(directory)) {
  const path = resolve(directory, filename)
  const bundle = await json(path)
  if (inject(bundle.files)) {
    await save(path, bundle)
    affected++
  }
}
assert(affected > 0)
await mkdir(resolve(candidate, 'src'), { recursive:true })
await writeFile(resolve(candidate, 'src/site-brand.css'), ':root { --primary: #ff00cc; }\n')
console.log(`Test candidate only: src/theme.css imports site-brand.css (${affected} affected bundles)`)
