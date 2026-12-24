# NFunction — 알림 센터

ID: notification-center

검색·읽음 필터·선택·확인 후 삭제를 연결합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add notification-center
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/notification-center.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/notification-center/Example.tsx

```
"use client"

import sampleData from "./notification-center.samples.json"

import { useState } from 'react'
import { SaasNotificationCenter, type SaasNotification } from '@/components/saas-ui-lab/notification-center'

export default function NotificationExample() {
  const [items, setItems] = useState<SaasNotification[]>(structuredClone(sampleData.items) as SaasNotification[])
  return <SaasNotificationCenter title={"알림 센터"} readOnly={false} items={items} pageSize={5}
    onMarkRead={async (ids, read) => {
      // Await your notification API here. Update only after success; throw on failure.
      setItems(previous => previous.map(item => ids.includes(item.id) ? {...item,read} : item))
    }}
    onDelete={async ids => {
      // Server must check ownership of every id before deleting.
      setItems(previous => previous.filter(item => !ids.includes(item.id)))
    }}
  />
}

```

### notification-center.samples.json

설치 위치: @components/nfunction/notification-center/notification-center.samples.json

```
{
  "items": [
    {
      "id": "n1",
      "title": "새 팀원이 합류했습니다",
      "body": "디자인 팀의 초대가 수락되었습니다. 팀원 목록에서 확인하세요.",
      "date": "2026-11-11 09:00",
      "read": false,
      "category": "team"
    },
    {
      "id": "n2",
      "title": "이번 달 청구서를 확인하세요",
      "body": "Pro 요금제의 청구 내역이 준비되었습니다.",
      "date": "2026-11-10 16:30",
      "read": false,
      "category": "billing"
    },
    {
      "id": "n3",
      "title": "프로젝트 검토 요청",
      "body": "새 화면의 검토 의견을 기다리고 있습니다.",
      "date": "2026-11-10 11:20",
      "read": false,
      "category": "team"
    },
    {
      "id": "n4",
      "title": "서비스 업데이트 안내",
      "body": "검색과 파일 미리보기 기능이 개선되었습니다.",
      "date": "2026-11-09 14:00",
      "read": true,
      "category": "system"
    },
    {
      "id": "n5",
      "title": "결제 완료 안내",
      "body": "이번 기간의 요금제 결제가 완료되었습니다.",
      "date": "2026-11-01 08:00",
      "read": true,
      "category": "billing"
    },
    {
      "id": "n6",
      "title": "팀 설정이 변경되었습니다",
      "body": "워크스페이스 알림 설정을 확인하세요.",
      "date": "2026-10-31 10:00",
      "read": true,
      "category": "system"
    }
  ]
}

```

### notification-center.schema.json

설치 위치: @components/nfunction/notification-center/notification-center.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "notification-center sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "items"
  ],
  "properties": {
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "title",
          "body",
          "date",
          "read",
          "category"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "title": {
            "type": "string"
          },
          "body": {
            "type": "string"
          },
          "date": {
            "type": "string"
          },
          "read": {
            "type": "boolean"
          },
          "category": {
            "type": "string",
            "enum": [
              "system",
              "team",
              "billing"
            ]
          }
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```
export type SaasNotification = {
  id: string
  title: string
  body: string
  date: string
  read: boolean
  category: 'system' | 'team' | 'billing'
}

export type SaasNotificationCenterProps = {
  items: readonly SaasNotification[]
  onMarkRead?: (ids: readonly string[], read: boolean) => Promise<void> | void
  onDelete?: (ids: readonly string[]) => Promise<void> | void
  onOpen?: (item: SaasNotification) => void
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

- @components/saas-ui-lab/notification-center.tsx
- @components/saas-ui-lab/notification-center.css
- @components/nfunction/notification-center/Example.tsx
- @components/nfunction/notification-center/notification-center.samples.json
- @components/nfunction/notification-center/notification-center.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/notification-center.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-notification-center-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-notification-center-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-notification-center-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
