# NFunction — 대시보드 · 유입

ID: example-dashboards-1

Dashboards 숫자 너머의 흐름을 발견하는 화면. dashboard analytics 통계 그래프 차트

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-dashboards-1
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-dashboards-1.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### AcquisitionDashboardExample.tsx

설치 위치: @components/nfunction/example-dashboards-1/AcquisitionDashboardExample.tsx

```
"use client"

/** 대시보드 · 유입
 * AcquisitionDashboardExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { useState } from "react"
import { DashboardView } from "./dashboard-shared"
import dashboardSamples from "./dashboard-samples.json"

export default function AcquisitionDashboardExample() {
  const [period,setPeriod] = useState("30d")
  const [selectedMetricId,setSelectedMetricId] = useState("")
  const report = dashboardSamples.acquisition
  const data = report[period as keyof typeof report] ?? report["30d"]
  return (
    <DashboardView
      data={data}
      selectedMetricId={selectedMetricId}
      onMetricSelect={setSelectedMetricId}
      onPeriodChange={setPeriod}
    />
  )
}
export * from "./dashboard-shared"

```

### dashboard-shared.tsx

설치 위치: @components/nfunction/example-dashboards-1/dashboard-shared.tsx

```
"use client"

import {
  SaasOverviewDashboard,
  type SaasOverviewDashboardProps,
  type SaasDashboardPoint,
} from "@/components/saas-ui-lab/overview-dashboard"

export type DashboardMetricData = {
  id: string
  label: string
  value: number
  currency?: string
  suffix?: string
  decimals?: number
  change?: string
  series: readonly SaasDashboardPoint[]
}
export type DashboardData = {
  title: string
  description: string
  period: string
  periods: readonly { id: string; label: string }[]
  seriesLabel: string
  metrics: readonly DashboardMetricData[]
}
type DashboardViewProps = {
  data: DashboardData
  selectedMetricId?: string
  onMetricSelect?: (id: string) => void
  onPeriodChange?: (id: string) => void
  loading?: boolean
  error?: string
  onRetry?: () => void
  onRefresh?: () => Promise<void> | void
  locale?: string
  layout?: SaasOverviewDashboardProps["layout"]
}

function formatMetric(metric: DashboardMetricData, locale: string) {
  if (!Number.isFinite(metric.value)) return "값 없음"
  const decimals = Number.isInteger(metric.decimals)
    ? Math.max(0, Math.min(6, metric.decimals!))
    : 0
  try {
    return (
      new Intl.NumberFormat(locale, {
        style: metric.currency ? "currency" : "decimal",
        currency: metric.currency,
        maximumFractionDigits: decimals,
      }).format(metric.value) + (metric.suffix ?? "")
    )
  } catch {
    return metric.value.toLocaleString("ko-KR") + (metric.suffix ?? "")
  }
}

/** Pass your validated JSON response as data; the host owns requests and storage. */
export function DashboardView({
  data,
  selectedMetricId,
  onMetricSelect,
  onPeriodChange,
  loading,
  error,
  onRetry,
  onRefresh,
  locale = "ko-KR",
  layout = "overview",
}: DashboardViewProps) {
  const selected =
    data.metrics.find((metric) => metric.id === selectedMetricId) ??
    data.metrics[0]
  return (
    <SaasOverviewDashboard
      title={data.title}
      description={data.description}
      period={data.period}
      periods={data.periods}
      onPeriodChange={onPeriodChange}
      selectedMetricId={onMetricSelect ? selected?.id : undefined}
      onMetricSelect={onMetricSelect}
      metrics={data.metrics.map((metric) => ({
        id: metric.id,
        label: metric.label,
        value: formatMetric(metric, locale),
        change: metric.change,
      }))}
      chartTitle={
        selected ? `${selected.label} · ${data.seriesLabel}` : data.seriesLabel
      }
      series={selected?.series ?? []}
      showActivities={false}
      layout={layout}
      loading={loading}
      error={error}
      onRetry={onRetry}
      onRefresh={onRefresh}
    />
  )
}


```

### dashboard-samples.json

