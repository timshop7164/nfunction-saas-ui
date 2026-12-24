# NFunction — 슬라이더 · 범위 선택

ID: example-sliders-1

Slider 값과 범위를 키보드와 포인터로 조절합니다. Slider 조합 입력 버튼 범위 선택 검증 알림

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-sliders-1
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-sliders-1.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### BudgetRangeSliderExample.tsx

설치 위치: @components/nfunction/example-sliders-1/BudgetRangeSliderExample.tsx

```
"use client"

/** 슬라이더 · 범위 선택
 * BudgetRangeSliderExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { useId, useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
export default function BudgetRangeSliderExample() {
  const id = useId()
  const [value, setValue] = useState([20, 80])
  const [disabled, setDisabled] = useState(false),
    [committed, setCommitted] = useState("")
  const title = "예산 범위"
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2
        id={id}
        className="text-lg font-semibold"
      >
        {title}
      </h2>
      <Slider
        value={value}
        min={0}
        max={100}
        step={5}
        minStepsBetweenThumbs={1}
        orientation={"horizontal"}
        disabled={disabled}
        aria-labelledby={id}
        thumbLabels={["최소 예산", "최대 예산"]}
        onValueChange={setValue}
        onValueCommit={(next) => setCommitted(next.join(" ~ "))}
      />
      <output aria-live="polite">
        {value.join(" ~ ")}
        {"만원"}
      </output>
      <Button
        type="button"
        variant="outline"
        aria-pressed={disabled}
        onClick={() => setDisabled(!disabled)}
      >
        {disabled ? "조작 허용" : "조작 잠금"}
      </Button>
      <p className="text-sm text-muted-foreground">
        방향키로 조절하고 Home/End로 최솟값·최댓값으로 이동합니다. 범위 손잡이는
        서로 교차하지 않습니다.
      </p>
      <p role="status">
        {committed ? "확정한 값: " + committed : "값을 조절해 보세요."}
      </p>
    </section>
  )
}

```

## Props 및 사용 계약

```

```

## 설치 파일

- @components/nfunction/example-sliders-1/BudgetRangeSliderExample.tsx

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-sliders-1.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-sliders-1-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-sliders-1-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-sliders-1-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
