# NFunction — 시트·드로어 · 필터 시트

ID: example-panels-2

Sheet & Drawer 지금 화면을 유지하며 한 단계 더 깊이. sheet drawer panel 상세 편집 패널 사이드 필터 바텀시트

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-panels-2
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-panels-2.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### FilterSheetExample.tsx

설치 위치: @components/nfunction/example-panels-2/FilterSheetExample.tsx

```
"use client"

/** 시트·드로어 · 필터 시트
 * FilterSheetExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet"
import { PanelExampleFrame } from "./PanelExampleFrame"
import {
  panelFocusTarget,
  usePanelScopeReset,
  PanelResult,
  panelChoices,
  panelRecords,
  usePanelOpen,
  usePanelRequest,
  type PanelChoice,
  type PanelFilters,
  type PanelOpenProps,
  type PanelRequestContext,
} from "./panel-shared"
import sampleData from "./filter-sheet.samples.json"
export { PanelActionError } from "./panel-shared"
export type FilterProject = {
  id: string
  name: string
  ownerId: string
  statusId: string
}
export function filterPanelProjects(
  projects: readonly FilterProject[],
  filters: PanelFilters,
  currentUserId?: string,
) {
  return panelRecords(projects).filter(
    (project) =>
      (filters.statusId === null || project.statusId === filters.statusId) &&
      (!filters.mineOnly ||
        (!!currentUserId && project.ownerId === currentUserId)),
  )
}
export type FilterSheetProps = PanelOpenProps & {
  projects?: readonly FilterProject[]
  statuses?: readonly PanelChoice[]
  currentUserId?: string
  value?: PanelFilters
  onValueChange?: (filters: PanelFilters) => void
  onApply?: (
    filters: PanelFilters,
    context: PanelRequestContext,
  ) => Promise<void> | void
}
export default function FilterSheetExample({
  projects,
  statuses = sampleData.statuses,
  currentUserId,
  value,
  onValueChange,
  onApply,
  open,
  onOpenChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: FilterSheetProps = {}) {
  const trigger = useRef<HTMLButtonElement>(null),
    summary = useRef<HTMLElement>(null)
  const id = useId(),
    choices = panelChoices(statuses)
  const rows = projects ?? sampleData.projects,
    user =
      currentUserId ??
      (projects === undefined ? sampleData.currentUserId : undefined)
  const [localValue, setLocalValue] = useState<PanelFilters>({
    statusId: null,
    mineOnly: false,
  })
  const current = value ?? localValue
  const [draft, setDraft] = useState<PanelFilters>(current)
  const [validation, setValidation] = useState("")
  const [shown, change] = usePanelOpen(open, onOpenChange)
  const scope = JSON.stringify([
    accountKey,
    resetKey,
    user,
    choices.map((choice) => choice.id),
  ])
  const request = usePanelRequest(disabled, scope)
  const visible = filterPanelProjects(rows, current, user)
  usePanelScopeReset(scope, () => {
    change(false)
    setValidation("")
    setLocalValue({ statusId: null, mineOnly: false })
  })
  useEffect(() => {
    if (disabled) change(false)
  }, [disabled])
  useEffect(() => {
    if (!shown) request.cancel()
    else {
      setDraft({ ...current })
      setValidation("")
    }
  }, [shown, request.cancel])
  function show(next: boolean) {
    if (request.busy) return
    if (next) {
      setDraft({ ...current })
      setValidation("")
      request.cancel()
    }
    change(next)
  }
  function apply() {
    if (
      draft.statusId !== null &&
      !choices.some((choice) => choice.id === draft.statusId)
    ) {
      setValidation("유효한 진행 상태를 선택해 주세요.")
      return
    }
    if (draft.mineOnly && !user) {
      setValidation("내 프로젝트 필터에 필요한 사용자 정보가 없습니다.")
      return
    }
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
    <PanelExampleFrame
      title="보고 싶은 조건을 모으세요."
      description="필터 초안과 실제로 적용한 조건을 구분합니다."
    >
      <p
        role="status"
        className="sul-panel-summary"
        ref={(element) => {
          summary.current = element
        }}
        tabIndex={-1}
      >
        적용한 필터:{" "}
        {choices.find((choice) => choice.id === current.statusId)?.label ??
          (current.statusId === null ? "전체" : "알 수 없는 상태")}{" "}
        · {current.mineOnly ? "내 프로젝트만" : "모든 담당자"} ·{" "}
        {visible.length}개
      </p>
      <ul className="sul-panel-projects">
        {visible.map((project) => (
          <li key={project.id}>{project.name}</li>
        ))}
      </ul>
      {!visible.length && (
        <p className="sul-panel-quiet">조건에 맞는 프로젝트가 없습니다.</p>
      )}
      <Button
        ref={trigger}
        type="button"
        disabled={disabled}
        onClick={() => show(true)}
      >
        필터 열기
      </Button>
      <Sheet
        open={shown}
        onOpenChange={show}
      >
        <SheetContent
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            panelFocusTarget(trigger.current, summary.current)
          }}
          className="sul-panel-sheet"
          showCloseButton={false}
          onEscapeKeyDown={(event) => {
            if (request.busy) event.preventDefault()
          }}
          onInteractOutside={(event) => {
            if (request.busy) event.preventDefault()
          }}
        >
          <SheetHeader>
            <SheetTitle>프로젝트 필터</SheetTitle>
            <SheetDescription>
              적용하기 전에는 기존 조회 조건을 유지합니다.
            </SheetDescription>
          </SheetHeader>
          <div className="sul-panel-body">
            <div className="sul-panel-field">
              <Label htmlFor={id + "-status"}>진행 상태</Label>
              <Select
                value={draft.statusId === null ? "all" : "id:" + draft.statusId}
                disabled={disabled || request.busy}
                onValueChange={(selected) => {
                  setDraft((current) => ({
                    ...current,
                    statusId: selected === "all" ? null : selected.slice(3),
                  }))
                  setValidation("")
                  request.cancel()
                }}
              >
                <SelectTrigger id={id + "-status"}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">전체</SelectItem>
                  {choices.map((choice) => (
                    <SelectItem
                      key={choice.id}
                      value={"id:" + choice.id}
                    >
                      {choice.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="sul-panel-check">
              <Checkbox
                id={id + "-mine"}
                checked={draft.mineOnly}
                disabled={disabled || request.busy || !user}
                onCheckedChange={(checked) => {
                  setDraft((current) => ({
                    ...current,
                    mineOnly: checked === true,
                  }))
                  setValidation("")
                  request.cancel()
                }}
              />
              <Label htmlFor={id + "-mine"}>내 프로젝트만 보기</Label>
            </div>
            {validation && <p role="alert">{validation}</p>}
            <PanelResult
              request={request}
              retry={apply}
              disabled={disabled}
            />
          </div>
          <SheetFooter>
            <Button
              type="button"
              disabled={disabled || request.busy}
              onClick={apply}
            >
              필터 적용
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={request.busy}
              onClick={() => show(false)}
            >
              취소
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </PanelExampleFrame>
  )
}

```

