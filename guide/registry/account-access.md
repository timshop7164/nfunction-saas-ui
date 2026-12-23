# NFunction — 회원가입·계정 복구

항목 ID: account-access

가입·이메일 확인·비밀번호 복구 흐름을 연결합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add account-access
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/account-access.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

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

## 원본 파일

- @components/saas-ui-lab/account-access.tsx
- @components/saas-ui-lab/account-access.css
- @components/nfunction/account-access/Example.tsx
- @components/nfunction/account-access/account-access.samples.json
- @components/nfunction/account-access/account-access.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
