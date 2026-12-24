# NFunction — 인증 · 인증 코드

ID: example-auth-3

Authentication 제품과 처음 만나는 순간부터 믿음 있게. auth login signup password otp 회원 가입 인증

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-auth-3
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-auth-3.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### VerifyCodeExample.tsx

설치 위치: @components/nfunction/example-auth-3/VerifyCodeExample.tsx

```
"use client"

/** 인증 · 인증 코드
 * VerifyCodeExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { AuthView, AuthActionError, type AuthAction, type AuthRequestContext, type AuthViewProps } from "./auth-shared"
import sampleData from "./auth-demo.samples.json"

type Action = Extract<AuthAction, { kind: "verify" }>
type Props = Pick<AuthViewProps, "onNotice" | "disabled" | "onResend" | "verificationHint" | "resendCooldownSeconds"> & {
  onVerify?: (action: Action, context: AuthRequestContext) => Promise<void> | void
}

export default function VerifyCodeExample({ onVerify, ...props }: Props = {}) {
  async function submit(action: AuthAction, context: AuthRequestContext) {
    if (action.kind !== "verify") return
    if (onVerify) { await onVerify(action, context); return }
    if (action.code !== sampleData.demoVerificationCode) throw new AuthActionError("예제 인증 코드가 일치하지 않습니다.", { code: "화면에 안내된 예제 코드를 입력해 주세요." })
  }
  return (
    <AuthView
      {...props}
      mode="verify"
      demoMode={!onVerify}
      onAction={submit}
      onResend={props.onResend ?? (onVerify ? undefined : () => {})}
      resendCooldownSeconds={props.resendCooldownSeconds ?? (onVerify ? 30 : 0)}
      verificationHint={onVerify ? props.verificationHint : `예제 인증 코드 ${sampleData.demoVerificationCode}을 입력하세요.`}
    />
  )
}
export * from "./auth-shared"

```

### auth-shared.tsx

설치 위치: @components/nfunction/example-auth-3/auth-shared.tsx

