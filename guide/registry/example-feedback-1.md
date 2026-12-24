# NFunction — 알림·팝업 · 확인 팝업

ID: example-feedback-1

Feedback 현재 상태와 다음 행동을 분명하게. feedback toast alert modal dialog empty skeleton 알림 삭제 확인 오류 로딩

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-feedback-1
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-feedback-1.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### DeleteConfirmationExample.tsx

설치 위치: @components/nfunction/example-feedback-1/DeleteConfirmationExample.tsx

```
"use client"

/** 알림·팝업 · 확인 팝업
 * DeleteConfirmationExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

/** 공통 요청 도우미·화면 틀·CSS·샘플 JSON을 함께 저장하세요. */
import { useEffect, useRef, useState } from "react"
import { Folder, RefreshCw, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog"
import { FormFeedback } from "@/components/ui/form-feedback"
import { FeedbackExampleFrame } from "./FeedbackExampleFrame"
import {
  useFeedbackRequest,
  feedbackDemoDelay,
  type FeedbackRequestContext,
} from "./feedback-request"
import sampleData from "./delete-confirmation.samples.json"
export { FeedbackActionError } from "./feedback-request"
export type DeleteProject = { id: string; name: string; description: string }
export type DeleteConfirmationProps = {
  project?: DeleteProject
  deleted?: boolean
  onDeletedChange?: (deleted: boolean) => void
  onDelete?: (
    project: DeleteProject,
    context: FeedbackRequestContext,
  ) => Promise<void> | void
  onRestore?: (
    project: DeleteProject,
    context: FeedbackRequestContext,
  ) => Promise<void> | void
  onNotice?: (message: string) => void
  disabled?: boolean
}
export default function DeleteConfirmationExample({
  project = sampleData.project,
  deleted,
  onDeletedChange,
  onDelete,
  onRestore,
  onNotice,
  disabled = false,
}: DeleteConfirmationProps = {}) {
  const [localDeleted, setLocalDeleted] = useState(false)
  const [open, setOpen] = useState(false)
  const actionButton = useRef<HTMLButtonElement>(null)
  const projectStatus = useRef<HTMLDivElement>(null)
  const request = useFeedbackRequest(disabled, project.id)
  const removed = deleted ?? localDeleted
  useEffect(() => {
    setOpen(false)
    setLocalDeleted(false)
  }, [project.id])
  useEffect(() => {
    if (disabled || removed) setOpen(false)
  }, [disabled, removed])
  function update(value: boolean) {
    if (deleted === undefined) setLocalDeleted(value)
    onDeletedChange?.(value)
  }
  function remove() {
    if (removed || !project.id.trim()) return
    void request.run(
      (context) =>
        onDelete
          ? onDelete(project, context)
          : feedbackDemoDelay(context.signal),
      () => {
        update(true)
        setOpen(false)
        onNotice?.(
          onDelete
            ? "프로젝트를 삭제했습니다."
            : "예제 프로젝트를 삭제했습니다.",
        )
      },
    )
  }
  function restore() {
    void request.run(
      (context) => (onRestore ? onRestore(project, context) : undefined),
      () => {
        update(false)
        onNotice?.("프로젝트를 복구했습니다.")
      },
    )
  }
  return (
    <FeedbackExampleFrame
      title="중요한 행동에는 한 번 더."
      description="취소와 확인이 각각 어떻게 작동하는지 확인하세요."
    >
      <div
        className="sul-feedback-project"
        ref={projectStatus}
        tabIndex={-1}
        aria-label="프로젝트 상태"
      >
        <Folder aria-hidden="true" />
        <div>
          <strong>
            {removed ? "프로젝트가 삭제되었습니다." : project.name}
          </strong>
          <p>{removed ? "삭제 처리가 완료되었습니다." : project.description}</p>
        </div>
      </div>
      {removed ? (
        <Button
          ref={actionButton}
          type="button"
          variant="outline"
          disabled={disabled || request.busy || (!!onDelete && !onRestore)}
          onClick={restore}
        >
          <RefreshCw aria-hidden="true" />
          {request.busy ? "복구 중…" : "프로젝트 복구"}
        </Button>
      ) : (
        <Button
          ref={actionButton}
          type="button"
          variant="destructive"
          disabled={disabled || !project.id.trim()}
          onClick={() => {
            request.cancel()
            setOpen(true)
          }}
        >
          <Trash2 aria-hidden="true" />
          삭제 팝업 열기
        </Button>
      )}
      {removed && onDelete && !onRestore && (
        <p className="sul-feedback-quiet">
          실제 서비스의 복구 기능이 연결되지 않았습니다.
        </p>
      )}
      {removed && request.error && (
        <FormFeedback
          tone="error"
          title="복구하지 못했습니다."
          onRetry={restore}
        >
          {request.error}
        </FormFeedback>
      )}
      <AlertDialog
        open={open}
        onOpenChange={(value) => {
          if (!request.busy) {
            setOpen(value)
            if (!value) request.cancel()
          }
        }}
      >
        <AlertDialogContent
          className="sul-feedback-dialog"
          onEscapeKeyDown={(event) => {
            if (request.busy) event.preventDefault()
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            ;(actionButton.current && !actionButton.current.disabled
              ? actionButton.current
              : projectStatus.current
            )?.focus()
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>프로젝트를 삭제할까요?</AlertDialogTitle>
            <AlertDialogDescription>
              {project.name} 프로젝트를 삭제합니다.{" "}
              {onDelete
                ? "실제 서비스에 연결된 작업입니다. 삭제 결과를 확인한 뒤 창을 닫습니다."
                : "예제 상태만 바뀌며 복구 버튼으로 다시 볼 수 있습니다."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {request.error && (
            <FormFeedback
              tone="error"
              title="삭제하지 못했습니다."
            >
              {request.error}
            </FormFeedback>
          )}
          {request.busy && <p role="status">삭제 처리 중입니다…</p>}
          <AlertDialogFooter>
            <AlertDialogCancel disabled={request.busy}>취소</AlertDialogCancel>
            <AlertDialogAction
              className="sul-feedback-danger"
              disabled={disabled || request.busy}
              onClick={(event) => {
                event.preventDefault()
                remove()
              }}
            >
              {request.busy
                ? "삭제 중…"
                : request.error
                  ? "다시 삭제 시도"
                  : onDelete
                    ? "프로젝트 삭제"
                    : "예제 프로젝트 삭제"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </FeedbackExampleFrame>
  )
}

```

