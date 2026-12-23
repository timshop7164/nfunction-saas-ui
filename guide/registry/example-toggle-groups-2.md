# NFunction — 토글 그룹 · 세로·비활성

항목 ID: example-toggle-groups-2

Toggle Group 단일·다중 선택 상태를 명확하게 표현합니다. Toggle Group 조합 입력 버튼 범위 선택 검증 알림

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add example-toggle-groups-2
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-toggle-groups-2.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

### DisabledVerticalTogglesExample.tsx

설치 위치: @components/nfunction/example-toggle-groups-2/DisabledVerticalTogglesExample.tsx

```
"use client"

/** 토글 그룹 · 세로·비활성
 * DisabledVerticalTogglesExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { useState } from "react"
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
export default function DisabledVerticalTogglesExample() {
  const [align, setAlign] = useState("left"),
    [format, setFormat] = useState<string[]>([])
  const labels = {
    left: "왼쪽 정렬",
    center: "가운데 정렬",
    right: "오른쪽 정렬",
  }
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">{"세로 정렬 도구"}</h2>
      {
        <ToggleGroup
          type="single"
          value={align}
          onValueChange={(next) => {
            if (next) setAlign(next)
          }}
          orientation={"vertical"}
          spacing={0}
          variant="outline"
          aria-label="문단 정렬"
        >
          <ToggleGroupItem
            value="left"
            aria-label={labels.left}
          >
            <AlignLeft aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="center"
            aria-label={labels.center}
          >
            <AlignCenter aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="right"
            disabled={true}
            aria-label={labels.right}
          >
            <AlignRight aria-hidden="true" />
          </ToggleGroupItem>
        </ToggleGroup>
      }
      <p
        className="rounded-lg border p-4"
        style={{
          textAlign: align as "left" | "center" | "right",
          fontWeight: format.includes("bold") ? 700 : 400,
          fontStyle: format.includes("italic") ? "italic" : "normal",
          textDecoration: format.includes("underline") ? "underline" : "none",
        }}
      >
        팀의 다음 아이디어를 함께 만듭니다.
      </p>
      <p role="status">{labels[align as keyof typeof labels]}</p>
      <p className="text-sm text-muted-foreground">
        방향키로 이동하고 Space로 선택합니다. 단일 정렬은 항상 한 항목을
        유지합니다.
      </p>
    </section>
  )
}

```

## Props 및 사용 계약

```

```

## 원본 파일

- @components/nfunction/example-toggle-groups-2/DisabledVerticalTogglesExample.tsx

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
