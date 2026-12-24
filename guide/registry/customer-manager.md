# NFunction — 고객 관리

ID: customer-manager

고객·회사·연락처와 담당자를 검색하고 편집합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add customer-manager
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/customer-manager.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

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

## 설치 파일

- @components/saas-ui-lab/customer-manager.tsx
- @components/saas-ui-lab/customer-manager.css
- @components/nfunction/customer-manager/Example.tsx
- @components/nfunction/customer-manager/customer-manager.samples.json
- @components/nfunction/customer-manager/customer-manager.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/customer-manager.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-customer-manager-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-customer-manager-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-customer-manager-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
