# NFunction — 구독·결제 관리

ID: subscription-billing

요금제 변경·사용량·청구서 다운로드를 연결합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add subscription-billing
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/subscription-billing.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/subscription-billing/Example.tsx

```
"use client"

import sampleData from "./subscription-billing.samples.json"

import { useState } from 'react'
import { SaasSubscriptionBilling } from '@/components/saas-ui-lab/subscription-billing'

export default function BillingExample() {
  const [plan, setPlan] = useState(sampleData.currentPlanId)
  return <SaasSubscriptionBilling title={"구독·결제 관리"} readOnly={false}
    plans={sampleData.plans} currentPlanId={plan} usage={sampleData.usage}
    invoices={sampleData.invoices as {id:string;date:string;amount:string;status:'paid'|'open'|'void'}[]}
    onChangePlan={async (next, original) => {
      // Demo only. Await your checkout/subscription API here; throw on failure.
      // Check original and permissions on the server before applying a change.
      if (!original) throw Error('Current subscription is required')
      setPlan(next)
    }}
    onDownloadInvoice={async invoice => {
      // Demo JSON, not an actual invoice. Replace with an authorized file endpoint.
      const url = URL.createObjectURL(new Blob([JSON.stringify({preview:true,...invoice},null,2)], {type:'application/json'}))
      const link = document.createElement('a')
      link.href = url; link.download = invoice.id + '-preview.json'; link.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    }}
  />
}

```

### subscription-billing.samples.json

설치 위치: @components/nfunction/subscription-billing/subscription-billing.samples.json

```
{
  "currentPlanId": "pro",
  "plans": [
    {
      "id": "starter",
      "name": "Starter",
      "price": "무료",
      "description": "작은 아이디어를 시작하는 개인 작업 공간",
      "features": [
        "프로젝트 3개",
        "팀원 1명",
        "기본 지원"
      ]
    },
    {
      "id": "pro",
      "name": "Pro",
      "price": "₩29,000 / 월",
      "description": "함께 만드는 팀을 위한 작업 공간",
      "features": [
        "프로젝트 30개",
        "팀원 10명",
        "우선 지원"
      ]
    },
    {
      "id": "business",
      "name": "Business",
      "price": "₩99,000 / 월",
      "description": "여러 팀의 운영을 한곳에서 관리",
      "features": [
        "프로젝트 100개",
        "팀원 50명",
        "운영 지원"
      ]
    }
  ],
  "usage": [
    {
      "id": "projects",
      "label": "프로젝트",
      "used": 18,
      "limit": 30,
      "unit": "개"
    },
    {
      "id": "members",
      "label": "팀원",
      "used": 7,
      "limit": 10,
      "unit": "명"
    }
  ],
  "invoices": [
    {
      "id": "INV-2026-1101",
      "date": "2026-11-01",
      "amount": "₩29,000",
      "status": "paid"
    },
    {
      "id": "INV-2026-1001",
      "date": "2026-10-01",
      "amount": "₩29,000",
      "status": "paid"
    },
    {
      "id": "INV-2026-0901",
      "date": "2026-09-01",
      "amount": "₩29,000",
      "status": "void"
    }
  ]
}

```

### subscription-billing.schema.json

설치 위치: @components/nfunction/subscription-billing/subscription-billing.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "subscription-billing sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "currentPlanId",
    "plans",
    "usage",
    "invoices"
  ],
  "properties": {
    "currentPlanId": {
      "type": "string"
    },
    "plans": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "price",
          "description",
          "features"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "price": {
            "type": "string"
          },
          "description": {
            "type": "string"
          },
          "features": {
            "type": "array",
            "items": {
              "type": "string"
            }
          }
        }
      }
    },
    "usage": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "used",
          "limit",
          "unit"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "used": {
            "type": "number"
          },
          "limit": {
            "type": "number"
          },
          "unit": {
            "type": "string"
          }
        }
      }
    },
    "invoices": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "date",
          "amount",
          "status"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "date": {
            "type": "string"
          },
          "amount": {
            "type": "string"
          },
          "status": {
            "type": "string",
            "enum": [
              "paid",
              "open",
              "void"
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
export type SaasBillingPlan = {
  id: string
  name: string
  price: string
  description: string
  features: readonly string[]
}

export type SaasBillingUsage = {
  id: string
  label: string
  used: number
  limit: number
  unit?: string
}

export type SaasBillingInvoice = {
  id: string
  date: string
  amount: string
  status: 'paid' | 'open' | 'void'
}

export type SaasSubscriptionBillingProps = {
  plans: readonly SaasBillingPlan[]
  currentPlanId: string
  usage?: readonly SaasBillingUsage[]
  invoices?: readonly SaasBillingInvoice[]
  renewalLabel?: string
  onChangePlan?: (
    planId: string,
    originalPlanId: string,
  ) => Promise<void> | void
  onDownloadInvoice?: (invoice: SaasBillingInvoice) => Promise<void> | void
  loading?: boolean
  error?: string
  onRetry?: () => void
  readOnly?: boolean
  title?: string
  className?: string
}
```

## 설치 파일

- @components/saas-ui-lab/subscription-billing.tsx
- @components/saas-ui-lab/subscription-billing.css
- @components/nfunction/subscription-billing/Example.tsx
- @components/nfunction/subscription-billing/subscription-billing.samples.json
- @components/nfunction/subscription-billing/subscription-billing.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/subscription-billing.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-subscription-billing-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-subscription-billing-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-subscription-billing-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
