# NFunction — 계정·팀 설정 · 알림 설정

ID: example-settings-1

Settings 나와 팀에게 맞는 작업 환경 만들기. settings account team profile role permission 프로필 환경 설정 팀원 권한

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-settings-1
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-settings-1.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### NotificationSettingsExample.tsx

설치 위치: @components/nfunction/example-settings-1/NotificationSettingsExample.tsx

```
"use client"

/** 계정·팀 설정 · 알림 설정
 * NotificationSettingsExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { SettingsView, type SettingsViewProps } from "./settings-shared"
import sampleData from "./settings-demo.samples.json"

type Props = Omit<SettingsViewProps, "variant" | "initialData">

export default function NotificationSettingsExample(props: Props = {}) {
  // 알림 설정 화면에만 연결합니다.
  return (
    <SettingsView
      {...props}
      variant={1}
      initialData={sampleData}
    />
  )
}
export * from "./settings-shared"

```

### settings-shared.tsx

설치 위치: @components/nfunction/example-settings-1/settings-shared.tsx

```
"use client"

/** 공통 구현 파일입니다. 선택한 화면의 첫 TSX와 같은 폴더에 두세요.
 * 화면에 표시되는 공통 틀·CSS·JSON도 함께 저장합니다.
 * 아래의 공개 View와 타입은 서비스 연결에 재사용할 수 있습니다.
 */
import { useId, useRef, useState, type FormEvent } from "react"
import {
  Bell,
  Check,
  Monitor,
  Plus,
  ShieldCheck,
  UserRound,
  Users,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Field, FieldLabel, FieldError } from "@/components/ui/field"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ContentState } from "@/components/ui/content-state"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  WorkflowExampleFrame,
  WorkflowNote,
  WorkflowSelect,
  WorkflowFeedback,
  useWorkflowAction,
  focusWorkflowError,
} from "./WorkflowExampleFrame"
import sampleData from "./settings-demo.samples.json"

export type SettingsData = typeof sampleData
export type SettingsProfile = SettingsData["initialProfile"]
export type SettingsMember = SettingsData["team"][number]
export type SettingsChange =
  | { kind: "profile"; value: SettingsProfile; original: SettingsProfile }
  | { kind: "notifications"; value: boolean[]; original: boolean[] }
  | {
      kind: "appearance"
      value: { mode: string; density: string }
      original: { mode: string; density: string }
    }
  | { kind: "invite"; value: SettingsMember }
  | { kind: "role"; email: string; role: string; original: SettingsMember }
  | { kind: "remove"; member: SettingsMember }
export type SettingsViewProps = {
  variant: number
  initialData: SettingsData
  onSave?: (change: SettingsChange) => Promise<void> | void
  onNotice?: (message: string) => void
  readOnly?: boolean
}

/** initialData initializes this instance. Change its React key when switching accounts. */
export function SettingsView({
  variant,
  initialData,
  onSave,
  onNotice,
  readOnly = false,
}: SettingsViewProps) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    action = useWorkflowAction()
  const [profile, setProfile] = useState(() =>
    structuredClone(initialData.initialProfile),
  )
  const [baseline, setBaseline] = useState(() =>
    structuredClone(initialData.initialProfile),
  )
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [notifications, setNotifications] = useState(() =>
    initialData.notificationChannels.map(
      (_, index) => initialData.notifications[index] ?? false,
    ),
  )
  const [notificationBaseline, setNotificationBaseline] = useState(() =>
    initialData.notificationChannels.map(
      (_, index) => initialData.notifications[index] ?? false,
    ),
  )
  const [team, setTeam] = useState(() => structuredClone(initialData.team))
  const [invite, setInvite] = useState(""),
    [inviteError, setInviteError] = useState("")
  const [roleDrafts, setRoleDrafts] = useState<Record<string, string>>({})
  const [role, setRole] = useState(initialData.initialPermissionRole)
  const [appearance, setAppearance] = useState(() =>
    structuredClone(initialData.initialAppearance),
  )
  const [appearanceBaseline, setAppearanceBaseline] = useState(() =>
    structuredClone(initialData.initialAppearance),
  )
  const [pendingRemoval, setPendingRemoval] = useState<SettingsMember | null>(
    null,
  )
  const lastTeamChange = useRef<SettingsChange | null>(null)
  const dirty = JSON.stringify(profile) !== JSON.stringify(baseline),
    locked = readOnly || action.busy
  async function commit(
    change: SettingsChange,
    message: string,
    apply: () => void,
  ) {
    if (readOnly) return false
    const ok = await action.run(
      () => onSave?.(structuredClone(change)),
      message,
    )
    if (ok) {
      apply()
      onNotice?.(message)
    }
    return ok
  }
  async function saveProfile() {
    const value = {
        ...profile,
        name: profile.name.trim(),
        email: profile.email.trim(),
      },
      next: Record<string, string> = {}
    if (!value.name) next.name = "이름을 입력해 주세요."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email))
      next.email = "올바른 이메일을 입력해 주세요."
    setErrors(next)
    if (Object.keys(next).length) {
      focusWorkflowError(form.current)
      return
    }
    await commit(
      { kind: "profile", value, original: baseline },
      "프로필 변경사항을 반영했습니다.",
      () => {
        setProfile(value)
        setBaseline(value)
      },
    )
  }
  async function saveNotifications() {
    await commit(
      {
        kind: "notifications",
        value: notifications,
        original: notificationBaseline,
      },
      `${notifications.filter(Boolean).length}개 채널이 켜져 있습니다.`,
      () => setNotificationBaseline([...notifications]),
    )
  }
  async function saveAppearance() {
    await commit(
      { kind: "appearance", value: appearance, original: appearanceBaseline },
      `${initialData.modes.find((item) => item.value === appearance.mode)?.label} · ${initialData.densities.find((item) => item.value === appearance.density)?.label} 설정 완료`,
      () => setAppearanceBaseline({ ...appearance }),
    )
  }
  async function changeTeam(change: SettingsChange) {
    if (locked) return
    lastTeamChange.current = change
    const messages = {
      invite:
        "초대 대상을 예제 목록에 추가했습니다. 이메일은 발송하지 않습니다.",
      role: "팀원의 역할 변경을 반영했습니다.",
      remove: "팀원을 목록에서 제거했습니다.",
    }
    if (
      change.kind !== "invite" &&
      change.kind !== "role" &&
      change.kind !== "remove"
    )
      return
    await commit(change, messages[change.kind], () => {
      if (change.kind === "invite") {
        setTeam((previous) => [...previous, change.value])
        setInvite("")
        setInviteError("")
      }
      if (change.kind === "role") {
        setTeam((previous) =>
          previous.map((member) =>
            member.email === change.email
              ? { ...member, role: change.role }
              : member,
          ),
        )
        setRoleDrafts((previous) => {
          const next = { ...previous }
          delete next[change.email]
          return next
        })
      }
      if (change.kind === "remove") {
        setTeam((previous) =>
          previous.filter((member) => member.email !== change.member.email),
        )
        setRoleDrafts((previous) => {
          const next = { ...previous }
          delete next[change.member.email]
          return next
        })
        setPendingRemoval(null)
      }
    })
  }
  async function inviteMember(event?: FormEvent) {
    event?.preventDefault()
    const email = invite.trim(),
      duplicate = team.some(
        (member) =>
          member.email.toLocaleLowerCase() === email.toLocaleLowerCase(),
      )
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || duplicate) {
      setInviteError(
        duplicate
          ? "이미 목록에 있는 이메일입니다."
          : "초대할 이메일을 확인해 주세요.",
      )
      focusWorkflowError(form.current)
      return
    }
    setInviteError("")
    await changeTeam({
      kind: "invite",
      value: {
        name: email.split("@")[0],
        email,
        role: initialData.defaultInviteRole,
      },
    })
  }
  function retryTeam() {
    const previous = lastTeamChange.current
    if (previous?.kind === "invite") void inviteMember()
    else if (previous) void changeTeam(previous)
  }
  const feedback = (retry: () => void) => (
    <WorkflowFeedback
      action={action}
      onRetry={retry}
    />
  )
  if (variant === 0)
    return (
      <WorkflowExampleFrame
        title="나를 소개하는 작은 공간."
        description="프로필을 수정하고 저장·취소를 확인하세요."
        icon={<UserRound aria-hidden="true" />}
      >
        <div className="profile-avatar">
          <Avatar>
            <AvatarFallback>
              {Array.from(profile.name).slice(0, 2).join("") || "ME"}
            </AvatarFallback>
          </Avatar>
          <span>
            <strong>{baseline.name}</strong>
            <small>프로필 미리보기</small>
          </span>
        </div>
        <form
          ref={form}
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            void saveProfile()
          }}
        >
          <Field className="flow-field">
            <FieldLabel htmlFor={id + "-name"}>이름</FieldLabel>
            <Input
              id={id + "-name"}
              value={profile.name}
              maxLength={30}
              disabled={locked}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? id + "-name-error" : undefined}
              onChange={(event) => {
                setProfile((previous) => ({
                  ...previous,
                  name: event.target.value,
                }))
                action.reset()
              }}
            />
            {errors.name && (
              <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
            )}
          </Field>
          <Field className="flow-field">
            <FieldLabel htmlFor={id + "-email"}>예제 이메일</FieldLabel>
            <Input
              id={id + "-email"}
              type="email"
              value={profile.email}
              maxLength={254}
              disabled={locked}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? id + "-email-error" : undefined}
              onChange={(event) => {
                setProfile((previous) => ({
                  ...previous,
                  email: event.target.value,
                }))
                action.reset()
              }}
            />
            {errors.email && (
              <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
            )}
          </Field>
          <Field className="flow-field">
            <FieldLabel htmlFor={id + "-bio"}>한 줄 소개</FieldLabel>
            <Textarea
              id={id + "-bio"}
              value={profile.bio}
              maxLength={140}
              disabled={locked}
              rows={3}
              aria-describedby={id + "-bio-count"}
              onChange={(event) => {
                setProfile((previous) => ({
                  ...previous,
                  bio: event.target.value,
                }))
                action.reset()
              }}
            />
            <span
              id={id + "-bio-count"}
              className="char-count"
            >
              {profile.bio.length}/140
            </span>
          </Field>
          <div className="flow-actions">
            <Button
              type="submit"
              disabled={!dirty || locked}
            >
              {action.busy ? "저장 중…" : "변경사항 저장"}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={!dirty || locked}
              onClick={() => {
                setProfile({ ...baseline })
                setErrors({})
                action.reset()
              }}
            >
              취소
            </Button>
          </div>
          {feedback(() => void saveProfile())}
        </form>
        <WorkflowNote />
      </WorkflowExampleFrame>
    )
  if (variant === 1)
    return (
      <WorkflowExampleFrame
        title="필요한 소식만, 원하는 방식으로."
        description="알림 채널을 켜고 끄며 설정해 보세요."
        icon={<Bell aria-hidden="true" />}
      >
        <div className="preferences-list">
          {initialData.notificationChannels.map((channel, index) => (
            <label
              key={channel.id}
              htmlFor={id + "-notify-" + channel.id}
            >
              <span>
                <strong>{channel.title}</strong>
                <small>{channel.text}</small>
              </span>
              <Switch
                id={id + "-notify-" + channel.id}
                checked={!!notifications[index]}
                disabled={locked}
                onCheckedChange={(value) => {
                  setNotifications((previous) =>
                    previous.map((item, key) => (key === index ? value : item)),
                  )
                  action.reset()
                }}
              />
            </label>
          ))}
        </div>
        <Button
          type="button"
          className="flow-primary"
          disabled={locked}
          onClick={() => void saveNotifications()}
        >
          {action.busy ? "저장 중…" : "알림 설정 저장"}
        </Button>
        {feedback(() => void saveNotifications())}
        <WorkflowNote>
          실제 이메일이나 알림 수신 설정에는 영향을 주지 않습니다.
        </WorkflowNote>
      </WorkflowExampleFrame>
    )
  if (variant === 2)
    return (
      <WorkflowExampleFrame
        title="함께하는 사람을 관리해요."
        description="예제 팀원을 추가하거나 역할을 변경할 수 있어요."
        icon={<Users aria-hidden="true" />}
        wide
      >
        <form
          ref={form}
          className="invite-form"
          noValidate
          onSubmit={(event) => void inviteMember(event)}
        >
          <Input
            aria-label="팀원 초대 이메일"
            placeholder="teammate@example.com"
            type="email"
            value={invite}
            maxLength={254}
            disabled={locked}
            aria-invalid={!!inviteError}
            aria-describedby={inviteError ? id + "-invite-error" : undefined}
            onChange={(event) => {
              setInvite(event.target.value)
              setInviteError("")
              action.reset()
            }}
          />
          <Button
            type="submit"
            disabled={locked}
          >
            <Plus aria-hidden="true" />
            초대 추가
          </Button>
        </form>
        {inviteError && (
          <FieldError id={id + "-invite-error"}>{inviteError}</FieldError>
        )}
        {!team.length && (
          <ContentState
            state="empty"
            title="등록한 팀원이 없습니다."
            description="이메일을 입력해 첫 팀원을 추가하세요."
          />
        )}
        <div className="team-list">
          {team.map((member) => {
            const self =
                member.email.trim().toLocaleLowerCase() ===
                initialData.currentUserEmail.trim().toLocaleLowerCase(),
              pending = roleDrafts[member.email]
            return (
              <div
                key={member.email}
                className="team-row"
              >
                <Avatar>
                  <AvatarFallback>
                    {Array.from(member.name).slice(0, 2).join("")}
                  </AvatarFallback>
                </Avatar>
                <span className="team-identity">
                  <strong>{member.name}</strong>
                  <small>{member.email}</small>
                </span>
                <div className="team-role">
                  <WorkflowSelect
                    label={`${member.name} 역할`}
                    value={pending ?? member.role}
                    options={initialData.roles}
                    disabled={locked || self}
                    onValueChange={(value) => {
                      setRoleDrafts((previous) => ({
                        ...previous,
                        [member.email]: value,
                      }))
                      void changeTeam({
                        kind: "role",
                        email: member.email,
                        role: value,
                        original: member,
                      })
                    }}
                  />
                  {pending !== undefined &&
                    pending !== member.role &&
                    !action.busy && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={locked}
                        aria-label={`${member.name} 역할 다시 저장`}
                        onClick={() =>
                          void changeTeam({
                            kind: "role",
                            email: member.email,
                            role: pending,
                            original: member,
                          })
                        }
                      >
                        역할 저장
                      </Button>
                    )}
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={locked || self}
                  aria-label={`${member.name} 예제 팀원 제거`}
                  onClick={() => {
                    action.reset()
                    setPendingRemoval(member)
                  }}
                >
                  <X aria-hidden="true" />
                </Button>
              </div>
            )
          })}
        </div>
        {!pendingRemoval && feedback(retryTeam)}
        <Dialog
          open={!!pendingRemoval}
          onOpenChange={(open) => {
            if (!open && !action.busy) {
              setPendingRemoval(null)
              lastTeamChange.current = null
              action.reset()
            }
          }}
        >
          <DialogContent
            showCloseButton={!action.busy}
            className="sul-workflow-example workflow-remove-dialog"
            onEscapeKeyDown={(event) => {
              if (action.busy) event.preventDefault()
            }}
          >
            <DialogHeader>
              <DialogTitle>예제 팀원을 제거할까요?</DialogTitle>
              <DialogDescription>
                {pendingRemoval?.name} · {pendingRemoval?.email} 항목을 목록에서
                제거합니다. 실제 계정 삭제는 호스트에서 처리합니다.
              </DialogDescription>
            </DialogHeader>
            {feedback(() => {
              if (pendingRemoval)
                void changeTeam({ kind: "remove", member: pendingRemoval })
            })}
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                disabled={action.busy}
                onClick={() => {
                  setPendingRemoval(null)
                  lastTeamChange.current = null
                  action.reset()
                }}
              >
                취소
              </Button>
              <Button
                type="button"
                variant="destructive"
                disabled={locked}
                onClick={() => {
                  if (pendingRemoval)
                    void changeTeam({ kind: "remove", member: pendingRemoval })
                }}
              >
                {action.busy ? "처리 중…" : "제거"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <WorkflowNote>
          실제 권한 변경이나 초대 발송 없이 예제 목록만 변경됩니다.
        </WorkflowNote>
      </WorkflowExampleFrame>
    )
  if (variant === 3) {
    const allowed =
      initialData.roles.find((item) => item.value === role)?.permissions ?? []
    return (
      <WorkflowExampleFrame
        title="역할마다 알맞은 접근 범위."
        description="역할을 선택하면 가능한 작업이 달라집니다."
        icon={<ShieldCheck aria-hidden="true" />}
      >
        <Field className="flow-field">
          <FieldLabel htmlFor={id + "-role"}>미리 볼 역할</FieldLabel>
          <WorkflowSelect
            id={id + "-role"}
            label="미리 볼 역할"
            value={role}
            options={initialData.roles}
            disabled={readOnly}
            onValueChange={setRole}
          />
        </Field>
        <div className="permission-matrix">
          {initialData.permissions.map((permission) => (
            <div key={permission.id}>
              <span>{permission.label}</span>
              <span
                className={
                  allowed.includes(permission.id) ? "allowed" : "denied"
                }
              >
                {allowed.includes(permission.id) ? (
                  <Check
                    size={15}
                    aria-hidden="true"
                  />
                ) : (
                  <X
                    size={15}
                    aria-hidden="true"
                  />
                )}
                {allowed.includes(permission.id) ? "허용" : "제한"}
              </span>
            </div>
          ))}
        </div>
        <div
          className="permission-summary"
          role="status"
        >
          {initialData.roles.find((item) => item.value === role)?.label} ·{" "}
          {
            initialData.permissions.filter((permission) =>
              allowed.includes(permission.id),
            ).length
          }
          개 작업 가능
        </div>
        <WorkflowNote>
          역할별 UI 안내 예제이며 실제 접근 권한은 변경하지 않습니다.
        </WorkflowNote>
      </WorkflowExampleFrame>
    )
  }
  return (
    <WorkflowExampleFrame
      title="익숙한 리듬으로 일하세요."
      description="미리보기의 화면 모드와 목록 밀도를 바꿔 보세요."
      icon={<Monitor aria-hidden="true" />}
    >
      <Field className="flow-field">
        <FieldLabel htmlFor={id + "-mode"}>미리보기 화면 모드</FieldLabel>
        <WorkflowSelect
          id={id + "-mode"}
          label="미리보기 화면 모드"
          value={appearance.mode}
          options={initialData.modes}
          disabled={locked}
          onValueChange={(value) => {
            setAppearance((previous) => ({ ...previous, mode: value }))
            action.reset()
          }}
        />
      </Field>
      <Field className="flow-field">
        <FieldLabel id={id + "-density-label"}>목록 밀도</FieldLabel>
        <ToggleGroup
          type="single"
          value={appearance.density}
          disabled={locked}
          aria-labelledby={id + "-density-label"}
          onValueChange={(value) => {
            if (value) {
              setAppearance((previous) => ({ ...previous, density: value }))
              action.reset()
            }
          }}
        >
          {initialData.densities.map((item) => (
            <ToggleGroupItem
              key={item.value}
              value={item.value}
            >
              {item.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </Field>
      <div
        className={`appearance-sample${appearance.mode === "dark" ? " sample-dark" : ""}${appearance.density === "compact" ? " sample-compact" : ""}`}
      >
        <strong>내 프로젝트</strong>
        {initialData.projects.map((project) => (
          <div key={project.id}>
            <span>{project.name}</span>
            <span>{project.status}</span>
          </div>
        ))}
      </div>
      <Button
        type="button"
        className="flow-primary"
        disabled={locked}
        onClick={() => void saveAppearance()}
      >
        {action.busy ? "저장 중…" : "화면 설정 저장"}
      </Button>
      {feedback(() => void saveAppearance())}
      <WorkflowNote />
    </WorkflowExampleFrame>
  )
}

/** Copy this default export for a memory demo, or render SettingsView with host data/callbacks. */

```

