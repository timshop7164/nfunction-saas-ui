# NFunction — 버튼 그룹 · 분할 저장 메뉴

항목 ID: example-button-groups-2

Button Group 관련 동작의 경계와 간격을 한 번에 정리합니다. Button Group 조합 입력 버튼 범위 선택 검증 알림

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add example-button-groups-2
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-button-groups-2.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

### SplitSaveButtonExample.tsx

설치 위치: @components/nfunction/example-button-groups-2/SplitSaveButtonExample.tsx

```
"use client"

/** 버튼 그룹 · 분할 저장 메뉴
 * SplitSaveButtonExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
export default function SplitSaveButtonExample() {
  const [message, setMessage] = useState("")
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">{"저장 동작"}</h2>
      {
        <>
          <ButtonGroup aria-label="문서 저장">
            <Button
              type="button"
              variant="outline"
              onClick={() => setMessage("초안을 화면 메모리에 저장했습니다.")}
            >
              초안 저장
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="다른 저장 동작"
                >
                  <ChevronDown aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                collisionPadding={16}
              >
                <DropdownMenuItem
                  onSelect={() =>
                    setMessage("사본을 화면 메모리에 저장했습니다.")
                  }
                >
                  사본 저장
                </DropdownMenuItem>
                <DropdownMenuItem disabled>서버에 게시</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </ButtonGroup>
          <p role="status">{message || "저장 방법을 선택하세요."}</p>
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

## 원본 파일

- @components/nfunction/example-button-groups-2/SplitSaveButtonExample.tsx

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
