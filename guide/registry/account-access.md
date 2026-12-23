# NFunction — 회원가입·계정 복구

ID: account-access

가입·이메일 확인·비밀번호 복구 흐름을 연결합니다.

## 설치

React·TypeScript·Tailwind v4 및 shadcn/Radix 초기화가 된 대상 프로젝트 폴더에서 실행하세요. 기존 파일은 덮어쓰기 전에 차이를 확인하세요.

```
npx shadcn@4.22.1 add https://timshop7164.github.io/nfunction-saas-ui/r/account-access.json
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/account-access.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 components.json의 별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/account-access/Example.tsx

```
"use client"

import sampleData from "./account-access.samples.json"

import { useState } from 'react'
import { SaasAccountAccess } from '@/components/saas-ui-lab/account-access'

export default function AccountExample() {
  const [notice, setNotice] = useState('')
  return <div>
    <SaasAccountAccess title={"회원가입·계정 복구"} readOnly={false} initialEmail={sampleData.initialEmail}
      onSignUp={async draft => {
        // Demo only: await your signup API here. Never log or store draft.password.
        if (!draft.email) throw Error('Email is required')
        setNotice('Preview only: no account or email was created.')
      }}
      onVerifyEmail={async ({code}) => {
        // Production verification belongs on the server. This code is demo data.
        if (code !== sampleData.verificationCode) throw Error('Use preview code 123456')
        setNotice('Preview verification complete.')
      }}
      onResendVerification={async () => { setNotice('No email sent. Preview code: 123456') }}
      onRequestReset={async () => { setNotice('No recovery email sent. Connect your email service.') }}
    />
    <p role="status">{notice}</p>
  </div>
}

// On your recovery-link route, validate the token with your server and render:
// <SaasAccountAccess initialView="reset-password" resetToken={validatedToken}
//   onResetPassword={async ({token,password}) => { /* await your reset API */ }} />

```

### account-access.samples.json

설치 위치: @components/nfunction/account-access/account-access.samples.json

```
{
  "initialEmail": "",
  "verificationCode": "123456",
  "resetToken": "preview-token-not-valid-for-real-accounts"
}

```

### account-access.schema.json

설치 위치: @components/nfunction/account-access/account-access.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "account-access sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "initialEmail",
    "verificationCode",
    "resetToken"
  ],
  "properties": {
    "initialEmail": {
      "type": "string"
    },
    "verificationCode": {
      "type": "string"
    },
    "resetToken": {
      "type": "string"
    }
  }
}

```

## Props 및 사용 계약

```
export type SaasAccountAccessProps = {
  initialView?: 'signup' | 'reset-request' | 'reset-password'
  initialEmail?: string
  resetToken?: string
  minPasswordLength?: number
  onSignUp?: (draft: {
    name: string
    email: string
    password: string
  }) => Promise<void> | void
  onVerifyEmail?: (draft: {
    email: string
    code: string
  }) => Promise<void> | void
  onResendVerification?: (email: string) => Promise<void> | void
  onRequestReset?: (email: string) => Promise<void> | void
  onResetPassword?: (draft: {
    token: string
    password: string
  }) => Promise<void> | void
  onDirtyChange?: (dirty: boolean) => void
  loginHref?: string
  readOnly?: boolean
  title?: string
  className?: string
}
```

## 설치 파일

- @components/saas-ui-lab/account-access.tsx
- @components/saas-ui-lab/account-access.css
- @components/nfunction/account-access/Example.tsx
- @components/nfunction/account-access/account-access.samples.json
- @components/nfunction/account-access/account-access.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.1 (MIT).