### panel-shared.tsx

설치 위치: @components/nfunction/example-panels-2/panel-shared.tsx

```
"use client"

import { FormFeedback } from "@/components/ui/form-feedback"
import { useCallback, useEffect, useRef, useState } from "react"

export type PanelRequestContext = { signal: AbortSignal }
/** 사용자에게 공개해도 되는 오류만 이 타입으로 전달하세요. */
export class PanelActionError extends Error {}

/** 중복 실행을 막고 취소·화면 해제 후 도착한 결과를 무시합니다. */
export function usePanelRequest(disabled = false, resourceKey = "") {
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
    task: (context: PanelRequestContext) => Promise<void> | void,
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
        failure instanceof PanelActionError
          ? failure.message
          : "처리하지 못했습니다. 잠시 후 다시 시도해 주세요.",
      )
      setStatus("error")
    }
  }
  return { status, error, busy: status === "loading", run, cancel }
}

export function panelRecords<T extends { id: string }>(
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

export type PanelChoice = { id: string; label: string }
export type PanelProject = {
  id: string
  name: string
  ownerId: string
  statusId: string
  dueDate: string
  completed: number
  total: number
  description: string
}
export type PanelFilters = { statusId: string | null; mineOnly: boolean }
export type PanelOpenProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}
export function panelChoices(choices: readonly PanelChoice[]) {
  return panelRecords(choices).filter(
    (choice) => typeof choice.label === "string" && choice.label.trim(),
  )
}
export function validPanelProject(
  project: PanelProject | null | undefined,
): project is PanelProject {
  return (
    !!project &&
    typeof project.id === "string" &&
    !!project.id.trim() &&
    typeof project.name === "string" &&
    typeof project.ownerId === "string" &&
    typeof project.statusId === "string" &&
    typeof project.dueDate === "string" &&
    typeof project.description === "string" &&
    Number.isSafeInteger(project.completed) &&
    project.completed >= 0 &&
    Number.isSafeInteger(project.total) &&
    project.total >= 0
  )
}
export function usePanelOpen(
  open: boolean | undefined,
  onOpenChange?: (open: boolean) => void,
) {
  const [localOpen, setLocalOpen] = useState(false)
  function change(value: boolean) {
    if (open === undefined) setLocalOpen(value)
    onOpenChange?.(value)
  }
  return [open ?? localOpen, change] as const
}
export function validPanelGoal(value: number) {
  return (
    Number.isSafeInteger(value) &&
    value >= 20 &&
    value <= 200 &&
    (value - 20) % 10 === 0
  )
}
export function PanelResult({
  request,
  retry,
  disabled = false,
}: {
  request: { busy: boolean; error: string }
  retry?: () => void
  disabled?: boolean
}) {
  if (request.busy)
    return (
      <p
        role="status"
        className="sul-panel-quiet"
      >
        저장 중입니다…
      </p>
    )
  return request.error ? (
    <FormFeedback
      tone="error"
      title="처리하지 못했습니다."
      onRetry={retry}
      busy={disabled}
    >
      {request.error}
    </FormFeedback>
  ) : null
}

/** 처음부터 제어된 open 값을 보존하고 이후 대상 변경에만 반응합니다. */
export function usePanelScopeReset(scope: string, reset: () => void) {
  const previous = useRef(scope)
  useEffect(() => {
    if (previous.current !== scope) {
      previous.current = scope
      reset()
    }
  }, [scope])
}
export function panelFocusTarget(
  trigger: HTMLButtonElement | null,
  fallback: HTMLElement | null,
) {
  ;(trigger && !trigger.disabled ? trigger : fallback)?.focus()
}

```

