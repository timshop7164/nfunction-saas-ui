# NFunction — 로그 뷰어

ID: log-viewer

로그 검색·등급 필터·일시 정지·상세·CSV를 제공합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add log-viewer
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/log-viewer.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/log-viewer/Example.tsx

```
"use client"

import sampleData from "./log-viewer.samples.json"

import { useState } from 'react'
import { SaasLogViewer, type SaasLogEntry } from '@/components/saas-ui-lab/log-viewer'

export default function LogsExample() {
  const [entries,setEntries]=useState<SaasLogEntry[]>(structuredClone(sampleData.entries) as SaasLogEntry[])
  return <SaasLogViewer title={"로그 뷰어"} entries={entries} onRefresh={async()=>{
    // Demo only. Connect polling OR a host-managed stream, and mask secrets on the server.
    setEntries(previous=>[...previous,{id:crypto.randomUUID(),time:new Date().toISOString(),level:'info',service:'api',message:'Preview refresh completed'}].slice(-1000) as SaasLogEntry[])
  }}/>
}

```

### log-viewer.samples.json

설치 위치: @components/nfunction/log-viewer/log-viewer.samples.json

```
{
  "entries": [
    {
      "id": "log-1",
      "time": "2026-11-11 09:00:00",
      "level": "info",
      "service": "api",
      "message": "Request completed successfully",
      "details": "request_id=preview-1\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-2",
      "time": "2026-11-11 09:00:30",
      "level": "debug",
      "service": "worker",
      "message": "Cache lookup completed",
      "details": "request_id=preview-2\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-3",
      "time": "2026-11-11 09:01:00",
      "level": "info",
      "service": "database",
      "message": "Background task accepted",
      "details": "request_id=preview-3\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-4",
      "time": "2026-11-11 09:01:30",
      "level": "warn",
      "service": "api",
      "message": "Queue latency above threshold",
      "details": "request_id=preview-4\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-5",
      "time": "2026-11-11 09:02:00",
      "level": "info",
      "service": "worker",
      "message": "Health probe completed",
      "details": "request_id=preview-5\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-6",
      "time": "2026-11-11 09:02:30",
      "level": "error",
      "service": "database",
      "message": "Upstream request timed out",
      "details": "request_id=preview-6\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-7",
      "time": "2026-11-11 09:03:00",
      "level": "info",
      "service": "api",
      "message": "Connection pool checked",
      "details": "request_id=preview-7\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-8",
      "time": "2026-11-11 09:03:30",
      "level": "info",
      "service": "worker",
      "message": "Preview text: <script>alert(1)</script>",
      "details": "request_id=preview-8\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-9",
      "time": "2026-11-11 09:04:00",
      "level": "info",
      "service": "database",
      "message": "Request completed successfully",
      "details": "request_id=preview-9\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-10",
      "time": "2026-11-11 09:04:30",
      "level": "debug",
      "service": "api",
      "message": "Cache lookup completed",
      "details": "request_id=preview-10\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-11",
      "time": "2026-11-11 09:05:00",
      "level": "info",
      "service": "worker",
      "message": "Background task accepted",
      "details": "request_id=preview-11\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-12",
      "time": "2026-11-11 09:05:30",
      "level": "warn",
      "service": "database",
      "message": "Queue latency above threshold",
      "details": "request_id=preview-12\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-13",
      "time": "2026-11-11 09:06:00",
      "level": "info",
      "service": "api",
      "message": "Health probe completed",
      "details": "request_id=preview-13\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-14",
      "time": "2026-11-11 09:06:30",
      "level": "error",
      "service": "worker",
      "message": "Upstream request timed out",
      "details": "request_id=preview-14\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-15",
      "time": "2026-11-11 09:07:00",
      "level": "info",
      "service": "database",
      "message": "Connection pool checked",
      "details": "request_id=preview-15\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-16",
      "time": "2026-11-11 09:07:30",
      "level": "info",
      "service": "api",
      "message": "Preview text: <script>alert(1)</script>",
      "details": "request_id=preview-16\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-17",
      "time": "2026-11-11 09:08:00",
      "level": "info",
      "service": "worker",
      "message": "Request completed successfully",
      "details": "request_id=preview-17\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-18",
      "time": "2026-11-11 09:08:30",
      "level": "debug",
      "service": "database",
      "message": "Cache lookup completed",
      "details": "request_id=preview-18\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-19",
      "time": "2026-11-11 09:09:00",
      "level": "info",
      "service": "api",
      "message": "Background task accepted",
      "details": "request_id=preview-19\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-20",
      "time": "2026-11-11 09:09:30",
      "level": "warn",
      "service": "worker",
      "message": "Queue latency above threshold",
      "details": "request_id=preview-20\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-21",
      "time": "2026-11-11 09:10:00",
      "level": "info",
      "service": "database",
      "message": "Health probe completed",
      "details": "request_id=preview-21\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-22",
      "time": "2026-11-11 09:10:30",
      "level": "error",
      "service": "api",
      "message": "Upstream request timed out",
      "details": "request_id=preview-22\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-23",
      "time": "2026-11-11 09:11:00",
      "level": "info",
      "service": "worker",
      "message": "Connection pool checked",
      "details": "request_id=preview-23\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-24",
      "time": "2026-11-11 09:11:30",
      "level": "info",
      "service": "database",
      "message": "Preview text: <script>alert(1)</script>",
      "details": "request_id=preview-24\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-25",
      "time": "2026-11-11 09:12:00",
      "level": "info",
      "service": "api",
      "message": "Request completed successfully",
      "details": "request_id=preview-25\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-26",
      "time": "2026-11-11 09:12:30",
      "level": "debug",
      "service": "worker",
      "message": "Cache lookup completed",
      "details": "request_id=preview-26\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-27",
      "time": "2026-11-11 09:13:00",
      "level": "info",
      "service": "database",
      "message": "Background task accepted",
      "details": "request_id=preview-27\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-28",
      "time": "2026-11-11 09:13:30",
      "level": "warn",
      "service": "api",
      "message": "Queue latency above threshold",
      "details": "request_id=preview-28\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-29",
      "time": "2026-11-11 09:14:00",
      "level": "info",
      "service": "worker",
      "message": "Health probe completed",
      "details": "request_id=preview-29\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-30",
      "time": "2026-11-11 09:14:30",
      "level": "error",
      "service": "database",
      "message": "Upstream request timed out",
      "details": "request_id=preview-30\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-31",
      "time": "2026-11-11 09:15:00",
      "level": "info",
      "service": "api",
      "message": "Connection pool checked",
      "details": "request_id=preview-31\nregion=ap-northeast-2\nsource=sample-data"
    },
    {
      "id": "log-32",
      "time": "2026-11-11 09:15:30",
      "level": "info",
      "service": "worker",
      "message": "Preview text: <script>alert(1)</script>",
      "details": "request_id=preview-32\nregion=ap-northeast-2\nsource=sample-data"
    }
  ]
}

```