설치 위치: @components/nfunction/example-dashboards-1/dashboard-samples.json

```
{
  "revenue": {
    "7d": {
      "title": "작은 성장이 모이는 곳.",
      "description": "샘플 데이터 · 차트는 실제 금액이 아닌 상대 추이 지수입니다.",
      "period": "7d",
      "periods": [
        {
          "id": "7d",
          "label": "최근 7일"
        },
        {
          "id": "30d",
          "label": "최근 30일"
        },
        {
          "id": "90d",
          "label": "최근 90일"
        }
      ],
      "seriesLabel": "상대 추이 지수",
      "metrics": [
        {
          "id": "primary",
          "label": "기간 매출",
          "value": 6463600,
          "currency": "KRW",
          "change": "↗ 18.6% · 이전 기간 대비",
          "series": [
            {
              "label": "월",
              "value": 35
            },
            {
              "label": "화",
              "value": 52
            },
            {
              "label": "수",
              "value": 51
            },
            {
              "label": "목",
              "value": 67
            },
            {
              "label": "금",
              "value": 66
            },
            {
              "label": "토",
              "value": 83
            },
            {
              "label": "일",
              "value": 82
            }
          ]
        },
        {
          "id": "secondary",
          "label": "유료 고객",
          "value": 334,
          "change": "↗ 12.8% · 이전 기간 대비",
          "series": [
            {
              "label": "월",
              "value": 38
            },
            {
              "label": "화",
              "value": 55
            },
            {
              "label": "수",
              "value": 54
            },
            {
              "label": "목",
              "value": 70
            },
            {
              "label": "금",
              "value": 69
            },
            {
              "label": "토",
              "value": 86
            },
            {
              "label": "일",
              "value": 85
            }
          ]
        },
        {
          "id": "average",
          "label": "평균 고객 매출",
          "value": 19361,
          "currency": "KRW",
          "change": "↗ 8.2% · 이전 기간 대비",
          "series": [
            {
              "label": "월",
              "value": 41
            },
            {
              "label": "화",
              "value": 58
            },
            {
              "label": "수",
              "value": 57
            },
            {
              "label": "목",
              "value": 73
            },
            {
              "label": "금",
              "value": 72
            },
            {
              "label": "토",
              "value": 89
            },
            {
              "label": "일",
              "value": 88
            }
          ]
        }
      ]
    },
    "30d": {
      "title": "작은 성장이 모이는 곳.",
      "description": "샘플 데이터 · 차트는 실제 금액이 아닌 상대 추이 지수입니다.",
      "period": "30d",
      "periods": [
        {
          "id": "7d",
          "label": "최근 7일"
        },
        {
          "id": "30d",
          "label": "최근 30일"
        },
        {
          "id": "90d",
          "label": "최근 90일"
        }
      ],
      "seriesLabel": "상대 추이 지수",
      "metrics": [
        {
          "id": "primary",
          "label": "기간 매출",
          "value": 24860000,
          "currency": "KRW",
          "change": "↗ 18.6% · 이전 기간 대비",
          "series": [
            {
              "label": "1일",
              "value": 39
            },
            {
              "label": "5일",
              "value": 56
            },
            {
              "label": "10일",
              "value": 55
            },
            {
              "label": "15일",
              "value": 71
            },
            {
              "label": "20일",
              "value": 70
            },
            {
              "label": "25일",
              "value": 87
            },
            {
              "label": "30일",
              "value": 86
            }
          ]
        },
        {
          "id": "secondary",
          "label": "유료 고객",
          "value": 1284,
          "change": "↗ 12.8% · 이전 기간 대비",
          "series": [
            {
              "label": "1일",
              "value": 42
            },
            {
              "label": "5일",
              "value": 59
            },
            {
              "label": "10일",
              "value": 58
            },
            {
              "label": "15일",
              "value": 74
            },
            {
              "label": "20일",
              "value": 73
            },
            {
              "label": "25일",
              "value": 90
            },
            {
              "label": "30일",
              "value": 89
            }
          ]
        },
        {
          "id": "average",
          "label": "평균 고객 매출",
          "value": 19361,
          "currency": "KRW",
          "change": "↗ 8.2% · 이전 기간 대비",
          "series": [
            {
              "label": "1일",
              "value": 45
            },
            {
              "label": "5일",
              "value": 62
            },
            {
              "label": "10일",
              "value": 61
            },
            {
              "label": "15일",
              "value": 77
            },
            {
              "label": "20일",
              "value": 76
            },
            {
              "label": "25일",
              "value": 93
            },
            {
              "label": "30일",
              "value": 92
            }
          ]
        }
      ]
    },
    "90d": {
      "title": "작은 성장이 모이는 곳.",
      "description": "샘플 데이터 · 차트는 실제 금액이 아닌 상대 추이 지수입니다.",
      "period": "90d",
      "periods": [
        {
          "id": "7d",
          "label": "최근 7일"
        },
        {
          "id": "30d",
          "label": "최근 30일"
        },
        {
          "id": "90d",
          "label": "최근 90일"
        }
      ],
      "seriesLabel": "상대 추이 지수",
      "metrics": [
        {
          "id": "primary",
          "label": "기간 매출",
          "value": 70105200,
          "currency": "KRW",
          "change": "↗ 18.6% · 이전 기간 대비",
          "series": [
            {
              "label": "8월",
              "value": 53
            },
            {
              "label": "9월",
              "value": 81
            },
            {
              "label": "10월",
              "value": 90
            }
          ]
        },
        {
          "id": "secondary",
          "label": "유료 고객",
          "value": 3621,
          "change": "↗ 12.8% · 이전 기간 대비",
          "series": [
            {
              "label": "8월",
              "value": 56
            },
            {
              "label": "9월",
              "value": 84
            },
            {
              "label": "10월",
              "value": 93
            }
          ]
        },
        {
          "id": "average",
          "label": "평균 고객 매출",
          "value": 19361,
          "currency": "KRW",
          "change": "↗ 8.2% · 이전 기간 대비",
          "series": [
            {
              "label": "8월",
              "value": 59
            },
            {
              "label": "9월",
              "value": 87
            },
            {
              "label": "10월",
              "value": 96
            }
          ]
        }
      ]
    }
  },
  "acquisition": {
    "7d": {
      "title": "작은 성장이 모이는 곳.",
      "description": "샘플 데이터 · 차트는 실제 금액이 아닌 상대 추이 지수입니다.",
      "period": "7d",
      "periods": [
        {
          "id": "7d",
          "label": "최근 7일"
        },
        {
          "id": "30d",
          "label": "최근 30일"
        },
        {
          "id": "90d",
          "label": "최근 90일"
        }
      ],
      "seriesLabel": "상대 추이 지수",
      "metrics": [
        {
          "id": "primary",
          "label": "총 방문자",
          "value": 4846,
          "change": "↗ 18.6% · 이전 기간 대비",
          "series": [
            {
              "label": "월",
              "value": 35
            },
            {
              "label": "화",
              "value": 52
            },
            {
              "label": "수",
              "value": 51
            },
            {
              "label": "목",
              "value": 67
            },
            {
              "label": "금",
              "value": 66
            },
            {
              "label": "토",
              "value": 83
            },
            {
              "label": "일",
              "value": 82
            }
          ]
        },
        {
          "id": "secondary",
          "label": "신규 가입",
          "value": 324,
          "change": "↗ 12.8% · 이전 기간 대비",
          "series": [
            {
              "label": "월",
              "value": 38
            },
            {
              "label": "화",
              "value": 55
            },
            {
              "label": "수",
              "value": 54
            },
            {
              "label": "목",
              "value": 70
            },
            {
              "label": "금",
              "value": 69
            },
            {
              "label": "토",
              "value": 86
            },
            {
              "label": "일",
              "value": 85
            }
          ]
        },
        {
          "id": "average",
          "label": "전환율",
          "value": 6.7,
          "suffix": "%",
          "decimals": 1,
          "change": "↗ 8.2% · 이전 기간 대비",
          "series": [
            {
              "label": "월",
              "value": 41
            },
            {
              "label": "화",
              "value": 58
            },
            {
              "label": "수",
              "value": 57
            },
            {
              "label": "목",
              "value": 73
            },
            {
              "label": "금",
              "value": 72
            },
            {
              "label": "토",
              "value": 89
            },
            {
              "label": "일",
              "value": 88
            }
          ]
        }
      ]
    },
    "30d": {
      "title": "작은 성장이 모이는 곳.",
      "description": "샘플 데이터 · 차트는 실제 금액이 아닌 상대 추이 지수입니다.",
      "period": "30d",
      "periods": [
        {
          "id": "7d",
          "label": "최근 7일"
        },
        {
          "id": "30d",
          "label": "최근 30일"
        },
        {
          "id": "90d",
          "label": "최근 90일"
        }
      ],
      "seriesLabel": "상대 추이 지수",
      "metrics": [
        {
          "id": "primary",
          "label": "총 방문자",
          "value": 18640,
          "change": "↗ 18.6% · 이전 기간 대비",
          "series": [
            {
              "label": "1일",
              "value": 39
            },
            {
              "label": "5일",
              "value": 56
            },
            {
              "label": "10일",
              "value": 55
            },
            {
              "label": "15일",
              "value": 71
            },
            {
              "label": "20일",
              "value": 70
            },
            {
              "label": "25일",
              "value": 87
            },
            {
              "label": "30일",
              "value": 86
            }
          ]
        },
        {
          "id": "secondary",
          "label": "신규 가입",
          "value": 1248,
          "change": "↗ 12.8% · 이전 기간 대비",
          "series": [
            {
              "label": "1일",
              "value": 42
            },
            {
              "label": "5일",
              "value": 59
            },
            {
              "label": "10일",
              "value": 58
            },
            {
              "label": "15일",
              "value": 74
            },
            {
              "label": "20일",
              "value": 73
            },
            {
              "label": "25일",
              "value": 90
            },
            {
              "label": "30일",
              "value": 89
            }
          ]
        },
        {
          "id": "average",
          "label": "전환율",
          "value": 6.7,
          "suffix": "%",
          "decimals": 1,
          "change": "↗ 8.2% · 이전 기간 대비",
          "series": [
            {
              "label": "1일",
              "value": 45
            },
            {
              "label": "5일",
              "value": 62
            },
            {
              "label": "10일",
              "value": 61
            },
            {
              "label": "15일",
              "value": 77
            },
            {
              "label": "20일",
              "value": 76
            },
            {
              "label": "25일",
              "value": 93
            },
            {
              "label": "30일",
              "value": 92
            }
          ]
        }
      ]
    },
    "90d": {
      "title": "작은 성장이 모이는 곳.",
      "description": "샘플 데이터 · 차트는 실제 금액이 아닌 상대 추이 지수입니다.",
      "period": "90d",
      "periods": [
        {
          "id": "7d",
          "label": "최근 7일"
        },
        {
          "id": "30d",
          "label": "최근 30일"
        },
        {
          "id": "90d",
          "label": "최근 90일"
        }
      ],
      "seriesLabel": "상대 추이 지수",
      "metrics": [
        {
          "id": "primary",
          "label": "총 방문자",
          "value": 52565,
          "change": "↗ 18.6% · 이전 기간 대비",
          "series": [
            {
              "label": "8월",
              "value": 53
            },
            {
              "label": "9월",
              "value": 81
            },
            {
              "label": "10월",
              "value": 90
            }
          ]
        },
        {
          "id": "secondary",
          "label": "신규 가입",
          "value": 3519,
          "change": "↗ 12.8% · 이전 기간 대비",
          "series": [
            {
              "label": "8월",
              "value": 56
            },
            {
              "label": "9월",
              "value": 84
            },
            {
              "label": "10월",
              "value": 93
            }
          ]
        },
        {
          "id": "average",
          "label": "전환율",
          "value": 6.7,
          "suffix": "%",
          "decimals": 1,
          "change": "↗ 8.2% · 이전 기간 대비",
          "series": [
            {
              "label": "8월",
              "value": 59
            },
            {
              "label": "9월",
              "value": 87
            },
            {
              "label": "10월",
              "value": 96
            }
          ]
        }
      ]
    }
  },
  "activity": {
    "7d": {
      "title": "작은 성장이 모이는 곳.",
      "description": "샘플 데이터 · 차트는 실제 금액이 아닌 상대 추이 지수입니다.",
      "period": "7d",
      "periods": [
        {
          "id": "7d",
          "label": "최근 7일"
        },
        {
          "id": "30d",
          "label": "최근 30일"
        },
        {
          "id": "90d",
          "label": "최근 90일"
        }
      ],
      "seriesLabel": "상대 추이 지수",
      "metrics": [
        {
          "id": "primary",
          "label": "활성 사용자",
          "value": 842,
          "change": "↗ 18.6% · 이전 기간 대비",
          "series": [
            {
              "label": "월",
              "value": 35
            },
            {
              "label": "화",
              "value": 52
            },
            {
              "label": "수",
              "value": 51
            },
            {
              "label": "목",
              "value": 67
            },
            {
              "label": "금",
              "value": 66
            },
            {
              "label": "토",
              "value": 83
            },
            {
              "label": "일",
              "value": 82
            }
          ]
        },
        {
          "id": "secondary",
          "label": "완료한 작업",
          "value": 2249,
          "change": "↗ 12.8% · 이전 기간 대비",
          "series": [
            {
              "label": "월",
              "value": 38
            },
            {
              "label": "화",
              "value": 55
            },
            {
              "label": "수",
              "value": 54
            },
            {
              "label": "목",
              "value": 70
            },
            {
              "label": "금",
              "value": 69
            },
            {
              "label": "토",
              "value": 86
            },
            {
              "label": "일",
              "value": 85
            }
          ]
        },
        {
          "id": "average",
          "label": "참여율",
          "value": 72.4,
          "suffix": "%",
          "decimals": 1,
          "change": "↗ 8.2% · 이전 기간 대비",
          "series": [
            {
              "label": "월",
              "value": 41
            },
            {
              "label": "화",
              "value": 58
            },
            {
              "label": "수",
              "value": 57
            },
            {
              "label": "목",
              "value": 73
            },
            {
              "label": "금",
              "value": 72
            },
            {
              "label": "토",
              "value": 89
            },
            {
              "label": "일",
              "value": 88
            }
          ]
        }
      ]
    },
    "30d": {
      "title": "작은 성장이 모이는 곳.",
      "description": "샘플 데이터 · 차트는 실제 금액이 아닌 상대 추이 지수입니다.",
      "period": "30d",
      "periods": [
        {
          "id": "7d",
          "label": "최근 7일"
        },
        {
          "id": "30d",
          "label": "최근 30일"
        },
        {
          "id": "90d",
          "label": "최근 90일"
        }
      ],
      "seriesLabel": "상대 추이 지수",
      "metrics": [
        {
          "id": "primary",
          "label": "활성 사용자",
          "value": 3240,
          "change": "↗ 18.6% · 이전 기간 대비",
          "series": [
            {
              "label": "1일",
              "value": 39
            },
            {
              "label": "5일",
              "value": 56
            },
            {
              "label": "10일",
              "value": 55
            },
            {
              "label": "15일",
              "value": 71
            },
            {
              "label": "20일",
              "value": 70
            },
            {
              "label": "25일",
              "value": 87
            },
            {
              "label": "30일",
              "value": 86
            }
          ]
        },
        {
          "id": "secondary",
          "label": "완료한 작업",
          "value": 8650,
          "change": "↗ 12.8% · 이전 기간 대비",
          "series": [
            {
              "label": "1일",
              "value": 42
            },
            {
              "label": "5일",
              "value": 59
            },
            {
              "label": "10일",
              "value": 58
            },
            {
              "label": "15일",
              "value": 74
            },
            {
              "label": "20일",
              "value": 73
            },
            {
              "label": "25일",
              "value": 90
            },
            {
              "label": "30일",
              "value": 89
            }
          ]
        },
        {
          "id": "average",
          "label": "참여율",
          "value": 72.4,
          "suffix": "%",
          "decimals": 1,
          "change": "↗ 8.2% · 이전 기간 대비",
          "series": [
            {
              "label": "1일",
              "value": 45
            },
            {
              "label": "5일",
              "value": 62
            },
            {
              "label": "10일",
              "value": 61
            },
            {
              "label": "15일",
              "value": 77
            },
            {
              "label": "20일",
              "value": 76
            },
            {
              "label": "25일",
              "value": 93
            },
            {
              "label": "30일",
              "value": 92
            }
          ]
        }
      ]
    },
    "90d": {
      "title": "작은 성장이 모이는 곳.",
      "description": "샘플 데이터 · 차트는 실제 금액이 아닌 상대 추이 지수입니다.",
      "period": "90d",
      "periods": [
        {
          "id": "7d",
          "label": "최근 7일"
        },
        {
          "id": "30d",
          "label": "최근 30일"
        },
        {
          "id": "90d",
          "label": "최근 90일"
        }
      ],
      "seriesLabel": "상대 추이 지수",
      "metrics": [
        {
          "id": "primary",
          "label": "활성 사용자",
          "value": 9137,
          "change": "↗ 18.6% · 이전 기간 대비",
          "series": [
            {
              "label": "8월",
              "value": 53
            },
            {
              "label": "9월",
              "value": 81
            },
            {
              "label": "10월",
              "value": 90
            }
          ]
        },
        {
          "id": "secondary",
          "label": "완료한 작업",
          "value": 24393,
          "change": "↗ 12.8% · 이전 기간 대비",
          "series": [
            {
              "label": "8월",
              "value": 56
            },
            {
              "label": "9월",
              "value": 84
            },
            {
              "label": "10월",
              "value": 93
            }
          ]
        },
        {
          "id": "average",
          "label": "참여율",
          "value": 72.4,
          "suffix": "%",
          "decimals": 1,
          "change": "↗ 8.2% · 이전 기간 대비",
          "series": [
            {
              "label": "8월",
              "value": 59
            },
            {
              "label": "9월",
              "value": 87
            },
            {
              "label": "10월",
              "value": 96
            }
          ]
        }
      ]
    }
  }
}

```

