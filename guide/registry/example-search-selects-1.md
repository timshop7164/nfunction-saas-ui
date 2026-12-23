# NFunction — 검색·다중 선택 · 다중 선택

ID: example-search-selects-1

Search Select 검색·단일/다중 선택과 호스트의 비동기 검색을 연결합니다. search-selects 검색·다중 선택

## 설치

React·TypeScript·Tailwind v4 및 shadcn/Radix 초기화가 된 대상 프로젝트 폴더에서 실행하세요. 기존 파일은 덮어쓰기 전에 차이를 확인하세요.

```
npx shadcn@4.22.1 add https://timshop7164.github.io/nfunction-saas-ui/r/example-search-selects-1.json
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-search-selects-1.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 components.json의 별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### MultiSearchSelectExample.tsx

설치 위치: @components/nfunction/example-search-selects-1/MultiSearchSelectExample.tsx

```
"use client"

/** 검색·다중 선택 · 다중 선택
 * MultiSearchSelectExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { useId, useState } from "react"
import { SearchSelect } from "@/components/ui/search-select"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import sampleData from "./search-select-example.samples.json"
export default function MultiSearchSelectExample() {
  const id = useId(),
    [values, setValues] = useState<string[]>([])
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      <Field>
        <FieldLabel htmlFor={id}>{"참여 담당자"}</FieldLabel>
        {
          <SearchSelect
            id={id}
            label="참여 담당자"
            multiple
            value={values}
            onValueChange={setValues}
            options={sampleData.options}
            aria-describedby={id + "-hint"}
          />
        }
        <FieldDescription id={id + "-hint"}>
          {
            "검색 후 방향키와 Enter로 선택합니다. Escape로 닫으면 초점이 돌아옵니다."
          }
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        선택 값: {values.join(", ") || "없음"}
      </p>
    </div>
  )
}

```

### search-select-example.samples.json

설치 위치: @components/nfunction/example-search-selects-1/search-select-example.samples.json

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

설치 위치: @components/nfunction/example-search-selects-1/search-select-example.schema.json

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

- @components/nfunction/example-search-selects-1/MultiSearchSelectExample.tsx
- @components/nfunction/example-search-selects-1/search-select-example.samples.json
- @components/nfunction/example-search-selects-1/search-select-example.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.1 (MIT).
