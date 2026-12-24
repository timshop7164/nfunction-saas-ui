import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, resolve } from 'node:path'
import { promisify } from 'node:util'

const exec = promisify(execFile)
const readJson = async path => JSON.parse(await readFile(path, 'utf8'))
const targets = {
  '@components/': 'src/components/',
  '@ui/': 'src/components/ui/',
  '@hooks/': 'src/hooks/',
  '@lib/': 'src/lib/',
}
const destination = target => {
  const alias = Object.keys(targets).find(prefix => target.startsWith(prefix))
  return alias ? targets[alias] + target.slice(alias.length) : target
}

async function fetchInstaller({ name, version, integrity }, scratch) {
  const id = `${name}-${version}.tgz`
  const archiveUrl = `https://registry.npmjs.org/${name}/-/${id}`
  let bytes
  if (process.env.NFUNCTION_INSTALLER_ARCHIVE) {
    bytes = await readFile(process.env.NFUNCTION_INSTALLER_ARCHIVE)
  } else {
    const response = await fetch(archiveUrl, { signal: AbortSignal.timeout(30_000) })
    assert(response.ok, `Could not fetch the published installer (${response.status})`)
    bytes = Buffer.from(await response.arrayBuffer())
  }
  assert.equal('sha512-' + createHash('sha512').update(bytes).digest('base64'), integrity, 'Unexpected installer archive integrity')
  const archive = resolve(scratch, id)
  await writeFile(archive, bytes)
  await exec('tar', ['-xzf', archive, '-C', scratch], { timeout: 30_000 })
  const root = resolve(scratch, 'package')
  const pkg = await readJson(resolve(root, 'package.json'))
  assert.equal(pkg.name, name)
  assert.equal(pkg.version, version)
  return resolve(root, 'bin/ui.mjs')
}

async function checkItem(output, item, sourceVersion, cli, scratch) {
  const id = item.name
  const bundle = await readJson(resolve(output, 'r/bundles', id + '.json'))
  assert.equal(bundle.name, id)
  assert.equal(bundle.sourceVersion, sourceVersion)
  assert.deepEqual(await readJson(resolve(output, 'r', id + '.json')), item)
  const source = item.files.find(file => file.target === bundle.entry)
    ?? item.files.find(file => /\.(tsx?|css|json)$/.test(file.path))
  assert(source, 'No editable file in the Registry item')

  const project = resolve(scratch, 'projects', id)
  await mkdir(resolve(project, 'src'), { recursive: true })
  await writeFile(resolve(project, 'package.json'), '{"private":true,"dependencies":{"react":"19.2.6"}}\n')
  await writeFile(resolve(project, 'src/user-data.txt'), 'Existing project data\n')
  const run = async (...args) => {
    const { stdout } = await exec(process.execPath, [cli, ...args], {
      cwd: project, env: { ...process.env, NPM_CONFIG_OFFLINE: 'true' }, timeout: 45_000,
    })
    return JSON.parse(stdout)
  }
  const current = path => readFile(resolve(project, path), 'utf8')
  const original = await run('add', id, '--no-install')
  const closure = new Map(bundle.files.map(file => [destination(file.target), file.content]))
  assert.equal(closure.size, bundle.files.length, 'Duplicate bundle targets')
  assert.deepEqual([...original.changed].sort(), [...closure.keys()].sort(), 'Bundle file set differs from the installer')
  await Promise.all([...closure].map(async ([path, content]) => {
    assert.equal(await current(path), content, `Public bundle differs from installed original: ${path}`)
  }))
  const state = await current('.nfunction-ui/install.json')

  const target = destination(source.target)
  const bundledSource = bundle.files.find(file => file.target === source.target)
  assert.deepEqual(bundledSource, source, 'Bundle does not preserve selected Registry file metadata')
  const marker = source.path.endsWith('.css') ? '\n/* Registry release check. */\n'
    : source.path.endsWith('.json') ? '\n ' : '\n// Registry release check.\n'
  const edited = source.content + marker
  const file = resolve(project, 'modified-bundle.json')
  await writeFile(file, JSON.stringify({
    ...bundle,
    files: bundle.files.map(entry => entry === bundledSource
      ? { ...entry, content: edited, path: id === 'button' ? 'src/components/ui/unregistered-button.tsx' : entry.path }
      : entry),
  }))
  const preview = await run('apply-bundle', file)
  assert.equal(preview.preview, true)
  assert.match(preview.review, /^[a-f0-9]{64}$/)
  assert.deepEqual(preview.added, [])
  assert.deepEqual(preview.conflicts, [])
  assert.deepEqual(preview.updated, [target])
  assert.equal(await current('.nfunction-ui/install.json'), state)
  await Promise.all([...closure].map(async ([path, content]) => {
    assert.equal(await current(path), content, `Preview wrote ${path}`)
  }))

  const applied = await run('apply-bundle', file, '--confirm', preview.review)
  assert.deepEqual(applied.changed, [target])
  assert.equal(applied.dependenciesInstalled, false)
  assert(applied.backupDirectory)
  assert.equal(await current(`${applied.backupDirectory}/${target}`), source.content)
  await Promise.all([...closure].map(async ([path, content]) => {
    assert.equal(await current(path), path === target ? edited : content, `Unexpected applied content: ${path}`)
  }))
  assert.equal(await current('src/user-data.txt'), 'Existing project data\n')
}

export async function verifyRegistryBundleRelease({ output, sourceVersion, installer }) {
  const { items } = await readJson(resolve(output, 'r/registry.json'))
  assert(Array.isArray(items) && items.length > 0, 'Registry has no items')
  const ids = items.map(item => item.name)
  assert(ids.every(id => /^[a-z][a-z0-9-]*$/.test(id)) && new Set(ids).size === ids.length, 'Invalid or duplicate Registry IDs')
  assert.deepEqual((await readdir(resolve(output, 'r/bundles'))).sort(), ids.map(id => id + '.json').sort(), 'Generated bundle IDs differ from the Registry index')
  assert(!(await readdir(output)).includes('assets'), 'Registry output contains gallery assets')

  const prefix = resolve(tmpdir(), 'nfunction-registry-')
  const scratch = await mkdtemp(prefix)
  try {
    const cli = await fetchInstaller(installer, scratch)
    const errors = []
    let completed = 0
    let next = 0
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let index = next++; index < items.length; index = next++) {
        const item = items[index]
        try {
          await checkItem(output, item, sourceVersion, cli, scratch)
        } catch (error) {
          errors.push(`${item.name}: ${(error.stderr || error.message).split('\n')[0]}`)
        }
        if (++completed % 25 === 0 || completed === items.length) {
          console.log(`Registry bundles checked: ${completed}/${items.length} (${errors.length} failed)`)
        }
      }
    }))
    if (errors.length) throw Error(`Registry bundle release check failed:\n${errors.sort().join('\n')}`)
  } finally {
    assert(scratch.startsWith(prefix) && dirname(scratch) === dirname(prefix))
    await rm(scratch, { recursive: true, force: true })
  }
}
