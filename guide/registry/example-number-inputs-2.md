# NFunction — 숫자·금액 입력 · 소수·지역 형식

ID: example-number-inputs-2

Number & Currency 표시 문자열과 실제 숫자를 나누고 범위·소수 자릿수를 검증합니다. number-inputs 숫자·금액 입력

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-number-inputs-2
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-number-inputs-2.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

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

## 설치 파일

- @components/nfunction/example-number-inputs-2/LocalizedDecimalInputExample.tsx
- @components/nfunction/example-number-inputs-2/number-input-example.samples.json
- @components/nfunction/example-number-inputs-2/number-input-example.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-number-inputs-2.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-number-inputs-2-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-number-inputs-2-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-number-inputs-2-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
