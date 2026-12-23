# NFunction — 공통 알림 · 성공·실패·재시도

항목 ID: example-notifications-0

Notifications 공통 알림의 대기열·닫기·재시도·되돌리기를 연결합니다. notifications 공통 알림

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add example-notifications-0
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-notifications-0.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

### NotificationActionsExample.tsx

설치 위치: @components/nfunction/example-notifications-0/NotificationActionsExample.tsx

```
"use client"

/** 공통 알림 · 성공·실패·재시도
 * NotificationActionsExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { useEffect, useId, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  NotificationToaster,
  toast,
} from "@/components/ui/notification-toaster"
import sampleData from "./notification-example.samples.json"
export default function NotificationActionsExample() {
  const alive = useRef(true)
  const id = useId(),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("")
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      toast.dismiss(id + "-success")
      toast.dismiss(id + "-error")
      toast.dismiss(id + "-save")
    }
  }, [id])
  async function save() {
    if (busy) return
    setBusy(true)
    toast.loading(sampleData.saving, { id: id + "-save", toasterId: id })
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 500))
      if (!alive.current) return
      setMessage(sampleData.saved)
      toast.success(sampleData.saved, { id: id + "-save", toasterId: id })
    } finally {
      if (alive.current) setBusy(false)
    }
  }
  return (
    <div className="grid min-w-0 gap-4 p-4">
      <p className="text-sm leading-6">
        공통 알림의 대기열·닫기·동작을 확인합니다. 실제 저장은 호스트 콜백으로
        연결하세요.
      </p>
      {
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() =>
              toast.success(sampleData.saved, {
                id: id + "-success",
                toasterId: id,
              })
            }
          >
            성공 알림
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.error(sampleData.failed, {
                id: id + "-error",
                toasterId: id,
                duration: Infinity,
                action: { label: "다시 시도", onClick: () => void save() },
              })
            }
          >
            실패와 재시도
          </Button>
        </div>
      }
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
      <NotificationToaster
        id={id}
        theme="system"
        duration={4000}
        containerAriaLabel="업무 알림"
      />
    </div>
  )
}

```

### notification-example.samples.json

설치 위치: @components/nfunction/example-notifications-0/notification-example.samples.json

```
{
  "saved": "저장했습니다.",
  "failed": "저장하지 못했습니다. 다시 시도해 주세요.",
  "saving": "저장 중입니다.",
  "deleted": "샘플 항목을 삭제했습니다.",
  "restored": "샘플 항목을 되돌렸습니다."
}

```

### notification-example.schema.json

설치 위치: @components/nfunction/example-notifications-0/notification-example.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "notification-example samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "saved",
    "failed",
    "saving",
    "deleted",
    "restored"
  ],
  "properties": {
    "saved": {
      "type": "string"
    },
    "failed": {
      "type": "string"
    },
    "saving": {
      "type": "string"
    },
    "deleted": {
      "type": "string"
    },
    "restored": {
      "type": "string"
    }
  }
}

```

## Props 및 사용 계약

```

```

## 원본 파일

- @components/nfunction/example-notifications-0/NotificationActionsExample.tsx
- @components/nfunction/example-notifications-0/notification-example.samples.json
- @components/nfunction/example-notifications-0/notification-example.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