```
"use client"

/** 공통 구현 파일입니다. 선택한 화면의 첫 TSX와 같은 폴더에 두세요.
 * 화면에 표시되는 공통 틀·CSS·JSON도 함께 저장합니다.
 * 아래의 공개 View와 타입은 서비스 연결에 재사용할 수 있습니다.
 */
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react"
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Mail,
  ShieldCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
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
import { ContentState } from "@/components/ui/content-state"
import { InputExampleFrame, InputExampleNote } from "./InputExampleFrame"

export type AuthMode = "login" | "signup" | "reset" | "verify" | "social"
export type AuthProvider = {
  id: string
  label: string
  symbol?: string
  disabled?: boolean
}
export type AuthFields = {
  name: string
  email: string
  password: string
  code: string
  consent: boolean
}
export type AuthFieldErrors = Partial<Record<keyof AuthFields, string>>
export type AuthAction =
  | { kind: "login"; email: string; password: string }
  | {
      kind: "signup"
      name: string
      email: string
      password: string
      consent: true
    }
  | { kind: "reset"; email: string }
  | { kind: "verify"; code: string }
  | { kind: "social"; providerId: string }
export type AuthRequestContext = { signal: AbortSignal }
export type AuthViewProps = {
  mode: AuthMode
  onAction: (
    action: AuthAction,
    context: AuthRequestContext,
  ) => Promise<void> | void
  onResend?: (context: AuthRequestContext) => Promise<void> | void
  providers?: readonly AuthProvider[]
  onNotice?: (message: string) => void
  disabled?: boolean
  minPasswordLength?: number
  resendCooldownSeconds?: number
  consentLabel?: ReactNode
  verificationHint?: string
  /** Only the sample wrapper enables demo copy and turns off credential autofill. */
  demoMode?: boolean
}

/** Opt in to displaying a user-safe message; ordinary server exceptions stay generic. */
export class AuthActionError extends Error {
  readonly fieldErrors: AuthFieldErrors
  constructor(message: string, fieldErrors: AuthFieldErrors = {}) {
    super(message)
    this.name = "AuthActionError"
    this.fieldErrors = fieldErrors
  }
}
const emptyFields = (): AuthFields => ({
  name: "",
  email: "",
  password: "",
  code: "",
  consent: false,
})
const fieldNames = (mode: AuthMode): (keyof AuthFields)[] =>
  mode === "signup"
    ? ["name", "email", "password", "consent"]
    : mode === "login"
      ? ["email", "password"]
      : mode === "reset"
        ? ["email"]
        : mode === "verify"
          ? ["code"]
          : []
const passwordMinimum = (value: number) =>
  Number.isFinite(value) ? Math.max(8, Math.min(128, Math.trunc(value))) : 8
export function validateAuthFields(
  mode: AuthMode,
  fields: AuthFields,
  minPasswordLength = 8,
): AuthFieldErrors {
  const errors: AuthFieldErrors = {}
  if (mode === "signup" && !fields.name.trim())
    errors.name = "이름을 입력해 주세요."
  if (mode === "signup" && fields.name.trim().length > 80)
    errors.name = "이름은 80자 이내로 입력해 주세요."
  if (
    ["login", "signup", "reset"].includes(mode) &&
    (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()) ||
      fields.email.trim().length > 254)
  )
    errors.email = "올바른 이메일 주소를 입력해 주세요."
  if (["login", "signup"].includes(mode)) {
    if (mode === "login" && !fields.password)
      errors.password = "비밀번호를 입력해 주세요."
    else if (
      mode === "signup" &&
      fields.password.length < passwordMinimum(minPasswordLength)
    )
      errors.password = `비밀번호를 ${passwordMinimum(minPasswordLength)}자 이상 입력해 주세요.`
    if (fields.password.length > 128)
      errors.password = "비밀번호는 128자 이내로 입력해 주세요."
  }
  if (mode === "signup" && !fields.consent)
    errors.consent = "이용 안내에 동의해 주세요."
  if (mode === "verify" && !/^\d{6}$/.test(fields.code))
    errors.code = "숫자 6자리 인증 코드를 입력해 주세요."
  return errors
}

const titles: Record<AuthMode, string> = {
  login: "다시 만나 반가워요.",
  signup: "새로운 가능성의 시작.",
  reset: "다시 시작할 수 있도록.",
  verify: "한 단계 더 안전하게.",
  social: "익숙한 계정으로 가볍게.",
}
const descriptions: Record<AuthMode, string> = {
  login: "이메일과 비밀번호를 입력해 주세요.",
  signup: "회원가입에 필요한 입력과 동의를 확인하세요.",
  reset: "비밀번호 재설정 안내를 요청하세요.",
  verify: "받은 인증 코드 6자리를 입력하세요.",
  social: "사용할 로그인 제공자를 선택하세요.",
}
const buttons: Record<AuthMode, string> = {
  login: "로그인",
  signup: "회원가입",
  reset: "재설정 안내 요청",
  verify: "코드 확인",
  social: "로그인 연결",
}
const completed: Record<AuthMode, string> = {
  login: "로그인 요청 완료",
  signup: "가입 요청 완료",
  reset: "재설정 요청 확인",
  verify: "인증 요청 완료",
  social: "로그인 연결 요청 완료",
}

export function AuthView(props: AuthViewProps) {
  // Changing modes remounts the screen before paint and aborts the old request.
  return (
    <AuthScreen
      key={props.mode}
      {...props}
    />
  )
}
function AuthScreen({
  mode,
  onAction,
  onResend,
  providers = [],
  onNotice,
  disabled = false,
  minPasswordLength = 8,
  resendCooldownSeconds = 30,
  consentLabel,
  verificationHint,
  demoMode = false,
}: AuthViewProps) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    providerList = useRef<HTMLDivElement>(null),
    failure = useRef<HTMLDivElement>(null),
    success = useRef<HTMLHeadingElement>(null)
  const [fields, setFields] = useState(emptyFields),
    [errors, setErrors] = useState<AuthFieldErrors>({}),
    [requestError, setRequestError] = useState("")
  const [busy, setBusy] = useState(false),
    [done, setDone] = useState(false),
    [show, setShow] = useState(false),
    [message, setMessage] = useState("")
  const [acceptedProvider, setAcceptedProvider] = useState("")
  const [focusTarget, setFocusTarget] = useState<
    "fields" | "feedback" | "code" | "start" | null
  >(null)
  const [resendUntil, setResendUntil] = useState(0),
    [remaining, setRemaining] = useState(0)
  const locked = useRef(false),
    mounted = useRef(false),
    generation = useRef(0),
    controller = useRef<AbortController | null>(null)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      generation.current++
      controller.current?.abort()
    }
  }, [])
  useEffect(() => {
    if (!resendUntil) return
    const timer = window.setInterval(() => {
      const next = Math.max(0, Math.ceil((resendUntil - Date.now()) / 1000))
      setRemaining(next)
      if (next === 0) window.clearInterval(timer)
    }, 250)
    return () => window.clearInterval(timer)
  }, [resendUntil])
  useEffect(() => {
    if (done) {
      const frame = requestAnimationFrame(() => success.current?.focus())
      return () => cancelAnimationFrame(frame)
    }
  }, [done])
  useEffect(() => {
    if (busy || !focusTarget) return
    const target =
      focusTarget === "fields"
        ? form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
        : focusTarget === "feedback"
          ? failure.current
          : focusTarget === "code"
            ? document.getElementById(id + "-code")
            : (form.current?.querySelector<HTMLInputElement>("input") ??
              providerList.current?.querySelector<HTMLButtonElement>(
                "button:not(:disabled)",
              ) ??
              providerList.current)
    target?.focus()
    setFocusTarget(null)
  }, [busy, focusTarget, id])
  function focusInvalid() {
    setFocusTarget("fields")
  }
  function update<K extends keyof AuthFields>(key: K, value: AuthFields[K]) {
    setFields((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
    setRequestError("")
    setMessage("")
  }
  function notice(text: string) {
    try {
      onNotice?.(text)
    } catch {
      /* Notification observers cannot change an accepted authentication result. */
    }
  }
  async function run(action: AuthAction | "resend") {
    if (
      locked.current ||
      disabled ||
      !mounted.current ||
      (action === "resend" && (!onResend || Date.now() < resendUntil))
    )
      return
    const token = ++generation.current,
      abort = new AbortController()
    controller.current = abort
    locked.current = true
    setBusy(true)
    setRequestError("")
    setMessage("")
    setShow(false)
    setFocusTarget(null)
    try {
      if (action === "resend") await onResend!({ signal: abort.signal })
      else await onAction(action, { signal: abort.signal })
      if (
        !mounted.current ||
        abort.signal.aborted ||
        token !== generation.current
      )
        return
      if (action === "resend") {
        const seconds = Number.isFinite(resendCooldownSeconds)
          ? Math.max(0, Math.min(3600, Math.trunc(resendCooldownSeconds)))
          : 30
        setResendUntil(Date.now() + seconds * 1000)
        setRemaining(seconds)
        setFields((current) => ({ ...current, code: "" }))
        setErrors({})
        const text = demoMode
          ? "예제 코드를 다시 확인해 주세요. SMS나 메일은 발송하지 않습니다."
          : "새 인증 코드를 요청했습니다."
        setMessage(text)
        notice(text)
        setFocusTarget("code")
      } else {
        setAcceptedProvider(
          action.kind === "social"
            ? (providerOptions.find(
                (provider) => provider.id === action.providerId,
              )?.label ?? action.providerId)
            : "",
        )
        setFields(emptyFields())
        setErrors({})
        setDone(true)
        notice(
          demoMode
            ? "인증 화면 미리보기를 완료했습니다. 실제 인증은 수행하지 않았습니다."
            : completed[mode],
        )
      }
    } catch (cause) {
      if (
        !mounted.current ||
        abort.signal.aborted ||
        token !== generation.current
      )
        return
      const safe = cause instanceof AuthActionError
      const next: AuthFieldErrors = {}
      if (safe)
        for (const key of fieldNames(mode)) {
          const text = cause.fieldErrors[key]
          if (typeof text === "string" && text.trim()) next[key] = text
        }
      setErrors(next)
      setRequestError(
        safe && cause.message.trim()
          ? cause.message
          : "요청을 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.",
      )
      if (Object.keys(next).length) focusInvalid()
      else setFocusTarget("feedback")
    } finally {
      if (mounted.current && token === generation.current) {
        locked.current = false
        controller.current = null
        setBusy(false)
      }
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (locked.current || disabled) return
    const next = validateAuthFields(mode, fields, minPasswordLength)
    setErrors(next)
    setRequestError("")
    setMessage("")
    if (Object.keys(next).length) {
      focusInvalid()
      return
    }
    const email = fields.email.trim()
    if (mode === "login")
      void run({ kind: "login", email, password: fields.password })
    if (mode === "signup")
      void run({
        kind: "signup",
        name: fields.name.trim(),
        email,
        password: fields.password,
        consent: true,
      })
    if (mode === "reset") void run({ kind: "reset", email })
    if (mode === "verify") void run({ kind: "verify", code: fields.code })
  }
  const control = (key: keyof AuthFields) => ({
    id: id + "-" + key,
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? id + "-" + key + "-error" : undefined,
  })
  const providerOptions = [
    ...new Map(
      providers
        .filter((provider) => provider.id)
        .map((provider) => [provider.id, provider]),
    ).values(),
  ]
  return (
    <InputExampleFrame
      title={titles[mode]}
      description={
        mode === "verify"
          ? (verificationHint ?? descriptions.verify)
          : descriptions[mode]
      }
      icon={
        mode === "verify" || mode === "social" ? (
          <ShieldCheck aria-hidden="true" />
        ) : mode === "reset" ? (
          <KeyRound aria-hidden="true" />
        ) : (
          <Mail aria-hidden="true" />
        )
      }
    >
      {done ? (
        <div className="auth-completion">
          <div className="auth-completion-icon">
            <Check
              size={30}
              aria-hidden="true"
            />
          </div>
          <h4
            tabIndex={-1}
            ref={success}
          >
            {demoMode ? buttons[mode] + " 미리보기 완료" : completed[mode]}
          </h4>
          {mode === "social" && (
            <strong className="auth-accepted-provider">
              {acceptedProvider}
            </strong>
          )}
          <p>
            {demoMode
              ? "화면 흐름만 확인했습니다. 실제 인증·계정 생성·메일 발송은 없습니다."
              : mode === "reset"
                ? "등록된 계정이면 안내를 받을 수 있습니다."
                : "요청을 처리했습니다. 다음 화면은 서비스에서 연결하세요."}
          </p>
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            onClick={() => {
              setDone(false)
              setErrors({})
              setRequestError("")
              setFocusTarget("start")
            }}
          >
            {demoMode ? "다시 체험하기" : "다시 입력하기"}
          </Button>
        </div>
      ) : mode === "social" ? (
        <div
          className="auth-provider-list"
          ref={providerList}
          tabIndex={-1}
        >
          {providerOptions.length ? (
            providerOptions.map((provider) => (
              <Button
                type="button"
                variant="outline"
                key={provider.id}
                disabled={disabled || busy || provider.disabled}
                onClick={() =>
                  void run({ kind: "social", providerId: provider.id })
                }
              >
                <span
                  className="auth-provider-symbol"
                  aria-hidden="true"
                >
                  {provider.symbol ?? Array.from(provider.label)[0]}
                </span>
                <span>{provider.label}로 계속하기</span>
                <ArrowRight aria-hidden="true" />
              </Button>
            ))
          ) : (
            <ContentState
              state="empty"
              title="사용 가능한 로그인 수단이 없습니다."
              description="서비스의 로그인 제공자 설정을 확인하세요."
            />
          )}
        </div>
      ) : (
        <form
          ref={form}
          onSubmit={submit}
          noValidate
          className="auth-form"
        >
          {mode === "signup" && (
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor={id + "-name"}>이름</FieldLabel>
              <Input
                {...control("name")}
                value={fields.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="예: 김지우"
                autoComplete={demoMode ? "off" : "name"}
                maxLength={80}
                disabled={disabled || busy}
              />
              {errors.name && (
                <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
              )}
            </Field>
          )}
          {["login", "signup", "reset"].includes(mode) && (
            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor={id + "-email"}>이메일</FieldLabel>
              <Input
                {...control("email")}
                type="email"
                value={fields.email}
                onChange={(e) => update("email", e.target.value)}
                autoComplete={
                  demoMode ? "off" : mode === "login" ? "username" : "email"
                }
                placeholder="demo@example.com"
                maxLength={254}
                disabled={disabled || busy}
              />
              {errors.email && (
                <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
              )}
            </Field>
          )}
          {["login", "signup"].includes(mode) && (
            <Field data-invalid={!!errors.password}>
              <FieldLabel htmlFor={id + "-password"}>
                {demoMode ? "예제 비밀번호" : "비밀번호"}
              </FieldLabel>
              <InputGroup
                onBlur={(event) => {
                  if (
                    !(event.relatedTarget instanceof Node) ||
                    !event.currentTarget.contains(event.relatedTarget)
                  )
                    setShow(false)
                }}
              >
                <InputGroupInput
                  {...control("password")}
                  type={show ? "text" : "password"}
                  value={fields.password}
                  onChange={(e) => update("password", e.target.value)}
                  autoComplete={
                    demoMode
                      ? "off"
                      : mode === "signup"
                        ? "new-password"
                        : "current-password"
                  }
                  maxLength={128}
                  disabled={disabled || busy}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    type="button"
                    size="icon"
                    aria-label={show ? "비밀번호 숨기기" : "비밀번호 보기"}
                    aria-pressed={show}
                    disabled={disabled || busy}
                    onClick={() => setShow((value) => !value)}
                  >
                    {show ? (
                      <EyeOff aria-hidden="true" />
                    ) : (
                      <Eye aria-hidden="true" />
                    )}
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              {errors.password && (
                <FieldError id={id + "-password-error"}>
                  {errors.password}
                </FieldError>
              )}
              {mode === "signup" && (
                <FieldDescription>
                  비밀번호 {passwordMinimum(minPasswordLength)}~128자 · 최종
                  정책은 인증 서비스에서 확인합니다.
                </FieldDescription>
              )}
            </Field>
          )}
          {mode === "verify" && (
            <Field data-invalid={!!errors.code}>
              <FieldLabel htmlFor={id + "-code"}>인증 코드 6자리</FieldLabel>
              <Input
                {...control("code")}
                inputMode="numeric"
                className="auth-code-input"
                maxLength={6}
                placeholder="000000"
                value={fields.code}
                onChange={(e) =>
                  update(
                    "code",
                    e.target.value
                      .normalize("NFKC")
                      .replace(/\D/g, "")
                      .slice(0, 6),
                  )
                }
                onPaste={(event) => {
                  event.preventDefault()
                  update(
                    "code",
                    event.clipboardData
                      .getData("text")
                      .normalize("NFKC")
                      .replace(/\D/g, "")
                      .slice(0, 6),
                  )
                }}
                autoComplete={demoMode ? "off" : "one-time-code"}
                disabled={disabled || busy}
              />
              {errors.code && (
                <FieldError id={id + "-code-error"}>{errors.code}</FieldError>
              )}
            </Field>
          )}
          {mode === "signup" && (
            <Field data-invalid={!!errors.consent}>
              <div className="auth-consent">
                <Checkbox
                  {...control("consent")}
                  checked={fields.consent}
                  onCheckedChange={(value) => update("consent", value === true)}
                  disabled={disabled || busy}
                />
                <FieldLabel htmlFor={id + "-consent"}>
                  {consentLabel ??
                    (demoMode
                      ? "데모 이용 안내를 확인했습니다."
                      : "이용약관 및 개인정보 처리 안내에 동의합니다.")}
                </FieldLabel>
              </div>
              {errors.consent && (
                <FieldError id={id + "-consent-error"}>
                  {errors.consent}
                </FieldError>
              )}
            </Field>
          )}
          <Button
            className="auth-submit"
            type="submit"
            disabled={disabled || busy}
            aria-busy={busy}
          >
            {busy ? (
              <Loader2
                className="animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
            ) : (
              <ArrowRight aria-hidden="true" />
            )}
            {busy ? "처리 중…" : buttons[mode] + (demoMode ? " 미리보기" : "")}
          </Button>
          {mode === "verify" && onResend && (
            <Button
              type="button"
              variant="ghost"
              disabled={disabled || busy || remaining > 0}
              onClick={() => void run("resend")}
            >
              {remaining > 0
                ? `${remaining}초 후 다시 요청`
                : demoMode
                  ? "코드 다시 확인하기"
                  : "인증 코드 다시 요청"}
            </Button>
          )}
        </form>
      )}
      {(busy || requestError || message) && (
        <div
          className="auth-feedback"
          ref={failure}
          tabIndex={-1}
        >
          {busy && (
            <FormFeedback
              tone="info"
              title="처리 중입니다. 잠시 기다려 주세요."
            />
          )}
          {requestError && (
            <FormFeedback
              tone="error"
              title={requestError}
            >
              입력은 유지됩니다. 내용을 확인한 뒤 다시 요청해 주세요.
            </FormFeedback>
          )}
          {message && (
            <FormFeedback
              tone="success"
              title={message}
            />
          )}
        </div>
      )}
      <InputExampleNote>
        {demoMode
          ? "실제 인증·계정 생성·메일 발송은 없습니다. 예제 정보로 체험하세요."
          : "인증·권한 검사·메일 발송·외부 로그인 연결은 서비스 콜백에서 처리합니다."}
      </InputExampleNote>
    </InputExampleFrame>
  )
}


```

