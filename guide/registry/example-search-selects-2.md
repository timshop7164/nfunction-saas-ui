# NFunction — 검색·다중 선택 · 비동기 검색·재시도

ID: example-search-selects-2

Search Select 검색·단일/다중 선택과 호스트의 비동기 검색을 연결합니다. search-selects 검색·다중 선택

## 설치

React·TypeScript·Tailwind v4 및 shadcn/Radix 초기화가 된 대상 프로젝트 폴더에서 실행하세요. 기존 파일은 덮어쓰기 전에 차이를 확인하세요.

```
npx shadcn@4.22.1 add https://timshop7164.github.io/nfunction-saas-ui/r/example-search-selects-2.json
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-search-selects-2.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 components.json의 별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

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

## 설치 파일

- @components/nfunction/example-search-selects-2/AsyncSearchSelectExample.tsx
- @components/nfunction/example-search-selects-2/search-select-example.samples.json
- @components/nfunction/example-search-selects-2/search-select-example.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.1 (MIT).
