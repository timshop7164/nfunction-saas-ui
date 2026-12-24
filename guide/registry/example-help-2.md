# NFunction — 툴팁·팝오버 · 빠른 설정

ID: example-help-2

Tooltip & Popover 설명과 작은 작업을 가장 가까운 곳에. tooltip popover 도움말 설명 호버 카드 툴팁 팝오버

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-help-2
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-help-2.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### QuickSettingsExample.tsx

설치 위치: @components/nfunction/example-help-2/QuickSettingsExample.tsx

```
"use client"

/** 툴팁·팝오버 · 빠른 설정
 * QuickSettingsExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { useEffect, useId, useRef, useState, type FormEvent } from "react"
import { SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { HelpExampleFrame } from "./HelpExampleFrame"
import {
  HelpResult,
  helpRecords,
  useHelpOpen,
  useHelpScopeReset,
  useHelpRequest,
  validHelpSettings,
  type HelpOpenProps,
  type HelpSettings,
  type HelpRequestContext,
} from "./help-shared"
import sampleData from "./quick-settings.samples.json"
export { HelpActionError } from "./help-shared"
export type QuickSettingsProps = HelpOpenProps & {
  value?: HelpSettings
  onValueChange?: (settings: HelpSettings) => void
  rows?: readonly { id: string; label: string }[]
  onApply?: (
    settings: HelpSettings,
    context: HelpRequestContext,
  ) => Promise<void> | void
}
export default function QuickSettingsExample({
  value,
  onValueChange,
  rows = sampleData.rows,
  onApply,
  open,
  onOpenChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: QuickSettingsProps = {}) {
  const id = useId(),
    trigger = useRef<HTMLButtonElement>(null),
    summary = useRef<HTMLDivElement>(null)
  const [localValue, setLocalValue] = useState<HelpSettings>(
      sampleData.settings as HelpSettings,
    ),
    current = value ?? localValue
  const [draft, setDraft] = useState<HelpSettings>(current)
  const [shown, change] = useHelpOpen(open, onOpenChange),
    scope = JSON.stringify([accountKey, resetKey]),
    request = useHelpRequest(disabled, scope)
  useHelpScopeReset(scope, () => {
    change(false)
    setLocalValue(sampleData.settings as HelpSettings)
  })
  useEffect(() => {
    if (!shown) request.cancel()
    else {
      setDraft({ ...current })
    }
  }, [shown, request.cancel])
  useEffect(() => {
    if (disabled || !validHelpSettings(current)) {
      request.cancel()
      change(false)
    }
  }, [disabled, current, request.cancel])
  function show(next: boolean) {
    if (request.busy) return
    if (next) {
      setDraft({ ...current })
      request.cancel()
    }
    change(next)
  }
  function apply(event?: FormEvent) {
    event?.preventDefault()
    if (!validHelpSettings(draft)) return
    const next = { ...draft }
    void request.run(
      (context) => onApply?.(next, context),
      () => {
        if (value === undefined) setLocalValue(next)
        onValueChange?.(next)
        change(false)
      },
    )
  }
  return (
    <HelpExampleFrame
      title="작은 설정은 그 자리에서."
      description="설정을 바꾸고 적용·취소를 비교해 보세요."
    >
      <div
        ref={summary}
        tabIndex={-1}
        className="sul-help-settings-preview"
        data-density={current.density}
      >
        <h4>내 대시보드</h4>
        {validHelpSettings(current) ? (
          <>
            {current.charts && (
              <div
                className="sul-help-chart"
                aria-label="예제 차트"
              >
                {sampleData.bars.map((height, index) => (
                  <i
                    key={index}
                    style={{ height: height + "%" }}
                  />
                ))}
              </div>
            )}
            {helpRecords(rows).map((row) => (
              <p key={row.id}>{row.label}</p>
            ))}
          </>
        ) : (
          <p role="status">표시 설정을 확인해 주세요.</p>
        )}
      </div>
      <Popover
        open={shown && validHelpSettings(current)}
        onOpenChange={show}
      >
        <PopoverTrigger asChild>
          <Button
            ref={trigger}
            type="button"
            variant="outline"
            disabled={disabled || request.busy || !validHelpSettings(current)}
          >
            <SlidersHorizontal aria-hidden="true" />
            빠른 설정
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="sul-help-popover"
          aria-labelledby={id + "-title"}
          aria-describedby={id + "-description"}
          onEscapeKeyDown={(event) => {
            if (request.busy) event.preventDefault()
          }}
          onInteractOutside={(event) => {
            if (request.busy) event.preventDefault()
          }}
          onCloseAutoFocus={(event) => {
            if (!trigger.current || trigger.current.disabled) {
              event.preventDefault()
              summary.current?.focus()
            }
          }}
        >
          <form onSubmit={apply}>
            <h4 id={id + "-title"}>대시보드 표시</h4>
            <p id={id + "-description"}>
              설정을 적용하면 미리보기에 반영됩니다.
            </p>
            <div className="sul-help-field">
              <Label htmlFor={id + "-density"}>행 간격</Label>
              <Select
                value={draft.density}
                disabled={disabled || request.busy}
                onValueChange={(value) => {
                  if (value === "comfortable" || value === "compact") {
                    setDraft((current) => ({ ...current, density: value }))
                    request.cancel()
                  }
                }}
              >
                <SelectTrigger id={id + "-density"}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="comfortable">기본</SelectItem>
                  <SelectItem value="compact">촘촘하게</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="sul-help-switch">
              <Label htmlFor={id + "-charts"}>차트 표시</Label>
              <Switch
                id={id + "-charts"}
                checked={draft.charts}
                disabled={disabled || request.busy}
                onCheckedChange={(charts) => {
                  setDraft((current) => ({ ...current, charts }))
                  request.cancel()
                }}
              />
            </div>
            <HelpResult
              request={request}
              retry={() => apply()}
              disabled={disabled}
            />
            <div className="sul-help-tools">
              <Button
                type="button"
                variant="outline"
                disabled={request.busy}
                onClick={() => show(false)}
              >
                취소
              </Button>
              <Button
                type="submit"
                disabled={disabled || request.busy}
              >
                설정 적용
              </Button>
            </div>
          </form>
        </PopoverContent>
      </Popover>
      {validHelpSettings(current) && (
        <p
          role="status"
          className="sul-help-quiet"
        >
          {current.density === "compact" ? "촘촘하게" : "기본"} 간격 · 차트{" "}
          {current.charts ? "표시" : "숨김"}
        </p>
      )}
    </HelpExampleFrame>
  )
}

```

