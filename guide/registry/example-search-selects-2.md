# NFunction — 검색·다중 선택 · 비동기 검색·재시도

항목 ID: example-search-selects-2

Search Select 검색·단일/다중 선택과 호스트의 비동기 검색을 연결합니다. search-selects 검색·다중 선택

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add example-search-selects-2
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-search-selects-2.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

### AsyncSearchSelectExample.tsx

설치 위치: @components/nfunction/example-search-selects-2/AsyncSearchSelectExample.tsx

```
"use client"

/** 검색·다중 선택 · 비동기 검색·재시도
 * AsyncSearchSelectExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { useCallback, useId, useState } from "react"
import { SearchSelect, type SearchOption } from "@/components/ui/search-select"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import sampleData from "./search-select-example.samples.json"
export default function AsyncSearchSelectExample() {
  const id = useId(),
    [value, setValue] = useState<string | null>(null)
  const [fail, setFail] = useState(false)
  const loadOptions = useCallback(
    async (query: string, signal: AbortSignal): Promise<SearchOption[]> => {
      // Replace this memory demo with the host's authenticated API; forward signal to fetch.
      await new Promise<void>((resolve, reject) => {
        if (signal.aborted) {
          reject(new DOMException("Aborted", "AbortError"))
          return
        }
        const timer = window.setTimeout(() => {
          signal.removeEventListener("abort", abort)
          resolve()
        }, 250)
        function abort() {
          window.clearTimeout(timer)
          reject(new DOMException("Aborted", "AbortError"))
        }
        signal.addEventListener("abort", abort, { once: true })
      })
      if (fail) throw Error("Sample search failure")
      return sampleData.options.filter((option) =>
        option.label.includes(query.trim()),
      )
    },
    [fail],
  )
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      {
        <Button
          variant="outline"
          aria-pressed={fail}
          onClick={() => setFail((current) => !current)}
        >
          {fail ? "실패 재현 끄기" : "검색 실패 재현"}
        </Button>
      }
      <Field>
        <FieldLabel htmlFor={id}>{"담당자"}</FieldLabel>
        {
          <SearchSelect
            id={id}
            label="담당자"
            value={value}
            onValueChange={setValue}
            options={sampleData.options}
            loadOptions={loadOptions}
            aria-describedby={id + "-hint"}
          />
        }
        <FieldDescription id={id + "-hint"}>
          {
            "외부 API 대신 메모리에서 검색합니다. 새 검색은 이전 요청을 취소합니다."
          }
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        선택 값: {value ?? "없음"}
      </p>
    </div>
  )
}

```

### search-select-example.samples.json

설치 위치: @components/nfunction/example-search-selects-2/search-select-example.samples.json

```
{
  "options": [
    {
      "value": "jiwoo",
      "label": "김지우",
      "disabled": false
    },
    {
      "value": "harin",
      "label": "서하린",
      "disabled": false
    },
    {
      "value": "minseo",
      "label": "이민서",
      "disabled": false
    },
    {
      "value": "inactive",
      "label": "비활성 담당자",
      "disabled": true
    }
  ]
}

```

### search-select-example.schema.json

설치 위치: @components/nfunction/example-search-selects-2/search-select-example.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "search-select-example samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "options"
  ],
  "properties": {
    "options": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "value",
          "label",
          "disabled"
        ],
        "properties": {
          "value": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "disabled": {
            "type": "boolean"
          }
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```

```

## 원본 파일

- @components/nfunction/example-search-selects-2/AsyncSearchSelectExample.tsx
- @components/nfunction/example-search-selects-2/search-select-example.samples.json
- @components/nfunction/example-search-selects-2/search-select-example.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