### InputExampleFrame.tsx

설치 위치: @components/nfunction/example-auth-3/InputExampleFrame.tsx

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

설치 위치: @components/nfunction/example-auth-3/input-example.css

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

### auth-demo.samples.json

설치 위치: @components/nfunction/example-auth-3/auth-demo.samples.json

```
{
  "providers": [
    {
      "id": "google",
      "label": "Google",
      "symbol": "G"
    },
    {
      "id": "github",
      "label": "GitHub",
      "symbol": "⌘"
    },
    {
      "id": "apple",
      "label": "Apple",
      "symbol": "A"
    }
  ],
  "demoVerificationCode": "123456"
}

```

### auth-demo.schema.json

설치 위치: @components/nfunction/example-auth-3/auth-demo.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Auth example sample data (not production credentials)",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "providers",
    "demoVerificationCode"
  ],
  "properties": {
    "providers": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string",
            "minLength": 1
          },
          "symbol": {
            "type": "string"
          },
          "disabled": {
            "type": "boolean"
          }
        }
      }
    },
    "demoVerificationCode": {
      "type": "string",
      "pattern": "^[0-9]{6}$"
    }
  }
}

```

## Props 및 사용 계약

```
export type AuthMode = "login" | "signup" | "reset" | "verify" | "social"

