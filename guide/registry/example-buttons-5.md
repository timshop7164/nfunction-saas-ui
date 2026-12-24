# NFunction — 버튼 · 위험

ID: example-buttons-5

Buttons 행동의 시작을 만드는 작지만 중요한 선택. button action 클릭

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-buttons-5
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-buttons-5.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### DestructiveButtonExample.tsx

설치 위치: @components/nfunction/example-buttons-5/DestructiveButtonExample.tsx

```
"use client"

/** 버튼 · 위험
 * DestructiveButtonExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

/** 선택한 버튼 하나의 예제입니다. button-shared.tsx, ButtonExampleFrame.tsx,
 * button-example.css를 함께 복사하세요. 공통 화면 틀과 전용 스타일이 필요합니다.
 * onAction 미연결 시 메모리 데모이며 실제 생성/삭제/저장은 하지 않습니다.
 */
import { ButtonView, type ButtonViewProps } from "./button-shared"

type Props = Omit<ButtonViewProps, "variant">
export default function DestructiveButtonExample({ size = "default", label = "프로젝트 만들기", disabled = false, radius, ...props }: Props = {}) {
  return (
    <ButtonView
      {...props}
      variant="destructive"
      size={size}
      label={label}
      disabled={disabled}
      radius={radius}
    />
  )
}
export { ButtonView, ButtonActionError } from "./button-shared"
export type { ButtonViewProps, ButtonAction, ButtonRequestContext } from "./button-shared"

```

### button-shared.tsx

설치 위치: @components/nfunction/example-buttons-5/button-shared.tsx

```
"use client"

/** ButtonExampleFrame.tsx와 button-example.css를 함께 사용하세요.
 * 고정 API/저장소를 사용하지 않습니다. 실제 작업은 onAction으로 연결합니다.
 * 연결 전에는 메모리에서만 대기/완료를 시연합니다.
 */
import { useEffect, useRef, useState } from "react"
import { Folder, Loader2, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FormFeedback } from "@/components/ui/form-feedback"
import { ButtonExampleFrame } from "./ButtonExampleFrame"

export type ButtonStyle =
  "default" | "secondary" | "outline" | "ghost" | "link" | "destructive"
export type ButtonAction = { kind: "primary" | "context" }
export type ButtonRequestContext = { signal: AbortSignal }
export type ButtonViewProps = {
  variant: ButtonStyle
  size?: "sm" | "default" | "lg"
  label?: string
  disabled?: boolean
  radius?: number
  onAction?: (
    action: ButtonAction,
    context: ButtonRequestContext,
  ) => Promise<void> | void
  onNotice?: (message: string) => void
}
/** Only explicitly user-safe errors are displayed; other exceptions stay generic. */
export class ButtonActionError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "ButtonActionError"
  }
}
function previewAction(signal: AbortSignal, delay: number) {
  return new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Aborted", "AbortError"))
      return
    }
    const finish = () => {
      signal.removeEventListener("abort", cancel)
      resolve()
    }
    const timer = setTimeout(finish, delay)
    function cancel() {
      clearTimeout(timer)
      signal.removeEventListener("abort", cancel)
      reject(new DOMException("Aborted", "AbortError"))
    }
    signal.addEventListener("abort", cancel, { once: true })
  })
}
export function ButtonView({
  variant,
  size = "default",
  label = "프로젝트 만들기",
  disabled = false,
  radius,
  onAction,
  onNotice,
}: ButtonViewProps) {
  const [pending, setPending] = useState<ButtonAction["kind"] | null>(null)
  const [result, setResult] = useState<{
    tone: "success" | "error"
    title: string
  } | null>(null)
  const mounted = useRef(false),
    controller = useRef<AbortController | null>(null),
    lastAction = useRef<ButtonAction>({ kind: "primary" })
  const unavailable = disabled || pending !== null
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      controller.current?.abort()
      controller.current = null
    }
  }, [])
  useEffect(() => {
    if (disabled) {
      controller.current?.abort()
      controller.current = null
      setPending(null)
      setResult(null)
    }
  }, [disabled])
  async function run(action: ButtonAction) {
    if (disabled || controller.current || !mounted.current) return
    const request = new AbortController()
    controller.current = request
    lastAction.current = action
    setPending(action.kind)
    setResult(null)
    try {
      if (onAction) await onAction(action, { signal: request.signal })
      else
        await previewAction(request.signal, action.kind === "primary" ? 900 : 0)
      if (
        !mounted.current ||
        request.signal.aborted ||
        controller.current !== request
      )
        return
      const title = onAction
        ? "요청한 작업을 완료했습니다."
        : "버튼 동작 미리보기를 완료했습니다."
      setResult({ tone: "success", title })
      try {
        onNotice?.(title)
      } catch {
        /* Observers do not alter the action result. */
      }
    } catch (error) {
      if (
        !mounted.current ||
        request.signal.aborted ||
        controller.current !== request
      )
        return
      setResult({
        tone: "error",
        title:
          error instanceof ButtonActionError && error.message.trim()
            ? error.message
            : "작업을 완료하지 못했습니다. 다시 시도해 주세요.",
      })
    } finally {
      if (mounted.current && controller.current === request) {
        controller.current = null
        setPending(null)
      }
    }
  }
  return (
    <ButtonExampleFrame radius={radius}>
      <span className="button-example-overline">
        YOUR NEXT GREAT IDEA STARTS HERE.
      </span>
      <div className="button-example-focus">
        <Button
          type="button"
          variant={variant}
          size={size}
          disabled={unavailable}
          aria-busy={pending === "primary"}
          onClick={() => void run({ kind: "primary" })}
        >
          {pending === "primary" ? (
            <Loader2
              className="animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Plus aria-hidden="true" />
          )}
          {pending === "primary" ? "처리 중…" : label || "프로젝트 만들기"}
        </Button>
      </div>
      <p className="button-example-description">
        {variant === "ghost"
          ? "고스트 버튼은 기본 배경이 투명합니다. 마우스나 키보드로 강조 상태를 확인하세요."
          : variant === "link"
            ? "링크 모양의 동작 버튼입니다. 실제 페이지 이동은 Button의 asChild와 a를 조합하세요."
            : "클릭해서 로딩과 완료 피드백을 확인해 보세요."}
      </p>
      <div className="button-example-context">
        <span>제품 속에서는 이렇게.</span>
        <div>
          <span>
            <Folder aria-hidden="true" />내 프로젝트
          </span>
          <Button
            type="button"
            variant={variant}
            size="sm"
            disabled={unavailable}
            aria-busy={pending === "context"}
            onClick={() => void run({ kind: "context" })}
          >
            {pending === "context" ? (
              <Loader2
                className="animate-spin"
                aria-hidden="true"
              />
            ) : (
              <Plus aria-hidden="true" />
            )}
            {pending === "context" ? "처리 중…" : "새 프로젝트"}
          </Button>
        </div>
      </div>
      <div className="button-example-feedback">
        {pending ? (
          <FormFeedback title="작업을 처리하고 있습니다." />
        ) : result ? (
          <FormFeedback
            tone={result.tone}
            title={result.title}
            onRetry={
              result.tone === "error" && !disabled
                ? () => void run(lastAction.current)
                : undefined
            }
          />
        ) : (
          <p className="button-example-note">
            {onAction
              ? "연결한 작업의 결과를 이곳에 표시합니다."
              : "메모리 데모입니다. 실제 생성·삭제·저장은 하지 않습니다."}
          </p>
        )}
      </div>
    </ButtonExampleFrame>
  )
}

```

