# NFunction — Number & Currency Input

ID: number-input

표시 문자열과 실제 숫자를 나누고 범위·소수 자릿수를 검증합니다.

## 설치

React·TypeScript·Tailwind v4 및 shadcn/Radix 초기화가 된 대상 프로젝트 폴더에서 실행하세요. 기존 파일은 덮어쓰기 전에 차이를 확인하세요.

```
npx shadcn@4.22.1 add https://timshop7164.github.io/nfunction-saas-ui/r/number-input.json
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/number-input.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 components.json의 별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

설치된 컴포넌트의 공개 API를 사용하세요.

## Props 및 사용 계약

```
export type NumberInputProps = Omit<React.ComponentProps<"input">, "type" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step" | "prefix" | "size"> & NumericFormat & {
  value: number | null
  onValueChange: (value: number | null) => void
  onInvalidChange?: (message: string | null) => void
  step?: number
  showSteppers?: boolean
  containerClassName?: string
}
```

## 설치 파일

- @ui/number-input.tsx
- @lib/numeric-input-utils.ts

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.1 (MIT).
