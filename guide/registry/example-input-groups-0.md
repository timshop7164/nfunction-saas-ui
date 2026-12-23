# NFunction — 입력 그룹 · 검색과 지우기

항목 ID: example-input-groups-0

Input Group 아이콘·버튼·도움말을 하나의 입력으로 조합합니다. Input Group 조합 입력 버튼 범위 선택 검증 알림

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add example-input-groups-0
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-input-groups-0.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

### SearchInputGroupExample.tsx

설치 위치: @components/nfunction/example-input-groups-0/SearchInputGroupExample.tsx

```
"use client"

/** 입력 그룹 · 검색과 지우기
 * SearchInputGroupExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import sampleData from "./input-group-example.samples.json"
import { useId, useState } from "react"
import { Search, X } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
export default function SearchInputGroupExample() {
  const id = useId()
  const [value, setValue] = useState(""),
    [visible, setVisible] = useState(false)
  const projects = structuredClone(sampleData.projects)
  const results = projects.filter((name) => name.includes(value.trim()))
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <Field>
        <FieldLabel htmlFor={id}>{"프로젝트 검색"}</FieldLabel>
        <InputGroup
          aria-label={"프로젝트 검색"}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setVisible(false)
          }}
        >
          {
            <InputGroupInput
              id={id}
              value={value}
              type={"text"}
              autoComplete="off"
              aria-describedby={id + "-hint"}
              onChange={(event) => setValue(event.target.value)}
              placeholder={"프로젝트 이름"}
            />
          }
          {
            <InputGroupAddon>
              <Search aria-hidden="true" />
            </InputGroupAddon>
          }
          <InputGroupAddon align={"inline-end"}>
            {
              <InputGroupButton
                disabled={!value}
                aria-label="검색어 지우기"
                onClick={() => {
                  setValue("")
                  document.getElementById(id)?.focus()
                }}
              >
                <X aria-hidden="true" />
              </InputGroupButton>
            }
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription id={id + "-hint"}>
          {
            "샘플 프로젝트만 검색합니다. 실제 검색은 사용하는 서비스에 연결하세요."
          }
        </FieldDescription>
      </Field>
      {
        <>
          <p role="status">{results.length}개 결과</p>
          <ul className="grid gap-2">
            {results.map((name) => (
              <li
                key={name}
                className="rounded-lg border p-3"
              >
                {name}
              </li>
            ))}
          </ul>
        </>
      }
    </section>
  )
}

```

### input-group-example.samples.json

설치 위치: @components/nfunction/example-input-groups-0/input-group-example.samples.json

```
{
  "projects": [
    "고객 대시보드",
    "브랜드 가이드",
    "모바일 앱"
  ]
}

```

### input-group-example.schema.json

설치 위치: @components/nfunction/example-input-groups-0/input-group-example.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "input-group-example preview samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "projects"
  ],
  "properties": {
    "projects": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}

```

## Props 및 사용 계약

```

```

## 원본 파일

- @components/nfunction/example-input-groups-0/SearchInputGroupExample.tsx
- @components/nfunction/example-input-groups-0/input-group-example.samples.json
- @components/nfunction/example-input-groups-0/input-group-example.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
