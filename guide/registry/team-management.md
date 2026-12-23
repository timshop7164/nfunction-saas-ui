# NFunction — 팀원·권한 관리

항목 ID: team-management

초대·역할 변경·내보내기와 권한 범위를 관리합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add team-management
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/team-management.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/team-management/Example.tsx

```
"use client"

import sampleData from "./team-management.samples.json"

import { useState } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { SaasTeamManagement, type SaasTeamMember } from '@/components/saas-ui-lab/team-management'

const initial:SaasTeamMember[]=structuredClone(sampleData.initial) as SaasTeamMember[]
export default function TeamExample() {
  const [members,setMembers]=useState(initial)
  const [fail, setFail] = useState(false)
  async function beforeWrite() {
    // Replace this local simulation with your own awaited API.
    if (fail) { setFail(false); throw Error('실패 예제입니다. 입력을 유지한 채 다시 시도하세요.') }
    await Promise.resolve()
  }
  return <div className="grid gap-4"><label className="flex items-center gap-2"><Checkbox checked={fail} onCheckedChange={checked => setFail(checked === true)}/>다음 요청 실패 예제</label><SaasTeamManagement
    title={"팀원·권한 관리"}
    members={members}
    currentUserId="self"
    readOnly={false}
    onInvite={async draft=>{
      await beforeWrite()
      // The host sends invitations; this example only appends a local row.
      setMembers(previous=>[...previous,{id:crypto.randomUUID(),name:draft.email.split('@')[0],email:draft.email,role:draft.role,status:'invited'}])
    }}
    onChangeRole={async(id,role)=>{await beforeWrite();setMembers(previous=>previous.map(member=>member.id===id?{...member,role}:member))}}
    onRemove={async id=>{await beforeWrite();setMembers(previous=>previous.filter(member=>member.id!==id))}}
  /></div>
}

```

### team-management.samples.json

설치 위치: @components/nfunction/team-management/team-management.samples.json

```
{
  "initial": [
    {
      "id": "self",
      "name": "김지우",
      "email": "jiwoo@example.com",
      "role": "admin",
      "status": "active"
    },
    {
      "id": "editor",
      "name": "서하린",
      "email": "harin@example.com",
      "role": "editor",
      "status": "active"
    }
  ]
}

```

### team-management.schema.json

설치 위치: @components/nfunction/team-management/team-management.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "team-management sample data",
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
          "email",
          "role",
          "status"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "role": {
            "type": "string"
          },
          "status": {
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
export type SaasTeamMember = { id: string; name: string; email: string; role: string; status: 'active'|'invited'|'disabled' }

export type SaasTeamRole = { id: string; label: string; description?: string; permissions?: readonly string[] }

export type SaasTeamInvite = { email: string; role: string }

export type SaasTeamManagementProps = {
  members: readonly SaasTeamMember[]
  currentUserId?: string
  roles?: readonly SaasTeamRole[]
  adminRoleId?: string
  onInvite?: (draft: SaasTeamInvite) => Promise<void> | void
  onChangeRole?: (id: string, role: string) => Promise<void> | void
  onRemove?: (id: string) => Promise<void> | void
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

- @components/saas-ui-lab/team-management.tsx
- @components/saas-ui-lab/team-management.css
- @components/nfunction/team-management/Example.tsx
- @components/nfunction/team-management/team-management.samples.json
- @components/nfunction/team-management/team-management.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
