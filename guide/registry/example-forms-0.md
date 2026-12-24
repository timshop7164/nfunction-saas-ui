# NFunction — 폼 · 워크스페이스

ID: example-forms-0

Forms 자연스러운 입력, 명확한 피드백. form input 입력 검증

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-forms-0
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-forms-0.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### CreateWorkspaceExample.tsx

설치 위치: @components/nfunction/example-forms-0/CreateWorkspaceExample.tsx

```
"use client"

/** 폼 · 워크스페이스
 * CreateWorkspaceExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { FormView, type FormAction, type FormRequestContext, type FormViewProps } from "./form-shared"
import sampleData from "./forms-demo.samples.json"

type Action = Extract<FormAction, { kind: "workspace" }>
type Props = Pick<FormViewProps, "onNotice" | "disabled"> & {
  onCreateWorkspace?: (action: Action, context: FormRequestContext) => Promise<void> | void
}

export default function CreateWorkspaceExample({ onCreateWorkspace, ...props }: Props = {}) {
  async function submit(action: FormAction, context: FormRequestContext) {
    if (action.kind === "workspace") await onCreateWorkspace?.(action, context)
  }
  return (
    <FormView
      {...props}
      mode="workspace"
      initialData={sampleData}
      onAction={onCreateWorkspace ? submit : undefined}
    />
  )
}
export * from "./form-shared"

```

### form-shared.tsx

설치 위치: @components/nfunction/example-forms-0/form-shared.tsx

