# NFunction — 알림 센터

항목 ID: notification-center

검색·읽음 필터·선택·확인 후 삭제를 연결합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add notification-center
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/notification-center.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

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

## 원본 파일

- @components/saas-ui-lab/notification-center.tsx
- @components/saas-ui-lab/notification-center.css
- @components/nfunction/notification-center/Example.tsx
- @components/nfunction/notification-center/notification-center.samples.json
- @components/nfunction/notification-center/notification-center.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
