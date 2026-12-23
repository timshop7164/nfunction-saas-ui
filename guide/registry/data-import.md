# NFunction — 데이터 가져오기

항목 ID: data-import

CSV 열 연결·검증·오류 확인·가져오기 결과를 제공합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add data-import
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/data-import.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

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

## 원본 파일

- @components/saas-ui-lab/data-import.tsx
- @components/saas-ui-lab/data-import.css
- @components/nfunction/data-import/Example.tsx
- @components/nfunction/data-import/data-import.samples.json
- @components/nfunction/data-import/data-import.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