### log-viewer.schema.json

설치 위치: @components/nfunction/log-viewer/log-viewer.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "log-viewer sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "entries"
  ],
  "properties": {
    "entries": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "time",
          "level",
          "service",
          "message",
          "details"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "time": {
            "type": "string"
          },
          "level": {
            "type": "string",
            "enum": [
              "debug",
              "info",
              "warn",
              "error"
            ]
          },
          "service": {
            "type": "string"
          },
          "message": {
            "type": "string"
          },
          "details": {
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
export type SaasLogEntry = {
  id: string
  time: string
  level: 'debug' | 'info' | 'warn' | 'error'
  service: string
  message: string
  details?: string
}

export type SaasLogViewerProps = {
  entries: readonly SaasLogEntry[]
  onRefresh?: () => Promise<void> | void
  onPauseChange?: (paused: boolean) => void
  refreshIntervalMs?: number
  maxEntries?: number
  loading?: boolean
  error?: string
  onRetry?: () => void
  title?: string
  className?: string
}
```

## 설치 파일

- @components/saas-ui-lab/log-viewer.tsx
- @components/saas-ui-lab/log-viewer.css
- @components/nfunction/log-viewer/Example.tsx
- @components/nfunction/log-viewer/log-viewer.samples.json
- @components/nfunction/log-viewer/log-viewer.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/log-viewer.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-log-viewer-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-log-viewer-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-log-viewer-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
