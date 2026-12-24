# NFunction — 아코디언 · 설정 그룹

ID: example-accordion-3

Accordion 정보를 차분하게 접고 필요한 만큼 펼치기. accordion faq collapse 펼침 접기 질문 답변 도움말

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-accordion-3
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-accordion-3.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### SettingsAccordionExample.tsx

설치 위치: @components/nfunction/example-accordion-3/SettingsAccordionExample.tsx

```
"use client"

/** 아코디언 · 설정 그룹
 * SettingsAccordionExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { useEffect, useId, useRef, useState, type FormEvent } from "react"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { AccordionExampleFrame } from "./AccordionExampleFrame"
import {
  AccordionResult,
  useAccordionRequest,
  validateAccordionSettings,
  type AccordionSettings,
  type AccordionRequestContext,
} from "./accordion-shared"
import sampleData from "./settings-accordion.samples.json"
export { AccordionActionError } from "./accordion-shared"
export type SettingsAccordionProps = {
  value?: AccordionSettings
  onValueChange?: (settings: AccordionSettings) => void
  openGroups?: readonly string[]
  onOpenGroupsChange?: (groups: string[]) => void
  onSave?: (
    settings: AccordionSettings,
    context: AccordionRequestContext,
  ) => Promise<void> | void
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}
export default function SettingsAccordionExample({
  value,
  onValueChange,
  openGroups,
  onOpenGroupsChange,
  onSave,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: SettingsAccordionProps = {}) {
  const id = useId(),
    input = useRef<HTMLInputElement>(null),
    dirty = useRef(false),
    scope = JSON.stringify([accountKey, resetKey]),
    previousScope = useRef(scope)
  const [local, setLocal] = useState<AccordionSettings>(sampleData.settings),
    current = value ?? local
  const [draft, setDraft] = useState<AccordionSettings>(current),
    [localGroups, setLocalGroups] = useState<string[]>(["notifications"]),
    [error, setError] = useState(""),
    [saved, setSaved] = useState(false),
    [focusError, setFocusError] = useState(false)
  const groups = [...new Set(openGroups ?? localGroups)].filter((group) =>
      ["notifications", "workspace"].includes(group),
    ),
    request = useAccordionRequest(disabled, scope),
    locked = disabled || request.busy
  function changeGroups(next: string[]) {
    if (openGroups === undefined) setLocalGroups(next)
    onOpenGroupsChange?.(next)
  }
  useEffect(() => {
    if (previousScope.current !== scope) {
      previousScope.current = scope
      dirty.current = false
      const next = value ?? sampleData.settings
      setLocal(sampleData.settings)
      setDraft(next)
      setError("")
      setSaved(false)
      setFocusError(false)
      changeGroups(["notifications"])
    }
  }, [scope])
  useEffect(() => {
    if (!dirty.current) setDraft(current)
  }, [current])
  useEffect(() => {
    if (focusError && groups.includes("workspace")) {
      input.current?.focus()
      setFocusError(false)
    }
  }, [focusError, groups.join("|")])
  function edit(next: AccordionSettings) {
    dirty.current = true
    setDraft(next)
    setError("")
    setSaved(false)
    request.cancel()
  }
  function save(event?: FormEvent) {
    event?.preventDefault()
    if (locked) return
    const message = validateAccordionSettings(draft)
    if (message) {
      setError(message)
      changeGroups([...new Set([...groups, "workspace"])])
      setFocusError(true)
      return
    }
    const next = { ...draft, workspaceName: draft.workspaceName.trim() }
    void request.run(
      (context) => onSave?.(next, context),
      () => {
        dirty.current = false
        setDraft(next)
        if (value === undefined) setLocal(next)
        onValueChange?.(next)
        setSaved(true)
      },
    )
  }
  function reset() {
    if (locked) return
    dirty.current = false
    setDraft(current)
    setError("")
    setSaved(false)
    request.cancel()
  }
  return (
    <AccordionExampleFrame
      title="설정이 많아져도 차분하게."
      description="그룹을 접었다 열어도 수정 중인 값을 유지합니다."
    >
      <form
        noValidate
        className="sul-accordion-form"
        onSubmit={save}
        aria-busy={request.busy}
      >
        <Accordion
          type="multiple"
          value={groups}
          onValueChange={changeGroups}
        >
          <AccordionItem
            value="notifications"
            disabled={locked}
          >
            <AccordionTrigger>알림 설정</AccordionTrigger>
            <AccordionContent>
              <div className="sul-accordion-switch">
                <Label htmlFor={id + "-email"}>이메일 알림</Label>
                <Switch
                  id={id + "-email"}
                  checked={draft.email}
                  disabled={locked}
                  onCheckedChange={(email) => edit({ ...draft, email })}
                />
              </div>
              <div className="sul-accordion-switch">
                <Label htmlFor={id + "-report"}>주간 리포트</Label>
                <Switch
                  id={id + "-report"}
                  checked={draft.report}
                  disabled={locked}
                  onCheckedChange={(report) => edit({ ...draft, report })}
                />
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="workspace"
            disabled={locked}
          >
            <AccordionTrigger>워크스페이스 정보</AccordionTrigger>
            <AccordionContent>
              <div className="sul-accordion-field">
                <Label htmlFor={id + "-workspace"}>워크스페이스 이름</Label>
                <Input
                  ref={input}
                  id={id + "-workspace"}
                  value={draft.workspaceName}
                  disabled={locked}
                  aria-invalid={!!error}
                  aria-describedby={error ? id + "-error" : undefined}
                  onChange={(event) =>
                    edit({ ...draft, workspaceName: event.target.value })
                  }
                />
                {error && (
                  <p
                    id={id + "-error"}
                    role="alert"
                    className="sul-accordion-error"
                  >
                    {error}
                  </p>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <AccordionResult
          request={request}
          retry={() => save()}
        />
        <div className="sul-accordion-tools">
          <Button
            type="button"
            variant="outline"
            disabled={locked}
            onClick={reset}
          >
            변경 취소
          </Button>
          <Button
            type="submit"
            disabled={locked}
          >
            그룹 설정 저장
          </Button>
        </div>
        {saved && (
          <p
            role="status"
            className="sul-accordion-quiet"
          >
            설정을 저장했습니다. {draft.workspaceName} · 이메일{" "}
            {draft.email ? "켜짐" : "꺼짐"} · 리포트{" "}
            {draft.report ? "켜짐" : "꺼짐"}
          </p>
        )}
      </form>
    </AccordionExampleFrame>
  )
}

```

