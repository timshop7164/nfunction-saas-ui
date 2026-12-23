# NFunction — 버튼 그룹 · 세로 확대·축소

ID: example-button-groups-1

Button Group 관련 동작의 경계와 간격을 한 번에 정리합니다. Button Group 조합 입력 버튼 범위 선택 검증 알림

## 설치

React·TypeScript·Tailwind v4 및 shadcn/Radix 초기화가 된 대상 프로젝트 폴더에서 실행하세요. 기존 파일은 덮어쓰기 전에 차이를 확인하세요.

```
npx shadcn@4.22.1 add https://timshop7164.github.io/nfunction-saas-ui/r/example-button-groups-1.json
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-button-groups-1.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 components.json의 별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### ZoomButtonsExample.tsx

설치 위치: @components/nfunction/example-button-groups-1/ZoomButtonsExample.tsx

```
"use client"

/** 버튼 그룹 · 세로 확대·축소
 * ZoomButtonsExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { useState } from "react"
import { Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
export default function ZoomButtonsExample() {
  const [zoom, setZoom] = useState(100)
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">{"확대·축소"}</h2>
      {
        <>
          <ButtonGroup
            orientation="vertical"
            aria-label="미리보기 확대·축소"
          >
            <Button
              type="button"
              variant="outline"
              disabled={zoom >= 150}
              aria-label="확대"
              onClick={() => setZoom(zoom + 25)}
            >
              <Plus aria-hidden="true" />
            </Button>
            <ButtonGroupText aria-live="polite">{zoom}%</ButtonGroupText>
            <Button
              type="button"
              variant="outline"
              disabled={zoom <= 50}
              aria-label="축소"
              onClick={() => setZoom(zoom - 25)}
            >
              <Minus aria-hidden="true" />
            </Button>
          </ButtonGroup>
          <p style={{ fontSize: "calc(var(--font-16) * " + zoom / 100 + ")" }}>
            작은 조합으로 만드는 작업 공간.
          </p>
        </>
      }
      <p className="text-sm text-muted-foreground">
        Tab으로 각 버튼에 이동합니다. 실제 데이터 변경은 호스트의 콜백에
        연결하세요.
      </p>
    </section>
  )
}

```

## Props 및 사용 계약

```

```

## 설치 파일

- @components/nfunction/example-button-groups-1/ZoomButtonsExample.tsx

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.1 (MIT).
