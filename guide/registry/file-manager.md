# NFunction — 파일 관리

항목 ID: file-manager

선택·업로드·미리보기·이름 변경·삭제를 목록/카드/분할로 구성합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add file-manager
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/file-manager.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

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

## 원본 파일

- @components/saas-ui-lab/file-manager.tsx
- @components/saas-ui-lab/file-manager.css
- @components/nfunction/file-manager/Example.tsx
- @components/nfunction/file-manager/file-manager.samples.json
- @components/nfunction/file-manager/file-manager.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
