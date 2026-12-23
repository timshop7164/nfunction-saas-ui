# NFunction — 프로젝트 목록

ID: project-list

검색·필터·상세·편집·선택·CSV를 서비스 데이터에 연결합니다.

## 설치

React·TypeScript·Tailwind v4 및 shadcn/Radix 초기화가 된 대상 프로젝트 폴더에서 실행하세요. 기존 파일은 덮어쓰기 전에 차이를 확인하세요.

```
npx shadcn@4.22.1 add https://timshop7164.github.io/nfunction-saas-ui/r/project-list.json
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/project-list.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 components.json의 별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/project-list/Example.tsx

```
"use client"

import sampleData from "./project-list.samples.json"
import { useState } from 'react'
import { SaasProjectList, type SaasProject } from '@/components/saas-ui-lab/project-list'

const initial: SaasProject[] = structuredClone(sampleData.initial) as SaasProject[]
export default function ProjectsExample() {
  const [items, setItems] = useState(initial)
  return <SaasProjectList
    items={items}
    title={"프로젝트"}
    pageSize={5}
    onSave={async (draft, existing) => {
      // Await your API first. Throw on failure to preserve the editor draft.
      await Promise.resolve()
      setItems(previous => existing
        ? previous.map(item => item.id===existing.id ? {...draft,id:existing.id} : item)
        : [...previous,{...draft,id:crypto.randomUUID()}])
    }}
    onDelete={async ids => {
      // Await your API before removing the controlled items.
      await Promise.resolve()
      setItems(previous => previous.filter(item => !ids.includes(item.id)))
    }}
  />
}

```

### project-list.samples.json

설치 위치: @components/nfunction/project-list/project-list.samples.json

```
{
  "initial": [
    {
      "id": "1",
      "name": "예제 프로젝트 1",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "2",
      "name": "예제 프로젝트 2",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "3",
      "name": "예제 프로젝트 3",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "4",
      "name": "예제 프로젝트 4",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "5",
      "name": "예제 프로젝트 5",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "6",
      "name": "예제 프로젝트 6",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "7",
      "name": "예제 프로젝트 7",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "8",
      "name": "예제 프로젝트 8",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "9",
      "name": "예제 프로젝트 9",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "10",
      "name": "예제 프로젝트 10",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "11",
      "name": "예제 프로젝트 11",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "12",
      "name": "예제 프로젝트 12",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    }
  ]
}

```

### project-list.schema.json

설치 위치: @components/nfunction/project-list/project-list.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "project-list sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "initial"
  ],
  "properties": {
    "initial": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "status",
          "owner",
          "email",
          "note"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "status": {
            "type": "string"
          },
          "owner": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "note": {
            "type": "string"
          }
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```
export type SaasProjectDraft = { name: string; status: string; owner: string; email: string; note: string }

export type SaasProject = SaasProjectDraft & { id: string }

export type SaasProjectListUiState = {
  query: string; status: string; owner: string; sort: string; page: number
  selected: string[]; detailId: string | null; notice: string
}

export type SaasProjectListProps = {
  initialUiState?: SaasProjectListUiState
  onUiStateChange?: (state: SaasProjectListUiState) => void
  items: readonly SaasProject[]
  title?: string
  className?: string
  pageSize?: number
  statuses?: readonly string[]
  readOnly?: boolean
  loading?: boolean
  error?: string
  onRetry?: () => void
  onSave?: (draft: SaasProjectDraft, existing: SaasProject | null) => Promise<void> | void
  onDelete?: (ids: string[]) => Promise<void> | void
  onDirtyChange?: (dirty: boolean) => void
}
```

## 설치 파일

- @components/saas-ui-lab/project-list.tsx
- @components/saas-ui-lab/project-list.css
- @components/nfunction/project-list/Example.tsx
- @components/nfunction/project-list/project-list.samples.json
- @components/nfunction/project-list/project-list.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.1 (MIT).