### feedback-request.ts

설치 위치: @components/nfunction/example-feedback-1/feedback-request.ts

```
"use client"

import { useCallback, useEffect, useRef, useState } from "react"

export type FeedbackRequestContext = { signal: AbortSignal }
/** 사용자에게 공개해도 되는 오류만 이 타입으로 전달하세요. */
export class FeedbackActionError extends Error {}

/** 중복 실행을 막고 취소·화면 해제 후 도착한 결과를 무시합니다. */
export function useFeedbackRequest(disabled = false, resourceKey = "") {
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
    task: (context: FeedbackRequestContext) => Promise<void> | void,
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
        failure instanceof FeedbackActionError
          ? failure.message
          : "처리하지 못했습니다. 잠시 후 다시 시도해 주세요.",
      )
      setStatus("error")
    }
  }
  return { status, error, busy: status === "loading", run, cancel }
}

export function feedbackRecords<T extends { id: string }>(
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

/** 샘플 전용 지연입니다. 실제 요청에는 호스트가 signal을 연결하세요. */
export function feedbackDemoDelay(signal: AbortSignal, milliseconds = 700) {
  return new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("취소됨", "AbortError"))
      return
    }
    const abort = () => {
      clearTimeout(timer)
      reject(new DOMException("취소됨", "AbortError"))
    }
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", abort)
      resolve()
    }, milliseconds)
    signal.addEventListener("abort", abort, { once: true })
  })
}

```

