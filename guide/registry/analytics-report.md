# NFunction — 분석 리포트

ID: analytics-report

기간·지표 비교와 차트·상세 데이터·CSV를 연결합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add analytics-report
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/analytics-report.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/analytics-report/Example.tsx

```
"use client"

import sampleData from "./analytics-report.samples.json"

import { useState } from 'react'
import { SaasAnalyticsReport, type SaasAnalyticsQuery } from '@/components/saas-ui-lab/analytics-report'

export default function AnalyticsExample() {
  const [query,setQuery]=useState<SaasAnalyticsQuery>({period:'7d',metric:'visits',segment:'',compare:true})
  const current=sampleData.current as Record<string,typeof sampleData.current['7d']>
  const previous=sampleData.previous as typeof current
  // Replace both datasets when your API query succeeds. Do not fabricate a baseline.
  return <SaasAnalyticsReport title={"분석 리포트"} rows={current[query.period]??[]} previousRows={previous[query.period]??[]} query={query} onQueryChange={setQuery} periods={sampleData.periods}/>
}

```

### analytics-report.samples.json

설치 위치: @components/nfunction/analytics-report/analytics-report.samples.json

```
{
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
  "current": {
    "7d": [
      {
        "id": "7-6-0",
        "date": "2026-11-05",
        "segment": "Organic",
        "visits": 127,
        "conversions": 8,
        "revenue": 53340
      },
      {
        "id": "7-6-1",
        "date": "2026-11-05",
        "segment": "Referral",
        "visits": 162,
        "conversions": 10,
        "revenue": 68040
      },
      {
        "id": "7-5-0",
        "date": "2026-11-06",
        "segment": "Organic",
        "visits": 134,
        "conversions": 8,
        "revenue": 56280
      },
      {
        "id": "7-5-1",
        "date": "2026-11-06",
        "segment": "Referral",
        "visits": 169,
        "conversions": 10,
        "revenue": 70980
      },
      {
        "id": "7-4-0",
        "date": "2026-11-07",
        "segment": "Organic",
        "visits": 141,
        "conversions": 8,
        "revenue": 59220
      },
      {
        "id": "7-4-1",
        "date": "2026-11-07",
        "segment": "Referral",
        "visits": 176,
        "conversions": 11,
        "revenue": 73920
      },
      {
        "id": "7-3-0",
        "date": "2026-11-08",
        "segment": "Organic",
        "visits": 148,
        "conversions": 9,
        "revenue": 62160
      },
      {
        "id": "7-3-1",
        "date": "2026-11-08",
        "segment": "Referral",
        "visits": 183,
        "conversions": 11,
        "revenue": 76860
      },
      {
        "id": "7-2-0",
        "date": "2026-11-09",
        "segment": "Organic",
        "visits": 155,
        "conversions": 9,
        "revenue": 65100
      },
      {
        "id": "7-2-1",
        "date": "2026-11-09",
        "segment": "Referral",
        "visits": 190,
        "conversions": 11,
        "revenue": 79800
      },
      {
        "id": "7-1-0",
        "date": "2026-11-10",
        "segment": "Organic",
        "visits": 162,
        "conversions": 10,
        "revenue": 68040
      },
      {
        "id": "7-1-1",
        "date": "2026-11-10",
        "segment": "Referral",
        "visits": 197,
        "conversions": 12,
        "revenue": 82740
      },
      {
        "id": "7-0-0",
        "date": "2026-11-11",
        "segment": "Organic",
        "visits": 169,
        "conversions": 10,
        "revenue": 70980
      },
      {
        "id": "7-0-1",
        "date": "2026-11-11",
        "segment": "Referral",
        "visits": 204,
        "conversions": 12,
        "revenue": 85680
      }
    ],
    "30d": [
      {
        "id": "30-25-0",
        "date": "2026-10-17",
        "segment": "Organic",
        "visits": 310,
        "conversions": 19,
        "revenue": 130200
      },
      {
        "id": "30-25-1",
        "date": "2026-10-17",
        "segment": "Referral",
        "visits": 380,
        "conversions": 23,
        "revenue": 159600
      },
      {
        "id": "30-20-0",
        "date": "2026-10-22",
        "segment": "Organic",
        "visits": 380,
        "conversions": 23,
        "revenue": 159600
      },
      {
        "id": "30-20-1",
        "date": "2026-10-22",
        "segment": "Referral",
        "visits": 450,
        "conversions": 27,
        "revenue": 189000
      },
      {
        "id": "30-15-0",
        "date": "2026-10-27",
        "segment": "Organic",
        "visits": 450,
        "conversions": 27,
        "revenue": 189000
      },
      {
        "id": "30-15-1",
        "date": "2026-10-27",
        "segment": "Referral",
        "visits": 520,
        "conversions": 31,
        "revenue": 218400
      },
      {
        "id": "30-10-0",
        "date": "2026-11-01",
        "segment": "Organic",
        "visits": 520,
        "conversions": 31,
        "revenue": 218400
      },
      {
        "id": "30-10-1",
        "date": "2026-11-01",
        "segment": "Referral",
        "visits": 590,
        "conversions": 35,
        "revenue": 247800
      },
      {
        "id": "30-5-0",
        "date": "2026-11-06",
        "segment": "Organic",
        "visits": 590,
        "conversions": 35,
        "revenue": 247800
      },
      {
        "id": "30-5-1",
        "date": "2026-11-06",
        "segment": "Referral",
        "visits": 660,
        "conversions": 40,
        "revenue": 277200
      },
      {
        "id": "30-0-0",
        "date": "2026-11-11",
        "segment": "Organic",
        "visits": 660,
        "conversions": 40,
        "revenue": 277200
      },
      {
        "id": "30-0-1",
        "date": "2026-11-11",
        "segment": "Referral",
        "visits": 730,
        "conversions": 44,
        "revenue": 306600
      }
    ],
    "90d": [
      {
        "id": "90-80-0",
        "date": "2026-08-23",
        "segment": "Organic",
        "visits": 570,
        "conversions": 34,
        "revenue": 239400
      },
      {
        "id": "90-80-1",
        "date": "2026-08-23",
        "segment": "Referral",
        "visits": 675,
        "conversions": 41,
        "revenue": 283500
      },
      {
        "id": "90-70-0",
        "date": "2026-09-02",
        "segment": "Organic",
        "visits": 780,
        "conversions": 47,
        "revenue": 327600
      },
      {
        "id": "90-70-1",
        "date": "2026-09-02",
        "segment": "Referral",
        "visits": 885,
        "conversions": 53,
        "revenue": 371700
      },
      {
        "id": "90-60-0",
        "date": "2026-09-12",
        "segment": "Organic",
        "visits": 990,
        "conversions": 59,
        "revenue": 415800
      },
      {
        "id": "90-60-1",
        "date": "2026-09-12",
        "segment": "Referral",
        "visits": 1095,
        "conversions": 66,
        "revenue": 459900
      },
      {
        "id": "90-50-0",
        "date": "2026-09-22",
        "segment": "Organic",
        "visits": 1200,
        "conversions": 72,
        "revenue": 504000
      },
      {
        "id": "90-50-1",
        "date": "2026-09-22",
        "segment": "Referral",
        "visits": 1305,
        "conversions": 78,
        "revenue": 548100
      },
      {
        "id": "90-40-0",
        "date": "2026-10-02",
        "segment": "Organic",
        "visits": 1410,
        "conversions": 85,
        "revenue": 592200
      },
      {
        "id": "90-40-1",
        "date": "2026-10-02",
        "segment": "Referral",
        "visits": 1515,
        "conversions": 91,
        "revenue": 636300
      },
      {
        "id": "90-30-0",
        "date": "2026-10-12",
        "segment": "Organic",
        "visits": 1620,
        "conversions": 97,
        "revenue": 680400
      },
      {
        "id": "90-30-1",
        "date": "2026-10-12",
        "segment": "Referral",
        "visits": 1725,
        "conversions": 104,
        "revenue": 724500
      },
      {
        "id": "90-20-0",
        "date": "2026-10-22",
        "segment": "Organic",
        "visits": 1830,
        "conversions": 110,
        "revenue": 768600
      },
      {
        "id": "90-20-1",
        "date": "2026-10-22",
        "segment": "Referral",
        "visits": 1935,
        "conversions": 116,
        "revenue": 812700
      },
      {
        "id": "90-10-0",
        "date": "2026-11-01",
        "segment": "Organic",
        "visits": 2040,
        "conversions": 122,
        "revenue": 856800
      },
      {
        "id": "90-10-1",
        "date": "2026-11-01",
        "segment": "Referral",
        "visits": 2145,
        "conversions": 129,
        "revenue": 900900
      },
      {
        "id": "90-0-0",
        "date": "2026-11-11",
        "segment": "Organic",
        "visits": 2250,
        "conversions": 135,
        "revenue": 945000
      },
      {
        "id": "90-0-1",
        "date": "2026-11-11",
        "segment": "Referral",
        "visits": 2355,
        "conversions": 141,
        "revenue": 989100
      }
    ]
  },
  "previous": {
    "7d": [
      {
        "id": "prev-7-6-0",
        "date": "2026-10-29",
        "segment": "Organic",
        "visits": 104,
        "conversions": 7,
        "revenue": 45339
      },
      {
        "id": "prev-7-6-1",
        "date": "2026-10-29",
        "segment": "Referral",
        "visits": 133,
        "conversions": 9,
        "revenue": 57834
      },
      {
        "id": "prev-7-5-0",
        "date": "2026-10-30",
        "segment": "Organic",
        "visits": 110,
        "conversions": 7,
        "revenue": 47838
      },
      {
        "id": "prev-7-5-1",
        "date": "2026-10-30",
        "segment": "Referral",
        "visits": 139,
        "conversions": 9,
        "revenue": 60333
      },
      {
        "id": "prev-7-4-0",
        "date": "2026-10-31",
        "segment": "Organic",
        "visits": 116,
        "conversions": 7,
        "revenue": 50337
      },
      {
        "id": "prev-7-4-1",
        "date": "2026-10-31",
        "segment": "Referral",
        "visits": 144,
        "conversions": 10,
        "revenue": 62832
      },
      {
        "id": "prev-7-3-0",
        "date": "2026-11-01",
        "segment": "Organic",
        "visits": 121,
        "conversions": 8,
        "revenue": 52836
      },
      {
        "id": "prev-7-3-1",
        "date": "2026-11-01",
        "segment": "Referral",
        "visits": 150,
        "conversions": 10,
        "revenue": 65331
      },
      {
        "id": "prev-7-2-0",
        "date": "2026-11-02",
        "segment": "Organic",
        "visits": 127,
        "conversions": 8,
        "revenue": 55335
      },
      {
        "id": "prev-7-2-1",
        "date": "2026-11-02",
        "segment": "Referral",
        "visits": 156,
        "conversions": 10,
        "revenue": 67830
      },
      {
        "id": "prev-7-1-0",
        "date": "2026-11-03",
        "segment": "Organic",
        "visits": 133,
        "conversions": 9,
        "revenue": 57834
      },
      {
        "id": "prev-7-1-1",
        "date": "2026-11-03",
        "segment": "Referral",
        "visits": 162,
        "conversions": 11,
        "revenue": 70329
      },
      {
        "id": "prev-7-0-0",
        "date": "2026-11-04",
        "segment": "Organic",
        "visits": 139,
        "conversions": 9,
        "revenue": 60333
      },
      {
        "id": "prev-7-0-1",
        "date": "2026-11-04",
        "segment": "Referral",
        "visits": 167,
        "conversions": 11,
        "revenue": 72828
      }
    ],
    "30d": [
      {
        "id": "prev-30-25-0",
        "date": "2026-09-17",
        "segment": "Organic",
        "visits": 254,
        "conversions": 17,
        "revenue": 110670
      },
      {
        "id": "prev-30-25-1",
        "date": "2026-09-17",
        "segment": "Referral",
        "visits": 312,
        "conversions": 21,
        "revenue": 135660
      },
      {
        "id": "prev-30-20-0",
        "date": "2026-09-22",
        "segment": "Organic",
        "visits": 312,
        "conversions": 21,
        "revenue": 135660
      },
      {
        "id": "prev-30-20-1",
        "date": "2026-09-22",
        "segment": "Referral",
        "visits": 369,
        "conversions": 24,
        "revenue": 160650
      },
      {
        "id": "prev-30-15-0",
        "date": "2026-09-27",
        "segment": "Organic",
        "visits": 369,
        "conversions": 24,
        "revenue": 160650
      },
      {
        "id": "prev-30-15-1",
        "date": "2026-09-27",
        "segment": "Referral",
        "visits": 426,
        "conversions": 28,
        "revenue": 185640
      },
      {
        "id": "prev-30-10-0",
        "date": "2026-10-02",
        "segment": "Organic",
        "visits": 426,
        "conversions": 28,
        "revenue": 185640
      },
      {
        "id": "prev-30-10-1",
        "date": "2026-10-02",
        "segment": "Referral",
        "visits": 484,
        "conversions": 32,
        "revenue": 210630
      },
      {
        "id": "prev-30-5-0",
        "date": "2026-10-07",
        "segment": "Organic",
        "visits": 484,
        "conversions": 32,
        "revenue": 210630
      },
      {
        "id": "prev-30-5-1",
        "date": "2026-10-07",
        "segment": "Referral",
        "visits": 541,
        "conversions": 36,
        "revenue": 235620
      },
      {
        "id": "prev-30-0-0",
        "date": "2026-10-12",
        "segment": "Organic",
        "visits": 541,
        "conversions": 36,
        "revenue": 235620
      },
      {
        "id": "prev-30-0-1",
        "date": "2026-10-12",
        "segment": "Referral",
        "visits": 599,
        "conversions": 40,
        "revenue": 260610
      }
    ],
    "90d": [
      {
        "id": "prev-90-80-0",
        "date": "2026-05-25",
        "segment": "Organic",
        "visits": 467,
        "conversions": 31,
        "revenue": 203490
      },
      {
        "id": "prev-90-80-1",
        "date": "2026-05-25",
        "segment": "Referral",
        "visits": 554,
        "conversions": 37,
        "revenue": 240975
      },
      {
        "id": "prev-90-70-0",
        "date": "2026-06-04",
        "segment": "Organic",
        "visits": 640,
        "conversions": 42,
        "revenue": 278460
      },
      {
        "id": "prev-90-70-1",
        "date": "2026-06-04",
        "segment": "Referral",
        "visits": 726,
        "conversions": 48,
        "revenue": 315945
      },
      {
        "id": "prev-90-60-0",
        "date": "2026-06-14",
        "segment": "Organic",
        "visits": 812,
        "conversions": 53,
        "revenue": 353430
      },
      {
        "id": "prev-90-60-1",
        "date": "2026-06-14",
        "segment": "Referral",
        "visits": 898,
        "conversions": 59,
        "revenue": 390915
      },
      {
        "id": "prev-90-50-0",
        "date": "2026-06-24",
        "segment": "Organic",
        "visits": 984,
        "conversions": 65,
        "revenue": 428400
      },
      {
        "id": "prev-90-50-1",
        "date": "2026-06-24",
        "segment": "Referral",
        "visits": 1070,
        "conversions": 70,
        "revenue": 465885
      },
      {
        "id": "prev-90-40-0",
        "date": "2026-07-04",
        "segment": "Organic",
        "visits": 1156,
        "conversions": 77,
        "revenue": 503370
      },
      {
        "id": "prev-90-40-1",
        "date": "2026-07-04",
        "segment": "Referral",
        "visits": 1242,
        "conversions": 82,
        "revenue": 540855
      },
      {
        "id": "prev-90-30-0",
        "date": "2026-07-14",
        "segment": "Organic",
        "visits": 1328,
        "conversions": 87,
        "revenue": 578340
      },
      {
        "id": "prev-90-30-1",
        "date": "2026-07-14",
        "segment": "Referral",
        "visits": 1415,
        "conversions": 94,
        "revenue": 615825
      },
      {
        "id": "prev-90-20-0",
        "date": "2026-07-24",
        "segment": "Organic",
        "visits": 1501,
        "conversions": 99,
        "revenue": 653310
      },
      {
        "id": "prev-90-20-1",
        "date": "2026-07-24",
        "segment": "Referral",
        "visits": 1587,
        "conversions": 104,
        "revenue": 690795
      },
      {
        "id": "prev-90-10-0",
        "date": "2026-08-03",
        "segment": "Organic",
        "visits": 1673,
        "conversions": 110,
        "revenue": 728280
      },
      {
        "id": "prev-90-10-1",
        "date": "2026-08-03",
        "segment": "Referral",
        "visits": 1759,
        "conversions": 116,
        "revenue": 765765
      },
      {
        "id": "prev-90-0-0",
        "date": "2026-08-13",
        "segment": "Organic",
        "visits": 1845,
        "conversions": 122,
        "revenue": 803250
      },
      {
        "id": "prev-90-0-1",
        "date": "2026-08-13",
        "segment": "Referral",
        "visits": 1931,
        "conversions": 127,
        "revenue": 840735
      }
    ]
  }
}

```

