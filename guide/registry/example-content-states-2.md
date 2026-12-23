# NFunction — 빈 화면·로딩·오류 · 오류·재시도

항목 ID: example-content-states-2

Content States 데이터 화면의 비어 있음·대기·실패를 공통으로 표현합니다. content-states 빈 화면·로딩·오류

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add example-content-states-2
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-content-states-2.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

### RetryableContentExample.tsx

설치 위치: @components/nfunction/example-content-states-2/RetryableContentExample.tsx

```
"use client"

/** 빈 화면·로딩·오류 · 오류·재시도
 * RetryableContentExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ContentState } from "@/components/ui/content-state"
import sampleData from "./content-state-example.samples.json"
export default function RetryableContentExample() {
  const [done, setDone] = useState(false),
    [busy, setBusy] = useState(false),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )
  function retry() {
    if (busy) return
    setBusy(true)
    timer.current = setTimeout(() => {
      setBusy(false)
      setDone(true)
    }, 350)
  }
  const item = sampleData.states[2]
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      {done ? (
        <>
          <p
            role="status"
            className="text-sm"
          >
            {sampleData.complete}
          </p>
          <Button
            variant="outline"
            onClick={() => setDone(false)}
          >
            다시 확인
          </Button>
        </>
      ) : (
        <ContentState
          state={item.state as "empty" | "loading" | "error"}
          title={item.title}
          description={item.description}
          actionLabel={undefined}
          onAction={retry}
          busy={busy}
        />
      )}
    </div>
  )
}

```

### content-state-example.samples.json

설치 위치: @components/nfunction/example-content-states-2/content-state-example.samples.json

```
{
  "states": [
    {
      "state": "empty",
      "title": "아직 등록한 항목이 없습니다.",
      "description": "첫 항목을 만들어 업무를 시작하세요."
    },
    {
      "state": "loading",
      "title": "자료를 불러오는 중입니다.",
      "description": "잠시 기다려 주세요."
    },
    {
      "state": "error",
      "title": "자료를 불러오지 못했습니다.",
      "description": "이전 입력을 유지하고 다시 시도할 수 있습니다."
    }
  ],
  "complete": "샘플 동작을 완료했습니다. 실제 데이터는 호스트 콜백으로 연결하세요."
}

```

### content-state-example.schema.json

설치 위치: @components/nfunction/example-content-states-2/content-state-example.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "content-state-example samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "states",
    "complete"
  ],
  "properties": {
    "states": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "state",
          "title",
          "description"
        ],
        "properties": {
          "state": {
            "type": "string"
          },
          "title": {
            "type": "string"
          },
          "description": {
            "type": "string"
          }
        }
      }
    },
    "complete": {
      "type": "string"
    }
  }
}

```

## Props 및 사용 계약

```

```

## 원본 파일

- @components/nfunction/example-content-states-2/RetryableContentExample.tsx
- @components/nfunction/example-content-states-2/content-state-example.samples.json
- @components/nfunction/example-content-states-2/content-state-example.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