### help-shared.tsx

설치 위치: @components/nfunction/example-help-2/help-shared.tsx

```
"use client"

import { FormFeedback } from "@/components/ui/form-feedback"
import { useCallback, useEffect, useRef, useState } from "react"

export type HelpRequestContext = { signal: AbortSignal }
/** 사용자에게 공개해도 되는 오류만 이 타입으로 전달하세요. */
export class HelpActionError extends Error {}

/** 중복 실행을 막고 취소·화면 해제 후 도착한 결과를 무시합니다. */
export function useHelpRequest(disabled = false, resourceKey = "") {
  const active = useRef<AbortController | null>(null)
  const mounted = useRef(false)
  const [status, setStatus] = useState<
    "idle" | "loading" | "error" | "success"
  >("idle")
  const [error, setError] = useState("")
  const cancel = useCallback(() => {
    active.current?.abort()
    active.current = null
    if (mounted.current) {
      setStatus("idle")
      setError("")
    }
  }, [])
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      active.current?.abort()
      active.current = null
    }
  }, [])
  useEffect(() => {
    cancel()
  }, [disabled, resourceKey, cancel])
  async function run(
    task: (context: HelpRequestContext) => Promise<void> | void,
    success?: () => void,
  ) {
    if (disabled || active.current || !mounted.current) return
    const controller = new AbortController()
    active.current = controller
    setStatus("loading")
    setError("")
    try {
      await task({ signal: controller.signal })
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setStatus("success")
      success?.()
    } catch (failure) {
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setError(
        failure instanceof HelpActionError
          ? failure.message
          : "처리하지 못했습니다. 잠시 후 다시 시도해 주세요.",
      )
      setStatus("error")
    }
  }
  return { status, error, busy: status === "loading", run, cancel }
}

export function helpRecords<T extends { id: string }>(
  records: readonly T[],
): T[] {
  const seen = new Set<string>()
  return records.filter((record) => {
    if (
      !record ||
      typeof record.id !== "string" ||
      !record.id.trim() ||
      seen.has(record.id)
    )
      return false
    seen.add(record.id)
    return true
  })
}

export type HelpOpenProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}
export function useHelpOpen(
  open: boolean | undefined,
  onOpenChange?: (open: boolean) => void,
) {
  const [local, setLocal] = useState(false)
  function change(value: boolean) {
    if (open === undefined) setLocal(value)
    onOpenChange?.(value)
  }
  return [open ?? local, change] as const
}
export function useHelpScopeReset(scope: string, reset: () => void) {
  const previous = useRef(scope)
  useEffect(() => {
    if (previous.current !== scope) {
      previous.current = scope
      reset()
    }
  }, [scope])
}
export function HelpResult({
  request,
  retry,
  success,
  disabled = false,
}: {
  request: { busy: boolean; error: string; status: string }
  retry?: () => void
  success?: string
  disabled?: boolean
}) {
  if (request.busy)
    return (
      <p
        role="status"
        className="sul-help-quiet"
      >
        처리 중입니다…
      </p>
    )
  if (request.error)
    return (
      <FormFeedback
        tone="error"
        title="처리하지 못했습니다."
        onRetry={retry}
        busy={disabled}
      >
        {request.error}
      </FormFeedback>
    )
  return request.status === "success" && success ? (
    <p
      role="status"
      className="sul-help-quiet"
    >
      {success}
    </p>
  ) : null
}
export type HelpSettings = {
  density: "comfortable" | "compact"
  charts: boolean
}
export function validHelpSettings(value: HelpSettings) {
  return (
    !!value &&
    ["comfortable", "compact"].includes(value.density) &&
    typeof value.charts === "boolean"
  )
}
export type HelpMember = {
  id: string
  name: string
  role: string
  team: string
  status: string
  bio: string
  initials: string
}
export function validHelpMember(
  value: HelpMember | null | undefined,
): value is HelpMember {
  return (
    !!value &&
    ["id", "name", "role", "team", "status", "bio", "initials"].every(
      (key) => typeof value[key as keyof HelpMember] === "string",
    ) &&
    !!value.id.trim() &&
    !!value.name.trim()
  )
}

```

