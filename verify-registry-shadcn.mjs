import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { dirname, extname, resolve } from 'node:path'
import { promisify } from 'node:util'

const [registryPath, toolsPath] = process.argv.slice(2)
if (!registryPath || !toolsPath) throw Error('Usage: node verify-registry-shadcn.mjs <staged-registry> <test-tools>')
const registry = resolve(registryPath)
const tools = resolve(toolsPath)
const requireTool = createRequire(resolve(tools, 'package.json'))
const { chromium, expect } = requireTool('playwright/test')
const nfunction = resolve(process.env.NFUNCTION_CLI_PATH ?? resolve(tools, 'node_modules/nfunction-saas-ui-mcp/bin/ui.mjs'))
const readJson = async path => JSON.parse(await readFile(path, 'utf8'))
const run = promisify(execFile)
const publicOrigin = 'https://timshop7164.github.io/nfunction-saas-ui'
const items = ['button', 'sidebar-layout']
const sourceFiles = (await readJson(resolve(registry, 'r/registry.json'))).items.flatMap(item => item.files)
assert(sourceFiles.every(file => ![file.path, file.target, file.content].some(value => value?.includes('site-brand.css'))), 'The Registry includes a site-brand.css reference')

const types = { '.html':'text/html', '.json':'application/json', '.js':'application/javascript', '.css':'text/css' }
async function serve(root, relocate = false) {
  const server = createServer(async (request, response) => {
    const path = new URL(request.url, 'http://localhost').pathname
    const file = path === '/' ? '/index.html' : path
    if (!/^\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_.-]+$/.test(file) || file.endsWith('/..')) {
      return response.writeHead(404).end()
    }
    try {
      let content = await readFile(resolve(root, '.' + file))
      // Let shadcn follow the candidate's dependency links on the test server.
      if (relocate && /^\/r\/[a-z0-9-]+\.json$/.test(file) && file !== '/r/registry.json') {
        const item = JSON.parse(content)
        item.registryDependencies = (item.registryDependencies ?? []).map(url => url.replace(publicOrigin + '/', origin + '/'))
        content = JSON.stringify(item)
      }
      response.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(content)
    } catch (error) {
      response.writeHead(error.code === 'ENOENT' ? 404 : 500).end()
    }
  })
  await new Promise(done => server.listen(0, '127.0.0.1', done))
  const origin = `http://127.0.0.1:${server.address().port}`
  return { origin, close: () => new Promise(done => server.close(done)) }
}

async function verifyDownloads(browser, origin) {
  const page = await browser.newPage()
  try {
    for (const id of items) {
      for (const url of ['/', '/registry.html', `/guide/registry/${id}.html`]) {
        await page.goto(origin + url)
        const name = `nfunction-${id}-bundle.json`
        const link = page.getByRole('link', { name: '원본 JSON 다운로드', exact: true }).and(page.locator(`[download="${name}"]`))
        const [download] = await Promise.all([page.waitForEvent('download'), link.click()])
        assert.equal(download.suggestedFilename(), name)
        assert.deepEqual(await readFile(await download.path()), await readFile(resolve(registry, 'r/bundles', id + '.json')))
      }
    }
  } finally {
    await page.close()
  }
}

const tokens = [
  { primary:'rgb(40, 70, 110)', background:'rgb(240, 245, 250)', border:'rgb(110, 130, 150)', radius:'14px' },
  { primary:'rgb(130, 160, 210)', background:'rgb(25, 35, 45)', border:'rgb(80, 90, 100)', radius:'16px' },
]
const css = `@import "tailwindcss" source(none);
@source "./";
@custom-variant dark (&:is(.dark *));
@theme inline {
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-background: var(--background);
  --color-border: var(--border);
  --radius-lg: var(--radius);
  --font-sans: var(--font-custom);
}
${tokens.map(({ primary, background, border, radius }, i) => `${i ? '.dark' : ':root'} {
  --primary: ${primary}; --primary-foreground: rgb(255, 255, 255);
  --background: ${background}; --border: ${border};
  --radius: ${radius}; --font-custom: Georgia, serif;
}`).join('\n')}
body { background-color: var(--background); font-family: var(--font-custom); }
[data-testid="probe"] { border: 1px solid var(--border); }
`
const main = `import { createRoot } from 'react-dom/client'
import { Button } from '@/components/ui/button'
import Sidebar from '@/components/nfunction/sidebar-layout/Example'
import './style.css'
createRoot(document.getElementById('root')!).render(
  <main data-testid="probe"><Button variant="default" size="default">Token check</Button><Sidebar /></main>,
)
`
const config = {
  $schema:'https://ui.shadcn.com/schema.json', style:'new-york', rsc:false, tsx:true, iconLibrary:'lucide',
  tailwind:{ config:'', css:'src/style.css', baseColor:'neutral', cssVariables:true },
  aliases:{ components:'@/components', utils:'@/lib/utils', ui:'@/components/ui', lib:'@/lib', hooks:'@/hooks' },
}
const tsconfig = {
  compilerOptions:{ target:'ES2022', lib:['ES2022','DOM','DOM.Iterable'], jsx:'react-jsx', module:'ESNext',
    moduleResolution:'Bundler', resolveJsonModule:true, esModuleInterop:true, strict:true, skipLibCheck:true,
    noEmit:true, paths:{ '@/*':['./src/*'] } },
  include:['src'],
}
const viteConfig = `import { defineConfig } from 'vite'
import tailwind from '@tailwindcss/postcss'
import { fileURLToPath } from 'node:url'
export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  css: { postcss: { plugins: [tailwind()] } },
})
`
const dependencies = Object.fromEntries(['react','react-dom','radix-ui','class-variance-authority','clsx','tailwind-merge','lucide-react'].map(name => [
  name, requireTool(resolve(tools, 'node_modules', name, 'package.json')).version,
]))

