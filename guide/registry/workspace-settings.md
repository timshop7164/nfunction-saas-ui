# NFunction — 통합 설정

항목 ID: workspace-settings

일반·알림·접근 정책을 탭/왼쪽 메뉴/한 페이지로 관리합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add workspace-settings
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/workspace-settings.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/workspace-settings/Example.tsx

```
"use client"

import sampleData from "./workspace-settings.samples.json"

import { Checkbox } from "@/components/ui/checkbox"
import { useState } from 'react'
import { SaasWorkspaceSettings, type SaasWorkspaceSettingsValue } from '@/components/saas-ui-lab/workspace-settings'

export default function SettingsExample() {
  const [value, setValue] = useState<SaasWorkspaceSettingsValue>(structuredClone(sampleData.initialValue) as SaasWorkspaceSettingsValue)
  const [fail, setFail] = useState(false)
  return <div className="grid gap-4"><label className="flex items-center gap-2"><Checkbox checked={fail} onCheckedChange={checked => setFail(checked === true)}/>저장 실패 예제</label><SaasWorkspaceSettings
    title={"통합 설정"}
    value={value}
    layout="tabs"
    readOnly={false}
    onSave={async (draft, original) => {
      // Await your API here and validate original/revision on the server.
      if (fail) { setFail(false); throw Error('저장 실패 예제입니다. 다시 시도하세요.') }
      await Promise.resolve()
      if (original.slug!==value.slug) throw Error('최신 설정을 다시 불러오세요.')
      setValue(draft)
    }}
    // Connect onDirtyChange to your router's departure confirmation.
  /></div>
}

```

### workspace-settings.samples.json

설치 위치: @components/nfunction/workspace-settings/workspace-settings.samples.json

```
{
  "initialValue": {
    "name": "Acme Studio",
    "slug": "acme-studio",
    "contactEmail": "hello@example.com",
    "locale": "ko",
    "timeZone": "Asia/Seoul",
    "emailNotifications": true,
    "weeklyDigest": false,
    "securityAlerts": true,
    "visibility": "private",
    "sessionMinutes": 60
  }
}

```

### workspace-settings.schema.json

설치 위치: @components/nfunction/workspace-settings/workspace-settings.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "workspace-settings sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "initialValue"
  ],
  "properties": {
    "initialValue": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "name",
        "slug",
        "contactEmail",
        "locale",
        "timeZone",
        "emailNotifications",
        "weeklyDigest",
        "securityAlerts",
        "visibility",
        "sessionMinutes"
      ],
      "properties": {
        "name": {
          "type": "string"
        },
        "slug": {
          "type": "string"
        },
        "contactEmail": {
          "type": "string"
        },
        "locale": {
          "type": "string"
        },
        "timeZone": {
          "type": "string"
        },
        "emailNotifications": {
          "type": "boolean"
        },
        "weeklyDigest": {
          "type": "boolean"
        },
        "securityAlerts": {
          "type": "boolean"
        },
        "visibility": {
          "type": "string"
        },
        "sessionMinutes": {
          "type": "integer"
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```
export type SaasWorkspaceSettingsValue = {
  name: string
  slug: string
  contactEmail: string
  locale: 'ko' | 'en'
  timeZone: string
  emailNotifications: boolean
  weeklyDigest: boolean
  securityAlerts: boolean
  visibility: 'private' | 'team'
  sessionMinutes: number
}

export type SaasWorkspaceSettingsProps = {
  value: SaasWorkspaceSettingsValue
  onSave?: (draft: SaasWorkspaceSettingsValue, original: SaasWorkspaceSettingsValue) => Promise<void> | void
  onDirtyChange?: (dirty: boolean) => void
  layout?: 'tabs' | 'sidebar' | 'stacked'
  readOnly?: boolean
  title?: string
  className?: string
}
```

## 원본 파일

- @components/saas-ui-lab/workspace-settings.tsx
- @components/saas-ui-lab/workspace-settings.css
- @components/nfunction/workspace-settings/Example.tsx
- @components/nfunction/workspace-settings/workspace-settings.samples.json
- @components/nfunction/workspace-settings/workspace-settings.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
