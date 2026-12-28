// Dependency-free static publisher for the already-public, pinned npm snapshot.
import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { writeRegistryBundles } from './write-registry-bundles.mjs'
import { verifyRegistryBundleRelease } from './verify-registry-bundle-release.mjs'

const [packagePath, outputPath] = process.argv.slice(2)
if (!packagePath || !outputPath) throw Error('Usage: node build-registry-from-package.mjs <extracted-package> <output>')
const packageRoot = resolve(packagePath), output = resolve(outputPath)
if (process.env.GITHUB_REF !== 'refs/heads/test/site-brand-color-deploy-gate') {
  throw Error('Color-copy simulation is restricted to its test branch')
}
const pkg = JSON.parse(await readFile(resolve(packageRoot, 'package.json'), 'utf8'))
if (pkg.name !== 'nfunction-saas-ui-mcp' || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(pkg.version)) throw Error('Unexpected package')
const { loadCatalog } = await import(pathToFileURL(resolve(packageRoot, 'lib/catalog.mjs')).href)
const catalog = await loadCatalog()
const entries = [...catalog.entries.values()].filter(e => ['registry:block','registry:ui','registry:style','library:ui','library:example'].includes(e.type))
const names = new Set(entries.map(e => e.name))
const origin = 'https://timshop7164.github.io/nfunction-saas-ui'
const installerPackage = 'nfunction-saas-ui-mcp@0.1.0-beta.3'
const installerIntegrity = 'sha512-/eCaUj41YKEOdxgm/q6J5YKFurnFbYC/7ZmWAixCD0IS1fISLcQbN3hdxuy9aiia4XWUdq8cVzA++AmBq5tyBQ=='
const [name, version] = installerPackage.split('@')
const npmReleaseUrl = `https://www.npmjs.com/package/${name}/v/${version}`
const quickStartPreview = `npx ${installerPackage} apply-bundle "수정한.json"`
const bundleUsage = (id) => {
  const file = `nfunction-${id}-modified-bundle.json`
  const preview = `npx ${installerPackage} apply-bundle "${file}"`
  return `
## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 ${file} 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

${fence(preview)}

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

${fence(preview + ' --confirm REVIEW_CODE')}

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 ${pkg.version}을 지원합니다.
`
}
const mcpGuideText = `# NFunction 로컬 MCP 설치·연결 안내

NFunction 전용 도구 ${installerPackage} 공개 시험판입니다. 설치·업데이트, 수정 묶음 적용과 MCP 연결을 지원합니다.

## 전용 UI 설치 도구
npx ${installerPackage} init
npx ${installerPackage} add sidebar-layout --dry-run
npx ${installerPackage} add sidebar-layout
npx ${installerPackage} update sidebar-layout

init은 경로·별칭 설정만 만듭니다. 직접 편집한 파일은 보호하며 --overwrite는 백업 후 덮어쓸 때만 사용하세요. 설치·업데이트는 우리 원본과 도구를 사용하고 AI 수정은 프로젝트 파일의 필요한 부분을 편집합니다. 도구 자체 사용료·유료 API 호출은 없습니다.

## 현재 공개 MCP 연결

우리 MCP는 사용자의 PC에서 실행되며 원본 코드·CSS·사용법을 AI 도구에 제공합니다.
프로젝트 전체 소스나 별도 웹 서버를 설치할 필요가 없습니다.
MCP 자체는 무료입니다. 연결하는 AI 도구의 요금·사용 한도는 별개입니다.

1. Node.js 22.13 이상과 npm, 로컬 stdio MCP를 지원하는 AI 도구를 준비하세요.
2. 사용하는 도구의 설정에 아래 항목을 추가하세요. 기존 MCP 설정은 유지하세요.
   같은 이름이 이미 있으면 재등록 전에 기존 설정부터 확인하세요.
3. AI 도구를 다시 연결하거나 앱을 다시 열고 nfunction_ui 연결 상태를 확인하세요.
4. 적용할 프로젝트 폴더를 AI 도구에서 열고 아래 사용 요청을 붙여 넣으세요.

## Codex · Windows
터미널의 어느 폴더에서 실행해도 됩니다. Codex가 설치되어 있어야 합니다.
codex mcp add nfunction_ui --env LAB_REGISTRY_URL=${origin} -- npx.cmd -y ${installerPackage}

## Codex · macOS / Linux
codex mcp add nfunction_ui --env LAB_REGISTRY_URL=${origin} -- npx -y ${installerPackage}

## Cursor · Claude Desktop · Windows
사용 중인 AI 도구의 MCP 서버 설정에 병합하세요. macOS/Linux에서는 npx.cmd를 npx로 바꾸세요.
${JSON.stringify({mcpServers:{nfunction_ui:{command:'npx.cmd',args:['-y',installerPackage],env:{LAB_REGISTRY_URL:origin}}}},null,2)}

## VS Code · Windows
대상 프로젝트의 .vscode/mcp.json에 병합하세요. macOS/Linux에서는 npx.cmd를 npx로 바꾸세요.
${JSON.stringify({servers:{nfunction_ui:{type:'stdio',command:'npx.cmd',args:['-y',installerPackage],env:{LAB_REGISTRY_URL:origin}}}},null,2)}

## AI에게 요청하기
연결된 NFunction MCP에서 sidebar-layout의 실제 원본·CSS·사용법을 조회하고 내 프로젝트에 적용해줘. 기존 디자인과 기능은 유지하고 필요한 부분만 수정해줘.

아코디언 단일 펼침 예제는 sidebar-layout 대신 example-accordion-0을 사용하세요.
전체 목록은 MCP의 list_items로 찾을 수 있습니다. MCP는 읽기 전용이므로 실제 파일 수정은 AI 도구의 프로젝트 접근 기능이 수행합니다.

## ChatGPT에서 열기와의 관계
로컬 갤러리의 ChatGPT에서 열기는 선택한 항목과 수정 묶음 요청을 전달합니다.
이 버튼이 로컬 MCP를 브라우저 ChatGPT에 자동 설치·연결하지는 않습니다.
로컬 MCP는 Codex·Cursor·Claude Desktop·VS Code 등 지원 도구에 별도로 등록하세요.
MCP가 없는 환경에서도 공개 Registry 설치 명령과 사용 예제를 사용할 수 있습니다.

## 연결이 안 되면
Node.js와 npm이 실행되는지, AI 도구가 해당 설정을 불러왔는지 확인하세요.
Windows에서 npx 실행 파일을 찾지 못하면 위 npx.cmd 설정을 사용하세요.
MCP 등록은 서버 연결만 설정합니다. 컴포넌트를 프로젝트에 적용하려면 프로젝트 폴더 접근도 필요합니다.
`
const url = name => origin + '/r/' + name + '.json'
const dependency = value => {
  const name = value.startsWith('http://127.0.0.1:4173/r/') ? value.split('/').at(-1).replace(/\.json$/, '') : value
  if (!names.has(name)) throw Error('Unknown dependency: ' + value)
  return url(name)
}
const fence = text => { const ticks = '`'.repeat(Math.max(3, ...[...text.matchAll(/`+/g)].map(m => m[0].length + 1))); return ticks + '\n' + text + '\n' + ticks }
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const bundleDownload = (id, prefix = '') => `<a href="${prefix}r/bundles/${id}.json" download="nfunction-${id}-bundle.json">원본 JSON 다운로드</a>`
await mkdir(resolve(output, 'r'), {recursive:true})
await mkdir(resolve(output, 'guide/registry'), {recursive:true})
const items = []
for (const e of entries) {
  const files = e.files.map(f => ({path:f.path,target:f.path.replace(/^src\/components\/ui\//,'@ui/').replace(/^src\/components\//,'@components/').replace(/^src\/lib\//,'@lib/').replace(/^src\/hooks\//,'@hooks/'),type:f.path.endsWith('.tsx')?(f.path.includes('/ui/')?'registry:ui':'registry:component'):f.path.includes('/lib/')?'registry:lib':f.path.includes('/hooks/')?'registry:hook':'registry:file',content:f.content}))
  if (e.name === 'saas-ui-theme') {
    const theme = files.find(file => file.target === 'src/theme.css')
    for (const [original, replacement] of [
      ['--theme-primary-light: #171717;', '--theme-primary-light: #1238d6;'],
      ['--theme-primary-dark: #fafafa;', '--theme-primary-dark: #9db4ff;'],
    ]) {
      if (!theme || theme.content.split(original).length !== 2) throw Error('Expected canonical theme declaration missing')
      theme.content = theme.content.replace(original, replacement)
    }
    if (theme.content.includes('site-brand.css')) throw Error('Color-only simulation must contain no site stylesheet reference')
    console.log('Test candidate only: copied two Primary color values directly into src/theme.css without a stylesheet reference.')
  }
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
  const docs = '# NFunction — '+e.title+'\n\nID: '+e.name+'\n\n'+e.description+'\n\n## 설치\n\nReact·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx '+installerPackage+' init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.\n\n'+fence('npx '+installerPackage+' add '+e.name)+'\n\nRegistry: '+url(e.name)+'\n\nTSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.\n\n## 사용 예제\n\n아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.\n\n'+(usage||'설치된 컴포넌트의 공개 API를 사용하세요.')+'\n\n## Props 및 사용 계약\n\n'+fence(e.api)+'\n\n## 설치 파일\n\n'+files.map(f=>'- '+f.target).join('\n')+'\n\nMCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.\n\n원본 버전: nfunction-saas-ui-mcp@'+pkg.version+' (MIT).\n'
  const bundlePath = 'r/bundles/'+e.name+'.json'
  const bundleGuide = `\n## 원본 묶음\n\n${origin}/${bundlePath}\n\nTSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.\n`
  const guide = docs + bundleGuide + bundleUsage(e.name)
  await writeFile(resolve(output,'guide/registry',e.name+'.md'),guide)
  await writeFile(resolve(output,'guide/registry',e.name+'.html'),'<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(e.title)+' — NFunction 사용법</title><style>body{font:16px/1.6 system-ui;max-width:1000px;margin:auto;padding:24px}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.6 monospace}</style><p>'+bundleDownload(e.name,'../../')+'</p><article><pre>'+escape(guide)+'</pre></article></html>')
}
await writeRegistryBundles(output, origin, items, pkg.version)
await writeFile(resolve(output,'r/registry.json'),JSON.stringify({$schema:'https://ui.shadcn.com/schema/registry.json',name:'nfunction-saas-ui',homepage:origin,items},null,2)+'\n')
await writeFile(resolve(output,'.nojekyll'),'')
await writeFile(resolve(output,'guide/local-mcp.html'),'<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>로컬 MCP 설치·연결 안내 — NFunction</title><style>body{font:16px/1.7 system-ui;max-width:1000px;margin:auto;padding:24px}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.7 monospace}</style><p><a href="../">공개 UI Registry</a></p><pre>'+escape(mcpGuideText)+'</pre></html>')
const indexPath=resolve(output,'index.html')
await writeFile(indexPath,`<!doctype html>
<html lang="ko">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>NFunction 공개 UI Registry</title>
<style>body{font:16px/1.7 system-ui;max-width:960px;margin:auto;padding:32px}li{margin:12px 0}code{overflow-wrap:anywhere}pre{white-space:pre-wrap;margin:6px 0 12px}</style>
<main>
  <h1>NFunction 공개 UI Registry</h1>
  <section aria-labelledby="quick-start">
    <h2 id="quick-start">수정 묶음 빠른 시작</h2>
    <p><a href="${npmReleaseUrl}">npm ${version} 시험판 바로가기</a></p>
    <p>Node.js 22.13 이상이 설치된 React·TypeScript·Tailwind v4 프로젝트 폴더에서 실행하세요.</p>
    <ol>
      <li><strong>시험판 설치</strong><pre><code>npm install ${escape(installerPackage)}</code></pre>명령의 버전을 포함해서 복사하세요.</li>
      <li><strong>변경 파일 미리보기</strong><p>아래 목록에서 ‘원본 JSON 다운로드’를 눌러 받은 파일을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 돌려받은 전체 JSON을 프로젝트 폴더에 저장하고 명령에서 실제 파일명을 사용하세요.</p><pre><code>${escape(quickStartPreview)}</code></pre></li>
      <li><strong>검토한 변경 적용</strong><p>미리보기 출력의 <code>review</code> 값으로 <code>REVIEW_CODE</code>를 바꿔 실행하세요.</p><pre><code>${escape(quickStartPreview + ' --confirm REVIEW_CODE')}</code></pre></li>
    </ol>
    <p>미리보기는 파일을 변경하지 않습니다. 기존 수정과 충돌하면 적용이 중단됩니다. 적용에는 MCP 연결이 필요하지 않습니다. <a href="guide/registry/button.html">버튼 사용 안내</a>에서 예를 볼 수 있습니다.</p>
  </section>
  <h2>Registry 항목</h2>
  <p>UI 원본·스타일·사용 예제를 제공합니다. ZIP·직접 코드 복사와 shadcn Registry 호환 형식도 제공됩니다.</p>
  <p>새 항목을 그대로 설치하는 예시 <code>npx ${escape(installerPackage)} add sidebar-layout</code></p>
  <p>공개 npm 원본 ${escape(pkg.name + '@' + pkg.version)} · MIT</p>
  <p><a href="guide/local-mcp.html">로컬 MCP 설치·연결 안내</a></p>
  <ul>${entries.map(e=>`<li>${escape(e.title)} — <a href="r/${e.name}.json">Registry</a> · ${bundleDownload(e.name)} · <a href="guide/registry/${e.name}.html">사용법</a></li>`).join('')}</ul>
</main>
</html>`)
await copyFile(indexPath, resolve(output, 'registry.html'))
for (const file of ['LICENSE','THIRD-PARTY-NOTICES.md','SHADCN-LICENSE.md']) await copyFile(resolve(packageRoot,file),resolve(output,file))
await verifyRegistryBundleRelease({
  output,
  sourceVersion: pkg.version,
  installer: { name, version, integrity: installerIntegrity },
})
console.log(JSON.stringify({items:items.length,source:`${pkg.name}@${pkg.version}`,installer:installerPackage,bundleVerification:'passed'}))