```
"use client"

/** 공통 구현 파일입니다. 선택한 화면의 첫 TSX와 같은 폴더에 두세요.
 * 화면에 표시되는 공통 틀·CSS·JSON도 함께 저장합니다.
 * 아래의 공개 View와 타입은 서비스 연결에 재사용할 수 있습니다.
 */
import { useEffect, useId, useRef, useState, type FormEvent } from "react"
import { ArrowRight, Eye, EyeOff, Layers2, Loader2, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from "@/components/ui/input-group"
import { FormFeedback } from "@/components/ui/form-feedback"
import { InputExampleFrame, InputExampleNote } from "./InputExampleFrame"

export type FormMode = "workspace" | "invite" | "login"
export type FormDraft = {
  name: string
  email: string
  role: string
  updates: boolean
}
export type FormSample = {
  draft: FormDraft
  roles: readonly { value: string; label: string; description: string }[]
}
export type FormFieldErrors = Partial<
  Record<"name" | "email" | "role" | "password", string>
>
export type FormAction =
  | { kind: "workspace"; name: string; email: string; updates: boolean }
  | { kind: "invite"; email: string; role: string }
  | { kind: "login"; email: string; password: string }
export type FormRequestContext = { signal: AbortSignal }
export type FormViewProps = {
  mode: FormMode
  initialData: FormSample
  onAction?: (
    action: FormAction,
    context: FormRequestContext,
  ) => Promise<void> | void
  onNotice?: (message: string) => void
  disabled?: boolean
  minPasswordLength?: number
}

/** Only deliberately user-safe errors are displayed. Other exceptions stay generic. */
export class FormActionError extends Error {
  readonly fieldErrors: FormFieldErrors
  constructor(message: string, fieldErrors: FormFieldErrors = {}) {
    super(message)
    this.name = "FormActionError"
    this.fieldErrors = fieldErrors
  }
}
const passwordMinimum = (value: number) =>
  Number.isFinite(value) ? Math.max(8, Math.min(128, Math.trunc(value))) : 8
export function validateFormFields(
  mode: FormMode,
  draft: FormDraft,
  password: string,
  roles: FormSample["roles"],
  minPasswordLength = 8,
): FormFieldErrors {
  const errors: FormFieldErrors = {}
  if (
    mode === "workspace" &&
    (!draft.name.trim() || draft.name.trim().length > 80)
  )
    errors.name = "워크스페이스 이름을 1~80자로 입력해 주세요."
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim()) ||
    draft.email.trim().length > 254
  )
    errors.email = "올바른 이메일 주소를 입력해 주세요."
  if (mode === "invite" && !roles.some((role) => role.value === draft.role))
    errors.role = "초대할 팀원의 권한을 선택해 주세요."
  if (
    mode === "login" &&
    (password.length < passwordMinimum(minPasswordLength) ||
      password.length > 128)
  )
    errors.password =
      "비밀번호를 " +
      passwordMinimum(minPasswordLength) +
      "~128자로 입력해 주세요."
  return errors
}
const titles: Record<FormMode, string> = {
  workspace: "함께 만드는 공간.",
  invite: "좋은 일은, 함께.",
  login: "다시 만나 반가워요.",
}
const descriptions: Record<FormMode, string> = {
  workspace: "새로운 아이디어가 자랄 워크스페이스를 만드세요.",
  invite: "같은 프로젝트를 함께할 팀원을 초대하세요.",
  login: "이메일로 워크스페이스에 로그인하세요.",
}
const buttons: Record<FormMode, string> = {
  workspace: "워크스페이스 만들기",
  invite: "초대 보내기",
  login: "로그인",
}
const demoCompleted: Record<FormMode, string> = {
  workspace: "워크스페이스 생성 미리보기 완료",
  invite: "초대 미리보기 완료",
  login: "로그인 미리보기 완료",
}
const completed: Record<FormMode, string> = {
  workspace: "워크스페이스 생성 요청 완료",
  invite: "초대 요청 완료",
  login: "로그인 요청 완료",
}

export function FormView(props: FormViewProps) {
  // Retain ordinary drafts between examples; mode changes remount only sensitive state.
  // Changing initialData after mount does not overwrite edits. Use a key to reset explicitly.
  const [draft, setDraft] = useState<FormDraft>(() => ({
    ...props.initialData.draft,
  }))
  return (
    <FormScreen
      key={props.mode}
      {...props}
      draft={draft}
      onDraftChange={setDraft}
    />
  )
}
function FormScreen({
  mode,
  initialData,
  onAction,
  onNotice,
  disabled = false,
  minPasswordLength = 8,
  draft,
  onDraftChange,
}: FormViewProps & {
  draft: FormDraft
  onDraftChange: (value: FormDraft) => void
}) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    feedback = useRef<HTMLDivElement>(null)
  const [password, setPassword] = useState(""),
    [visible, setVisible] = useState(false)
  const [errors, setErrors] = useState<FormFieldErrors>({}),
    [busy, setBusy] = useState(false)
  const [result, setResult] = useState<{
    tone: "error" | "success"
    title: string
  } | null>(null)
  const [focusTarget, setFocusTarget] = useState<"field" | "feedback" | null>(
    null,
  )
  const mounted = useRef(false),
    locked = useRef(false),
    controller = useRef<AbortController | null>(null)
  const demo = !onAction,
    unavailable = disabled || busy
  const roles = [
    ...new Map(
      initialData.roles
        .filter((role) => role.value)
        .map((role) => [role.value, role]),
    ).values(),
  ]
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      controller.current?.abort()
    }
  }, [])
  useEffect(() => {
    if (!focusTarget || busy) return
    const target =
      focusTarget === "field"
        ? form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
        : feedback.current
    target?.focus()
    setFocusTarget(null)
  }, [focusTarget, busy])
  function clearFeedback(key?: keyof FormFieldErrors) {
    if (key) setErrors((previous) => ({ ...previous, [key]: undefined }))
    setResult(null)
  }
  function update<K extends keyof FormDraft>(key: K, value: FormDraft[K]) {
    onDraftChange({ ...draft, [key]: value })
    clearFeedback(key === "updates" ? undefined : key)
  }
  async function submit(event?: FormEvent) {
    event?.preventDefault()
    if (
      locked.current ||
      disabled ||
      !mounted.current ||
      (mode === "invite" && !roles.length)
    )
      return
    const next = validateFormFields(
      mode,
      draft,
      password,
      roles,
      minPasswordLength,
    )
    setErrors(next)
    setResult(null)
    if (Object.keys(next).length) {
      setFocusTarget("field")
      return
    }
    const action: FormAction =
      mode === "workspace"
        ? {
            kind: "workspace",
            name: draft.name.trim(),
            email: draft.email.trim(),
            updates: draft.updates,
          }
        : mode === "invite"
          ? { kind: "invite", email: draft.email.trim(), role: draft.role }
          : { kind: "login", email: draft.email.trim(), password }
    const abort = new AbortController()
    controller.current = abort
    locked.current = true
    setBusy(true)
    setVisible(false)
    try {
      await onAction?.(action, { signal: abort.signal })
      if (!mounted.current || abort.signal.aborted) return
      setPassword("")
      setErrors({})
      const title = demo ? demoCompleted[mode] : completed[mode]
      setResult({ tone: "success", title })
      setFocusTarget("feedback")
      try {
        onNotice?.(title)
      } catch {
        /* Observers cannot turn success into failure. */
      }
    } catch (cause) {
      if (!mounted.current || abort.signal.aborted) return
      const safe = cause instanceof FormActionError,
        nextErrors: FormFieldErrors = {}
      const active: (keyof FormFieldErrors)[] =
        mode === "workspace"
          ? ["name", "email"]
          : mode === "invite"
            ? ["email", "role"]
            : ["email", "password"]
      if (safe)
        for (const field of active)
          if (
            typeof cause.fieldErrors[field] === "string" &&
            cause.fieldErrors[field]
          )
            nextErrors[field] = cause.fieldErrors[field]
      setErrors(nextErrors)
      setResult({
        tone: "error",
        title: safe
          ? cause.message || "요청을 처리하지 못했습니다."
          : "요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요.",
      })
      setFocusTarget(Object.keys(nextErrors).length ? "field" : "feedback")
    } finally {
      if (mounted.current && !abort.signal.aborted) {
        locked.current = false
        setBusy(false)
      }
    }
  }
  return (
    <InputExampleFrame
      title={titles[mode]}
      description={descriptions[mode]}
      icon={
        mode === "invite" ? (
          <Users aria-hidden="true" />
        ) : (
          <Layers2 aria-hidden="true" />
        )
      }
    >
      <form
        ref={form}
        className="business-form"
        onSubmit={(event) => void submit(event)}
        noValidate
        aria-busy={busy}
      >
        {mode === "workspace" && (
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor={id + "-name"}>워크스페이스 이름</FieldLabel>
            <Input
              id={id + "-name"}
              name="name"
              value={draft.name}
              disabled={unavailable}
              required
              maxLength={80}
              autoComplete="organization"
              placeholder="예: Acme Studio"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? id + "-name-error" : undefined}
              onChange={(event) => update("name", event.target.value)}
            />
            <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
          </Field>
        )}
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor={id + "-email"}>
            {mode === "invite" ? "초대할 이메일" : "이메일"}
          </FieldLabel>
          <Input
            id={id + "-email"}
            name="email"
            type="email"
            value={draft.email}
            disabled={unavailable}
            required
            maxLength={254}
            autoComplete={
              demo ? "off" : mode === "login" ? "username" : "email"
            }
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? id + "-email-error" : undefined}
            onChange={(event) => update("email", event.target.value)}
          />
          <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
        </Field>
        {mode === "invite" && (
          <Field data-invalid={!!errors.role}>
            <FieldLabel htmlFor={id + "-role"}>권한</FieldLabel>
            <Select
              value={
                roles.some((role) => role.value === draft.role)
                  ? draft.role
                  : ""
              }
              onValueChange={(value) => update("role", value)}
              disabled={unavailable || !roles.length}
            >
              <SelectTrigger
                id={id + "-role"}
                aria-invalid={!!errors.role}
                aria-describedby={
                  id +
                  "-role-hint" +
                  (errors.role ? " " + id + "-role-error" : "")
                }
              >
                <SelectValue placeholder="권한 선택" />
              </SelectTrigger>
              <SelectContent
                className="sul-input-example-popup"
                position="popper"
                collisionPadding={16}
              >
                {roles.map((role) => (
                  <SelectItem
                    key={role.value}
                    value={role.value}
                  >
                    {role.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldDescription id={id + "-role-hint"}>
              {roles.find((role) => role.value === draft.role)?.description ??
                "사용 가능한 권한이 없습니다. 호스트에서 초대 권한을 제공해 주세요."}
            </FieldDescription>
            <FieldError id={id + "-role-error"}>{errors.role}</FieldError>
          </Field>
        )}
        {mode === "login" && (
          <Field data-invalid={!!errors.password}>
            <FieldLabel htmlFor={id + "-password"}>비밀번호</FieldLabel>
            <InputGroup
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget))
                  setVisible(false)
              }}
            >
              <InputGroupInput
                id={id + "-password"}
                name="password"
                type={visible ? "text" : "password"}
                value={password}
                disabled={unavailable}
                required
                maxLength={128}
                autoComplete={demo ? "off" : "current-password"}
                placeholder={
                  passwordMinimum(minPasswordLength) + "자 이상 입력"
                }
                aria-invalid={!!errors.password}
                aria-describedby={
                  errors.password ? id + "-password-error" : undefined
                }
                onChange={(event) => {
                  setPassword(event.target.value)
                  clearFeedback("password")
                }}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  disabled={unavailable}
                  aria-label={visible ? "비밀번호 숨기기" : "비밀번호 보기"}
                  aria-pressed={visible}
                  aria-controls={id + "-password"}
                  onClick={() => setVisible((value) => !value)}
                >
                  {visible ? (
                    <EyeOff aria-hidden="true" />
                  ) : (
                    <Eye aria-hidden="true" />
                  )}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <FieldError id={id + "-password-error"}>
              {errors.password}
            </FieldError>
          </Field>
        )}
        {mode === "workspace" && (
          <Field orientation="horizontal">
            <FieldLabel
              htmlFor={id + "-updates"}
              className="business-form-switch"
            >
              제품 업데이트 받기
              <Switch
                id={id + "-updates"}
                checked={draft.updates}
                disabled={unavailable}
                onCheckedChange={(value) => update("updates", value)}
              />
            </FieldLabel>
          </Field>
        )}
        <Button
          type="submit"
          className="business-form-submit"
          disabled={unavailable || (mode === "invite" && !roles.length)}
        >
          {busy ? (
            <>
              <Loader2
                className="animate-spin"
                aria-hidden="true"
              />
              처리 중…
            </>
          ) : (
            <>
              {buttons[mode]}
              <ArrowRight aria-hidden="true" />
            </>
          )}
        </Button>
      </form>
      {busy && (
        <FormFeedback
          className="business-form-feedback"
          title="요청을 처리하고 있습니다."
        />
      )}
      {result && (
        <FormFeedback
          ref={feedback}
          tabIndex={-1}
          className="business-form-feedback"
          tone={result.tone}
          title={result.title}
          onRetry={result.tone === "error" ? () => void submit() : undefined}
          busy={unavailable}
        >
          {result.tone === "error"
            ? "입력은 유지됩니다. 내용을 확인하고 다시 요청해 주세요."
            : demo
              ? "실제 계정 생성·초대 메일 발송·로그인은 실행하지 않았습니다."
              : "다음 화면과 실제 데이터 반영은 호스트에서 연결하세요."}
        </FormFeedback>
      )}
      <InputExampleNote>
        {demo
          ? "샘플 화면 흐름만 확인합니다. 입력 내용은 서버로 전송하거나 저장하지 않습니다."
          : "저장·초대·인증은 호스트 콜백에서 처리합니다. 권한 검사는 서버에서도 수행하세요."}
      </InputExampleNote>
    </InputExampleFrame>
  )
}


```

