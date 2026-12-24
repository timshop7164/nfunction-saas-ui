# NFunction — 대시보드

ID: overview-dashboard

기간별 지표·추이 차트·최근 활동을 우리 데이터로 구성합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add overview-dashboard
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/overview-dashboard.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/overview-dashboard/Example.tsx

```
"use client"

import sampleData from "./overview-dashboard.samples.json"

import { useState } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { SaasOverviewDashboard } from '@/components/saas-ui-lab/overview-dashboard'

export default function DashboardExample() {
  const [period, setPeriod] = useState('7d')
  const [refreshes, setRefreshes] = useState(0)
  const [fail, setFail] = useState(false)
  async function beforeWrite() {
    // Replace this local simulation with your own awaited API.
    if (fail) { setFail(false); throw Error('실패 예제입니다. 입력을 유지한 채 다시 시도하세요.') }
    await Promise.resolve()
  }
  const factor = period==='7d' ? 1 : period==='30d' ? 4 : 12
  return <div className="grid gap-4"><label className="flex items-center gap-2"><Checkbox checked={fail} onCheckedChange={checked => setFail(checked === true)}/>다음 요청 실패 예제</label><SaasOverviewDashboard
    title={"팀 대시보드"}
    layout="overview"
    period={period}
    onPeriodChange={setPeriod}
    metrics={sampleData.metrics.map(metric=>({id:metric.id,label:metric.label,value:String(metric.scale?metric.baseValue*factor+refreshes:metric.baseValue)+metric.suffix,change:metric.change}))}
    series={structuredClone(sampleData.series1).map((value,index)=>({label:(index+1)+'일',value:value*factor+refreshes}))}
    activities={structuredClone(sampleData.activities)}
    onRefresh={async()=>{await beforeWrite();setRefreshes(value=>value+1)}}
  /></div>
}

```

### overview-dashboard.samples.json

설치 위치: @components/nfunction/overview-dashboard/overview-dashboard.samples.json

```
{
  "series1": [
    12,
    18,
    14,
    24,
    19,
    32,
    28
  ],
  "activities": [
    {
      "id": "1",
      "title": "리뷰가 등록되었습니다.",
      "description": "디자인 팀 · 대시보드",
      "time": "방금"
    }
  ],
  "metrics": [
    {
      "id": "projects",
      "label": "진행 프로젝트",
      "baseValue": 12,
      "scale": true,
      "suffix": "",
      "change": "이전 기간 대비 +2"
    },
    {
      "id": "members",
      "label": "활성 팀원",
      "baseValue": 8,
      "scale": false,
      "suffix": "명",
      "change": ""
    }
  ]
}

```

### overview-dashboard.schema.json

설치 위치: @components/nfunction/overview-dashboard/overview-dashboard.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "overview-dashboard sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "series1",
    "activities",
    "metrics"
  ],
  "properties": {
    "series1": {
      "type": "array",
      "items": {
        "type": "integer"
      }
    },
    "activities": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "title",
          "description",
          "time"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "title": {
            "type": "string"
          },
          "description": {
            "type": "string"
          },
          "time": {
            "type": "string"
          }
        }
      }
    },
    "metrics": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "baseValue",
          "scale",
          "suffix",
          "change"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "baseValue": {
            "type": "integer"
          },
          "scale": {
            "type": "boolean"
          },
          "suffix": {
            "type": "string"
          },
          "change": {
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
export type SaasDashboardMetric = { id: string; label: string; value: string; change?: string }

export type SaasDashboardPoint = { label: string; value: number }

export type SaasDashboardActivity = { id: string; title: string; description?: string; time?: string }

export type SaasOverviewDashboardProps = {
  title?: string
  description?: string
  period: string
  periods?: readonly { id: string; label: string }[]
  onPeriodChange?: (id: string) => void
  metrics: readonly SaasDashboardMetric[]
  series: readonly SaasDashboardPoint[]
  chartTitle?: string
  activities?: readonly SaasDashboardActivity[]
  selectedMetricId?: string
  showActivities?: boolean
  onMetricSelect?: (id: string) => void
  onRefresh?: () => Promise<void> | void
  loading?: boolean
  error?: string
  onRetry?: () => void
  layout?: 'overview' | 'activity-first' | 'compact'
  className?: string
}
```

## 설치 파일

- @components/saas-ui-lab/overview-dashboard.tsx
- @components/saas-ui-lab/overview-dashboard.css
- @components/nfunction/overview-dashboard/Example.tsx
- @components/nfunction/overview-dashboard/overview-dashboard.samples.json
- @components/nfunction/overview-dashboard/overview-dashboard.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/overview-dashboard.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-overview-dashboard-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-overview-dashboard-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-overview-dashboard-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