### FeedbackExampleFrame.tsx

설치 위치: @components/nfunction/example-feedback-1/FeedbackExampleFrame.tsx

```
"use client"

/** 공통 화면 틀과 feedback-example.css는 피드백 사용 예제의 필수 파일입니다. */
import { useId, type ReactNode } from "react"
import { Bell } from "lucide-react"
import "./feedback-example.css"

export function FeedbackExampleFrame({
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
      className="sul-feedback-example"
      aria-labelledby={id}
    >
      <header className="sul-feedback-heading">
        <span className="sul-feedback-icon">
          <Bell aria-hidden="true" />
        </span>
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="sul-feedback-content">{children}</div>
      <p className="sul-feedback-note">
        기본 예제의 알림 상태는 화면 메모리에서 유지됩니다. 실제 서비스의 알림
        내용과 상태는 props·콜백으로 연결하세요.
      </p>
    </section>
  )
}

```

### feedback-example.css

설치 위치: @components/nfunction/example-feedback-1/feedback-example.css

```
.sul-feedback-example {
  width: min(100%, var(--space-620));
  min-width: 0;
  margin: 0 auto;
  padding: var(--space-28);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  color: var(--foreground);
}

.sul-feedback-heading {
  margin-bottom: var(--space-24);
}

.sul-feedback-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--space-40);
  height: var(--space-40);
  margin-bottom: var(--space-20);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--muted);
}

.sul-feedback-icon svg {
  width: var(--space-20);
  height: var(--space-20);
}

.sul-feedback-heading h3 {
  margin: 0 0 var(--space-10);
  font-size: var(--font-22);
  font-weight: 600;
  line-height: 1.5;
  word-break: keep-all;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.sul-feedback-heading p,
.sul-feedback-quiet,
.sul-feedback-note {
  margin: 0;
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.8;
  overflow-wrap: anywhere;
}

.sul-feedback-content {
  display: grid;
  gap: var(--space-16);
  min-width: 0;
  justify-items: start;
}

.sul-feedback-alert-choices {
  max-width: 100%;
}

.sul-feedback-example [data-slot="toggle-group-item"],
.sul-feedback-example [data-slot="button"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}

.sul-feedback-alert-reserve {
  display: grid;
  align-items: center;
  width: 100%;
  min-width: 0;
  min-height: var(--space-160);
}

.sul-feedback-inline-alert {
  position: relative;
  min-width: 0;
  padding-inline-end: var(--space-64);
  overflow-wrap: anywhere;
}

.sul-feedback-inline-alert [data-slot="alert-description"] {
  color: var(--foreground);
}

.sul-feedback-example .sul-feedback-alert-dismiss {
  position: absolute;
  top: var(--space-4);
  inset-inline-end: var(--space-4);
  min-width: var(--space-44);
  color: var(--foreground);
}

.sul-feedback-note {
  margin-top: var(--space-24);
  padding-top: var(--space-20);
  border-top: var(--theme-border-width) solid var(--border);
  font-size: var(--font-12);
}

@media (max-width: 600px) {
  .sul-feedback-example {
    padding: var(--space-20);
  }

  .sul-feedback-heading h3 {
    font-size: var(--font-20);
  }
}

.sul-feedback-inline-alert [data-slot="alert-title"] {
  display: block;
  overflow: visible;
  -webkit-line-clamp: unset;
}

.sul-feedback-tools {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-8);
  max-width: 100%;
}
.sul-feedback-project {
  display: flex;
  align-items: flex-start;
  gap: var(--space-14);
  min-width: 0;
}
.sul-feedback-project > svg {
  flex-shrink: 0;
}
.sul-feedback-project p {
  margin-top: var(--space-8);
  color: var(--muted-foreground);
}
.sul-feedback-project strong,
.sul-feedback-project p {
  overflow-wrap: anywhere;
}
.sul-feedback-state,
.sul-feedback-notifications {
  display: grid;
  gap: var(--space-16);
  width: 100%;
  min-width: 0;
}
.sul-feedback-state:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-4);
}
.sul-feedback-state h4 {
  font-size: var(--font-18);
  font-weight: 600;
  line-height: 1.6;
}
.sul-feedback-notifications .sul-feedback-notification {
  width: 100%;
  height: auto;
  padding: var(--space-16) var(--space-12);
  justify-content: flex-start;
  align-items: flex-start;
  white-space: normal;
  text-align: start;
  gap: var(--space-12);
  border: var(--theme-border-width) solid var(--border);
}
.sul-feedback-notification > span:last-child {
  display: grid;
  min-width: 0;
  gap: var(--space-6);
}
.sul-feedback-notification strong,
.sul-feedback-notification small {
  overflow-wrap: anywhere;
  line-height: 1.7;
}
.sul-feedback-notification small {
  color: var(--muted-foreground);
  font-size: var(--font-13);
}
.sul-feedback-dot {
  flex-shrink: 0;
  width: var(--space-8);
  height: var(--space-8);
  margin-top: var(--space-9);
  border-radius: 50%;
  background: var(--primary);
}
.sul-feedback-notification[data-read="true"] .sul-feedback-dot {
  background: var(--muted-foreground);
}
.sul-feedback-projects {
  display: grid;
  gap: var(--space-12);
  list-style: none;
  margin: 0;
  padding: 0;
}
.sul-feedback-projects li {
  display: flex;
  align-items: center;
  gap: var(--space-12);
  min-width: 0;
  padding: var(--space-16);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-feedback-projects li > svg {
  flex-shrink: 0;
}
.sul-feedback-projects strong {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.sul-feedback-example [data-slot="alert-title"] {
  display: block;
  overflow: visible;
  -webkit-line-clamp: unset;
}
.sul-feedback-dialog {
  color: var(--foreground);
  overflow-wrap: anywhere;
  border-radius: var(--radius);
}
.sul-feedback-dialog button {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  white-space: normal;
}
.sul-feedback-dialog .sul-feedback-danger {
  background: var(--destructive);
  color: var(--theme-white);
}
.sul-feedback-dialog [data-slot="alert-title"] {
  display: block;
  overflow: visible;
  -webkit-line-clamp: unset;
}

```