### analytics-report.schema.json

설치 위치: @components/nfunction/analytics-report/analytics-report.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "analytics-report sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "periods",
    "current",
    "previous"
  ],
  "properties": {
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
            "type": "string"
          },
          "label": {
            "type": "string"
          }
        }
      }
    },
    "current": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "7d",
        "30d",
        "90d"
      ],
      "properties": {
        "7d": {
          "type": "array",
          "items": {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "id",
              "date",
              "segment",
              "visits",
              "conversions",
              "revenue"
            ],
            "properties": {
              "id": {
                "type": "string"
              },
              "date": {
                "type": "string"
              },
              "segment": {
                "type": "string"
              },
              "visits": {
                "type": "number"
              },
              "conversions": {
                "type": "number"
              },
              "revenue": {
                "type": "number"
              }
            }
          }
        },
        "30d": {
          "type": "array",
          "items": {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "id",
              "date",
              "segment",
              "visits",
              "conversions",
              "revenue"
            ],
            "properties": {
              "id": {
                "type": "string"
              },
              "date": {
                "type": "string"
              },
              "segment": {
                "type": "string"
              },
              "visits": {
                "type": "number"
              },
              "conversions": {
                "type": "number"
              },
              "revenue": {
                "type": "number"
              }
            }
          }
        },
        "90d": {
          "type": "array",
          "items": {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "id",
              "date",
              "segment",
              "visits",
              "conversions",
              "revenue"
            ],
            "properties": {
              "id": {
                "type": "string"
              },
              "date": {
                "type": "string"
              },
              "segment": {
                "type": "string"
              },
              "visits": {
                "type": "number"
              },
              "conversions": {
                "type": "number"
              },
              "revenue": {
                "type": "number"
              }
            }
          }
        }
      }
    },
    "previous": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "7d",
        "30d",
        "90d"
      ],
      "properties": {
        "7d": {
          "type": "array",
          "items": {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "id",
              "date",
              "segment",
              "visits",
              "conversions",
              "revenue"
            ],
            "properties": {
              "id": {
                "type": "string"
              },
              "date": {
                "type": "string"
              },
              "segment": {
                "type": "string"
              },
              "visits": {
                "type": "number"
              },
              "conversions": {
                "type": "number"
              },
              "revenue": {
                "type": "number"
              }
            }
          }
        },
        "30d": {
          "type": "array",
          "items": {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "id",
              "date",
              "segment",
              "visits",
              "conversions",
              "revenue"
            ],
            "properties": {
              "id": {
                "type": "string"
              },
              "date": {
                "type": "string"
              },
              "segment": {
                "type": "string"
              },
              "visits": {
                "type": "number"
              },
              "conversions": {
                "type": "number"
              },
              "revenue": {
                "type": "number"
              }
            }
          }
        },
        "90d": {
          "type": "array",
          "items": {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "id",
              "date",
              "segment",
              "visits",
              "conversions",
              "revenue"
            ],
            "properties": {
              "id": {
                "type": "string"
              },
              "date": {
                "type": "string"
              },
              "segment": {
                "type": "string"
              },
              "visits": {
                "type": "number"
              },
              "conversions": {
                "type": "number"
              },
              "revenue": {
                "type": "number"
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
export type SaasAnalyticsRow = {
  id: string
  date: string
  segment: string
  visits: number
  conversions: number
  revenue: number
}

export type SaasAnalyticsQuery = {
  period: string
  metric: 'visits' | 'conversions' | 'revenue'
  segment: string
  compare: boolean
}

export type SaasAnalyticsReportProps = {
  rows: readonly SaasAnalyticsRow[]
  previousRows?: readonly SaasAnalyticsRow[]
  query: SaasAnalyticsQuery
  onQueryChange?: (query: SaasAnalyticsQuery) => void
  onRefresh?: () => Promise<void> | void
  periods?: readonly { id: string; label: string }[]
  loading?: boolean
  error?: string
  onRetry?: () => void
  title?: string
  className?: string
}
```

## 설치 파일

- @components/saas-ui-lab/analytics-report.tsx
- @components/saas-ui-lab/analytics-report.css
- @components/nfunction/analytics-report/Example.tsx
- @components/nfunction/analytics-report/analytics-report.samples.json
- @components/nfunction/analytics-report/analytics-report.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/analytics-report.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-analytics-report-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-analytics-report-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-analytics-report-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