### WorkflowExampleFrame.tsx

설치 위치: @components/nfunction/example-settings-1/WorkflowExampleFrame.tsx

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

설치 위치: @components/nfunction/example-settings-1/workflow-example.css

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

### settings-demo.samples.json

설치 위치: @components/nfunction/example-settings-1/settings-demo.samples.json

```
{
  "initialProfile": {
    "name": "김지우",
    "email": "jiwoo@example.com",
    "bio": "좋은 제품을 함께 만듭니다."
  },
  "team": [
    {
      "name": "김지우",
      "email": "jiwoo@example.com",
      "role": "관리자"
    },
    {
      "name": "서하린",
      "email": "harin@example.com",
      "role": "멤버"
    },
    {
      "name": "민유진",
      "email": "yujin@example.com",
      "role": "뷰어"
    }
  ],
  "notifications": [
    true,
    false,
    true
  ],
  "notificationChannels": [
    {
      "id": "email",
      "title": "이메일 알림",
      "text": "내가 참여한 프로젝트의 변경 소식"
    },
    {
      "id": "weekly",
      "title": "주간 리포트",
      "text": "팀의 진행 상황을 한 주에 한 번"
    },
    {
      "id": "product",
      "title": "제품 업데이트",
      "text": "새로운 기능과 개선 소식"
    }
  ],
  "permissions": [
    {
      "id": "view",
      "label": "프로젝트 보기"
    },
    {
      "id": "edit",
      "label": "프로젝트 수정"
    },
    {
      "id": "team",
      "label": "팀원 관리"
    },
    {
      "id": "billing",
      "label": "결제 관리"
    }
  ],
  "roles": [
    {
      "value": "관리자",
      "label": "관리자",
      "permissions": [
        "view",
        "edit",
        "team",
        "billing"
      ]
    },
    {
      "value": "멤버",
      "label": "멤버",
      "permissions": [
        "view",
        "edit"
      ]
    },
    {
      "value": "뷰어",
      "label": "뷰어",
      "permissions": [
        "view"
      ]
    }
  ],
  "defaultInviteRole": "멤버",
  "initialPermissionRole": "멤버",
  "currentUserEmail": "jiwoo@example.com",
  "modes": [
    {
      "value": "light",
      "label": "라이트"
    },
    {
      "value": "dark",
      "label": "다크"
    }
  ],
  "densities": [
    {
      "value": "comfortable",
      "label": "편안하게"
    },
    {
      "value": "compact",
      "label": "촘촘하게"
    }
  ],
  "projects": [
    {
      "id": "1",
      "name": "브랜드 리뉴얼",
      "status": "진행 중"
    },
    {
      "id": "2",
      "name": "웹사이트 v2",
      "status": "진행 중"
    },
    {
      "id": "3",
      "name": "고객 인터뷰",
      "status": "진행 중"
    }
  ],
  "initialAppearance": {
    "mode": "light",
    "density": "comfortable"
  }
}

```

