# NFunction — 온보딩 · 시작 체크리스트

ID: example-onboarding-0

Onboarding 첫 시작에서 첫 성취까지 자연스럽게. onboarding step wizard checklist tutorial 시작 안내 웰컴

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-onboarding-0
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-onboarding-0.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### GettingStartedChecklistExample.tsx

설치 위치: @components/nfunction/example-onboarding-0/GettingStartedChecklistExample.tsx

```
"use client"

/** 온보딩 · 시작 체크리스트
 * GettingStartedChecklistExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { OnboardingView, type OnboardingViewProps } from "./onboarding-shared"
import sampleData from "./onboarding-demo.samples.json"

type Props = Omit<OnboardingViewProps, "variant" | "initialData">

export default function GettingStartedChecklistExample(props: Props = {}) {
  // 시작 체크리스트 화면에만 연결합니다.
  return (
    <OnboardingView
      {...props}
      variant={0}
      initialData={sampleData}
    />
  )
}
export * from "./onboarding-shared"

```

### onboarding-shared.tsx

설치 위치: @components/nfunction/example-onboarding-0/onboarding-shared.tsx

```
"use client"

/** 공통 구현 파일입니다. 선택한 화면의 첫 TSX와 같은 폴더에 두세요.
 * 화면에 표시되는 공통 틀·CSS·JSON도 함께 저장합니다.
 * 아래의 공개 View와 타입은 서비스 연결에 재사용할 수 있습니다.
 */
import { useEffect, useId, useRef, useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCheck,
  Layers2,
  Plus,
  Rocket,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Field, FieldLabel, FieldError } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ContentState } from "@/components/ui/content-state"
import {
  WorkflowExampleFrame,
  WorkflowNote,
  WorkflowFeedback,
  useWorkflowAction,
} from "./WorkflowExampleFrame"
import sampleData from "./onboarding-demo.samples.json"

export type OnboardingData = Omit<typeof sampleData, "initialValue"> & {
  initialValue: {
    checkedTaskIds: string[]
    workspaceName: string
    teamType: string
    workspaceId: string
    interestIds: string[]
  }
}
export type OnboardingAction =
  | { kind: "checklist"; taskIds: string[] }
  | { kind: "wizard"; workspaceName: string; teamType: string }
  | { kind: "workspace"; workspaceId: string }
  | { kind: "interests"; interestIds: string[] }
  | { kind: "continue" }
  | { kind: "start-project" }
export type OnboardingViewProps = {
  variant: number
  initialData: OnboardingData
  onComplete?: (action: OnboardingAction) => Promise<void> | void
  onNotice?: (message: string) => void
  readOnly?: boolean
}

/** Initial values are local drafts. Change the React key when changing users/workspaces. */
export function OnboardingView({
  variant,
  initialData,
  onComplete,
  onNotice,
  readOnly = false,
}: OnboardingViewProps) {
  const id = useId(),
    action = useWorkflowAction(),
    nameInput = useRef<HTMLInputElement>(null),
    stepHeading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)
  const [checked, setChecked] = useState<string[]>(() =>
    [...new Set(initialData.initialValue.checkedTaskIds)].filter((key) =>
      initialData.tasks.some((task) => task.id === key),
    ),
  )
  const [step, setStep] = useState(0),
    [name, setName] = useState(initialData.initialValue.workspaceName)
  const [teamType, setTeamType] = useState(initialData.initialValue.teamType),
    [error, setError] = useState("")
  const [workspaceId, setWorkspaceId] = useState(
    initialData.initialValue.workspaceId,
  )
  const [interests, setInterests] = useState<string[]>(() =>
    [...new Set(initialData.initialValue.interestIds)].filter((key) =>
      initialData.interests.some((item) => item.id === key),
    ),
  )
  const [completed, setCompleted] = useState(false),
    [started, setStarted] = useState(false)
  const locked = readOnly || action.busy,
    tasks = initialData.tasks
  const teamTypeLabel =
    initialData.teamTypes.find((item) => item.value === teamType)?.label ??
    teamType
  const workspace = initialData.workspaces.find(
    (item) => item.id === workspaceId,
  )
  const interestLabels = interests.map(
    (key) =>
      initialData.interests.find((item) => item.id === key)?.label ?? key,
  )
  const progress = tasks.length
    ? Math.round((checked.length / tasks.length) * 100)
    : 0
  useEffect(() => {
    if (moved.current) {
      stepHeading.current?.focus()
      moved.current = false
    }
  }, [step])
  async function finish(
    value: OnboardingAction,
    message: string,
    apply: () => void = () => setCompleted(true),
  ) {
    if (readOnly) return
    const ok = await action.run(
      () => onComplete?.(structuredClone(value)),
      message,
    )
    if (ok) {
      apply()
      onNotice?.(message)
    }
  }
  function toggleTask(key: string, value: boolean) {
    if (locked) return
    const next = value
      ? [...new Set([...checked, key])]
      : checked.filter((item) => item !== key)
    setChecked(next)
    setCompleted(false)
    action.reset()
    if (tasks.length > 0 && next.length === tasks.length)
      void finish(
        { kind: "checklist", taskIds: next },
        "모든 준비를 마쳤어요. 이제 시작해 볼까요?",
      )
  }
  function moveStep(next: number) {
    moved.current = true
    setStep(next)
    action.reset()
  }
  async function next() {
    if (locked) return
    if (step === 0 && !name.trim()) {
      setError("워크스페이스 이름을 입력해 주세요.")
      requestAnimationFrame(() => nameInput.current?.focus())
      return
    }
    if (
      step === 1 &&
      !initialData.teamTypes.some((item) => item.value === teamType)
    ) {
      setError("팀 유형을 선택해 주세요.")
      return
    }
    setError("")
    if (step < 2) moveStep(step + 1)
    else
      await finish(
        { kind: "wizard", workspaceName: name.trim(), teamType },
        "단계별 설정을 완료했습니다.",
      )
  }
  if (variant === 0)
    return (
      <WorkflowExampleFrame
        title="첫 성공까지, 한 걸음씩."
        description="체크리스트를 완료하면 진행률이 올라갑니다."
        icon={<CheckCheck aria-hidden="true" />}
      >
        <div className="checklist-progress">
          <strong>{progress}%</strong>
          <span>
            {checked.length}/{tasks.length} 완료
          </span>
        </div>
        <Progress
          value={progress}
          aria-label="시작 체크리스트 진행률"
        />
        {!tasks.length && (
          <ContentState
            state="empty"
            title="준비 항목이 없습니다."
            description="호스트에서 시작할 항목을 전달하세요."
          />
        )}
        <div className="onboarding-checklist">
          {tasks.map((task, index) => (
            <label
              key={task.id}
              htmlFor={id + "-task-" + index}
              className={checked.includes(task.id) ? "done" : ""}
            >
              <Checkbox
                id={id + "-task-" + index}
                checked={checked.includes(task.id)}
                disabled={locked}
                onCheckedChange={(value) => toggleTask(task.id, value === true)}
              />
              <span>{task.label}</span>
              <small>{task.duration}</small>
            </label>
          ))}
        </div>
        <WorkflowFeedback
          action={action}
          onRetry={() =>
            void finish(
              { kind: "checklist", taskIds: checked },
              "모든 준비를 마쳤어요. 이제 시작해 볼까요?",
            )
          }
        />
        <WorkflowNote />
      </WorkflowExampleFrame>
    )
  if (variant === 1)
    return (
      <WorkflowExampleFrame
        title="우리 팀을 위한 공간을 준비해요."
        description="이전 단계로 돌아가도 입력한 내용을 유지합니다."
        icon={<Rocket aria-hidden="true" />}
      >
        <ol
          className="wizard-steps"
          aria-label="설정 단계"
        >
          {initialData.steps.map((label, index) => (
            <li
              key={label}
              aria-current={step === index ? "step" : undefined}
              className={step >= index ? "active" : ""}
            >
              <span>
                {step > index ? (
                  <Check
                    size={12}
                    aria-hidden="true"
                  />
                ) : (
                  index + 1
                )}
              </span>
              {label}
            </li>
          ))}
        </ol>
        {completed ? (
          <div className="auth-success">
            <div className="success-orbit">
              <Check
                size={27}
                aria-hidden="true"
              />
            </div>
            <h4>{name.trim()} 준비 완료!</h4>
            <p>{teamTypeLabel} 워크스페이스 설정을 마쳤습니다.</p>
            <Button
              type="button"
              variant="outline"
              disabled={readOnly}
              onClick={() => {
                setCompleted(false)
                moveStep(0)
              }}
            >
              다시 설정하기
            </Button>
          </div>
        ) : (
          <>
            <div className="wizard-body">
              <h4
                ref={stepHeading}
                tabIndex={-1}
                className="workflow-step-heading"
              >
                {initialData.steps[step]}
              </h4>
              {step === 0 ? (
                <Field className="flow-field">
                  <FieldLabel htmlFor={id + "-name"}>
                    워크스페이스 이름
                  </FieldLabel>
                  <Input
                    ref={nameInput}
                    id={id + "-name"}
                    value={name}
                    maxLength={80}
                    disabled={locked}
                    placeholder="예: Acme Studio"
                    aria-invalid={!!error}
                    aria-describedby={error ? id + "-name-error" : undefined}
                    onChange={(event) => {
                      setName(event.target.value)
                      setError("")
                      action.reset()
                    }}
                  />
                  {error && (
                    <FieldError id={id + "-name-error"}>{error}</FieldError>
                  )}
                </Field>
              ) : step === 1 ? (
                <RadioGroup
                  className="option-cards"
                  value={teamType}
                  disabled={locked}
                  onValueChange={(value) => {
                    setTeamType(value)
                    setError("")
                  }}
                  aria-label="팀 유형"
                >
                  {initialData.teamTypes.map((item, index) => (
                    <label
                      key={item.value}
                      htmlFor={id + "-type-" + index}
                      data-selected={teamType === item.value}
                    >
                      <RadioGroupItem
                        className="sr-only"
                        id={id + "-type-" + index}
                        value={item.value}
                      />
                      <span>{item.label}</span>
                      <small>{item.description}</small>
                      {teamType === item.value && (
                        <Check
                          size={15}
                          aria-hidden="true"
                        />
                      )}
                    </label>
                  ))}
                </RadioGroup>
              ) : (
                <div className="review-summary">
                  <h4>설정을 확인해 주세요.</h4>
                  <dl>
                    <div>
                      <dt>워크스페이스</dt>
                      <dd>{name.trim()}</dd>
                    </div>
                    <div>
                      <dt>사용 유형</dt>
                      <dd>{teamTypeLabel}</dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
            <div className="wizard-actions">
              <Button
                type="button"
                variant="outline"
                disabled={step === 0 || locked}
                onClick={() => moveStep(step - 1)}
              >
                <ArrowLeft aria-hidden="true" />
                이전
              </Button>
              <Button
                type="button"
                disabled={locked}
                onClick={() => void next()}
              >
                {action.busy ? "처리 중…" : step === 2 ? "설정 완료" : "다음"}
                <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          </>
        )}
        <WorkflowFeedback
          action={action}
          onRetry={() => void next()}
        />
        <WorkflowNote />
      </WorkflowExampleFrame>
    )
  if (variant === 2)
    return (
      <WorkflowExampleFrame
        title="어느 공간에서 시작할까요?"
        description="사용할 워크스페이스를 선택해 보세요."
        icon={<Layers2 aria-hidden="true" />}
      >
        {initialData.workspaces.length > 0 && (
          <RadioGroup
            className="workspace-options"
            value={workspaceId}
            disabled={locked}
            aria-label="사용할 워크스페이스"
            onValueChange={(value) => {
              setWorkspaceId(value)
              setCompleted(false)
              action.reset()
            }}
          >
            {initialData.workspaces.map((item, index) => (
              <label
                key={item.id}
                htmlFor={id + "-workspace-" + index}
                data-selected={workspaceId === item.id}
              >
                <RadioGroupItem
                  id={id + "-workspace-" + index}
                  className="sr-only"
                  value={item.id}
                />
                <span className={`workspace-symbol ws-${index}`}>
                  {Array.from(item.name)[0] ?? "?"}
                </span>
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.memberCount}명의 멤버</small>
                </span>
                {workspaceId === item.id && (
                  <Check
                    size={17}
                    aria-hidden="true"
                  />
                )}
              </label>
            ))}
          </RadioGroup>
        )}
        {!initialData.workspaces.length && (
          <ContentState
            state="empty"
            title="사용할 공간이 없습니다."
            description="워크스페이스 목록을 호스트에서 전달하세요."
          />
        )}
        <Button
          type="button"
          className="flow-primary"
          disabled={locked || !workspace}
          onClick={() =>
            void finish(
              { kind: "workspace", workspaceId },
              `${workspace?.name} 선택 완료`,
            )
          }
        >
          선택한 공간으로 계속
          <ArrowRight aria-hidden="true" />
        </Button>
        <WorkflowFeedback
          action={action}
          onRetry={() =>
            void finish(
              { kind: "workspace", workspaceId },
              `${workspace?.name} 선택 완료`,
            )
          }
        />
        <WorkflowNote />
      </WorkflowExampleFrame>
    )
  if (variant === 3)
    return (
      <WorkflowExampleFrame
        title="어떤 일에 관심이 있나요?"
        description="관심사를 하나 이상 골라 맞춤 시작 화면을 준비하세요."
        icon={<Users aria-hidden="true" />}
      >
        {!initialData.interests.length && (
          <ContentState
            state="empty"
            title="선택할 관심사가 없습니다."
            description="관심사 목록을 호스트에서 전달하세요."
          />
        )}
        <ToggleGroup
          type="multiple"
          value={interests}
          disabled={locked}
          className="interest-grid"
          aria-label="관심사"
          onValueChange={(value) => {
            setInterests(value)
            setCompleted(false)
            action.reset()
          }}
        >
          {initialData.interests.map((item) => (
            <ToggleGroupItem
              key={item.id}
              value={item.id}
            >
              {interests.includes(item.id) ? (
                <Check
                  size={14}
                  aria-hidden="true"
                />
              ) : (
                <Plus
                  size={14}
                  aria-hidden="true"
                />
              )}
              <span>{item.label}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p
          className="selection-count"
          role="status"
        >
          {interests.length}개 선택됨
        </p>
        <Button
          type="button"
          className="flow-primary"
          disabled={locked || !interests.length}
          onClick={() =>
            void finish(
              { kind: "interests", interestIds: interests },
              `${interestLabels.join(" · ")} 중심으로 준비했어요.`,
            )
          }
        >
          맞춤 설정 완료
          <ArrowRight aria-hidden="true" />
        </Button>
        <WorkflowFeedback
          action={action}
          onRetry={() =>
            void finish(
              { kind: "interests", interestIds: interests },
              `${interestLabels.join(" · ")} 중심으로 준비했어요.`,
            )
          }
        />
        <WorkflowNote />
      </WorkflowExampleFrame>
    )
  return (
    <WorkflowExampleFrame
      title={
        started ? "다음 아이디어가 시작되는 곳." : "좋아요, 준비를 마쳤어요!"
      }
      description={
        started
          ? "설정 완료 후의 첫 화면 예시입니다."
          : "완료 화면에서 다음 행동으로 이어지는 흐름을 살펴보세요."
      }
      icon={<Rocket aria-hidden="true" />}
    >
      {started ? (
        <div className="first-project">
          <ContentState
            state="empty"
            title="내 프로젝트"
            description="첫 프로젝트를 만들어 팀의 아이디어를 모아보세요."
            actionLabel="새 프로젝트 시작"
            busy={locked}
            onAction={() =>
              void finish(
                { kind: "start-project" },
                "첫 프로젝트 시작 준비 완료",
              )
            }
          />
          <WorkflowFeedback
            action={action}
            onRetry={() =>
              void finish(
                { kind: "start-project" },
                "첫 프로젝트 시작 준비 완료",
              )
            }
          />
          <Button
            type="button"
            variant="ghost"
            disabled={locked}
            onClick={() => {
              setStarted(false)
              setCompleted(false)
              action.reset()
            }}
          >
            완료 화면으로 돌아가기
          </Button>
        </div>
      ) : (
        <div className="completion-screen">
          <div className="success-orbit">
            <Check
              size={30}
              aria-hidden="true"
            />
          </div>
          <h4>팀의 다음 챕터를 시작하세요.</h4>
          <p>프로필, 워크스페이스, 팀 설정이 준비되었습니다.</p>
          <Button
            type="button"
            disabled={locked}
            onClick={() =>
              void finish(
                { kind: "continue" },
                "프로젝트 화면으로 이동할 준비를 마쳤습니다.",
                () => {
                  setStarted(true)
                  action.reset()
                },
              )
            }
          >
            프로젝트로 이동
            <ArrowRight aria-hidden="true" />
          </Button>
          <span className="completion-detail">
            설정한 내용은 나중에도 바꿀 수 있어요.
          </span>
          <WorkflowFeedback
            action={action}
            onRetry={() =>
              void finish(
                { kind: "continue" },
                "프로젝트 화면으로 이동할 준비를 마쳤습니다.",
                () => {
                  setStarted(true)
                  action.reset()
                },
              )
            }
          />
        </div>
      )}
      <WorkflowNote />
    </WorkflowExampleFrame>
  )
}

/** This wrapper uses JSON samples and browser memory; callbacks connect a host service. */

```