async function verifyProject(browser, origin, scratch, tool, existing) {
  const scenario = `${tool} / ${existing ? 'existing' : 'new'}`
  const project = resolve(scratch, `${tool}-${existing ? 'existing' : 'new'}`)
  const hostFiles = {
    'components.json': JSON.stringify(config),
    'src/style.css': css,
    'src/main.tsx': main,
  }
  if (existing) {
    const utils = sourceFiles.find(file => file.target === '@lib/utils.ts')
    assert(utils)
    hostFiles['src/lib/utils.ts'] = utils.content
    hostFiles['src/components/ui/existing-badge.tsx'] = 'export const ExistingBadge = () => <span>Existing project file</span>\n'
  }
  for (const [file, content] of Object.entries({
    ...hostFiles, 'package.json':JSON.stringify({ private:true, type:'module', dependencies }),
    'tsconfig.json':JSON.stringify(tsconfig), 'vite.config.mjs':viteConfig,
    'index.html':'<!doctype html><meta charset="utf-8"><div id="root"></div><script type="module" src="/src/main.tsx"></script>',
  })) {
    const path = resolve(project, file)
    await mkdir(dirname(path), { recursive:true })
    await writeFile(path, content)
  }
  const execute = async (program, args) => {
    try {
      const { stdout } = await run(process.execPath, [program, ...args], {
        cwd:project, timeout:90_000, env:{ ...process.env, CI:'true', NPM_CONFIG_NO_AUDIT:'true', NPM_CONFIG_NO_FUND:'true' },
      })
      return stdout
    } catch (error) {
      throw Error(`${scenario}: ${error.stderr || error.message}`, { cause:error })
    }
  }
  if (tool === 'nfunction') {
    if (!existing) await execute(nfunction, ['init'])
    await execute(nfunction, ['add', ...items, '--no-install'])
  } else {
    await execute(resolve(tools, 'node_modules/shadcn/dist/index.js'), ['add', ...items.map(id => `${origin}/r/${id}.json`), '--yes'])
  }
  if (tool === 'shadcn' && existing) {
    await writeFile(
      resolve(project, 'src/components/ui/existing-badge.tsx'),
      'export const ExistingBadge = () => <span>Replaced by simulated install regression</span>\n',
    )
  }
  for (const [file, content] of Object.entries(hostFiles)) {
    assert.equal(await readFile(resolve(project, file), 'utf8'), content, `${scenario} replaced ${file}`)
  }
  await execute(resolve(tools, 'node_modules/typescript/bin/tsc'), ['--noEmit'])
  await execute(resolve(tools, 'node_modules/vite/bin/vite.js'), ['build'])
  const built = await serve(resolve(project, 'dist'))
  const page = await browser.newPage()
  try {
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(built.origin)
    const button = page.getByRole('button', { name:'Token check' })
    for (const [index, token] of tokens.entries()) {
      if (index) await page.evaluate(() => document.documentElement.classList.add('dark'))
      await expect(button).toHaveCSS('background-color', token.primary)
      await expect(button).toHaveCSS('border-top-left-radius', token.radius)
      await expect(button).toHaveCSS('font-family', 'Georgia, serif')
      await expect(page.getByTestId('probe')).toHaveCSS('border-top-color', token.border)
      await expect(page.locator('body')).toHaveCSS('background-color', token.background)
    }
    await page.getByRole('navigation', { name:'워크스페이스 메뉴' }).getByRole('button', { name:'고객', exact:true }).click()
    await expect(page.getByRole('heading', { name:'고객', exact:true })).toBeVisible()
    assert.deepEqual(errors, [])
  } finally {
    await page.close()
    await built.close()
  }
  console.log(`${scenario}: installed Button and Sidebar, built, checked light/dark tokens and original files`)
}

const prefix = resolve(tools, 'registry-compat-')
const scratch = await mkdtemp(prefix)
const server = await serve(registry, true)
let browser
try {
  const version = (await readJson(resolve(nfunction, '../../package.json'))).version
  assert((await readFile(resolve(registry, 'index.html'), 'utf8')).includes('npm install nfunction-saas-ui-mcp@' + version), 'Test installer differs from the Registry quick start')
  browser = await chromium.launch({ channel:process.env.REGISTRY_TEST_BROWSER_CHANNEL || undefined, headless:true })
  await verifyDownloads(browser, server.origin)
  console.log('Registry JSON downloads: six browser downloads matched the generated bytes')
  for (const tool of ['nfunction','shadcn']) {
    for (const existing of [false,true]) await verifyProject(browser, server.origin, scratch, tool, existing)
  }
} finally {
  await browser?.close()
  await server.close()
  assert(scratch.startsWith(prefix) && dirname(scratch) === dirname(prefix))
  await rm(scratch, { recursive:true, force:true })
}