### InputExampleFrame.tsx

설치 위치: @components/nfunction/example-forms-0/InputExampleFrame.tsx

```
"use client"

/** 공통 화면 틀 TSX와 전용 CSS를 함께 제공합니다.
 * 선택별 진입 TSX / 공통 구현, 이 파일, input-example.css, 샘플 JSON을 같은 폴더에 두세요.
 * 이 화면 틀이 CSS를 import합니다. 사이트 전체 CSS나 내부 데모는 필요하지 않습니다.
 */
import type { ReactNode } from "react"
import "./input-example.css"

export function InputExampleFrame({
  title,
  description,
  icon,
  children,
}: {
  title: string
  description: string
  icon: ReactNode
  children: ReactNode
}) {
  return (
    <section className="sul-input-example">
      <header className="input-example-heading">
        <div className="input-example-icon">{icon}</div>
        <h3>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="input-example-content">{children}</div>
    </section>
  )
}
export function InputExampleNote({ children }: { children: ReactNode }) {
  return <p className="input-example-note">{children}</p>
}

```

### input-example.css

설치 위치: @components/nfunction/example-forms-0/input-example.css

```
/* 필수 동봉 스타일: InputExampleFrame.tsx가 import합니다.
   사이트 전체 CSS는 필요하지 않습니다. 팝업도 전용 범위만 사용합니다. */
.sul-input-example {
  width: 100%;
  max-width: var(--space-430);
  min-width: 0;
  margin: 0 auto;
  overflow: hidden;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  color: var(--foreground);
  font-family: inherit;
  font-size: var(--font-14);
  line-height: 1.7;
  container-type: inline-size;
  container-name: sul-input;
}

.sul-input-example *,
.sul-input-example-popup *,
.sul-input-example *::before,
.sul-input-example *::after {
  box-sizing: border-box;
}

.sul-input-example .input-example-heading {
  padding: var(--space-26) var(--space-26) var(--space-18);
}

.sul-input-example .input-example-heading h3 {
  margin: var(--space-15) 0 var(--space-9);
  font-size: var(--font-22);
  font-weight: 600;
  line-height: 1.45;
  letter-spacing: calc(var(--font-0_9) * -1);
  overflow-wrap: anywhere;
}

.sul-input-example .input-example-heading p {
  margin: 0;
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.85;
}

.sul-input-example .input-example-icon {
  display: grid;
  place-items: center;
  width: var(--space-37);
  height: calc(var(--theme-control-height) * 37 / 36);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: color-mix(in srgb, var(--primary), transparent 93%);
  color: var(--primary);
}

.sul-input-example .input-example-icon svg {
  width: var(--space-20);
  height: var(--space-20);
}

.sul-input-example .input-example-content {
  min-width: 0;
  padding: 0 var(--space-26) var(--space-12);
}

.sul-input-example [data-slot="button"],
.sul-input-example [data-slot="select-trigger"] {
  height: auto;
  min-height: calc(var(--theme-control-height) * 44 / 36);
  font-size: var(--font-14);
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-input-example [data-slot="select-trigger"] {
  width: 100%;
}

.sul-input-example .input-example-field {
  gap: var(--space-9);
  margin: var(--space-6) 0 var(--space-18);
}

.sul-input-example .input-example-hint {
  margin-left: auto;
  color: var(--muted-foreground);
  font-size: var(--font-12);
  font-weight: 400;
}

.sul-input-example .input-example-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-8);
  margin: var(--space-14) 0;
}

.sul-input-example .input-example-tags > span {
  display: inline-flex;
  align-items: center;
  gap: var(--space-8);
  max-width: 100%;
  padding-left: var(--space-10);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--secondary);
  overflow-wrap: anywhere;
}

.sul-input-example .input-example-tags button {
  flex-shrink: 0;
  min-width: var(--space-44);
}

.sul-input-example .input-example-result {
  display: flex;
  flex-direction: column;
  gap: var(--space-7);
  margin: var(--space-18) 0 var(--space-14);
  padding: var(--space-14);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--muted);
  overflow-wrap: anywhere;
}

.sul-input-example .input-example-result > span,
.sul-input-example .input-example-result small,
.sul-input-example .input-example-reference {
  color: var(--muted-foreground);
  font-size: var(--font-12);
}

.sul-input-example .input-example-result > strong {
  font-weight: 500;
}

.sul-input-example .input-example-reference {
  margin: 0 0 var(--space-13);
}

.sul-input-example .input-example-note {
  margin: var(--space-20) 0 0;
  padding: var(--space-13) 0 var(--space-2);
  border-top: var(--theme-border-width) solid var(--border);
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.8;
}

.sul-input-example .input-example-presets {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-8);
  margin-bottom: var(--space-13);
}

.sul-input-example .input-example-date-trigger {
  display: flex;
  justify-content: flex-start;
  width: 100%;
  margin: var(--space-6) 0 var(--space-13);
  text-align: start;
}

.sul-input-example .input-example-date-trigger > svg {
  flex-shrink: 0;
}

.sul-input-example .input-example-inline-calendar {
  width: 100%;
  max-width: 100%;
  overflow: hidden;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
}

.sul-input-example .input-example-calendar,
.sul-input-example-popup .input-example-calendar {
  width: 100%;
  min-width: 0;
  --cell-size: var(--space-36);
  padding: var(--space-10);
  font-size: var(--font-14);
}

.sul-input-example .input-example-calendar [data-slot="button"] {
  min-height: var(--cell-size);
  height: var(--cell-size);
}

.sul-input-example-popup.input-example-date-popup {
  width: var(--space-294);
  max-width: calc(100vw - var(--space-24));
  padding: 0;
  color: var(--popover-foreground);
  font-family: inherit;
  font-size: var(--font-14);
}

.sul-input-example-popup .input-example-calendar-footer {
  display: flex;
  justify-content: flex-end;
  padding: var(--space-10) var(--space-12);
  border-top: var(--theme-border-width) solid var(--border);
}

.sul-input-example-popup .input-example-calendar-footer button {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}

.sul-input-example .input-example-validation {
  margin-block: var(--space-16);
}

@container sul-input (max-width: 420px) {
  .sul-input-example .input-example-heading {
    padding: var(--space-22) var(--space-20) var(--space-18);
  }

  .sul-input-example .input-example-content {
    padding-inline: var(--space-20);
  }
}

@container sul-input (max-width: 300px) {
  .sul-input-example .input-example-calendar {
    --cell-size: var(--space-26);
    padding: var(--space-4);
  }
}

/* AuthExample uses the same input frame. These rules affect auth classes only. */
.sul-input-example .auth-form {
  display: grid;
  gap: var(--space-20);
  min-width: 0;
}

.sul-input-example .auth-form [data-slot="field"] {
  min-width: 0;
  gap: var(--space-8);
}

.sul-input-example .auth-form [data-slot="input"],
.sul-input-example .auth-form [data-slot="input-group-control"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  font-size: var(--font-16);
}

.sul-input-example .auth-form [data-slot="input-group"] {
  flex-wrap: nowrap;
  min-height: calc(var(--theme-control-height) * 46 / 36);
}

.sul-input-example .auth-form [data-slot="input-group-button"] {
  width: calc(var(--theme-control-height) * 44 / 36);
  height: calc(var(--theme-control-height) * 44 / 36);
  flex-shrink: 0;
}

.sul-input-example .auth-form [data-slot="field-error"],
.sul-input-example .auth-form [data-slot="field-description"] {
  font-size: var(--font-12);
  line-height: 1.8;
}

.sul-input-example .auth-submit {
  width: 100%;
}

.sul-input-example .auth-consent {
  display: flex;
  align-items: flex-start;
  gap: var(--space-10);
}

.sul-input-example .auth-consent [data-slot="checkbox"] {
  flex-shrink: 0;
  margin-top: var(--space-5);
}

.sul-input-example .auth-consent [data-slot="field-label"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  align-items: flex-start;
  padding-block: var(--space-2);
  line-height: 1.8;
}

.sul-input-example .auth-form .auth-code-input {
  text-align: center;
  letter-spacing: 0.25em;
  font-size: var(--font-22);
  font-variant-numeric: tabular-nums;
}

.sul-input-example .auth-feedback {
  min-width: 0;
  margin-top: var(--space-20);
}

.sul-input-example .auth-feedback:focus-visible,
.sul-input-example .auth-completion h4:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-4);
}

.sul-input-example .auth-provider-list {
  display: grid;
  gap: var(--space-12);
}

.sul-input-example .auth-provider-list > button {
  width: 100%;
  min-width: 0;
  justify-content: flex-start;
  gap: var(--space-12);
  text-align: start;
}

.sul-input-example .auth-provider-list > button > span:nth-child(2) {
  min-width: 0;
  flex: 1;
  overflow-wrap: anywhere;
}

.sul-input-example .auth-provider-symbol {
  display: grid;
  place-items: center;
  width: var(--space-24);
  flex-shrink: 0;
  font-size: var(--font-18);
  font-weight: 600;
}

.sul-input-example .auth-completion {
  padding-block: var(--space-16) var(--space-10);
  text-align: center;
}

.sul-input-example .auth-completion-icon {
  display: grid;
  place-items: center;
  width: var(--space-68);
  height: var(--space-68);
  margin: 0 auto var(--space-24);
  border: var(--theme-border-width) solid var(--border);
  border-radius: 50%;
  background: var(--muted);
  color: var(--foreground);
}

.sul-input-example .auth-completion h4 {
  margin: 0 0 var(--space-12);
  font-size: var(--font-19);
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.sul-input-example .auth-completion p {
  margin: 0 0 var(--space-24);
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.8;
}

.sul-input-example .auth-accepted-provider {
  display: block;
  margin-block: var(--space-12);
  overflow-wrap: anywhere;
}

/* 입력 폼은 기존 공통 화면 틀 안에서만 적용합니다. */
.sul-input-example .business-form {
  display: grid;
  min-width: 0;
  gap: var(--space-20);
}

.sul-input-example .business-form [data-slot="input"],
.sul-input-example .business-form [data-slot="input-group"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  font-size: var(--font-14);
}

.sul-input-example
  .business-form
  [data-slot="input-group"]
  [data-slot="input"] {
  min-height: calc(var(--theme-control-height) * 42 / 36);
}

.sul-input-example .business-form [data-slot="input-group-button"] {
  min-width: var(--space-44);
  min-height: calc(var(--theme-control-height) * 44 / 36);
}

.sul-input-example .business-form-switch {
  display: flex;
  width: 100%;
  min-height: calc(var(--theme-control-height) * 44 / 36);
  justify-content: space-between;
  gap: var(--space-16);
}

.sul-input-example .business-form-submit {
  width: 100%;
}

.sul-input-example .business-form-feedback {
  min-width: 0;
  margin-top: var(--space-20);
}

.sul-input-example .business-form-feedback:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-4);
}

```