### WorkflowExampleFrame.tsx

설치 위치: @components/nfunction/example-onboarding-0/WorkflowExampleFrame.tsx

```
"use client"

/** 공통 화면 틀입니다. SettingsExample/OnboardingExample과 같은 폴더에 두세요.
 * 아래 workflow-example.css import가 화면의 간격·반응형·상태 표시를 담당합니다.
 * 이 TSX와 CSS를 함께 제공하며, 사이트 전체 CSS나 내부 데모 도우미는 필요하지 않습니다.
 */

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Layers2 } from "lucide-react"
import { FormFeedback } from "@/components/ui/form-feedback"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import "./workflow-example.css"

export function WorkflowExampleFrame({
  title,
  description,
  icon,
  wide,
  children,
}: {
  title: string
  description: string
  icon?: ReactNode
  wide?: boolean
  children: ReactNode
}) {
  return (
    <section
      className={`sul-workflow-example flow-panel${wide ? " flow-wide" : ""}`}
    >
      <header className="flow-heading">
        <div className="flow-icon">
          {icon ?? <Layers2 aria-hidden="true" />}
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="flow-content">{children}</div>
    </section>
  )
}
export function WorkflowNote({ children }: { children?: ReactNode }) {
  return (
    <p className="demo-note">
      {children ??
        "샘플 데이터 · 변경 내용은 이 예제에서만 유지됩니다. 실제 저장은 호스트 콜백으로 연결하세요."}
    </p>
  )
}
export function WorkflowSelect({
  id,
  label,
  value,
  options,
  onValueChange,
  disabled,
  describedBy,
}: {
  id?: string
  label: string
  value: string
  options: readonly { value: string; label: string }[]
  onValueChange: (value: string) => void
  disabled?: boolean
  describedBy?: string
}) {
  return (
    <Select
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
    >
      <SelectTrigger
        id={id}
        aria-label={label}
        aria-describedby={describedBy}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
export function useWorkflowAction() {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [message, setMessage] = useState("")
  const locked = useRef(false),
    alive = useRef(false)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  async function run(work: () => Promise<void> | void, success: string) {
    if (locked.current || !alive.current) return false
    locked.current = true
    setBusy(true)
    setError("")
    setMessage("")
    try {
      await work()
      if (!alive.current) return false
      setMessage(success)
      return true
    } catch (cause) {
      if (alive.current)
        setError(
          cause instanceof Error && cause.message.trim()
            ? cause.message
            : "요청을 완료하지 못했습니다. 다시 시도해 주세요.",
        )
      return false
    } finally {
      locked.current = false
      if (alive.current) setBusy(false)
    }
  }
  function reset() {
    if (!locked.current) {
      setError("")
      setMessage("")
    }
  }
  return { busy, error, message, run, reset }
}
export function WorkflowFeedback({
  action,
  onRetry,
}: {
  action: ReturnType<typeof useWorkflowAction>
  onRetry?: () => void
}) {
  return (
    <div className="workflow-feedback">
      {action.busy && (
        <FormFeedback
          tone="info"
          title="처리 중입니다. 잠시 기다려 주세요."
        />
      )}
      {action.error && (
        <FormFeedback
          tone="error"
          title={action.error}
          onRetry={onRetry}
          busy={action.busy}
        />
      )}
      {action.message && (
        <FormFeedback
          tone="success"
          title={action.message}
        />
      )}
    </div>
  )
}
export function focusWorkflowError(root: HTMLElement | null) {
  requestAnimationFrame(() =>
    root?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
  )
}

```