### accordion-shared.tsx

설치 위치: @components/nfunction/example-accordion-3/accordion-shared.tsx

```
"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { AccordionExampleFrame } from "./AccordionExampleFrame"
import { FormFeedback } from "@/components/ui/form-feedback"
import { useCallback, useEffect, useRef, useState } from "react"

export type AccordionRequestContext = { signal: AbortSignal }
/** 사용자에게 공개해도 되는 오류만 이 타입으로 전달하세요. */
export class AccordionActionError extends Error {}

/** 중복 실행을 막고 취소·화면 해제 후 도착한 결과를 무시합니다. */
export function useAccordionRequest(disabled = false, resourceKey = "") {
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
    task: (context: AccordionRequestContext) => Promise<void> | void,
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
        failure instanceof AccordionActionError
          ? failure.message
          : "처리하지 못했습니다. 잠시 후 다시 시도해 주세요.",
      )
      setStatus("error")
    }
  }
  return { status, error, busy: status === "loading", run, cancel }
}

export type AccordionFaqItem = {
  id: string
  question: string
  answer: string
  disabled?: boolean
}
export function accordionFaqItems(
  items: readonly AccordionFaqItem[],
): AccordionFaqItem[] {
  const seen = new Set<string>()
  return items.filter((item) => {
    if (
      !item ||
      typeof item.id !== "string" ||
      !item.id.trim() ||
      seen.has(item.id) ||
      typeof item.question !== "string" ||
      !item.question.trim() ||
      typeof item.answer !== "string"
    )
      return false
    seen.add(item.id)
    return true
  })
}
export function validAccordionIds(
  ids: readonly string[],
  items: readonly AccordionFaqItem[],
) {
  const available = new Set(
    accordionFaqItems(items)
      .filter((item) => !item.disabled)
      .map((item) => item.id),
  )
  return [...new Set(ids)].filter((id) => available.has(id))
}
export type AccordionFaqProps = {
  items?: readonly AccordionFaqItem[]
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}
export type SingleAccordionProps = AccordionFaqProps & {
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
}
export type MultipleAccordionProps = AccordionFaqProps & {
  value?: readonly string[]
  defaultValue?: readonly string[]
  onValueChange?: (ids: string[]) => void
}
export type AccordionSettings = {
  workspaceName: string
  email: boolean
  report: boolean
}
export function validateAccordionSettings(value: AccordionSettings) {
  if (
    !value ||
    typeof value.workspaceName !== "string" ||
    !value.workspaceName.trim()
  )
    return "워크스페이스 이름을 입력해 주세요."
  if (value.workspaceName.trim().length > 36)
    return "워크스페이스 이름은 36자 이내로 입력해 주세요."
  if (typeof value.email !== "boolean" || typeof value.report !== "boolean")
    return "알림 설정을 확인해 주세요."
  return ""
}
export function AccordionResult({
  request,
  retry,
}: {
  request: { busy: boolean; error: string; status: string }
  retry: () => void
}) {
  return request.busy ? (
    <p
      role="status"
      className="sul-accordion-quiet"
    >
      저장 중입니다…
    </p>
  ) : request.error ? (
    <FormFeedback
      tone="error"
      title="설정을 저장하지 못했습니다."
      onRetry={retry}
    >
      {request.error}
    </FormFeedback>
  ) : null
}

function FaqItems({
  items,
  disabled,
}: {
  items: readonly AccordionFaqItem[]
  disabled: boolean
}) {
  return items.map((item) => (
    <AccordionItem
      key={item.id}
      value={item.id}
      disabled={disabled || !!item.disabled}
    >
      <AccordionTrigger>{item.question}</AccordionTrigger>
      <AccordionContent>
        <p className="sul-accordion-answer">{item.answer}</p>
      </AccordionContent>
    </AccordionItem>
  ))
}
function SingleState({
  items = [],
  value,
  defaultValue = "",
  onValueChange,
  disabled = false,
  title,
  description,
}: SingleAccordionProps & { title: string; description: string }) {
  const [local, setLocal] = useState(defaultValue),
    valid = accordionFaqItems(items),
    selected = validAccordionIds([value ?? local], valid)[0] ?? ""
  return (
    <AccordionExampleFrame
      title={title}
      description={description}
    >
      {valid.length ? (
        <Accordion
          type="single"
          collapsible
          value={selected}
          onValueChange={(next) => {
            if (!disabled) {
              if (value === undefined) setLocal(next)
              onValueChange?.(next)
            }
          }}
        >
          <FaqItems
            items={valid}
            disabled={disabled}
          />
        </Accordion>
      ) : (
        <p role="status">표시할 질문이 없습니다.</p>
      )}
      <p
        role="status"
        className="sul-accordion-quiet"
      >
        열린 항목 {selected ? 1 : 0}개
      </p>
    </AccordionExampleFrame>
  )
}
export function SingleAccordionView(
  props: SingleAccordionProps & { title: string; description: string },
) {
  return (
    <SingleState
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
    />
  )
}
function MultipleState({
  items = [],
  value,
  defaultValue = [],
  onValueChange,
  disabled = false,
  title,
  description,
}: MultipleAccordionProps & { title: string; description: string }) {
  const [local, setLocal] = useState<readonly string[]>(defaultValue),
    valid = accordionFaqItems(items),
    selected = validAccordionIds(value ?? local, valid)
  return (
    <AccordionExampleFrame
      title={title}
      description={description}
    >
      {valid.length ? (
        <Accordion
          type="multiple"
          value={selected}
          onValueChange={(next) => {
            if (!disabled) {
              if (value === undefined) setLocal(next)
              onValueChange?.(next)
            }
          }}
        >
          <FaqItems
            items={valid}
            disabled={disabled}
          />
        </Accordion>
      ) : (
        <p role="status">표시할 질문이 없습니다.</p>
      )}
      <p
        role="status"
        className="sul-accordion-quiet"
      >
        열린 항목 {selected.length}개
      </p>
    </AccordionExampleFrame>
  )
}
export function MultipleAccordionView(
  props: MultipleAccordionProps & { title: string; description: string },
) {
  return (
    <MultipleState
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
    />
  )
}

```