### forms-demo.samples.json

설치 위치: @components/nfunction/example-forms-0/forms-demo.samples.json

```
{
  "draft": { "name": "", "email": "", "role": "member", "updates": true },
  "roles": [
    { "value": "member", "label": "멤버", "description": "프로젝트를 만들고 편집할 수 있습니다." },
    { "value": "admin", "label": "관리자", "description": "팀원과 워크스페이스 설정을 관리할 수 있습니다." },
    { "value": "viewer", "label": "뷰어", "description": "허용된 프로젝트를 조회할 수 있습니다." }
  ]
}

```

### forms-demo.schema.json

설치 위치: @components/nfunction/example-forms-0/forms-demo.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Forms demo sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "draft",
    "roles"
  ],
  "properties": {
    "draft": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "name",
        "email",
        "role",
        "updates"
      ],
      "properties": {
        "name": {
          "type": "string",
          "maxLength": 80
        },
        "email": {
          "type": "string",
          "maxLength": 254
        },
        "role": {
          "type": "string",
          "minLength": 1
        },
        "updates": {
          "type": "boolean"
        }
      }
    },
    "roles": {
      "type": "array",
      "maxItems": 20,
      "uniqueItems": true,
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "value",
          "label",
          "description"
        ],
        "properties": {
          "value": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string",
            "minLength": 1
          },
          "description": {
            "type": "string"
          }
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```
export type FormMode = "workspace" | "invite" | "login"

export type FormDraft = {
  name: string
  email: string
  role: string
  updates: boolean
}

export type FormSample = {
  draft: FormDraft
  roles: readonly { value: string; label: string; description: string }[]
}

export type FormFieldErrors = Partial<
  Record<"name" | "email" | "role" | "password", string>
>

export type FormAction =
  | { kind: "workspace"; name: string; email: string; updates: boolean }
  | { kind: "invite"; email: string; role: string }
  | { kind: "login"; email: string; password: string }

export type FormRequestContext = { signal: AbortSignal }

export type FormViewProps = {
  mode: FormMode
  initialData: FormSample
  onAction?: (
    action: FormAction,
    context: FormRequestContext,
  ) => Promise<void> | void
  onNotice?: (message: string) => void
  disabled?: boolean
  minPasswordLength?: number
}
```

## 설치 파일

- @components/nfunction/example-forms-0/CreateWorkspaceExample.tsx
- @components/nfunction/example-forms-0/form-shared.tsx
- @components/nfunction/example-forms-0/InputExampleFrame.tsx
- @components/nfunction/example-forms-0/input-example.css
- @components/nfunction/example-forms-0/forms-demo.samples.json
- @components/nfunction/example-forms-0/forms-demo.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-forms-0.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-forms-0-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-forms-0-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-forms-0-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