### PanelExampleFrame.tsx

설치 위치: @components/nfunction/example-panels-2/PanelExampleFrame.tsx

```
"use client"
import { useId, type ReactNode } from "react"
import { PanelRight } from "lucide-react"
import "./panel-example.css"
export function PanelExampleFrame({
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
      className="sul-panel-example"
      aria-labelledby={id}
    >
      <header className="sul-panel-heading">
        <PanelRight aria-hidden="true" />
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="sul-panel-content">{children}</div>
      <p className="sul-panel-note">
        기본 예제는 화면 메모리에서 동작합니다. 저장·조회 결과는 사용하는
        서비스에서 연결할 수 있습니다.
      </p>
    </section>
  )
}

```

### panel-example.css

설치 위치: @components/nfunction/example-panels-2/panel-example.css

```
.sul-panel-example {
  width: min(100%, var(--space-640));
  margin: 0 auto;
  min-width: 0;
  padding: var(--space-28);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
  color: var(--foreground);
  background: var(--card);
}
.sul-panel-heading {
  margin-bottom: var(--space-24);
}
.sul-panel-heading > svg {
  width: var(--space-40);
  height: var(--space-40);
  padding: var(--space-10);
  margin-bottom: var(--space-18);
  background: var(--muted);
  border-radius: var(--radius);
}
.sul-panel-heading h3 {
  margin: 0 0 var(--space-10);
  font-size: var(--font-23);
  font-weight: 600;
  line-height: 1.6;
  word-break: keep-all;
  overflow-wrap: anywhere;
}
.sul-panel-heading p,
.sul-panel-quiet,
.sul-panel-note {
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.sul-panel-content {
  display: grid;
  gap: var(--space-20);
  min-width: 0;
  justify-items: start;
}
.sul-panel-summary {
  display: grid;
  gap: var(--space-10);
  padding: var(--space-20);
  min-width: 0;
  width: 100%;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.sul-panel-summary p {
  color: var(--muted-foreground);
}
.sul-panel-summary:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-4);
}
.sul-panel-note {
  margin-top: var(--space-24);
  padding-top: var(--space-20);
  border-top: var(--theme-border-width) solid var(--border);
  font-size: var(--font-12);
}
.sul-panel-projects {
  display: grid;
  gap: var(--space-10);
  margin: 0;
  padding-left: var(--space-20);
  overflow-wrap: anywhere;
}
.sul-panel-sheet {
  width: min(100%, var(--space-440));
  max-width: 100%;
  height: 100dvh;
  padding: 0;
  gap: 0;
  color: var(--foreground);
}
.sul-panel-sheet [data-slot="sheet-header"] {
  padding: var(--space-28) var(--space-24) var(--space-20);
  border-bottom: var(--theme-border-width) solid var(--border);
  flex-shrink: 0;
}
.sul-panel-form {
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex: 1;
  overflow-y: auto;
}
.sul-panel-body {
  display: grid;
  align-content: start;
  gap: var(--space-22);
  padding: var(--space-24);
  min-width: 0;
  flex: 1;
  overflow-wrap: anywhere;
}
.sul-panel-body h3 {
  font-size: var(--font-22);
  font-weight: 600;
  line-height: 1.6;
}
.sul-panel-details {
  display: grid;
  gap: var(--space-18);
}
.sul-panel-details > div {
  display: grid;
  grid-template-columns: var(--space-90) minmax(0, 1fr);
  gap: var(--space-16);
  line-height: 1.8;
}
.sul-panel-details dt {
  color: var(--muted-foreground);
}
.sul-panel-description {
  line-height: 1.9;
}
.sul-panel-field {
  display: grid;
  gap: var(--space-10);
  min-width: 0;
}
.sul-panel-field [data-slot="select-trigger"] {
  width: 100%;
}
.sul-panel-field > [role="alert"] {
  color: var(--foreground);
  font-size: var(--font-13);
  line-height: 1.8;
}
.sul-panel-check {
  display: flex;
  gap: var(--space-12);
  align-items: center;
  min-height: var(--space-44);
}
.sul-panel-check label {
  min-height: var(--space-44);
  display: inline-flex;
  align-items: center;
  line-height: 1.8;
}
.sul-panel-sheet [data-slot="sheet-footer"] {
  padding: var(--space-20) var(--space-24);
  border-top: var(--theme-border-width) solid var(--border);
  background: var(--background);
}
.sul-panel-example [data-slot="button"],
.sul-panel-sheet [data-slot="button"],
.sul-panel-drawer [data-slot="button"],
.sul-panel-sheet [data-slot="input"],
.sul-panel-sheet [data-slot="select-trigger"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}
.sul-panel-example [data-slot="button"],
.sul-panel-sheet [data-slot="button"],
.sul-panel-drawer [data-slot="button"] {
  white-space: normal;
  height: auto;
  padding-block: var(--space-10);
}
.sul-panel-drawer {
  max-height: 85dvh;
  overflow-y: auto;
  color: var(--foreground);
  border-radius: var(--radius) var(--radius) 0 0;
}
.sul-panel-drawer-inner {
  width: min(100%, var(--space-540));
  margin: 0 auto;
  min-width: 0;
}
.sul-panel-drawer [data-slot="drawer-header"] {
  padding: var(--space-24);
}
.sul-panel-drawer [data-slot="drawer-footer"] {
  padding: var(--space-20) var(--space-24);
}
.sul-panel-goal {
  display: grid;
  grid-template-columns: var(--space-44) minmax(0, 1fr) var(--space-44);
  align-items: center;
  gap: var(--space-16);
}
.sul-panel-goal output {
  display: grid;
  justify-items: center;
  font-size: var(--font-40);
  font-weight: 600;
}
.sul-panel-goal small {
  font-size: var(--font-14);
  font-weight: 400;
  color: var(--muted-foreground);
}
.sul-panel-goal-bars {
  display: flex;
  gap: var(--space-5);
  align-items: end;
  height: var(--space-120);
  min-width: 0;
}
.sul-panel-goal-bars i {
  flex: 1;
  background: var(--primary);
  min-width: 0;
  border-radius: calc(var(--radius) * 3 / 8) calc(var(--radius) * 3 / 8) 0 0;
}
.sul-panel-sheet [data-slot="alert-title"],
.sul-panel-drawer [data-slot="alert-title"] {
  display: block;
  overflow: visible;
  -webkit-line-clamp: unset;
}
@media (max-width: 600px) {
  .sul-panel-example {
    padding: var(--space-20);
  }
  .sul-panel-heading h3 {
    font-size: var(--font-20);
  }
  .sul-panel-body {
    padding: var(--space-20);
  }
}

```

