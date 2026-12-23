// Dependency-free static publisher for the already-public, pinned npm snapshot.
import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const [packagePath, outputPath] = process.argv.slice(2)
if (!packagePath || !outputPath) throw Error('Usage: node build-registry-from-package.mjs <extracted-package> <output>')
const packageRoot = resolve(packagePath), output = resolve(outputPath)
const pkg = JSON.parse(await readFile(resolve(packageRoot, 'package.json'), 'utf8'))
if (pkg.name !== 'nfunction-saas-ui-mcp' || pkg.version !== '0.1.0-beta.1') throw Error('Unexpected package')
const { loadCatalog } = await import(pathToFileURL(resolve(packageRoot, 'lib/catalog.mjs')).href)
const catalog = await loadCatalog()
const entries = [...catalog.entries.values()].filter(e => ['registry:block','registry:ui','registry:style','library:ui','library:example'].includes(e.type))
const names = new Set(entries.map(e => e.name))
const origin = 'https://timshop7164.github.io/nfunction-saas-ui'
const url = name => origin + '/r/' + name + '.json'
const dependency = value => {
  const name = value.startsWith('http://127.0.0.1:4173/r/') ? value.split('/').at(-1).replace(/\.json$/, '') : value
  if (!names.has(name)) throw Error('Unknown dependency: ' + value)
  return url(name)
}
const fence = text => { const ticks = '`'.repeat(Math.max(3, ...[...text.matchAll(/`+/g)].map(m => m[0].length + 1))); return ticks + '\n' + text + '\n' + ticks }
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
await mkdir(resolve(output, 'r'), {recursive:true})
await mkdir(resolve(output, 'guide/registry'), {recursive:true})
const items = []
for (const e of entries) {
  const files = e.files.map(f => ({path:f.path,target:f.path.replace(/^src\/components\/ui\//,'@ui/').replace(/^src\/components\//,'@components/').replace(/^src\/lib\//,'@lib/').replace(/^src\/hooks\//,'@hooks/'),type:f.path.endsWith('.tsx')?(f.path.includes('/ui/')?'registry:ui':'registry:component'):f.path.includes('/lib/')?'registry:lib':f.path.includes('/hooks/')?'registry:hook':'registry:file',content:f.content}))
  for (const f of e.usage) {
    if (!/^[A-Za-z0-9_.-]+\.(tsx?|css|json)$/.test(f.path)) throw Error('Unexpected example file')
    files.push({path:'examples/'+e.name+'/'+f.path,target:'@components/nfunction/'+e.name+'/'+f.path,type:f.path.endsWith('.tsx')?'registry:component':'registry:file',content:f.content})
  }
  const deps = new Set(e.registryDependencies.map(dependency))
  if (e.type === 'registry:block' || e.type === 'library:example') deps.add(url('saas-ui-theme'))
  const item = {$schema:'https://ui.shadcn.com/schema/registry-item.json',name:e.name,title:e.title,description:e.description,type:e.type==='library:example'?'registry:block':e.type==='library:ui'?'registry:lib':e.type,dependencies:e.dependencies,registryDependencies:[...deps],files}
  items.push(item)
  await writeFile(resolve(output,'r',e.name+'.json'),JSON.stringify(item,null,2)+'\n')
  const usage = e.usage.map(f=>'### '+f.path+'\n\n설치 위치: @components/nfunction/'+e.name+'/'+f.path+'\n\n'+fence(f.content)).join('\n\n')
  const docs = '# NFunction — '+e.title+'\n\nID: '+e.name+'\n\n'+e.description+'\n\n## 설치\n\nReact·TypeScript·Tailwind v4 및 shadcn/Radix 초기화가 된 대상 프로젝트 폴더에서 실행하세요. 기존 파일은 덮어쓰기 전에 차이를 확인하세요.\n\n'+fence('npx shadcn@4.22.1 add '+url(e.name))+'\n\nRegistry: '+url(e.name)+'\n\nTSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 components.json의 별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.\n\n## 사용 예제\n\n아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.\n\n'+(usage||'설치된 컴포넌트의 공개 API를 사용하세요.')+'\n\n## Props 및 사용 계약\n\n'+fence(e.api)+'\n\n## 설치 파일\n\n'+files.map(f=>'- '+f.target).join('\n')+'\n\nMCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.\n\n원본 버전: nfunction-saas-ui-mcp@'+pkg.version+' (MIT).\n'
  await writeFile(resolve(output,'guide/registry',e.name+'.md'),docs)
  await writeFile(resolve(output,'guide/registry',e.name+'.html'),'<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(e.title)+' — NFunction 사용법</title><style>body{font:16px/1.6 system-ui;max-width:1000px;margin:auto;padding:24px}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.6 monospace}</style><article><pre>'+escape(docs)+'</pre></article></html>')
}
await writeFile(resolve(output,'r/registry.json'),JSON.stringify({$schema:'https://ui.shadcn.com/schema/registry.json',name:'nfunction-saas-ui',homepage:origin,items},null,2)+'\n')
await writeFile(resolve(output,'.nojekyll'),'')
await writeFile(resolve(output,'index.html'),'<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>NFunction 공개 UI Registry</title><style>body{font:16px/1.7 system-ui;max-width:960px;margin:auto;padding:32px}li{margin:12px 0}code{overflow-wrap:anywhere}</style><h1>NFunction 공개 UI Registry</h1><p>MCP 없이 설치하는 UI 원본·스타일·사용 예제입니다. React·TypeScript·Tailwind v4·shadcn/Radix 프로젝트에서 사용하세요.</p><p>설치: <code>npx shadcn@4.22.1 add '+origin+'/r/sidebar-layout.json</code></p><p>공개 npm 원본: nfunction-saas-ui-mcp@'+pkg.version+' · MIT</p><ul>'+entries.map(e=>'<li>'+escape(e.title)+' — <a href="r/'+e.name+'.json">Registry</a> · <a href="guide/registry/'+e.name+'.html">사용법</a></li>').join('')+'</ul></html>')
for (const file of ['LICENSE','THIRD-PARTY-NOTICES.md','SHADCN-LICENSE.md']) await copyFile(resolve(packageRoot,file),resolve(output,file))
if (items.length !== 173) throw Error('Unexpected registry item count')
console.log(JSON.stringify({items:items.length,blocks:20,examples:108,source:pkg.name+'@'+pkg.version}))
