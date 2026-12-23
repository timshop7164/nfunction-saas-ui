# NFunction — 로그인 폼

ID: login-form

입력 검증·비밀번호 표시·실패 재시도를 제공하는 인증 UI입니다.

## 설치

React·TypeScript·Tailwind v4 및 shadcn/Radix 초기화가 된 대상 프로젝트 폴더에서 실행하세요. 기존 파일은 덮어쓰기 전에 차이를 확인하세요.

```
npx shadcn@4.22.1 add https://timshop7164.github.io/nfunction-saas-ui/r/login-form.json
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/login-form.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 components.json의 별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/login-form/Example.tsx

```
"use client"
import { useState } from 'react'
import { SaasLoginForm } from '@/components/saas-ui-lab/login-form'

export default function LoginExample() {
  const [message, setMessage] = useState('')
  return <><SaasLoginForm
    layout="card"
    title={"다시 만나 반가워요."}
    submitLabel={"로그인"}
    footer="로컬 연결 예제 · 실제 인증 없음"
    onSubmit={async ({ email }) => {
      // Replace this demo with your own awaited authentication call.
      // Throw on failure; the form retains input and displays the error.
      if (email === 'fail@example.com') throw Error('실패 예제입니다. 다른 예제 이메일로 다시 시도하세요.')
      await Promise.resolve()
      setMessage('로그인 콜백 완료 · 실제 세션은 호스트에서 연결하세요.')
    }}
  /><p role="status">{message}</p></>
}

```

## Props 및 사용 계약

```
export type SaasLoginCredentials = { email: string; password: string }

export type SaasLoginFormProps = {
  onSubmit: (credentials: SaasLoginCredentials) => Promise<void> | void
  title?: string
  description?: string
  footer?: ReactNode
  defaultEmail?: string
  brandLogo?: ReactNode
  className?: string
  layout?: 'card' | 'split' | 'plain'
  submitLabel?: string
}
```

## 설치 파일

- @components/saas-ui-lab/login-form.tsx
- @components/saas-ui-lab/login-form.css
- @components/nfunction/login-form/Example.tsx

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.1 (MIT).
