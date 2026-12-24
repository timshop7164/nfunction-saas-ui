# NFunction — 알림·팝업 · 알림 메시지

ID: example-feedback-0

Feedback 현재 상태와 다음 행동을 분명하게. feedback toast alert modal dialog empty skeleton 알림 삭제 확인 오류 로딩

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-feedback-0
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-feedback-0.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### InlineAlertExample.tsx

설치 위치: @components/nfunction/example-feedback-0/InlineAlertExample.tsx

```
"use client"

/** 알림·팝업 · 알림 메시지
 * InlineAlertExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

/** 공통 화면 틀 FeedbackExampleFrame.tsx, feedback-example.css와 JSON/스키마를 함께 복사하세요. */
import { useRef, useState } from "react"
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { FeedbackExampleFrame } from "./FeedbackExampleFrame"
import sampleData from "./inline-alert.samples.json"

export type InlineAlertMessage = {
  id: string
  label: string
  title: string
  description: string
  tone: "success" | "error" | "warning" | "info"
}
export type InlineAlertViewProps = {
  messages: readonly InlineAlertMessage[]
  selectedId?: string
  onSelectedIdChange?: (id: string) => void
  visible?: boolean
  onVisibleChange?: (visible: boolean) => void
  disabled?: boolean
}

export function inlineAlertMessages(messages: readonly InlineAlertMessage[]) {
  const ids = new Set<string>()
  return messages.filter((message) => {
    if (
      !message ||
      typeof message.id !== "string" ||
      !message.id.trim() ||
      ids.has(message.id)
    )
      return false
    ids.add(message.id)
    return true
  })
}

export function InlineAlertView({
  messages,
  selectedId,
  onSelectedIdChange,
  visible,
  onVisibleChange,
  disabled = false,
}: InlineAlertViewProps) {
  const choices = inlineAlertMessages(messages)
  const [localId, setLocalId] = useState(choices[0]?.id ?? "")
  const [localVisible, setLocalVisible] = useState(false)
  const showButton = useRef<HTMLButtonElement>(null)
  const selected =
    choices.find((message) => message.id === (selectedId ?? localId)) ??
    choices[0]
  const shown = visible ?? localVisible
  function show(value: boolean) {
    if (visible === undefined) setLocalVisible(value)
    onVisibleChange?.(value)
  }
  function choose(id: string) {
    if (!id || !choices.some((message) => message.id === id)) return
    if (selectedId === undefined) setLocalId(id)
    onSelectedIdChange?.(id)
  }
  const Icon =
    selected?.tone === "success"
      ? CheckCircle2
      : selected?.tone === "error"
        ? AlertCircle
        : selected?.tone === "warning"
          ? TriangleAlert
          : Info
  return (
    <FeedbackExampleFrame
      title="피드백에도 알맞은 표정이 있어요."
      description="알림의 종류를 바꾸고 표시·닫기를 확인하세요."
    >
      <ToggleGroup
        type="single"
        variant="outline"
        value={selected?.id ?? ""}
        onValueChange={choose}
        disabled={disabled}
        aria-label="알림 종류"
        className="sul-feedback-alert-choices"
      >
        {choices.map((message) => (
          <ToggleGroupItem
            key={message.id}
            value={message.id}
            onClick={() => show(true)}
          >
            {message.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <Button
        ref={showButton}
        type="button"
        disabled={disabled || !selected}
        onClick={() => show(true)}
      >
        알림 띄우기
      </Button>
      <div className="sul-feedback-alert-reserve">
        {shown && selected ? (
          <Alert
            variant={selected.tone === "error" ? "destructive" : "default"}
            role={
              selected.tone === "error" || selected.tone === "warning"
                ? "alert"
                : "status"
            }
            aria-atomic="true"
            className="sul-feedback-inline-alert"
            data-tone={selected.tone}
          >
            <Icon aria-hidden="true" />
            <AlertTitle>{selected.title}</AlertTitle>
            <AlertDescription>{selected.description}</AlertDescription>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="sul-feedback-alert-dismiss"
              aria-label="현재 알림 닫기"
              disabled={disabled}
              onClick={() => {
                show(false)
                showButton.current?.focus()
              }}
            >
              <X aria-hidden="true" />
            </Button>
          </Alert>
        ) : (
          <p
            className="sul-feedback-quiet"
            role={choices.length ? undefined : "status"}
          >
            {choices.length
              ? "알림을 띄우면 여기에 표시됩니다."
              : "표시할 알림이 없습니다."}
          </p>
        )}
      </div>
    </FeedbackExampleFrame>
  )
}

export default function InlineAlertExample(
  props: Partial<InlineAlertViewProps> = {},
) {
  return (
    <InlineAlertView
      {...props}
      messages={props.messages ?? (sampleData.messages as InlineAlertMessage[])}
    />
  )
}

```

### FeedbackExampleFrame.tsx

설치 위치: @components/nfunction/example-feedback-0/FeedbackExampleFrame.tsx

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

설치 위치: @components/nfunction/example-feedback-0/feedback-example.css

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

### inline-alert.samples.json

설치 위치: @components/nfunction/example-feedback-0/inline-alert.samples.json

```
{
  "messages": [
    { "id": "success", "label": "성공", "title": "변경 사항을 저장했어요.", "description": "새로운 설정을 반영했습니다.", "tone": "success" },
    { "id": "error", "label": "오류", "title": "저장하지 못했어요.", "description": "네트워크 연결 상태를 확인해 주세요.", "tone": "error" },
    { "id": "warning", "label": "주의", "title": "사용량이 한도에 가까워요.", "description": "플랜의 사용량을 미리 확인해 보세요.", "tone": "warning" },
    { "id": "info", "label": "안내", "title": "새로운 기능을 만나 보세요.", "description": "새 기능을 둘러보고 의견을 남겨 주세요.", "tone": "info" }
  ]
}

```

### inline-alert.schema.json

설치 위치: @components/nfunction/example-feedback-0/inline-alert.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Inline alert example data",
  "type": "object",
  "additionalProperties": false,
  "required": ["messages"],
  "properties": {
    "messages": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": ["id", "label", "title", "description", "tone"],
        "properties": {
          "id": { "type": "string", "minLength": 1 },
          "label": { "type": "string", "minLength": 1 },
          "title": { "type": "string", "minLength": 1 },
          "description": { "type": "string" },
          "tone": { "enum": ["success", "error", "warning", "info"] }
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```
export type InlineAlertMessage = {
  id: string
  label: string
  title: string
  description: string
  tone: "success" | "error" | "warning" | "info"
}

export type InlineAlertViewProps = {
  messages: readonly InlineAlertMessage[]
  selectedId?: string
  onSelectedIdChange?: (id: string) => void
  visible?: boolean
  onVisibleChange?: (visible: boolean) => void
  disabled?: boolean
}
```

## 설치 파일

- @components/nfunction/example-feedback-0/InlineAlertExample.tsx
- @components/nfunction/example-feedback-0/FeedbackExampleFrame.tsx
- @components/nfunction/example-feedback-0/feedback-example.css
- @components/nfunction/example-feedback-0/inline-alert.samples.json
- @components/nfunction/example-feedback-0/inline-alert.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-feedback-0.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-feedback-0-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-feedback-0-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-feedback-0-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