### AccordionExampleFrame.tsx

설치 위치: @components/nfunction/example-accordion-3/AccordionExampleFrame.tsx

```
"use client"
import { useId, type ReactNode } from "react"
import { ListCollapse } from "lucide-react"
import "./accordion-example.css"
export function AccordionExampleFrame({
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
      className="sul-accordion-example"
      aria-labelledby={id}
    >
      <header className="sul-accordion-heading">
        <ListCollapse aria-hidden="true" />
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="sul-accordion-content">{children}</div>
      <p className="sul-accordion-note">
        제목에서 Enter·Space로 열고 닫고, 방향키·Home·End로 이동하세요.
      </p>
    </section>
  )
}

```

### accordion-example.css

설치 위치: @components/nfunction/example-accordion-3/accordion-example.css

```
.sul-accordion-example {
  width: min(100%, var(--space-680));
  min-width: 0;
  margin: 0 auto;
  padding: var(--space-28);
  color: var(--foreground);
  background: var(--card);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-accordion-heading {
  margin-bottom: var(--space-24);
}
.sul-accordion-heading > svg {
  width: var(--space-40);
  height: var(--space-40);
  padding: var(--space-10);
  margin-bottom: var(--space-18);
  background: var(--muted);
  border-radius: var(--radius);
}
.sul-accordion-heading h3 {
  margin: 0 0 var(--space-10);
  font-size: var(--font-23);
  font-weight: 600;
  line-height: 1.6;
  word-break: keep-all;
  overflow-wrap: anywhere;
}
.sul-accordion-heading p,
.sul-accordion-note,
.sul-accordion-quiet {
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.sul-accordion-content {
  display: grid;
  gap: var(--space-20);
  min-width: 0;
}
.sul-accordion-example [data-slot="accordion-trigger"] {
  min-height: var(--space-56);
  line-height: 1.8;
  overflow-wrap: anywhere;
  padding-inline: var(--space-4);
}
.sul-accordion-example [data-slot="accordion-trigger"] > svg {
  flex-shrink: 0;
}
.sul-accordion-example [data-slot="accordion-content"] {
  overflow-wrap: anywhere;
}
.sul-accordion-answer {
  color: var(--muted-foreground);
  line-height: 1.9;
  padding-inline: var(--space-4);
  white-space: pre-line;
}
.sul-accordion-note {
  margin-top: var(--space-24);
  padding-top: var(--space-18);
  border-top: var(--theme-border-width) solid var(--border);
}
.sul-accordion-form {
  display: grid;
  gap: var(--space-22);
  min-width: 0;
}
.sul-accordion-field {
  display: grid;
  gap: var(--space-10);
  padding: var(--space-12) var(--space-4);
  min-width: 0;
}
.sul-accordion-field input {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  min-width: 0;
}
.sul-accordion-switch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-16);
  min-height: var(--space-48);
  padding: var(--space-8) var(--space-4);
  line-height: 1.7;
}
.sul-accordion-tools {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-12);
}
.sul-accordion-tools button {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  height: auto;
  white-space: normal;
  padding-block: var(--space-10);
}
.sul-accordion-error {
  color: var(--destructive);
  font-size: var(--font-13);
  line-height: 1.7;
}

```

