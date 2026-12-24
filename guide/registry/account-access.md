# NFunction — 회원가입·계정 복구

ID: account-access

가입·이메일 확인·비밀번호 복구 흐름을 연결합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add account-access
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/account-access.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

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

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/account-access.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-account-access-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-account-access-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-account-access-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