### HelpExampleFrame.tsx

설치 위치: @components/nfunction/example-help-2/HelpExampleFrame.tsx

```
"use client"
import { useId, type ReactNode } from "react"
import { HelpCircle } from "lucide-react"
import "./help-example.css"
export function HelpExampleFrame({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  const id = useId()
  return (
    <section
      className="sul-help-example"
      aria-labelledby={id}
    >
      <header className="sul-help-heading">
        <HelpCircle aria-hidden="true" />
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="sul-help-content">{children}</div>
      <p className="sul-help-note">
        아이콘의 이름과 주요 상태는 설명을 열지 않아도 확인할 수 있습니다.
      </p>
    </section>
  )
}

```

### help-example.css

설치 위치: @components/nfunction/example-help-2/help-example.css

```
.sul-help-example {
  width: min(100%, var(--space-640));
  min-width: 0;
  margin: 0 auto;
  padding: var(--space-28);
  color: var(--foreground);
  background: var(--card);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-help-heading {
  margin-bottom: var(--space-24);
}
.sul-help-heading > svg {
  width: var(--space-40);
  height: var(--space-40);
  padding: var(--space-10);
  margin-bottom: var(--space-18);
  background: var(--muted);
  border-radius: var(--radius);
}
.sul-help-heading h3 {
  margin: 0 0 var(--space-10);
  font-size: var(--font-23);
  font-weight: 600;
  line-height: 1.6;
  word-break: keep-all;
  overflow-wrap: anywhere;
}
.sul-help-heading p,
.sul-help-quiet,
.sul-help-note {
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.sul-help-content {
  display: grid;
  gap: var(--space-20);
  min-width: 0;
  justify-items: start;
}
.sul-help-tools {
  display: flex;
  gap: var(--space-12);
  flex-wrap: wrap;
  align-items: center;
  min-width: 0;
}
.sul-help-example button:not([role="switch"]),
.sul-help-popover button:not([role="switch"]),
.sul-help-popover [data-slot="select-trigger"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}
.sul-help-example button:not([role="switch"]),
.sul-help-popover button:not([role="switch"]) {
  height: auto;
  white-space: normal;
  padding-block: var(--space-10);
}
.sul-help-tooltip {
  max-width: min(var(--space-320), calc(100vw - var(--space-32)));
  font-size: var(--font-13);
  line-height: 1.7;
  overflow-wrap: anywhere;
}
.sul-help-popover {
  width: min(var(--space-340), calc(100vw - var(--space-32)));
  max-height: calc(100dvh - var(--space-48));
  overflow-y: auto;
  display: grid;
  gap: var(--space-16);
  padding: var(--space-22);
  border-radius: var(--radius);
  color: var(--foreground);
}
.sul-help-popover h4 {
  font-weight: 600;
  font-size: var(--font-17);
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.sul-help-popover p {
  line-height: 1.8;
  font-size: var(--font-14);
  overflow-wrap: anywhere;
}
.sul-help-popover small {
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.8;
}
.sul-help-popover form {
  display: grid;
  gap: var(--space-20);
  min-width: 0;
}
.sul-help-formula {
  padding: var(--space-14);
  background: var(--muted);
  border-radius: var(--radius);
}
.sul-help-metric {
  display: grid;
  gap: var(--space-12);
  min-width: 0;
  width: 100%;
  padding: var(--space-24);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-help-metric > strong {
  font-size: clamp(var(--font-25), 4vw, var(--font-36));
  font-weight: 600;
  overflow-wrap: anywhere;
}
.sul-help-metric > p {
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.8;
}
.sul-help-settings-preview {
  display: grid;
  gap: var(--space-18);
  width: 100%;
  min-width: 0;
  padding: var(--space-22);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-help-settings-preview h4 {
  font-weight: 600;
  line-height: 1.7;
}
.sul-help-settings-preview > p {
  padding-block: var(--space-12);
  border-bottom: var(--theme-border-width) solid var(--border);
  overflow-wrap: anywhere;
  line-height: 1.7;
}
.sul-help-settings-preview[data-density="compact"] {
  gap: var(--space-10);
}
.sul-help-settings-preview[data-density="compact"] > p {
  padding-block: var(--space-6);
}
.sul-help-chart {
  display: flex;
  align-items: end;
  gap: var(--space-8);
  height: var(--space-90);
  min-width: 0;
}
.sul-help-chart i {
  flex: 1;
  min-width: 0;
  background: var(--primary);
  border-radius: calc(var(--radius) * 3 / 8) calc(var(--radius) * 3 / 8) 0 0;
}
.sul-help-field {
  display: grid;
  gap: var(--space-10);
  min-width: 0;
}
.sul-help-field [data-slot="select-trigger"] {
  width: 100%;
}
.sul-help-switch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-16);
  min-height: var(--space-44);
}
.sul-help-switch label {
  min-height: var(--space-44);
  display: flex;
  align-items: center;
}
.sul-help-example .sul-help-member-trigger {
  min-height: var(--space-72);
  height: auto;
  max-width: 100%;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: var(--space-14);
  padding: var(--space-16);
}
.sul-help-member-trigger > span:not([data-slot="avatar"]) {
  display: grid;
  gap: var(--space-5);
  min-width: 0;
  overflow-wrap: anywhere;
  text-align: start;
}
.sul-help-member-trigger small {
  font-size: var(--font-12);
  color: var(--muted-foreground);
  line-height: 1.7;
}
.sul-help-member-card {
  display: grid;
  justify-items: center;
  gap: var(--space-16);
  min-width: 0;
  text-align: center;
}
.sul-help-member-card > span:not([data-slot="avatar"]) {
  color: var(--muted-foreground);
  font-size: var(--font-13);
  line-height: 1.8;
}
.sul-help-member-card [data-slot="button"] {
  width: 100%;
}
.sul-help-note {
  margin-top: var(--space-24);
  padding-top: var(--space-20);
  border-top: var(--theme-border-width) solid var(--border);
  font-size: var(--font-12);
}
.sul-help-metric:focus-visible,
.sul-help-settings-preview:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-4);
}
.sul-help-popover [data-slot="alert-title"] {
  display: block;
  overflow: visible;
  -webkit-line-clamp: unset;
}
@media (max-width: 600px) {
  .sul-help-example {
    padding: var(--space-20);
  }
  .sul-help-heading h3 {
    font-size: var(--font-20);
  }
  .sul-help-metric {
    padding: var(--space-18);
  }
}

.sul-help-example button[data-size="icon"],
.sul-help-popover button[data-size="icon"] {
  min-width: var(--space-44);
}

```

