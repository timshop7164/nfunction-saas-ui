import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

export async function writeRegistryBundles(output, origin, items, version) {
  const directory = resolve(output, 'r/bundles')
  const byUrl = new Map(items.map(item => [`${origin}/r/${item.name}.json`, item]))
  await mkdir(directory, { recursive: true })

  for (const item of items) {
    if (!/^[a-z][a-z0-9-]*$/.test(item.name)) throw Error(`Invalid Registry item: ${item.name}`)
    const included = new Set()
    const visiting = new Set()
    const files = new Map()
    const dependencies = new Set()
    function collect(entry) {
      if (included.has(entry.name)) return
      if (visiting.has(entry.name)) throw Error(`Registry dependency cycle at ${entry.name}`)
      visiting.add(entry.name)
      for (const url of entry.registryDependencies ?? []) {
        const dependency = byUrl.get(url)
        if (!dependency) throw Error(`Unknown dependency of ${entry.name}: ${url}`)
        collect(dependency)
      }
      for (const dependency of entry.dependencies ?? []) dependencies.add(dependency)
      for (const file of entry.files) {
        const existing = files.get(file.target)
        if (existing && existing.content !== file.content) throw Error(`Conflicting Registry target: ${file.target}`)
        if (!existing) files.set(file.target, file)
      }
      visiting.delete(entry.name)
      included.add(entry.name)
    }
    collect(item)
    const entry = item.files.find(file => file.path.startsWith(`examples/${item.name}/`) && file.path.endsWith('.tsx'))?.target
    const bundle = {
      format: 'nfunction-registry-bundle-v1',
      name: item.name,
      sourceVersion: version,
      entry: entry ?? null,
      includedItems: [...included],
      // External runtime packages must already be available in the receiving project.
      dependencies: [...dependencies].sort(),
      files: [...files.values()],
    }
    await writeFile(resolve(directory, `${item.name}.json`), JSON.stringify(bundle, null, 2) + '\n')
  }
}
