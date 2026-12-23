# NFunction — 콘텐츠 편집·발행

항목 ID: content-editor

Markdown 원고·미리보기·버전 충돌·발행 예약을 연결합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add content-editor
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/content-editor.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/content-editor/Example.tsx

```
"use client"

import sampleData from "./content-editor.samples.json"

import { useState } from 'react'
import { SaasContentEditor, type SaasContentDocument } from '@/components/saas-ui-lab/content-editor'

export default function EditorExample() {
  const [value,setValue]=useState<SaasContentDocument>(structuredClone(sampleData.document) as SaasContentDocument)
  return <SaasContentEditor title={"콘텐츠 편집·발행"} readOnly={false} value={value} onSave={async(draft,original)=>{
    // Await your API. Check original.revision and return the canonical saved document.
    // Demo only: no publication or scheduler is connected.
    const saved={...draft,revision:original.revision+1}
    setValue(saved);return saved
  }}/>
}

```

### content-editor.samples.json

설치 위치: @components/nfunction/content-editor/content-editor.samples.json

```
{
  "document": {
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
  }
}

```

### content-editor.schema.json

설치 위치: @components/nfunction/content-editor/content-editor.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "content-editor sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "document"
  ],
  "properties": {
    "document": {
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
  }
}

```

## Props 및 사용 계약

```
export type SaasContentDocument = {
  id: string
  title: string
  slug: string
  body: string
  category: string
  tags: readonly string[]
  coverUrl: string
  status: 'draft' | 'scheduled' | 'published' | 'archived'
  publishAt: string
  revision: number
}

export type SaasContentEditorProps = {
  value: SaasContentDocument
  onSave?: (
    draft: SaasContentDocument,
    original: SaasContentDocument,
  ) => Promise<SaasContentDocument> | SaasContentDocument
  onDirtyChange?: (dirty: boolean) => void
  readOnly?: boolean
  loading?: boolean
  error?: string
  onRetry?: () => void
  title?: string
  className?: string
}
```

## 원본 파일

- @components/saas-ui-lab/content-editor.tsx
- @components/saas-ui-lab/content-editor.css
- @components/nfunction/content-editor/Example.tsx
- @components/nfunction/content-editor/content-editor.samples.json
- @components/nfunction/content-editor/content-editor.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
