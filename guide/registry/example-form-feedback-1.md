# NFunction — 폼 검증·알림 · 저장 실패·재시도

ID: example-form-feedback-1

Form Feedback 입력 오류부터 저장 실패와 재시도까지 연결합니다. Form Feedback 조합 입력 버튼 범위 선택 검증 알림

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-form-feedback-1
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-form-feedback-1.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### RetryableFormExample.tsx

설치 위치: @components/nfunction/example-form-feedback-1/RetryableFormExample.tsx

```
"use client"

/** 폼 검증·알림 · 저장 실패·재시도
 * RetryableFormExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import sampleData from "./form-feedback-example.samples.json"
import { useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import { FormFeedback } from "@/components/ui/form-feedback"
type Draft = {
  name: string
  email: string
}
type Props = {
  onSave?: (value: Draft) => Promise<void> | void
}
export default function RetryableFormExample({ onSave }: Props) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    lock = useRef(false),
    attempts = useRef(0)
  const [draft, setDraft] = useState<Draft>(
    structuredClone(sampleData.draft) as Draft,
  )
  const [errors, setErrors] = useState<Partial<Draft>>({}),
    [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState<{
    tone: "success" | "error"
    title: string
  } | null>(null)
  const readOnly = false
  async function save() {
    if (lock.current || readOnly) return
    const value = { name: draft.name.trim(), email: draft.email.trim() }
    const next = {
      name: value.name ? "" : "팀 이름을 입력하세요.",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email)
        ? ""
        : "올바른 이메일을 입력하세요.",
    }
    setErrors(next)
    setFeedback(null)
    if (next.name || next.email) {
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      )
      return
    }
    lock.current = true
    setBusy(true)
    try {
      if (onSave) await onSave(value)
      else {
        await new Promise((resolve) => setTimeout(resolve, 450))
        if (attempts.current++ === 0)
          throw new Error("저장 연결에 실패했습니다. 입력을 유지했습니다.")
      }
      setFeedback({ tone: "success", title: "팀 설정을 저장했습니다." })
    } catch (error) {
      setFeedback({
        tone: "error",
        title:
          error instanceof Error
            ? error.message
            : "저장하지 못했습니다. 다시 시도하세요.",
      })
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  function update(key: keyof Draft, value: string) {
    setDraft((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => ({ ...previous, [key]: "" }))
    setFeedback(null)
  }
  return (
    <form
      ref={form}
      className="mx-auto grid w-full max-w-lg gap-5 p-4"
      noValidate
      aria-busy={busy}
      onSubmit={(event) => {
        event.preventDefault()
        void save()
      }}
    >
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor={id + "-name"}>팀 이름</FieldLabel>
          <Input
            id={id + "-name"}
            required
            maxLength={60}
            readOnly={readOnly}
            disabled={busy}
            value={draft.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? id + "-name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor={id + "-email"}>연락 이메일</FieldLabel>
          <Input
            id={id + "-email"}
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            readOnly={readOnly}
            disabled={busy}
            value={draft.email}
            aria-invalid={!!errors.email}
            aria-describedby={
              id + "-hint" + (errors.email ? " " + id + "-email-error" : "")
            }
            onChange={(event) => update("email", event.target.value)}
          />
          <FieldDescription id={id + "-hint"}>
            test@example.com 같은 샘플 주소로 확인하세요.
          </FieldDescription>
          <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
        </Field>
      </FieldGroup>
      <Button
        type="submit"
        disabled={busy || readOnly}
      >
        {busy ? "저장 중…" : "팀 설정 저장"}
      </Button>
      {feedback && (
        <FormFeedback
          tone={feedback.tone}
          title={feedback.title}
          busy={busy}
          onDismiss={() => setFeedback(null)}
          onRetry={feedback.tone === "error" ? () => void save() : undefined}
        />
      )}
      <p className="text-sm text-muted-foreground">
        {onSave
          ? "호스트에서 전달한 저장 콜백을 실행합니다."
          : "화면 메모리 예제입니다. 실제 저장은 onSave에 연결하세요."}
      </p>
    </form>
  )
}

```

### form-feedback-example.samples.json

설치 위치: @components/nfunction/example-form-feedback-1/form-feedback-example.samples.json

```
{
  "draft": {
    "name": "",
    "email": ""
  }
}

```

### form-feedback-example.schema.json

설치 위치: @components/nfunction/example-form-feedback-1/form-feedback-example.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "form-feedback-example preview samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "draft"
  ],
  "properties": {
    "draft": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "name",
        "email"
      ],
      "properties": {
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string"
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```

```

## 설치 파일

- @components/nfunction/example-form-feedback-1/RetryableFormExample.tsx
- @components/nfunction/example-form-feedback-1/form-feedback-example.samples.json
- @components/nfunction/example-form-feedback-1/form-feedback-example.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-form-feedback-1.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-form-feedback-1-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-form-feedback-1-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-form-feedback-1-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