### delete-confirmation.samples.json

설치 위치: @components/nfunction/example-feedback-1/delete-confirmation.samples.json

```
{
  "project": {
    "id": "brand-renewal",
    "name": "브랜드 리뉴얼",
    "description": "파일 12개 · 팀원 4명"
  }
}

```

### delete-confirmation.schema.json

설치 위치: @components/nfunction/example-feedback-1/delete-confirmation.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "delete-confirmation",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "project"
  ],
  "properties": {
    "project": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "id",
        "name",
        "description"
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
        "description": {
          "type": "string",
          "minLength": 1
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```
export type DeleteProject = { id: string; name: string; description: string }

export type DeleteConfirmationProps = {
  project?: DeleteProject
  deleted?: boolean
  onDeletedChange?: (deleted: boolean) => void
  onDelete?: (
    project: DeleteProject,
    context: FeedbackRequestContext,
  ) => Promise<void> | void
  onRestore?: (
    project: DeleteProject,
    context: FeedbackRequestContext,
  ) => Promise<void> | void
  onNotice?: (message: string) => void
  disabled?: boolean
}

export type FeedbackRequestContext = { signal: AbortSignal }
```

## 설치 파일

- @components/nfunction/example-feedback-1/DeleteConfirmationExample.tsx
- @components/nfunction/example-feedback-1/feedback-request.ts
- @components/nfunction/example-feedback-1/FeedbackExampleFrame.tsx
- @components/nfunction/example-feedback-1/feedback-example.css
- @components/nfunction/example-feedback-1/delete-confirmation.samples.json
- @components/nfunction/example-feedback-1/delete-confirmation.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-feedback-1.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-feedback-1-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-feedback-1-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-feedback-1-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
