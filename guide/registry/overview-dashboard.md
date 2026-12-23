# NFunction — 대시보드

항목 ID: overview-dashboard

기간별 지표·추이 차트·최근 활동을 우리 데이터로 구성합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add overview-dashboard
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/overview-dashboard.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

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

## 원본 파일

- @components/saas-ui-lab/overview-dashboard.tsx
- @components/saas-ui-lab/overview-dashboard.css
- @components/nfunction/overview-dashboard/Example.tsx
- @components/nfunction/overview-dashboard/overview-dashboard.samples.json
- @components/nfunction/overview-dashboard/overview-dashboard.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