### workflow-example.css

설치 위치: @components/nfunction/example-onboarding-0/workflow-example.css

```
/* 필수 동봉 스타일: WorkflowExampleFrame.tsx와 같은 폴더에 저장하세요.
   공통 화면 틀이 이 CSS를 import합니다. 사이트 전체 CSS는 가져오지 않습니다.
   모든 선택자는 .sul-workflow-example 범위에만 적용됩니다. */

.sul-workflow-example.flow-panel {
  background: var(--card);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  max-width: var(--space-430);
  width: 100%;
  margin: 0 auto;
  overflow: hidden;
  box-shadow: var(--theme-shadow-detail-4);
}

.sul-workflow-example.flow-panel.flow-wide {
  max-width: 100%;
}

.sul-workflow-example .flow-heading {
  padding: var(--space-26) var(--space-26) var(--space-18);
}

.sul-workflow-example .flow-heading h3 {
  font-size: var(--font-22);
  line-height: 1.45;
  font-weight: 600;
  letter-spacing: calc(var(--font-0_9) * -1);
  margin: var(--space-15) 0 var(--space-9);
}

.sul-workflow-example .flow-heading p {
  font-size: var(--font-12);
  line-height: 1.85;
  color: var(--muted-foreground);
  margin: 0;
}

.sul-workflow-example .flow-icon {
  width: var(--space-37);
  height: var(--space-37);
  border-radius: calc(var(--radius) * 9 / 8);
  background: color-mix(in srgb, var(--primary), transparent 93%);
  display: grid;
  place-items: center;
  color: var(--primary);
}

.sul-workflow-example .flow-icon > svg {
  width: var(--space-20);
  height: var(--space-20);
}

.sul-workflow-example .flow-content {
  padding: 0 var(--space-26) var(--space-12);
}

.sul-workflow-example .flow-content h4 {
  font-size: var(--font-16);
  line-height: 1.5;
  font-weight: 600;
  letter-spacing: calc(var(--font-0_5) * -1);
  margin: 0 0 var(--space-10);
}

.sul-workflow-example .flow-content p {
  line-height: 1.8;
}

.sul-workflow-example .flow-content .flow-primary {
  width: 100%;
  font-size: var(--font-12);
  height: var(--space-38);
  margin-top: var(--space-7);
}

.sul-workflow-example .flow-content [data-slot="button"] {
  font-size: var(--font-12);
}

.sul-workflow-example .flow-content [data-slot="input"] {
  font-size: var(--font-12);
  min-height: calc(var(--theme-control-height) * 38 / 36);
  background: var(--card);
}

.sul-workflow-example .flow-field {
  margin-bottom: var(--space-20);
}

.sul-workflow-example .flow-field > label,
.sul-workflow-example .field-label {
  font-size: var(--font-12);
  font-weight: 500;
  display: block;
  margin-bottom: var(--space-9);
}

.sul-workflow-example .flow-field select {
  height: calc(var(--theme-control-height) * 38 / 36);
  font-size: var(--font-12);
}

.sul-workflow-example .flow-content textarea:not([data-slot]) {
  width: 100%;
  resize: vertical;
  background: var(--card);
  color: var(--foreground);
  font: inherit;
  font-size: var(--font-12);
  line-height: 1.8;
  border: var(--theme-border-width) solid var(--input);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  padding: var(--space-9) var(--space-11);
}

.sul-workflow-example .flow-content textarea:not([data-slot]):focus-visible {
  outline: var(--space-2) solid var(--primary);
  outline-offset: var(--space-2);
}

.sul-workflow-example .char-count {
  font-size: var(--font-12);
  display: block;
  text-align: right;
  color: var(--muted-foreground);
  margin-top: var(--space-5);
}

.sul-workflow-example .flow-error {
  font-size: var(--font-12);
  color: var(--destructive);
  margin: var(--space-7) 0;
  line-height: 1.7;
}

.sul-workflow-example .demo-note {
  font-size: var(--font-12);
  color: var(--muted-foreground);
  line-height: 1.8;
  margin: var(--space-20) 0 0;
  padding: var(--space-13) 0 var(--space-2);
  border-top: var(--theme-border-width) solid var(--border);
}

.sul-workflow-example .flow-actions {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  flex-wrap: wrap;
}

.sul-workflow-example .flow-content [data-slot="progress"] {
  height: var(--space-7);
  border-radius: calc(var(--radius) * 10 / 8);
}

.sul-workflow-example .auth-success,
.sul-workflow-example .completion-screen,
.sul-workflow-example .first-project {
  text-align: center;
  padding: var(--space-16) 0 var(--space-10);
}

.sul-workflow-example .auth-success h4,
.sul-workflow-example .completion-screen h4,
.sul-workflow-example .first-project h4 {
  font-size: var(--font-19);
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.sul-workflow-example .auth-success p,
.sul-workflow-example .completion-screen p,
.sul-workflow-example .first-project p {
  font-size: var(--font-12);
  color: var(--muted-foreground);
  margin: 0 0 var(--space-23);
}

.sul-workflow-example .success-orbit {
  width: var(--space-69);
  height: var(--space-69);
  background: color-mix(in srgb, var(--foreground), transparent 92%);
  color: var(--foreground);
  border-radius: 50%;
  border: var(--theme-border-width) solid
    color-mix(in srgb, var(--foreground), transparent 78%);
  display: grid;
  place-items: center;
  margin: 0 auto var(--space-24);
  box-shadow: var(--theme-shadow-detail-5);
}

.sul-workflow-example .checklist-progress {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: var(--space-3) 0 var(--space-13);
}

.sul-workflow-example .checklist-progress strong {
  font-size: var(--font-27);
  font-weight: 500;
  letter-spacing: calc(var(--font-1) * -1);
}

.sul-workflow-example .checklist-progress > span {
  font-size: var(--font-12);
  color: var(--muted-foreground);
}

.sul-workflow-example .onboarding-checklist {
  margin-top: var(--space-22);
}

.sul-workflow-example .onboarding-checklist label {
  display: flex;
  align-items: center;
  gap: var(--space-10);
  padding: var(--space-16) 0;
  border-bottom: var(--theme-border-width) solid var(--border);
  cursor: pointer;
  font-size: var(--font-12);
}

.sul-workflow-example .onboarding-checklist small {
  margin-left: auto;
  color: var(--muted-foreground);
  font-size: var(--font-12);
}

.sul-workflow-example .onboarding-checklist .done > span {
  text-decoration: line-through;
  color: var(--muted-foreground);
}

.sul-workflow-example .wizard-steps {
  display: flex;
  align-items: center;
  justify-content: space-between;
  list-style: none;
  padding: 0;
  margin: var(--space-1) 0 var(--space-26);
  gap: var(--space-5);
}

.sul-workflow-example .wizard-steps li {
  display: flex;
  align-items: center;
  gap: var(--space-7);
  font-size: var(--font-12);
  color: var(--muted-foreground);
}

.sul-workflow-example .wizard-steps li > span {
  width: var(--space-23);
  height: var(--space-23);
  display: grid;
  place-items: center;
  border: var(--theme-border-width) solid var(--border);
  border-radius: 50%;
  font-size: var(--font-12);
  flex-shrink: 0;
}

.sul-workflow-example .wizard-steps li.active {
  color: var(--primary);
}

.sul-workflow-example .wizard-steps li.active > span {
  background: color-mix(in srgb, var(--primary), transparent 93%);
  border-color: var(--primary);
}

.sul-workflow-example .wizard-body {
  min-height: var(--space-175);
}

.sul-workflow-example .wizard-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: var(--space-15);
}

.sul-workflow-example .option-cards {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}

.sul-workflow-example .option-cards button {
  position: relative;
  text-align: left;
  border: var(--theme-border-width) solid var(--border);
  padding: var(--space-13) var(--space-15);
  border-radius: calc(var(--radius) * 6 / 8);
}

.sul-workflow-example .option-cards button > span {
  font-size: var(--font-12);
  display: block;
}

.sul-workflow-example .option-cards button > small {
  font-size: var(--font-12);
  color: var(--muted-foreground);
  display: block;
  margin-top: var(--space-5);
}

.sul-workflow-example .option-cards button > svg {
  position: absolute;
  top: var(--space-20);
  right: var(--space-15);
  color: var(--primary);
}

.sul-workflow-example .option-cards button[aria-pressed="true"] {
  border-color: var(--primary);
  background: color-mix(in srgb, var(--primary), transparent 97%);
}

.sul-workflow-example .review-summary {
  border: var(--theme-border-width) solid var(--border);
  border-radius: calc(var(--radius) * 6 / 8);
  padding: var(--space-20) var(--space-16);
}

.sul-workflow-example .review-summary h4 {
  font-size: var(--font-15);
}

.sul-workflow-example .review-summary dl {
  font-size: var(--font-12);
  margin: var(--space-20) 0 0;
}

.sul-workflow-example .review-summary dl > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-15);
  margin-top: var(--space-14);
}

.sul-workflow-example .review-summary dt {
  color: var(--muted-foreground);
}

.sul-workflow-example .review-summary dd {
  margin: 0;
  overflow-wrap: anywhere;
  text-align: right;
}

.sul-workflow-example .workspace-options {
  display: flex;
  flex-direction: column;
  gap: var(--space-9);
  margin-bottom: var(--space-17);
}

.sul-workflow-example .workspace-options > button {
  display: flex;
  align-items: center;
  gap: var(--space-13);
  padding: var(--space-14) var(--space-13);
  border: var(--theme-border-width) solid var(--border);
  border-radius: calc(var(--radius) * 7 / 8);
  text-align: left;
}

.sul-workflow-example .workspace-options > button[aria-pressed="true"] {
  border-color: var(--primary);
  background: color-mix(in srgb, var(--primary), transparent 97%);
}

.sul-workflow-example .workspace-options > button > svg {
  margin-left: auto;
  color: var(--primary);
}

.sul-workflow-example .workspace-symbol {
  width: var(--space-33);
  height: var(--space-33);
  display: grid;
  place-items: center;
  background: color-mix(in srgb, var(--primary), transparent 93%);
  color: var(--primary);
  font-size: var(--font-16);
  font-weight: 600;
  border-radius: calc(var(--radius) * 6 / 8);
  flex-shrink: 0;
}

.sul-workflow-example .workspace-symbol.ws-1 {
  background: var(--theme-color-e5e5e5);
  color: var(--theme-color-7c7c7c);
}

.sul-workflow-example .workspace-symbol.ws-2 {
  background: var(--theme-color-e4e4e4);
  color: var(--theme-color-767676);
}

.sul-workflow-example .workspace-options strong {
  font-size: var(--font-12);
  display: block;
  font-weight: 500;
}

.sul-workflow-example .workspace-options small {
  font-size: var(--font-12);
  display: block;
  color: var(--muted-foreground);
  margin-top: var(--space-5);
}

.sul-workflow-example .interest-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-10);
}

.sul-workflow-example .interest-grid button {
  display: flex;
  align-items: center;
  gap: var(--space-9);
  padding: var(--space-15) var(--space-12);
  border: var(--theme-border-width) solid var(--border);
  border-radius: calc(var(--radius) * 6 / 8);
  font-size: var(--font-12);
  text-align: left;
}

.sul-workflow-example .interest-grid button[aria-pressed="true"] {
  border-color: var(--primary);
  color: var(--primary);
  background: color-mix(in srgb, var(--primary), transparent 93%);
}

.sul-workflow-example .selection-count {
  font-size: var(--font-12);
  color: var(--muted-foreground);
  text-align: right;
  margin: var(--space-11) 0 var(--space-17);
}

.sul-workflow-example .completion-detail {
  display: block;
  font-size: var(--font-12);
  color: var(--muted-foreground);
  margin-top: var(--space-16);
}

.sul-workflow-example .first-project > svg {
  color: var(--primary);
  margin: var(--space-5) auto var(--space-22);
}

.sul-workflow-example .first-project > [data-slot="button"]:last-child {
  display: flex;
  margin: var(--space-13) auto 0;
  font-size: var(--font-12);
}

.sul-workflow-example .profile-avatar {
  display: flex;
  align-items: center;
  gap: var(--space-13);
  padding: 0 0 var(--space-22);
}

.sul-workflow-example .profile-avatar [data-slot="avatar"] {
  height: var(--space-43);
  width: var(--space-43);
}

.sul-workflow-example .profile-avatar [data-slot="avatar-fallback"] {
  font-size: var(--font-14);
  background: color-mix(in srgb, var(--primary), transparent 93%);
  color: var(--primary);
}

.sul-workflow-example .profile-avatar strong {
  font-size: var(--font-13);
  font-weight: 500;
  display: block;
}

.sul-workflow-example .profile-avatar small {
  font-size: var(--font-12);
  display: block;
  margin-top: var(--space-5);
  color: var(--muted-foreground);
}

.sul-workflow-example .preferences-list {
  margin-bottom: var(--space-18);
}

.sul-workflow-example .preferences-list label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-20);
  padding: var(--space-19) 0;
  border-bottom: var(--theme-border-width) solid var(--border);
  cursor: pointer;
}

.sul-workflow-example .preferences-list label:first-child {
  padding-top: var(--space-5);
}

.sul-workflow-example .preferences-list strong {
  font-size: var(--font-12);
  font-weight: 500;
  display: block;
}

.sul-workflow-example .preferences-list small {
  font-size: var(--font-12);
  color: var(--muted-foreground);
  line-height: 1.8;
  display: block;
  margin-top: var(--space-7);
}

.sul-workflow-example .invite-form {
  display: flex;
  gap: var(--space-8);
  margin-bottom: var(--space-16);
}

.sul-workflow-example .invite-form > input {
  flex: 1;
  min-width: 0;
}

.sul-workflow-example .invite-form > button {
  font-size: var(--font-12);
  flex-shrink: 0;
}

.sul-workflow-example .team-row {
  display: flex;
  align-items: center;
  gap: var(--space-10);
  padding: var(--space-17) 0;
  border-bottom: var(--theme-border-width) solid var(--border);
}

.sul-workflow-example .team-row [data-slot="avatar"] {
  height: var(--space-30);
  width: var(--space-30);
  flex-shrink: 0;
}

.sul-workflow-example .team-row [data-slot="avatar-fallback"] {
  font-size: var(--font-12);
  background: var(--secondary);
}

.sul-workflow-example .team-row > span:not([data-slot="avatar"]) {
  min-width: 0;
  flex: 1;
}

.sul-workflow-example .team-row strong {
  font-size: var(--font-12);
  font-weight: 500;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sul-workflow-example .team-row small {
  font-size: var(--font-12);
  color: var(--muted-foreground);
  display: block;
  margin-top: var(--space-5);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sul-workflow-example .team-row select {
  font-size: var(--font-12);
  width: var(--space-77);
  flex-shrink: 0;
  padding: var(--space-6);
  line-height: 1.5;
}

.sul-workflow-example .team-row select:disabled {
  opacity: 0.45;
}

.sul-workflow-example .team-row > [data-slot="button"] {
  height: calc(var(--theme-control-height) * 27 / 36);
  width: calc(var(--theme-control-height) * 27 / 36);
  flex-shrink: 0;
}

.sul-workflow-example .team-row > [data-slot="button"] svg {
  width: var(--space-13);
  height: var(--space-13);
}

.sul-workflow-example .permission-matrix {
  border: var(--theme-border-width) solid var(--border);
  border-radius: calc(var(--radius) * 6 / 8);
  overflow: hidden;
}

.sul-workflow-example .permission-matrix > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-15) var(--space-16);
  font-size: var(--font-12);
}

.sul-workflow-example .permission-matrix > div + div {
  border-top: var(--theme-border-width) solid var(--border);
}

.sul-workflow-example .permission-matrix > div > span:last-child {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  font-size: var(--font-12);
}

.sul-workflow-example .permission-matrix .allowed {
  color: var(--foreground);
}

.sul-workflow-example .permission-matrix .denied {
  color: var(--muted-foreground);
}

.sul-workflow-example .permission-summary {
  margin-top: var(--space-17);
  padding: var(--space-11);
  background: var(--muted);
  text-align: center;
  font-size: var(--font-12);
  color: var(--muted-foreground);
  border-radius: calc(var(--radius) * 5 / 8);
}

.sul-workflow-example .appearance-sample {
  background: var(--theme-color-fbfbfb);
  border: var(--theme-border-width) solid var(--theme-color-dfdfdf);
  border-radius: calc(var(--radius) * 7 / 8);
  padding: var(--space-17);
  color: var(--theme-color-363636);
  margin-bottom: var(--space-20);
}

.sul-workflow-example .appearance-sample > strong {
  font-size: var(--font-12);
  font-weight: 600;
  display: block;
  margin-bottom: var(--space-13);
}

.sul-workflow-example .appearance-sample > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-14) 0;
  border-top: var(--theme-border-width) solid var(--theme-color-dfdfdf);
  font-size: var(--font-12);
  gap: var(--space-10);
}

.sul-workflow-example .appearance-sample > div > span:last-child {
  font-size: var(--font-12);
  color: var(--theme-color-929292);
}

.sul-workflow-example .appearance-sample.sample-dark {
  background: var(--theme-color-2b2b2b);
  color: var(--theme-color-e6e6e6);
  border-color: var(--theme-color-484848);
}

.sul-workflow-example .appearance-sample.sample-dark > div {
  border-color: var(--theme-color-484848);
}

.sul-workflow-example .appearance-sample.sample-compact > div {
  padding: var(--space-8) 0;
}

@container sul-workflow (max-width:540px) {
  .sul-workflow-example .flow-wide .flow-heading {
    padding-left: var(--space-21);
    padding-right: var(--space-21);
  }

  .sul-workflow-example .flow-wide .flow-content {
    padding-left: var(--space-21);
    padding-right: var(--space-21);
  }

  .sul-workflow-example .team-row {
    gap: var(--space-8);
  }

  .sul-workflow-example .team-row [data-slot="avatar"] {
    height: var(--space-26);
    width: var(--space-26);
  }

  .sul-workflow-example .team-row select {
    width: var(--space-67);
  }

  .sul-workflow-example .team-row small {
    font-size: var(--font-12);
  }
}

@container sul-workflow (max-width:350px) {
  .sul-workflow-example .flow-heading {
    padding: var(--space-23) var(--space-19) var(--space-17);
  }

  .sul-workflow-example .flow-content {
    padding: 0 var(--space-19) var(--space-10);
  }

  .sul-workflow-example .flow-heading h3 {
    font-size: var(--font-20);
  }

  .sul-workflow-example .flow-heading p {
    font-size: var(--font-12);
  }

  .sul-workflow-example .flow-wide .flow-heading {
    padding-left: var(--space-17);
    padding-right: var(--space-17);
  }

  .sul-workflow-example .flow-wide .flow-content {
    padding-left: var(--space-17);
    padding-right: var(--space-17);
  }

  .sul-workflow-example .team-row {
    flex-wrap: wrap;
    padding: var(--space-16) 0;
    gap: var(--space-8);
  }

  .sul-workflow-example .team-row > span:not([data-slot="avatar"]) {
    flex: 1;
    min-width: var(--space-125);
  }

  .sul-workflow-example .team-row select {
    margin-left: var(--space-34);
    width: calc(100% - var(--space-74));
  }

  .sul-workflow-example .team-row > [data-slot="button"] {
    width: var(--space-26);
  }

  .sul-workflow-example .invite-form {
    flex-direction: column;
  }

  .sul-workflow-example .invite-form > button {
    width: 100%;
  }

  .sul-workflow-example .flow-content .flow-actions [data-slot="button"] {
    font-size: var(--font-12);
  }

  .sul-workflow-example .wizard-steps {
    gap: var(--space-4);
  }

  .sul-workflow-example .wizard-steps li {
    font-size: var(--font-12);
    gap: var(--space-5);
  }

  .sul-workflow-example .interest-grid button {
    font-size: var(--font-12);
    padding: var(--space-13) var(--space-10);
  }
}

@media (max-width: 600px) {
  .sul-workflow-example.flow-panel {
    border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  }
}
.sul-workflow-example {
  min-width: 0;
  color: var(--foreground);
  font-family: inherit;
  line-height: 1.7;
  container-type: inline-size;
  container-name: sul-workflow;
}

.sul-workflow-example *,
.sul-workflow-example *::before,
.sul-workflow-example *::after {
  box-sizing: border-box;
}

.sul-workflow-example .flow-content [data-slot="input"],
.sul-workflow-example .flow-content [data-slot="select-trigger"],
.sul-workflow-example .flow-content [data-slot="button"],
.sul-workflow-example [data-slot="toggle-group-item"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  font-size: var(--font-14);
}

.sul-workflow-example .flow-primary {
  height: auto;
  white-space: normal;
}

.sul-workflow-example .flow-field {
  gap: var(--space-8);
  margin-block: 0 var(--space-20);
}

.sul-workflow-example .flow-field > [data-slot="field-label"] {
  margin: 0;
  font-size: var(--font-14);
}

.sul-workflow-example .flow-content [data-slot="field-error"] {
  margin: 0;
  font-size: var(--font-13);
}

.sul-workflow-example .workflow-feedback {
  margin-block: var(--space-16);
  text-align: start;
}

.sul-workflow-example .workflow-feedback:empty {
  display: none;
}

.sul-workflow-example .workflow-feedback [data-slot="form-feedback"] {
  width: 100%;
  min-width: 0;
}

.sul-workflow-example .workflow-step-heading {
  margin-bottom: var(--space-16);
}

.sul-workflow-example .option-cards label {
  position: relative;
  min-height: var(--space-64);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  padding: var(--space-13) var(--space-40) var(--space-13) var(--space-15);
  cursor: pointer;
}

.sul-workflow-example .option-cards label > span {
  display: block;
  font-size: var(--font-14);
}

.sul-workflow-example .option-cards label > small {
  display: block;
  margin-top: var(--space-5);
  color: var(--muted-foreground);
  font-size: var(--font-12);
}

.sul-workflow-example .option-cards label > svg {
  position: absolute;
  top: var(--space-20);
  right: var(--space-15);
}

.sul-workflow-example .option-cards label[data-selected="true"],
.sul-workflow-example .workspace-options label[data-selected="true"] {
  border-color: var(--primary);
  background: color-mix(in srgb, var(--primary), transparent 93%);
}

.sul-workflow-example label:has([data-slot="radio-group-item"]:focus-visible) {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-3);
}

.sul-workflow-example label:has([data-disabled]) {
  cursor: default;
  opacity: 0.6;
}

.sul-workflow-example .workspace-options label {
  display: flex;
  align-items: center;
  gap: var(--space-13);
  min-height: var(--space-72);
  padding: var(--space-14) var(--space-13);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  cursor: pointer;
}

.sul-workflow-example .workspace-options label > svg {
  margin-left: auto;
  flex-shrink: 0;
}

.sul-workflow-example .workspace-symbol.ws-1,
.sul-workflow-example .workspace-symbol.ws-2 {
  color: var(--theme-color-525252);
}

.sul-workflow-example .interest-grid {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.sul-workflow-example .interest-grid button {
  width: 100%;
  justify-content: flex-start;
  height: auto;
  white-space: normal;
}

.sul-workflow-example .team-role {
  display: grid;
  gap: var(--space-8);
}

.sul-workflow-example .team-role [data-slot="select-trigger"] {
  width: var(--space-120);
}

.sul-workflow-example .team-row > [data-slot="button"] {
  min-width: var(--space-44);
  min-height: calc(var(--theme-control-height) * 44 / 36);
}

.sul-workflow-example .appearance-sample > div > span:last-child {
  color: var(--theme-color-626262);
  font-size: var(--font-12);
}

.sul-workflow-example .appearance-sample.sample-dark > div > span:last-child {
  color: var(--theme-color-b0b0b0);
}

.sul-workflow-example .first-project [data-slot="content-state"] {
  border: 0;
  padding: var(--space-8) 0;
}

.sul-workflow-example [data-slot="button"] {
  white-space: normal;
  overflow-wrap: anywhere;
}

@container sul-workflow (max-width: 420px) {
  .sul-workflow-example .flow-heading {
    padding: var(--space-22) var(--space-20) var(--space-18);
  }

  .sul-workflow-example .flow-content {
    padding-inline: var(--space-20);
  }

  .sul-workflow-example .team-row {
    display: grid;
    grid-template-columns: var(--space-32) minmax(0, 1fr) var(--space-44);
    align-items: start;
  }

  .sul-workflow-example .team-role {
    grid-column: 2 / 3;
    grid-row: 2;
  }

  .sul-workflow-example .team-row > [data-slot="button"] {
    grid-column: 3;
    grid-row: 1;
  }

  .sul-workflow-example .team-role [data-slot="select-trigger"] {
    width: 100%;
  }

  .sul-workflow-example .team-identity small,
  .sul-workflow-example .team-identity strong {
    white-space: normal;
    overflow-wrap: anywhere;
  }

  .sul-workflow-example .invite-form {
    flex-direction: column;
  }
}

.sul-workflow-example {
  font-size: var(--font-14);
}

.sul-workflow-example.workflow-remove-dialog [data-slot="button"],
.sul-workflow-example.workflow-remove-dialog [data-slot="dialog-close"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}

.sul-workflow-example.workflow-remove-dialog [data-slot="dialog-close"] {
  min-width: var(--space-44);
}

```