### quick-settings.samples.json

설치 위치: @components/nfunction/example-help-2/quick-settings.samples.json

```
{
  "settings": {
    "density": "comfortable",
    "charts": true
  },
  "rows": [
    {
      "id": "report",
      "label": "월간 리포트"
    },
    {
      "id": "activity",
      "label": "고객 활동"
    },
    {
      "id": "projects",
      "label": "팀 프로젝트"
    }
  ],
  "bars": [
    30,
    55,
    40,
    75,
    60,
    90,
    72
  ]
}

```

### quick-settings.schema.json

설치 위치: @components/nfunction/example-help-2/quick-settings.schema.json

```
{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "settings",
    "rows",
    "bars"
  ],
  "properties": {
    "settings": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "density",
        "charts"
      ],
      "properties": {
        "density": {
          "enum": [
            "comfortable",
            "compact"
          ]
        },
        "charts": {
          "type": "boolean"
        }
      }
    },
    "rows": {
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
          }
        }
      }
    },
    "bars": {
      "type": "array",
      "items": {
        "type": "number",
        "minimum": 0
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "quick-settings"
}

```

## Props 및 사용 계약

```
export type QuickSettingsProps = HelpOpenProps & {
  value?: HelpSettings
  onValueChange?: (settings: HelpSettings) => void
  rows?: readonly { id: string; label: string }[]
  onApply?: (
    settings: HelpSettings,
    context: HelpRequestContext,
  ) => Promise<void> | void
}

export type HelpRequestContext = { signal: AbortSignal }

export type HelpOpenProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}

export type HelpSettings = {
  density: "comfortable" | "compact"
  charts: boolean
}

export type HelpMember = {
  id: string
  name: string
  role: string
  team: string
  status: string
  bio: string
  initials: string
}
```

## 설치 파일

- @components/nfunction/example-help-2/QuickSettingsExample.tsx
- @components/nfunction/example-help-2/help-shared.tsx
- @components/nfunction/example-help-2/HelpExampleFrame.tsx
- @components/nfunction/example-help-2/help-example.css
- @components/nfunction/example-help-2/quick-settings.samples.json
- @components/nfunction/example-help-2/quick-settings.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-help-2.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-help-2-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-help-2-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-help-2-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
