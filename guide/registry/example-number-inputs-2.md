# NFunction — 숫자·금액 입력 · 소수·지역 형식

항목 ID: example-number-inputs-2

Number & Currency 표시 문자열과 실제 숫자를 나누고 범위·소수 자릿수를 검증합니다. number-inputs 숫자·금액 입력

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add example-number-inputs-2
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-number-inputs-2.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

### LocalizedDecimalInputExample.tsx

설치 위치: @components/nfunction/example-number-inputs-2/LocalizedDecimalInputExample.tsx

```
"use client"

/** 숫자·금액 입력 · 소수·지역 형식
 * LocalizedDecimalInputExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { useId, useState } from "react"
import { NumberInput } from "@/components/ui/number-input"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import sampleData from "./number-input-example.samples.json"
export default function LocalizedDecimalInputExample() {
  const id = useId(),
    sample = sampleData.values[2]
  const [value, setValue] = useState<number | null>(sample.value),
    [message, setMessage] = useState("")
  return (
    <form
      className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setMessage("전달 값: " + data.get("amount"))
      }}
    >
      <Field>
        <FieldLabel htmlFor={id}>{sample.label}</FieldLabel>
        {
          <NumberInput
            id={id}
            name="amount"
            value={value}
            onValueChange={setValue}
            locale={"de-DE"}
            decimals={2}
            min={0}
            max={10000}
            step={0.25}
            required
            aria-describedby={id + "-hint"}
          />
        }
        <FieldDescription id={id + "-hint"}>
          {sample.description}
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        실제 숫자 값: {value === null ? "없음" : String(value)}
      </p>
      <Button
        type="submit"
        className="justify-self-start"
      >
        값 확인
      </Button>
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
    </form>
  )
}

```

### number-input-example.samples.json

설치 위치: @components/nfunction/example-number-inputs-2/number-input-example.samples.json

```
{
  "values": [
    {
      "value": 12,
      "label": "수량",
      "description": "0~100 사이 정수입니다. 방향키 위·아래로도 조절할 수 있습니다."
    },
    {
      "value": 24860000,
      "label": "예산 금액",
      "description": "원화로 표시하고 저장에는 쉼표 없는 숫자를 전달합니다."
    },
    {
      "value": 1234.5,
      "label": "독일식 숫자",
      "description": "예: 1.234,50 · 소수점 두 자리, 0~10,000 범위입니다."
    }
  ]
}

```

### number-input-example.schema.json

설치 위치: @components/nfunction/example-number-inputs-2/number-input-example.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "number-input-example samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "values"
  ],
  "properties": {
    "values": {
      "type": "array",
      "items": {
        "anyOf": [
          {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "value",
              "label",
              "description"
            ],
            "properties": {
              "value": {
                "type": "integer"
              },
              "label": {
                "type": "string"
              },
              "description": {
                "type": "string"
              }
            }
          },
          {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "value",
              "label",
              "description"
            ],
            "properties": {
              "value": {
                "type": "number"
              },
              "label": {
                "type": "string"
              },
              "description": {
                "type": "string"
              }
            }
          }
        ]
      }
    }
  }
}

```

## Props 및 사용 계약

```

```

## 원본 파일

- @components/nfunction/example-number-inputs-2/LocalizedDecimalInputExample.tsx
- @components/nfunction/example-number-inputs-2/number-input-example.samples.json
- @components/nfunction/example-number-inputs-2/number-input-example.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