### onboarding-demo.samples.json

설치 위치: @components/nfunction/example-onboarding-0/onboarding-demo.samples.json

```
{
  "tasks": [
    {
      "id": "profile",
      "label": "프로필 작성하기",
      "duration": "1분"
    },
    {
      "id": "workspace",
      "label": "워크스페이스 만들기",
      "duration": "2분"
    },
    {
      "id": "team",
      "label": "팀원 초대하기",
      "duration": "1분"
    },
    {
      "id": "project",
      "label": "첫 프로젝트 시작하기",
      "duration": "3분"
    }
  ],
  "steps": [
    "이름",
    "팀 유형",
    "확인"
  ],
  "teamTypes": [
    {
      "value": "personal",
      "label": "개인",
      "description": "나의 아이디어를 위한 공간"
    },
    {
      "value": "team",
      "label": "팀",
      "description": "함께 만드는 프로젝트"
    },
    {
      "value": "enterprise",
      "label": "기업",
      "description": "여러 팀과 협업하는 공간"
    }
  ],
  "workspaces": [
    {
      "id": "acme",
      "name": "Acme Studio",
      "memberCount": 6
    },
    {
      "id": "design",
      "name": "Design Lab",
      "memberCount": 3
    },
    {
      "id": "personal",
      "name": "Personal",
      "memberCount": 1
    }
  ],
  "interests": [
    {
      "id": "design",
      "label": "디자인"
    },
    {
      "id": "development",
      "label": "개발"
    },
    {
      "id": "product",
      "label": "제품 기획"
    },
    {
      "id": "marketing",
      "label": "마케팅"
    },
    {
      "id": "data",
      "label": "데이터"
    },
    {
      "id": "operations",
      "label": "운영"
    }
  ],
  "initialValue": {
    "checkedTaskIds": [],
    "workspaceName": "",
    "teamType": "team",
    "workspaceId": "acme",
    "interestIds": []
  }
}

```

