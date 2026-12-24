# NFunction — 서버 모니터링

ID: server-monitor

서버 상태와 CPU·메모리·디스크·추이를 확인합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add server-monitor
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/server-monitor.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/server-monitor/Example.tsx

```
"use client"

import sampleData from "./server-monitor.samples.json"

import { useState } from 'react'
import { SaasServerMonitor, type SaasServer } from '@/components/saas-ui-lab/server-monitor'

export default function ServerExample() {
  const [servers,setServers]=useState<SaasServer[]>(structuredClone(sampleData.servers) as SaasServer[])
  return <SaasServerMonitor title={"서버 모니터링"} servers={servers} onRefresh={async()=>{
    // Replace with an authorized monitoring API. No server commands run here.
    setServers(previous=>previous.map(server=>({...server,updatedAt:new Date().toISOString()})))
  }}/>
}

```

### server-monitor.samples.json

설치 위치: @components/nfunction/server-monitor/server-monitor.samples.json

```
{
  "servers": [
    {
      "id": "srv-api-01",
      "name": "API production",
      "region": "ap-northeast-2",
      "status": "online",
      "cpu": 35,
      "memory": 62,
      "disk": 43,
      "updatedAt": "2026-11-11T09:00:00Z",
      "series": [
        {
          "time": "09:00",
          "cpu": 25,
          "memory": 57
        },
        {
          "time": "09:02",
          "cpu": 26.4,
          "memory": 57.7
        },
        {
          "time": "09:04",
          "cpu": 27.8,
          "memory": 58.4
        },
        {
          "time": "09:06",
          "cpu": 29.2,
          "memory": 59.1
        },
        {
          "time": "09:08",
          "cpu": 30.6,
          "memory": 59.8
        },
        {
          "time": "09:10",
          "cpu": 32,
          "memory": 60.5
        },
        {
          "time": "09:12",
          "cpu": 33.4,
          "memory": 61.2
        },
        {
          "time": "09:14",
          "cpu": 34.8,
          "memory": 61.9
        }
      ]
    },
    {
      "id": "srv-worker-01",
      "name": "Background worker",
      "region": "ap-northeast-2",
      "status": "degraded",
      "cpu": 94,
      "memory": 88,
      "disk": 91,
      "updatedAt": "2026-11-11T09:00:00Z",
      "series": [
        {
          "time": "09:00",
          "cpu": 70,
          "memory": 70
        },
        {
          "time": "09:02",
          "cpu": 73.4,
          "memory": 72.5
        },
        {
          "time": "09:04",
          "cpu": 76.8,
          "memory": 75
        },
        {
          "time": "09:06",
          "cpu": 80.2,
          "memory": 77.5
        },
        {
          "time": "09:08",
          "cpu": 83.6,
          "memory": 80
        },
        {
          "time": "09:10",
          "cpu": 87,
          "memory": 82.5
        },
        {
          "time": "09:12",
          "cpu": 90.4,
          "memory": 85
        },
        {
          "time": "09:14",
          "cpu": 93.8,
          "memory": 87.5
        }
      ]
    },
    {
      "id": "srv-backup-01",
      "name": "Backup replica",
      "region": "ap-northeast-1",
      "status": "offline",
      "cpu": null,
      "memory": null,
      "disk": null,
      "updatedAt": "2026-11-11T08:42:00Z",
      "series": []
    }
  ]
}

```

### server-monitor.schema.json

설치 위치: @components/nfunction/server-monitor/server-monitor.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "server-monitor sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "servers"
  ],
  "properties": {
    "servers": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "region",
          "status",
          "cpu",
          "memory",
          "disk",
          "updatedAt",
          "series"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "region": {
            "type": "string"
          },
          "status": {
            "type": "string",
            "enum": [
              "online",
              "degraded",
              "offline"
            ]
          },
          "cpu": {
            "type": [
              "number",
              "null"
            ]
          },
          "memory": {
            "type": [
              "number",
              "null"
            ]
          },
          "disk": {
            "type": [
              "number",
              "null"
            ]
          },
          "updatedAt": {
            "type": "string"
          },
          "series": {
            "type": "array",
            "items": {
              "type": "object",
              "additionalProperties": false,
              "required": [
                "time",
                "cpu",
                "memory"
              ],
              "properties": {
                "time": {
                  "type": "string"
                },
                "cpu": {
                  "type": "number"
                },
                "memory": {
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
export type SaasServer = {
  id: string
  name: string
  region: string
  status: 'online' | 'degraded' | 'offline'
  cpu: number | null
  memory: number | null
  disk: number | null
  updatedAt: string
  series: readonly { time: string; cpu: number; memory: number }[]
}

export type SaasServerMonitorProps = {
  servers: readonly SaasServer[]
  onRefresh?: () => Promise<void> | void
  refreshIntervalMs?: number
  loading?: boolean
  error?: string
  onRetry?: () => void
  title?: string
  className?: string
}
```

## 설치 파일

- @components/saas-ui-lab/server-monitor.tsx
- @components/saas-ui-lab/server-monitor.css
- @components/nfunction/server-monitor/Example.tsx
- @components/nfunction/server-monitor/server-monitor.samples.json
- @components/nfunction/server-monitor/server-monitor.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/server-monitor.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-server-monitor-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-server-monitor-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-server-monitor-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
