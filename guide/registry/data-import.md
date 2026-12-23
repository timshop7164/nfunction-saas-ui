# NFunction — 데이터 가져오기

ID: data-import

CSV 열 연결·검증·오류 확인·가져오기 결과를 제공합니다.

## 설치

React·TypeScript·Tailwind v4 및 shadcn/Radix 초기화가 된 대상 프로젝트 폴더에서 실행하세요. 기존 파일은 덮어쓰기 전에 차이를 확인하세요.

```
npx shadcn@4.22.1 add https://timshop7164.github.io/nfunction-saas-ui/r/data-import.json
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/data-import.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 components.json의 별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/data-import/Example.tsx

```
"use client"

import sampleData from "./data-import.samples.json"

import { useState } from 'react'
import { SaasDataImport, type SaasImportField } from '@/components/saas-ui-lab/data-import'

export default function ImportExample() {
  return <div><p>Preview only: rows are validated locally; no data is uploaded.</p><SaasDataImport title={"데이터 가져오기"} readOnly={false} fields={sampleData.fields as SaasImportField[]} sampleCsv={sampleData.csv}
    onImport={async (rows,context)=>{
      // Await your import API, revalidate every row, deduplicate and authorize writes.
      // This demo does not store rows. Return the number actually committed by your server.
      if (!context.fileName) throw Error('File name is required')
      return {imported:rows.length}
    }}/>
  </div>
}

```

### data-import.samples.json

설치 위치: @components/nfunction/data-import/data-import.samples.json

```
{
  "fields": [
    {
      "key": "name",
      "label": "이름",
      "required": true,
      "kind": "text"
    },
    {
      "key": "email",
      "label": "이메일",
      "required": true,
      "kind": "email"
    },
    {
      "key": "score",
      "label": "점수",
      "required": false,
      "kind": "number"
    }
  ],
  "csv": "name,email,score\n\"Ari, Lee\",ari@example.com,92\nCasey,not-an-email,high\nMorgan,morgan@example.com,85\n"
}

```

### data-import.schema.json

설치 위치: @components/nfunction/data-import/data-import.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "data-import sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "fields",
    "csv"
  ],
  "properties": {
    "fields": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "key",
          "label",
          "required",
          "kind"
        ],
        "properties": {
          "key": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "required": {
            "type": "boolean"
          },
          "kind": {
            "type": "string"
          }
        }
      }
    },
    "csv": {
      "type": "string"
    }
  }
}

```

## Props 및 사용 계약

```
export type SaasImportField = {
  key: string
  label: string
  required?: boolean
  kind?: 'text' | 'email' | 'number'
}

export type SaasImportIssue = { row: number; field: string; message: string }

export type SaasDataImportProps = {
  fields: readonly SaasImportField[]
  onImport?: (
    rows: readonly Record<string, string>[],
    context: { fileName: string },
  ) => Promise<{ imported: number }> | { imported: number }
  sampleCsv?: string
  onDirtyChange?: (dirty: boolean) => void
  readOnly?: boolean
  loading?: boolean
  error?: string
  onRetry?: () => void
  title?: string
  className?: string
}
```

## 설치 파일

- @components/saas-ui-lab/data-import.tsx
- @components/saas-ui-lab/data-import.css
- @components/nfunction/data-import/Example.tsx
- @components/nfunction/data-import/data-import.samples.json
- @components/nfunction/data-import/data-import.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.1 (MIT).