### onboarding-demo.schema.json

설치 위치: @components/nfunction/example-onboarding-0/onboarding-demo.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "onboarding-demo portable workflow samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "tasks",
    "steps",
    "teamTypes",
    "workspaces",
    "interests",
    "initialValue"
  ],
  "properties": {
    "tasks": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "duration"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "duration": {
            "type": "string"
          }
        }
      }
    },
    "steps": {
      "type": "array",
      "items": {
        "type": "string"
      }
    },
    "teamTypes": {
      "type": "array",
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
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "description": {
            "type": "string"
          }
        }
      }
    },
    "workspaces": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "memberCount"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "memberCount": {
            "type": "integer"
          }
        }
      }
    },
    "interests": {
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
            "type": "string"
          },
          "label": {
            "type": "string"
          }
        }
      }
    },
    "initialValue": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "checkedTaskIds",
        "workspaceName",
        "teamType",
        "workspaceId",
        "interestIds"
      ],
      "properties": {
        "checkedTaskIds": {
          "type": "array"
        },
        "workspaceName": {
          "type": "string"
        },
        "teamType": {
          "type": "string"
        },
        "workspaceId": {
          "type": "string"
        },
        "interestIds": {
          "type": "array"
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```
export type OnboardingData = Omit<typeof sampleData, "initialValue"> & {
  initialValue: {
    checkedTaskIds: string[]
    workspaceName: string
    teamType: string
    workspaceId: string
    interestIds: string[]
  }
}

export type OnboardingAction =
  | { kind: "checklist"; taskIds: string[] }
  | { kind: "wizard"; workspaceName: string; teamType: string }
  | { kind: "workspace"; workspaceId: string }
  | { kind: "interests"; interestIds: string[] }
  | { kind: "continue" }
  | { kind: "start-project" }

export type OnboardingViewProps = {
  variant: number
  initialData: OnboardingData
  onComplete?: (action: OnboardingAction) => Promise<void> | void
  onNotice?: (message: string) => void
  readOnly?: boolean
}
```

## 설치 파일

- @components/nfunction/example-onboarding-0/GettingStartedChecklistExample.tsx
- @components/nfunction/example-onboarding-0/onboarding-shared.tsx
- @components/nfunction/example-onboarding-0/WorkflowExampleFrame.tsx
- @components/nfunction/example-onboarding-0/workflow-example.css
- @components/nfunction/example-onboarding-0/onboarding-demo.samples.json
- @components/nfunction/example-onboarding-0/onboarding-demo.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-onboarding-0.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-onboarding-0-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-onboarding-0-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-onboarding-0-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