### settings-demo.schema.json

설치 위치: @components/nfunction/example-settings-1/settings-demo.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "settings-demo portable workflow samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "initialProfile",
    "team",
    "notifications",
    "notificationChannels",
    "permissions",
    "roles",
    "defaultInviteRole",
    "initialPermissionRole",
    "currentUserEmail",
    "modes",
    "densities",
    "projects",
    "initialAppearance"
  ],
  "properties": {
    "initialProfile": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "name",
        "email",
        "bio"
      ],
      "properties": {
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string"
        },
        "bio": {
          "type": "string"
        }
      }
    },
    "team": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "name",
          "email",
          "role"
        ],
        "properties": {
          "name": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "role": {
            "type": "string"
          }
        }
      }
    },
    "notifications": {
      "type": "array",
      "items": {
        "type": "boolean"
      }
    },
    "notificationChannels": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "title",
          "text"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "title": {
            "type": "string"
          },
          "text": {
            "type": "string"
          }
        }
      }
    },
    "permissions": {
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
    "roles": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "value",
          "label",
          "permissions"
        ],
        "properties": {
          "value": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "permissions": {
            "type": "array",
            "items": {
              "type": "string"
            }
          }
        }
      }
    },
    "defaultInviteRole": {
      "type": "string"
    },
    "initialPermissionRole": {
      "type": "string"
    },
    "currentUserEmail": {
      "type": "string"
    },
    "modes": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "value",
          "label"
        ],
        "properties": {
          "value": {
            "type": "string"
          },
          "label": {
            "type": "string"
          }
        }
      }
    },
    "densities": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "value",
          "label"
        ],
        "properties": {
          "value": {
            "type": "string"
          },
          "label": {
            "type": "string"
          }
        }
      }
    },
    "projects": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "status"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "status": {
            "type": "string"
          }
        }
      }
    },
    "initialAppearance": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "mode",
        "density"
      ],
      "properties": {
        "mode": {
          "type": "string"
        },
        "density": {
          "type": "string"
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```
export type SettingsData = typeof sampleData

export type SettingsProfile = SettingsData["initialProfile"]

export type SettingsMember = SettingsData["team"][number]

export type SettingsChange =
  | { kind: "profile"; value: SettingsProfile; original: SettingsProfile }
  | { kind: "notifications"; value: boolean[]; original: boolean[] }
  | {
      kind: "appearance"
      value: { mode: string; density: string }
      original: { mode: string; density: string }
    }
  | { kind: "invite"; value: SettingsMember }
  | { kind: "role"; email: string; role: string; original: SettingsMember }
  | { kind: "remove"; member: SettingsMember }

export type SettingsViewProps = {
  variant: number
  initialData: SettingsData
  onSave?: (change: SettingsChange) => Promise<void> | void
  onNotice?: (message: string) => void
  readOnly?: boolean
}
```

## 설치 파일

- @components/nfunction/example-settings-1/NotificationSettingsExample.tsx
- @components/nfunction/example-settings-1/settings-shared.tsx
- @components/nfunction/example-settings-1/WorkflowExampleFrame.tsx
- @components/nfunction/example-settings-1/workflow-example.css
- @components/nfunction/example-settings-1/settings-demo.samples.json
- @components/nfunction/example-settings-1/settings-demo.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-settings-1.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-settings-1-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-settings-1-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-settings-1-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
