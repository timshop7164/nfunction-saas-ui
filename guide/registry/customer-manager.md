# NFunction — 고객 관리

항목 ID: customer-manager

고객·회사·연락처와 담당자를 검색하고 편집합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add customer-manager
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/customer-manager.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/customer-manager/Example.tsx

```
"use client"

import sampleData from "./customer-manager.samples.json"

import { useState } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { SaasCustomerManager, type SaasCustomer } from '@/components/saas-ui-lab/customer-manager'

const initial:SaasCustomer[]=structuredClone(sampleData.initial) as SaasCustomer[]
export default function CustomersExample() {
  const [items,setItems]=useState(initial)
  const [fail, setFail] = useState(false)
  async function beforeWrite() {
    // Replace this local simulation with your own awaited API.
    if (fail) { setFail(false); throw Error('실패 예제입니다. 입력을 유지한 채 다시 시도하세요.') }
    await Promise.resolve()
  }
  return <div className="grid gap-4"><label className="flex items-center gap-2"><Checkbox checked={fail} onCheckedChange={checked => setFail(checked === true)}/>다음 요청 실패 예제</label><SaasCustomerManager
    title={"고객 관리"}
    items={items}
    pageSize={5}
    readOnly={false}
    onSave={async(draft,existing)=>{
      await beforeWrite()
      setItems(previous=>existing?previous.map(item=>item.id===existing.id?{...draft,id:existing.id}:item):[...previous,{...draft,id:crypto.randomUUID()}])
    }}
    onDelete={async ids=>{await beforeWrite();setItems(previous=>previous.filter(item=>!ids.includes(item.id)))}}
  /></div>
}

```

### customer-manager.samples.json

설치 위치: @components/nfunction/customer-manager/customer-manager.samples.json

```
{
  "initial": [
    {
      "id": "1",
      "name": "예제 고객 1",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact0@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "2",
      "name": "예제 고객 2",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact1@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "3",
      "name": "예제 고객 3",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact2@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "4",
      "name": "예제 고객 4",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact3@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "5",
      "name": "예제 고객 5",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact4@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "6",
      "name": "예제 고객 6",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact5@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "7",
      "name": "예제 고객 7",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact6@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "8",
      "name": "예제 고객 8",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact7@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "9",
      "name": "예제 고객 9",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact8@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "10",
      "name": "예제 고객 10",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact9@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "11",
      "name": "예제 고객 11",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact10@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "12",
      "name": "예제 고객 12",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact11@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    }
  ]
}

```

### customer-manager.schema.json

설치 위치: @components/nfunction/customer-manager/customer-manager.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "customer-manager sample data",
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
          "company",
          "phone",
          "email",
          "owner",
          "status",
          "note"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "company": {
            "type": "string"
          },
          "phone": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "owner": {
            "type": "string"
          },
          "status": {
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
export type SaasCustomerDraft = { name: string; status: string; owner: string; email: string; company: string; phone: string; note: string }

export type SaasCustomer = SaasCustomerDraft & { id: string }

export type SaasCustomerManagerProps = {
  items: readonly SaasCustomer[]
  title?: string
  className?: string
  pageSize?: number
  statuses?: readonly string[]
  readOnly?: boolean
  loading?: boolean
  error?: string
  onRetry?: () => void
  onSave?: (draft: SaasCustomerDraft, existing: SaasCustomer | null) => Promise<void> | void
  onDelete?: (ids: string[]) => Promise<void> | void
  onDirtyChange?: (dirty: boolean) => void
}
```

## 원본 파일

- @components/saas-ui-lab/customer-manager.tsx
- @components/saas-ui-lab/customer-manager.css
- @components/nfunction/customer-manager/Example.tsx
- @components/nfunction/customer-manager/customer-manager.samples.json
- @components/nfunction/customer-manager/customer-manager.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
