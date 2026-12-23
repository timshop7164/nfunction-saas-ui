# NFunction — 온보딩

ID: onboarding-flow

워크스페이스 이름부터 완료까지 단계별로 안내합니다.

## 설치

React·TypeScript·Tailwind v4 및 shadcn/Radix 초기화가 된 대상 프로젝트 폴더에서 실행하세요. 기존 파일은 덮어쓰기 전에 차이를 확인하세요.

```
npx shadcn@4.22.1 add https://timshop7164.github.io/nfunction-saas-ui/r/onboarding-flow.json
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/onboarding-flow.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 components.json의 별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/onboarding-flow/Example.tsx

```
"use client"

import { useState } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { SaasOnboardingFlow, type SaasOnboardingValue } from '@/components/saas-ui-lab/onboarding-flow'

export default function OnboardingExample() {
  const [completed,setCompleted]=useState<SaasOnboardingValue|null>(null)
  const [message,setMessage]=useState('')
  const [fail, setFail] = useState(false)
  async function beforeWrite() {
    // Replace this local simulation with your own awaited API.
    if (fail) { setFail(false); throw Error('실패 예제입니다. 입력을 유지한 채 다시 시도하세요.') }
    await Promise.resolve()
  }
  return <div className="grid gap-4"><label className="flex items-center gap-2"><Checkbox checked={fail} onCheckedChange={checked => setFail(checked === true)}/>다음 요청 실패 예제</label><SaasOnboardingFlow
    title={"팀의 첫 시작을 준비하세요."}
    readOnly={false}
    onComplete={async value=>{await beforeWrite();setCompleted(value)}}
    onContinue={()=>setMessage('다음 화면을 연결할 수 있습니다.')}
  />{completed&&<p role="status">저장 완료: {completed.workspaceName}</p>}{message&&<p role="status">{message}</p>}</div>
}

```

## Props 및 사용 계약

```
export type SaasOnboardingValue = { workspaceName: string; teamType: string; interests: string[] }

export type SaasOnboardingFlowProps = {
  initialValue?: SaasOnboardingValue
  teamTypes?: readonly {id:string;label:string;description?:string}[]
  interests?: readonly string[]
  onComplete: (value:SaasOnboardingValue) => Promise<void>|void
  onContinue?: () => void
  onDirtyChange?: (dirty:boolean) => void
  title?: string
  readOnly?: boolean
  className?: string
}
```

## 설치 파일

- @components/saas-ui-lab/onboarding-flow.tsx
- @components/saas-ui-lab/onboarding-flow.css
- @components/nfunction/onboarding-flow/Example.tsx

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.1 (MIT).