### dashboard-data.schema.json

설치 위치: @components/nfunction/example-dashboards-1/dashboard-data.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "DashboardData",
  "description": "One report and period. Requests and callbacks are supplied separately by the host.",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "title",
    "description",
    "period",
    "periods",
    "seriesLabel",
    "metrics"
  ],
  "properties": {
    "title": {
      "type": "string"
    },
    "description": {
      "type": "string"
    },
    "period": {
      "type": "string",
      "minLength": 1
    },
    "seriesLabel": {
      "type": "string"
    },
    "periods": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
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
          "value",
          "series"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string"
          },
          "value": {
            "type": "number"
          },
          "currency": {
            "type": "string",
            "pattern": "^[A-Z]{3}$"
          },
          "suffix": {
            "type": "string"
          },
          "decimals": {
            "type": "integer",
            "minimum": 0,
            "maximum": 6
          },
          "change": {
            "type": "string"
          },
          "series": {
            "type": "array",
            "items": {
              "type": "object",
              "additionalProperties": false,
              "required": [
                "label",
                "value"
              ],
              "properties": {
                "label": {
                  "type": "string"
                },
                "value": {
                  "type": "number"
                }
              }
            }
          }
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```
export type DashboardMetricData = {
  id: string
  label: string
  value: number
  currency?: string
  suffix?: string
  decimals?: number
  change?: string
  series: readonly SaasDashboardPoint[]
}

export type DashboardData = {
  title: string
  description: string
  period: string
  periods: readonly { id: string; label: string }[]
  seriesLabel: string
  metrics: readonly DashboardMetricData[]
}
```

## 설치 파일

- @components/nfunction/example-dashboards-1/AcquisitionDashboardExample.tsx
- @components/nfunction/example-dashboards-1/dashboard-shared.tsx
- @components/nfunction/example-dashboards-1/dashboard-samples.json
- @components/nfunction/example-dashboards-1/dashboard-data.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-dashboards-1.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-dashboards-1-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-dashboards-1-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-dashboards-1-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
