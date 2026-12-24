# NFunction — 파일 관리

ID: file-manager

선택·업로드·미리보기·이름 변경·삭제를 목록/카드/분할로 구성합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add file-manager
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/file-manager.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/file-manager/Example.tsx

```
"use client"

import sampleData from "./file-manager.samples.json"

import { Checkbox } from "@/components/ui/checkbox"
import { useEffect, useRef, useState } from 'react'
import { SaasFileManager, type SaasManagedFile } from '@/components/saas-ui-lab/file-manager'

export default function FilesExample() {
  const [items, setItems] = useState<SaasManagedFile[]>([])
  const [fail, setFail] = useState(false)
  const contents = useRef(new Map<string, File>())
  const urls = useRef(new Set<string>())
  useEffect(()=>()=>{urls.current.forEach(url=>URL.revokeObjectURL(url));urls.current.clear()},[])
  async function beforeWrite() {
    if (fail) { setFail(false); throw Error('요청 실패 예제입니다. 다시 시도하세요.') }
    await Promise.resolve()
  }
  return <div className="grid gap-4"><label className="flex items-center gap-2"><Checkbox checked={fail} onCheckedChange={checked => setFail(checked === true)}/>요청 실패 예제</label><SaasFileManager
    title={"파일 관리"}
    items={items}
    layout="list"
    pageSize={5}
    readOnly={false}
    accept={structuredClone(sampleData.accept)}
    maxFileSize={10*1024*1024}
    maxFiles={10}
    onUpload={async (files, progress) => {
      // Replace this browser-memory example with an awaited upload API.
      // Use real transport progress when available; do not finish before the API.
      await beforeWrite()
      const next = files.map(file=>{
        const id=crypto.randomUUID()
        contents.current.set(id,file)
        const previewUrl=file.type.startsWith('image/')?URL.createObjectURL(file):undefined
        if(previewUrl)urls.current.add(previewUrl)
        return {id,name:file.name,size:file.size,type:file.type,updatedAt:new Date().toISOString(),previewUrl}
      })
      setItems(previous=>[...next,...previous])
      progress(100)
    }}
    onRename={async (id,name)=>{await beforeWrite();setItems(previous=>previous.map(file=>file.id===id?{...file,name}:file))}}
    onDelete={async ids=>{
      await beforeWrite()
      for(const file of items.filter(item=>ids.includes(item.id))){
        contents.current.delete(file.id)
        if(file.previewUrl){URL.revokeObjectURL(file.previewUrl);urls.current.delete(file.previewUrl)}
      }
      setItems(previous=>previous.filter(file=>!ids.includes(file.id)))
    }}
    onDownload={async file=>{
      await beforeWrite()
      const data=contents.current.get(file.id)
      if(!data)throw Error('원본 파일이 없습니다. 저장소에서 다시 불러오세요.')
      const url=URL.createObjectURL(data),link=document.createElement('a')
      link.href=url;link.download=file.name;link.click()
      setTimeout(()=>URL.revokeObjectURL(url),1000)
    }}
  /><p>이 예제의 파일은 브라우저 메모리에만 보관됩니다. 새로고침하면 사라집니다.</p></div>
}

```

### file-manager.samples.json

설치 위치: @components/nfunction/file-manager/file-manager.samples.json

```
{
  "accept": [
    "image/png",
    "image/jpeg",
    "image/webp",
    "application/pdf",
    "text/plain"
  ]
}

```

### file-manager.schema.json

설치 위치: @components/nfunction/file-manager/file-manager.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "file-manager sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "accept"
  ],
  "properties": {
    "accept": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}

```

## Props 및 사용 계약

```
export type SaasManagedFile = { id: string; name: string; size: number; type: string; updatedAt: string; previewUrl?: string }

export type SaasFileManagerProps = {
  items: readonly SaasManagedFile[]
  onUpload?: (files: readonly File[], reportProgress: (percent: number) => void) => Promise<void> | void
  onDelete?: (ids: string[]) => Promise<void> | void
  onRename?: (id: string, name: string) => Promise<void> | void
  onDownload?: (file: SaasManagedFile) => Promise<void> | void
  onDirtyChange?: (dirty: boolean) => void
  layout?: 'list' | 'grid' | 'split'
  accept?: readonly string[]
  maxFileSize?: number
  maxFiles?: number
  pageSize?: number
  readOnly?: boolean
  loading?: boolean
  error?: string
  onRetry?: () => void
  title?: string
  className?: string
}
```

## 설치 파일

- @components/saas-ui-lab/file-manager.tsx
- @components/saas-ui-lab/file-manager.css
- @components/nfunction/file-manager/Example.tsx
- @components/nfunction/file-manager/file-manager.samples.json
- @components/nfunction/file-manager/file-manager.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/file-manager.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-file-manager-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-file-manager-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-file-manager-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
