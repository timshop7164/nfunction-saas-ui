# NFunction — Content State

ID: content-state

데이터 화면의 비어 있음·대기·실패를 공통으로 표현합니다.

## 설치

React·TypeScript·Tailwind v4 및 shadcn/Radix 초기화가 된 대상 프로젝트 폴더에서 실행하세요. 기존 파일은 덮어쓰기 전에 차이를 확인하세요.

```
npx shadcn@4.22.1 add https://timshop7164.github.io/nfunction-saas-ui/r/content-state.json
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/content-state.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 components.json의 별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

설치된 컴포넌트의 공개 API를 사용하세요.

## Props 및 사용 계약

```
export type ContentStateProps = {
  state: "empty" | "loading" | "error"
  title: ReactNode
  description?: ReactNode
  actionLabel?: string
  onAction?: () => void
  busy?: boolean
  className?: string
}
```

## 설치 파일

- @ui/content-state.tsx

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.1 (MIT).