### settings-accordion.samples.json

설치 위치: @components/nfunction/example-accordion-3/settings-accordion.samples.json

```
{
  "settings": {
    "workspaceName": "스튜디오 아크미",
    "email": true,
    "report": false
  }
}

```

### settings-accordion.schema.json

설치 위치: @components/nfunction/example-accordion-3/settings-accordion.schema.json

```
{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "settings"
  ],
  "properties": {
    "settings": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "workspaceName",
        "email",
        "report"
      ],
      "properties": {
        "workspaceName": {
          "type": "string",
          "minLength": 1,
          "maxLength": 36
        },
        "email": {
          "type": "boolean"
        },
        "report": {
          "type": "boolean"
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "settings-accordion"
}

```

## Props 및 사용 계약

```
export type SettingsAccordionProps = {
  value?: AccordionSettings
  onValueChange?: (settings: AccordionSettings) => void
  openGroups?: readonly string[]
  onOpenGroupsChange?: (groups: string[]) => void
  onSave?: (
    settings: AccordionSettings,
    context: AccordionRequestContext,
  ) => Promise<void> | void
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}

export type AccordionRequestContext = { signal: AbortSignal }

export type AccordionFaqItem = {
  id: string
  question: string
  answer: string
  disabled?: boolean
}

export type AccordionFaqProps = {
  items?: readonly AccordionFaqItem[]
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}

export type SingleAccordionProps = AccordionFaqProps & {
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
}

export type MultipleAccordionProps = AccordionFaqProps & {
  value?: readonly string[]
  defaultValue?: readonly string[]
  onValueChange?: (ids: string[]) => void
}

export type AccordionSettings = {
  workspaceName: string
  email: boolean
  report: boolean
}
```

## 설치 파일

- @components/nfunction/example-accordion-3/SettingsAccordionExample.tsx
- @components/nfunction/example-accordion-3/accordion-shared.tsx
- @components/nfunction/example-accordion-3/AccordionExampleFrame.tsx
- @components/nfunction/example-accordion-3/accordion-example.css
- @components/nfunction/example-accordion-3/settings-accordion.samples.json
- @components/nfunction/example-accordion-3/settings-accordion.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-accordion-3.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-accordion-3-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-accordion-3-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-accordion-3-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
