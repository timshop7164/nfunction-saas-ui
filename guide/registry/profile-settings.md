# NFunction — 프로필 설정

항목 ID: profile-settings

프로필을 검증하고 저장·취소·입력 충돌을 확인합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add profile-settings
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/profile-settings.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/profile-settings/Example.tsx

```
"use client"

import sampleData from "./profile-settings.samples.json"

import { useState } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { SaasProfileSettings, type SaasProfileValue } from '@/components/saas-ui-lab/profile-settings'

export default function ProfileExample() {
  const [profile,setProfile]=useState<SaasProfileValue>(structuredClone(sampleData.initialValue) as SaasProfileValue)
  const [fail, setFail] = useState(false)
  async function beforeWrite() {
    // Replace this local simulation with your own awaited API.
    if (fail) { setFail(false); throw Error('실패 예제입니다. 입력을 유지한 채 다시 시도하세요.') }
    await Promise.resolve()
  }
  return <div className="grid gap-4"><label className="flex items-center gap-2"><Checkbox checked={fail} onCheckedChange={checked => setFail(checked === true)}/>다음 요청 실패 예제</label><SaasProfileSettings
    title={"프로필 설정"}
    layout="card"
    value={profile}
    readOnly={false}
    avatar={<span aria-hidden="true">AC</span>}
    onSave={async(draft,original)=>{
      await beforeWrite()
      // Send the original revision to your API to detect conflicts.
      if (original.email!==profile.email) throw Error('최신 프로필을 다시 불러오세요.')
      setProfile(draft)
    }}
  /></div>
}

```

### profile-settings.samples.json

설치 위치: @components/nfunction/profile-settings/profile-settings.samples.json

```
{
  "initialValue": {
    "name": "디자인 팀",
    "email": "team@example.com",
    "bio": "좋은 제품을 함께 만듭니다."
  }
}

```

### profile-settings.schema.json

설치 위치: @components/nfunction/profile-settings/profile-settings.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "profile-settings sample data",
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
        "email",
        "bio"
      ],
      "properties": {
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string"
        },
        "bio": {
          "type": "string"
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```
export type SaasProfileValue = { name: string; email: string; bio: string }

export type SaasProfileSettingsProps = {
  value: SaasProfileValue
  onSave?: (draft: SaasProfileValue, original: SaasProfileValue) => Promise<void> | void
  onDirtyChange?: (dirty: boolean) => void
  title?: string
  description?: string
  avatar?: ReactNode
  readOnly?: boolean
  layout?: 'card' | 'split' | 'plain'
  className?: string
}
```

## 원본 파일

- @components/saas-ui-lab/profile-settings.tsx
- @components/saas-ui-lab/profile-settings.css
- @components/nfunction/profile-settings/Example.tsx
- @components/nfunction/profile-settings/profile-settings.samples.json
- @components/nfunction/profile-settings/profile-settings.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
