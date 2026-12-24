# NFunction — 콘텐츠 목록

ID: content-manager

초안·예약·공개·보관 콘텐츠를 검색하고 편집합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add content-manager
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/content-manager.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/content-manager/Example.tsx

```
"use client"

import sampleData from "./content-manager.samples.json"

import { useState } from 'react'
import { SaasContentManager, type SaasContentItem } from '@/components/saas-ui-lab/content-manager'
import { SaasContentEditor, type SaasContentDocument } from '@/components/saas-ui-lab/content-editor'
import { Button } from '@/components/ui/button'

export default function ContentExample() {
  const [documents,setDocuments]=useState<SaasContentDocument[]>(structuredClone(sampleData.documents) as SaasContentDocument[])
  const [editing,setEditing]=useState<SaasContentDocument|null>(null)
  const [dirty,setDirty]=useState(false)
  if(editing)return <div><Button variant="outline" onClick={()=>{if(!dirty||window.confirm('Discard unsaved edits?'))setEditing(null)}}>Back to list</Button>
    <SaasContentEditor key={editing.id} value={editing} readOnly={false} onDirtyChange={setDirty} onSave={async(draft,original)=>{
      // Await your API and compare original.revision before committing.
      const saved={...draft,revision:original.revision+1}
      setDocuments(previous=>previous.some(item=>item.id===saved.id)?previous.map(item=>item.id===saved.id?saved:item):[saved,...previous])
      setEditing(saved);return saved
    }}/>
  </div>
  return <SaasContentManager title={"콘텐츠 목록"} readOnly={false} items={documents.map((item,index)=>({...item,author:sampleData.authors[index%sampleData.authors.length],updatedAt:'2026-11-11'})) as SaasContentItem[]}
    onCreate={()=>setEditing({id:crypto.randomUUID(),title:'',slug:'',body:'',category:'',tags:[],coverUrl:'',status:'draft',publishAt:'',revision:0})}
    onEdit={item=>setEditing(documents.find(document=>document.id===item.id)??null)}
    onStatusChange={async(ids,status,originals)=>{
      // Authorize every ID and compare original revisions on your server.
      if(!originals.length)return
      setDocuments(previous=>previous.map(item=>ids.includes(item.id)?{...item,status,publishAt:'',revision:item.revision+1}:item))
    }}/>
}

```

### content-manager.samples.json

설치 위치: @components/nfunction/content-manager/content-manager.samples.json