### filter-sheet.samples.json

설치 위치: @components/nfunction/example-panels-2/filter-sheet.samples.json

```
{
  "projects": [
    {
      "id": "customer-dashboard",
      "name": "고객 대시보드",
      "ownerId": "jiwoo",
      "statusId": "active"
    },
    {
      "id": "brand-renewal",
      "name": "브랜드 리뉴얼",
      "ownerId": "harin",
      "statusId": "review"
    },
    {
      "id": "mobile-app",
      "name": "모바일 앱",
      "ownerId": "jiwoo",
      "statusId": "done"
    }
  ],
  "statuses": [
    {
      "id": "active",
      "label": "진행 중"
    },
    {
      "id": "review",
      "label": "검토 중"
    },
    {
      "id": "done",
      "label": "완료"
    }
  ],
  "currentUserId": "jiwoo"
}

```

### filter-sheet.schema.json

설치 위치: @components/nfunction/example-panels-2/filter-sheet.schema.json

```
{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "projects",
    "statuses",
    "currentUserId"
  ],
  "properties": {
    "projects": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "ownerId",
          "statusId"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "name": {
            "type": "string",
            "minLength": 1
          },
          "ownerId": {
            "type": "string",
            "minLength": 1
          },
          "statusId": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    },
    "statuses": {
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
    "currentUserId": {
      "type": "string",
      "minLength": 1
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "filter-sheet"
}

```