### ButtonExampleFrame.tsx

설치 위치: @components/nfunction/example-buttons-5/ButtonExampleFrame.tsx

```
"use client"

/** 공통 화면 틀과 button-example.css는 선택 버튼 예제의 필수 파일입니다. */
import type { CSSProperties, ReactNode } from "react"
import "./button-example.css"

export function ButtonExampleFrame({
  children,
  radius,
}: {
  children: ReactNode
  radius?: number
}) {
  const style =
    radius !== undefined && Number.isFinite(radius)
      ? ({ "--radius": Math.max(0, radius) + "px" } as CSSProperties)
      : undefined
  return (
    <section
      className="sul-button-example"
      style={style}
    >
      {children}
    </section>
  )
}

```

### button-example.css

설치 위치: @components/nfunction/example-buttons-5/button-example.css

```
.sul-button-example {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: var(--space-32) var(--space-16) var(--space-16);
  color: var(--foreground);
  text-align: center;
}

.sul-button-example .button-example-overline {
  font-size: var(--font-12);
  letter-spacing: 0.12em;
  color: var(--muted-foreground);
  overflow-wrap: anywhere;
}

.sul-button-example .button-example-focus {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: var(--space-120);
}

.sul-button-example [data-slot="button"] {
  max-width: 100%;
  height: auto;
  min-height: calc(var(--theme-control-height) * 44 / 36);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-button-example .button-example-description,
.sul-button-example .button-example-note {
  margin: 0;
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.sul-button-example .button-example-focus [data-size="default"] {
  min-height: calc(var(--theme-control-height) * 48 / 36);
}

.sul-button-example .button-example-focus [data-size="lg"] {
  min-height: calc(var(--theme-control-height) * 52 / 36);
}

.sul-button-example .button-example-context {
  width: 100%;
  max-width: var(--space-360);
  margin: var(--space-32) auto 0;
  overflow: hidden;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  text-align: left;
}

.sul-button-example .button-example-context > span {
  display: block;
  padding: var(--space-12) var(--space-16);
  border-bottom: var(--theme-border-width) solid var(--border);
  background: var(--muted);
  color: var(--foreground);
  font-size: var(--font-12);
}

.sul-button-example .button-example-context > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-12);
  padding: var(--space-16);
}

.sul-button-example .button-example-context > div > span {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  color: var(--foreground);
  font-size: var(--font-14);
}

.sul-button-example .button-example-context > div > span > svg {
  width: var(--space-16);
  height: var(--space-16);
  flex-shrink: 0;
}

.sul-button-example .button-example-feedback {
  max-width: var(--space-360);
  margin: var(--space-20) auto 0;
  text-align: left;
}

.sul-button-example .button-example-feedback [data-slot="alert-description"] {
  margin-top: var(--space-12);
}

```

## Props 및 사용 계약

```
export type ButtonStyle =
  "default" | "secondary" | "outline" | "ghost" | "link" | "destructive"

export type ButtonAction = { kind: "primary" | "context" }

export type ButtonRequestContext = { signal: AbortSignal }

export type ButtonViewProps = {
  variant: ButtonStyle
  size?: "sm" | "default" | "lg"
  label?: string
  disabled?: boolean
  radius?: number
  onAction?: (
    action: ButtonAction,
    context: ButtonRequestContext,
  ) => Promise<void> | void
  onNotice?: (message: string) => void
}
```

## 설치 파일

- @components/nfunction/example-buttons-5/DestructiveButtonExample.tsx
- @components/nfunction/example-buttons-5/button-shared.tsx
- @components/nfunction/example-buttons-5/ButtonExampleFrame.tsx
- @components/nfunction/example-buttons-5/button-example.css

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-buttons-5.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-buttons-5-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-buttons-5-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-buttons-5-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