```
{
  "documents": [
    {
      "id": "content-1",
      "title": "Product update",
      "slug": "product-update",
      "body": "# Product update\n\nA clear **headline** and a short introduction.\n\n## What is new\n- Improved navigation\n- Accessible controls\n- A useful next step",
      "category": "News",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "draft",
      "publishAt": "",
      "revision": 1
    },
    {
      "id": "content-2",
      "title": "Getting started",
      "slug": "getting-started",
      "body": "# Getting started\n\nA clear **headline** and a short introduction.\n\n## What is new\n- Improved navigation\n- Accessible controls\n- A useful next step",
      "category": "Guides",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "published",
      "publishAt": "",
      "revision": 2
    },
    {
      "id": "content-3",
      "title": "Workspace guide",
      "slug": "workspace-guide",
      "body": "# Workspace guide\n\nA clear **headline** and a short introduction.\n\n## What is new\n- Improved navigation\n- Accessible controls\n- A useful next step",
      "category": "News",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "published",
      "publishAt": "",
      "revision": 3
    },
    {
      "id": "content-4",
      "title": "Release preview",
      "slug": "release-preview",
      "body": "# Release preview\n\nA clear **headline** and a short introduction.\n\n## What is new\n- Improved navigation\n- Accessible controls\n- A useful next step",
      "category": "Guides",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "scheduled",
      "publishAt": "2040-12-01T01:00:00.000Z",
      "revision": 4
    },
    {
      "id": "content-5",
      "title": "Team handbook",
      "slug": "team-handbook",
      "body": "# Team handbook\n\nA clear **headline** and a short introduction.\n\n## What is new\n- Improved navigation\n- Accessible controls\n- A useful next step",
      "category": "News",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "published",
      "publishAt": "",
      "revision": 5
    },
    {
      "id": "content-6",
      "title": "API notes",
      "slug": "api-notes",
      "body": "# API notes\n\nA clear **headline** and a short introduction.\n\n## What is new\n- Improved navigation\n- Accessible controls\n- A useful next step",
      "category": "Guides",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "draft",
      "publishAt": "",
      "revision": 6
    },
    {
      "id": "content-7",
      "title": "Design checklist",
      "slug": "design-checklist",
      "body": "# Design checklist\n\nA clear **headline** and a short introduction.\n\n## What is new\n- Improved navigation\n- Accessible controls\n- A useful next step",
      "category": "News",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "published",
      "publishAt": "",
      "revision": 7
    },
    {
      "id": "content-8",
      "title": "Migration story",
      "slug": "migration-story",
      "body": "# Migration story\n\nA clear **headline** and a short introduction.\n\n## What is new\n- Improved navigation\n- Accessible controls\n- A useful next step",
      "category": "Guides",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "scheduled",
      "publishAt": "2040-12-01T01:00:00.000Z",
      "revision": 8
    },
    {
      "id": "content-9",
      "title": "Launch draft",
      "slug": "launch-draft",
      "body": "# Launch draft\n\nA clear **headline** and a short introduction.\n\n## What is new\n- Improved navigation\n- Accessible controls\n- A useful next step",
      "category": "News",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "draft",
      "publishAt": "",
      "revision": 9
    },
    {
      "id": "content-10",
      "title": "Archived article",
      "slug": "archived-article",
      "body": "# Archived article\n\nA clear **headline** and a short introduction.\n\n## What is new\n- Improved navigation\n- Accessible controls\n- A useful next step",
      "category": "Guides",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "archived",
      "publishAt": "",
      "revision": 10
    }
  ],
  "authors": [
    "Ari Lee",
    "Morgan Kim",
    "Casey Park"
  ]
}

```

### content-manager.schema.json

설치 위치: @components/nfunction/content-manager/content-manager.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "content-manager sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "documents",
    "authors"
  ],
  "properties": {
    "documents": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "title",
          "slug",
          "body",
          "category",
          "tags",
          "coverUrl",
          "status",
          "publishAt",
          "revision"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "title": {
            "type": "string"
          },
          "slug": {
            "type": "string"
          },
          "body": {
            "type": "string"
          },
          "category": {
            "type": "string"
          },
          "tags": {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "coverUrl": {
            "type": "string"
          },
          "status": {
            "type": "string",
            "enum": [
              "draft",
              "scheduled",
              "published",
              "archived"
            ]
          },
          "publishAt": {
            "type": "string"
          },
          "revision": {
            "type": "number"
          }
        }
      }
    },
    "authors": {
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
export type SaasContentStatus = 'draft' | 'scheduled' | 'published' | 'archived'

export type SaasContentItem = {
  id: string
  title: string
  slug: string
  category: string
  author: string
  status: SaasContentStatus
  updatedAt: string
  publishAt?: string
  revision: number
}

export type SaasContentManagerProps = {
  items: readonly SaasContentItem[]
  onCreate?: () => void
  onEdit?: (item: SaasContentItem) => void
  onStatusChange?: (
    ids: readonly string[],
    status: 'archived' | 'draft',
    originals: readonly SaasContentItem[],
  ) => Promise<void> | void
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

- @components/saas-ui-lab/content-manager.tsx
- @components/saas-ui-lab/content-manager.css
- @components/nfunction/content-manager/Example.tsx
- @components/nfunction/content-manager/content-manager.samples.json
- @components/nfunction/content-manager/content-manager.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/content-manager.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-content-manager-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-content-manager-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-content-manager-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