## Props 및 사용 계약

```
export type FilterProject = {
  id: string
  name: string
  ownerId: string
  statusId: string
}

export type FilterSheetProps = PanelOpenProps & {
  projects?: readonly FilterProject[]
  statuses?: readonly PanelChoice[]
  currentUserId?: string
  value?: PanelFilters
  onValueChange?: (filters: PanelFilters) => void
  onApply?: (
    filters: PanelFilters,
    context: PanelRequestContext,
  ) => Promise<void> | void
}

export type PanelRequestContext = { signal: AbortSignal }

export type PanelChoice = { id: string; label: string }

export type PanelProject = {
  id: string
  name: string
  ownerId: string
  statusId: string
  dueDate: string
  completed: number
  total: number
  description: string
}

export type PanelFilters = { statusId: string | null; mineOnly: boolean }

export type PanelOpenProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}
```

## 설치 파일

- @components/nfunction/example-panels-2/FilterSheetExample.tsx
- @components/nfunction/example-panels-2/panel-shared.tsx
- @components/nfunction/example-panels-2/PanelExampleFrame.tsx
- @components/nfunction/example-panels-2/panel-example.css
- @components/nfunction/example-panels-2/filter-sheet.samples.json
- @components/nfunction/example-panels-2/filter-sheet.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-panels-2.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-panels-2-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-panels-2-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-panels-2-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