export type AuthProvider = {
  id: string
  label: string
  symbol?: string
  disabled?: boolean
}

export type AuthFields = {
  name: string
  email: string
  password: string
  code: string
  consent: boolean
}

export type AuthFieldErrors = Partial<Record<keyof AuthFields, string>>

export type AuthAction =
  | { kind: "login"; email: string; password: string }
  | {
      kind: "signup"
      name: string
      email: string
      password: string
      consent: true
    }
  | { kind: "reset"; email: string }
  | { kind: "verify"; code: string }
  | { kind: "social"; providerId: string }

export type AuthRequestContext = { signal: AbortSignal }

export type AuthViewProps = {
  mode: AuthMode
  onAction: (
    action: AuthAction,
    context: AuthRequestContext,
  ) => Promise<void> | void
  onResend?: (context: AuthRequestContext) => Promise<void> | void
  providers?: readonly AuthProvider[]
  onNotice?: (message: string) => void
  disabled?: boolean
  minPasswordLength?: number
  resendCooldownSeconds?: number
  consentLabel?: ReactNode
  verificationHint?: string
  /** Only the sample wrapper enables demo copy and turns off credential autofill. */
  demoMode?: boolean
}
```

## 설치 파일

- @components/nfunction/example-auth-3/VerifyCodeExample.tsx
- @components/nfunction/example-auth-3/auth-shared.tsx
- @components/nfunction/example-auth-3/InputExampleFrame.tsx
- @components/nfunction/example-auth-3/input-example.css
- @components/nfunction/example-auth-3/auth-demo.samples.json
- @components/nfunction/example-auth-3/auth-demo.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-auth-3.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-auth-3-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-auth-3-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-auth-3-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
