# NFunction — 레이아웃 · 아이콘 메뉴 + 보조 메뉴형

ID: example-layouts-2

Layouts 제품의 흐름에 맞는 여섯 가지 화면 구조. layout sidebar rail master detail center split 레이아웃 사이드바 상단 메뉴 목록 상세 설정 로그인 온보딩

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-layouts-2
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-layouts-2.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### DualNavigationLayoutExample.tsx

설치 위치: @components/nfunction/example-layouts-2/DualNavigationLayoutExample.tsx

```
"use client"

/** 레이아웃 · 아이콘 메뉴 + 보조 메뉴형
 * DualNavigationLayoutExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { WorkspaceLayoutView, type WorkspaceLayoutProps } from "./layout-shared"
import sampleData from "./dual-navigation-layout.samples.json"
export { LayoutActionError } from "./layout-shared"
export type { WorkspaceLayoutProps } from "./layout-shared"
export default function DualNavigationLayoutExample(
  props: WorkspaceLayoutProps = {},
) {
  return (
    <WorkspaceLayoutView
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
      sections={props.sections ?? sampleData.sections}
      mode="dual"
    />
  )
}

```

### layout-shared.tsx

설치 위치: @components/nfunction/example-layouts-2/layout-shared.tsx

```
"use client"

import { Layers2, Menu, PanelLeftClose, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { LayoutExampleFrame } from "./LayoutExampleFrame"
import { FormFeedback } from "@/components/ui/form-feedback"
import { useCallback, useEffect, useId, useRef, useState } from "react"

export type LayoutRequestContext = { signal: AbortSignal }
/** 사용자에게 공개해도 되는 오류만 이 타입으로 전달하세요. */
export class LayoutActionError extends Error {}

/** 중복 실행을 막고 취소·화면 해제 후 도착한 결과를 무시합니다. */
export function useLayoutRequest(disabled = false, resourceKey = "") {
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
    task: (context: LayoutRequestContext) => Promise<void> | void,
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
        failure instanceof LayoutActionError
          ? failure.message
          : "처리하지 못했습니다. 잠시 후 다시 시도해 주세요.",
      )
      setStatus("error")
    }
  }
  return { status, error, busy: status === "loading", run, cancel }
}

export type LayoutScope = {
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}
export type LayoutCard = {
  id: string
  title: string
  description: string
  groupId?: string
}
export type LayoutSection = {
  id: string
  label: string
  description: string
  subsections: readonly { id: string; label: string }[]
  cards: readonly LayoutCard[]
}
export function layoutRecords<T extends { id: string }>(items: readonly T[]) {
  const seen = new Set<string>()
  return items.filter((item) => {
    if (
      !item ||
      typeof item.id !== "string" ||
      !item.id.trim() ||
      seen.has(item.id)
    )
      return false
    seen.add(item.id)
    return true
  })
}
export type WorkspaceLayoutProps = LayoutScope & {
  workspaceName?: string
  sections?: readonly LayoutSection[]
  value?: string
  onValueChange?: (id: string) => void
  onNavigate?: (sectionId: string, subsectionId?: string) => void
}
export function WorkspaceLayoutView({
  mode,
  workspaceName = "스튜디오 아크미",
  sections = [],
  value,
  onValueChange,
  onNavigate,
  disabled = false,
}: WorkspaceLayoutProps & { mode: "sidebar" | "top" | "dual" }) {
  const items = layoutRecords(sections),
    [local, setLocal] = useState(items[0]?.id ?? ""),
    [collapsed, setCollapsed] = useState(false),
    [menu, setMenu] = useState(false),
    [sub, setSub] = useState<string | undefined>(),
    section = items.find((item) => item.id === (value ?? local)),
    subs = layoutRecords(section?.subsections ?? []),
    activeSub = subs.find((item) => item.id === sub)?.id ?? subs[0]?.id
  function select(next: string) {
    if (disabled) return
    if (value === undefined) setLocal(next)
    setSub(undefined)
    setMenu(false)
    onValueChange?.(next)
    onNavigate?.(next)
  }
  useEffect(() => {
    setMenu(false)
    setSub(undefined)
  }, [value])
  useEffect(() => {
    if (disabled) setMenu(false)
  }, [disabled])
  function navigation(rail = false) {
    return (
      <nav aria-label="워크스페이스 메뉴">
        {items.map((item) => (
          <button
            type="button"
            key={item.id}
            disabled={disabled}
            aria-label={item.label}
            aria-current={section?.id === item.id ? "page" : undefined}
            onClick={() => select(item.id)}
          >
            <Layers2 aria-hidden="true" />
            {!rail && <span>{item.label}</span>}
          </button>
        ))}
      </nav>
    )
  }
  function secondary() {
    return (
      <nav aria-label="보조 메뉴">
        {subs.map((item) => (
          <button
            type="button"
            disabled={disabled}
            key={item.id}
            aria-current={activeSub === item.id ? "page" : undefined}
            onClick={() => {
              setSub(item.id)
              setMenu(false)
              onNavigate?.(section!.id, item.id)
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>
    )
  }
  const cards = layoutRecords(section?.cards ?? []).filter(
    (card) =>
      mode !== "dual" ||
      activeSub === "all" ||
      !activeSub ||
      card.groupId === activeSub,
  )
  return (
    <LayoutExampleFrame
      label="워크스페이스 레이아웃"
      className={
        "sul-canvas-" + mode + (collapsed ? " sul-canvas-collapsed" : "")
      }
    >
      <header className="sul-canvas-header">
        <strong>
          <Layers2 aria-hidden="true" />
          {workspaceName}
        </strong>
        <Sheet
          open={menu}
          onOpenChange={setMenu}
        >
          <SheetTrigger asChild>
            <Button
              type="button"
              className="sul-canvas-menu-toggle"
              variant="outline"
              disabled={disabled}
              aria-label="레이아웃 메뉴 열기"
            >
              <Menu aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="sul-canvas-menu"
          >
            <SheetHeader>
              <SheetTitle>{workspaceName}</SheetTitle>
              <SheetDescription>
                이동할 작업 영역을 선택하세요.
              </SheetDescription>
            </SheetHeader>
            {navigation()}
            {mode === "dual" && section && secondary()}
          </SheetContent>
        </Sheet>
      </header>
      <div className="sul-canvas-workspace">
        <aside className="sul-canvas-navigation">
          {mode === "sidebar" && (
            <Button
              type="button"
              variant="ghost"
              disabled={disabled}
              aria-label={collapsed ? "사이드바 펼치기" : "사이드바 접기"}
              aria-expanded={!collapsed}
              onClick={() => setCollapsed((current) => !current)}
            >
              <PanelLeftClose aria-hidden="true" />
              {!collapsed && "메뉴 접기"}
            </Button>
          )}
          {navigation(mode === "dual" || (collapsed && mode === "sidebar"))}
        </aside>
        {mode === "dual" && section && (
          <aside className="sul-canvas-secondary">
            <strong>{section.label}</strong>
            {secondary()}
          </aside>
        )}
        <section className="sul-canvas-content">
          {section ? (
            <>
              <span className="sul-canvas-eyebrow">
                워크스페이스 / {section.label}
              </span>
              <h2>{section.label}</h2>
              <p>{section.description}</p>
              {mode === "dual" && (
                <h3>{subs.find((item) => item.id === activeSub)?.label}</h3>
              )}
              <div className="sul-canvas-cards">
                {cards.map((card) => (
                  <article key={card.id}>
                    <Layers2 aria-hidden="true" />
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </article>
                ))}
              </div>
              {!cards.length && <p role="status">표시할 항목이 없습니다.</p>}
            </>
          ) : (
            <p role="status">이동할 작업 영역이 없습니다.</p>
          )}
        </section>
      </div>
    </LayoutExampleFrame>
  )
}
export type LayoutProject = {
  id: string
  name: string
  team: string
  dueDate: string
  description: string
  tasks: readonly string[]
  activity: string
}
export type MasterDetailLayoutProps = LayoutScope & {
  projects?: readonly LayoutProject[]
  selectedId?: string | null
  onSelectedIdChange?: (id: string | null) => void
}
export function MasterDetailLayoutView({
  projects = [],
  selectedId,
  onSelectedIdChange,
  disabled = false,
}: MasterDetailLayoutProps) {
  const id = useId(),
    items = layoutRecords(projects),
    [query, setQuery] = useState(""),
    [local, setLocal] = useState<string | null>(null),
    [tab, setTab] = useState("overview"),
    selected = items.find(
      (item) => item.id === (selectedId === undefined ? local : selectedId),
    ),
    heading = useRef<HTMLHeadingElement>(null),
    search = useRef<HTMLInputElement>(null),
    opener = useRef<HTMLButtonElement | null>(null),
    previous = useRef<string | undefined>(undefined)
  const visible = items.filter((item) =>
    (item.name + " " + item.team)
      .toLocaleLowerCase()
      .includes(query.trim().toLocaleLowerCase()),
  )
  useEffect(() => {
    if (previous.current !== selected?.id) {
      previous.current = selected?.id
      setTab("overview")
      if (selected) heading.current?.focus()
      else if (opener.current?.isConnected) opener.current.focus()
      else search.current?.focus()
    }
  }, [selected?.id])
  function choose(next: string | null) {
    if (disabled) return
    if (selectedId === undefined) setLocal(next)
    onSelectedIdChange?.(next)
  }
  return (
    <LayoutExampleFrame
      label="목록과 상세 레이아웃"
      className="sul-canvas-master"
    >
      <header className="sul-canvas-header">
        <strong>프로젝트 작업함</strong>
        <span>목록 · 상세</span>
      </header>
      <div
        className={
          "sul-canvas-master-detail" +
          (selected ? " sul-canvas-has-selection" : "")
        }
      >
        <section
          className="sul-canvas-list"
          aria-label="작업 목록"
        >
          <Label htmlFor={id + "-search"}>목록 검색</Label>
          <Input
            ref={search}
            id={id + "-search"}
            value={query}
            disabled={disabled}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="프로젝트 이름 검색"
          />
          {visible.map((item) => (
            <button
              type="button"
              key={item.id}
              disabled={disabled}
              aria-pressed={selected?.id === item.id}
              onClick={(event) => {
                opener.current = event.currentTarget
                choose(item.id)
              }}
            >
              <Layers2 aria-hidden="true" />
              <span>
                {item.name}
                <small>{item.team}</small>
              </span>
            </button>
          ))}
          {!visible.length && <p role="status">검색 결과가 없습니다.</p>}
        </section>
        <section
          className="sul-canvas-detail"
          aria-label="프로젝트 상세"
        >
          {selected ? (
            <>
              <Button
                type="button"
                variant="ghost"
                disabled={disabled}
                onClick={() => choose(null)}
              >
                <ArrowLeft aria-hidden="true" />
                목록으로
              </Button>
              <h2
                ref={heading}
                tabIndex={-1}
              >
                {selected.name}
              </h2>
              <Tabs
                value={tab}
                onValueChange={setTab}
              >
                <TabsList aria-label="상세 정보">
                  <TabsTrigger value="overview">개요</TabsTrigger>
                  <TabsTrigger value="tasks">작업</TabsTrigger>
                  <TabsTrigger value="activity">활동</TabsTrigger>
                </TabsList>
                <TabsContent value="overview">
                  <h3>프로젝트 개요</h3>
                  <p>{selected.description}</p>
                  <p>
                    담당 팀: {selected.team} · 마감: {selected.dueDate}
                  </p>
                </TabsContent>
                <TabsContent value="tasks">
                  {selected.tasks.length ? (
                    selected.tasks.map((task, index) => (
                      <p key={index}>{task}</p>
                    ))
                  ) : (
                    <p>등록한 작업이 없습니다.</p>
                  )}
                </TabsContent>
                <TabsContent value="activity">
                  <p>{selected.activity}</p>
                </TabsContent>
              </Tabs>
            </>
          ) : (
            <div className="sul-canvas-placeholder">
              <Layers2 aria-hidden="true" />
              <h2>작업을 선택하세요</h2>
              <p>목록에서 프로젝트를 선택하면 상세 정보를 볼 수 있습니다.</p>
            </div>
          )}
        </section>
      </div>
    </LayoutExampleFrame>
  )
}
export type LayoutProfile = { name: string; email: string }
export type ProfileLayoutProps = LayoutScope & {
  initialValues?: LayoutProfile
  onSubmit?: (
    values: LayoutProfile,
    context: LayoutRequestContext,
  ) => Promise<void> | void
  onValueChange?: (values: LayoutProfile) => void
}
export function validateLayoutProfile(value: LayoutProfile) {
  const errors: { name?: string; email?: string } = {}
  if (!value.name.trim() || value.name.trim().length > 60)
    errors.name = "이름은 1~60자로 입력해 주세요."
  if (
    value.email.trim().length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email.trim())
  )
    errors.email = "올바른 이메일을 입력해 주세요."
  return errors
}
export function ProfileLayoutView({
  initialValues = { name: "", email: "" },
  onSubmit,
  onValueChange,
  disabled = false,
  split = false,
}: ProfileLayoutProps & { split?: boolean }) {
  const id = useId(),
    [draft, setDraft] = useState(initialValues),
    [saved, setSaved] = useState(initialValues),
    [tab, setTab] = useState("overview"),
    [errors, setErrors] = useState<{ name?: string; email?: string }>({}),
    dirty = useRef(false),
    name = useRef<HTMLInputElement>(null),
    email = useRef<HTMLInputElement>(null),
    request = useLayoutRequest(disabled),
    locked = disabled || request.busy
  useEffect(() => {
    setSaved(initialValues)
    if (!dirty.current) setDraft(initialValues)
  }, [initialValues])
  function edit(next: LayoutProfile) {
    dirty.current = true
    setDraft(next)
    setErrors({})
    request.cancel()
  }
  function submit(event?: React.FormEvent) {
    event?.preventDefault()
    if (locked) return
    const nextErrors = validateLayoutProfile(draft)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      ;(nextErrors.name ? name : email).current?.focus()
      return
    }
    const next = { name: draft.name.trim(), email: draft.email.trim() }
    void request.run(
      (context) => onSubmit?.(next, context),
      () => {
        dirty.current = false
        setDraft(next)
        setSaved(next)
        onValueChange?.(next)
      },
    )
  }
  function cancel() {
    dirty.current = false
    setDraft(saved)
    setErrors({})
    request.cancel()
  }
  const form = (
    <form
      noValidate
      onSubmit={submit}
      aria-busy={request.busy}
    >
      <Label htmlFor={id + "-name"}>이름</Label>
      <Input
        ref={name}
        id={id + "-name"}
        autoComplete="name"
        value={draft.name}
        disabled={locked}
        aria-invalid={!!errors.name}
        aria-describedby={errors.name ? id + "-name-error" : undefined}
        onChange={(event) => edit({ ...draft, name: event.target.value })}
      />
      {errors.name && (
        <p
          role="alert"
          id={id + "-name-error"}
          className="sul-canvas-error"
        >
          {errors.name}
        </p>
      )}
      <Label htmlFor={id + "-email"}>이메일</Label>
      <Input
        ref={email}
        id={id + "-email"}
        type="email"
        autoComplete="email"
        value={draft.email}
        disabled={locked}
        aria-invalid={!!errors.email}
        aria-describedby={errors.email ? id + "-email-error" : undefined}
        onChange={(event) => edit({ ...draft, email: event.target.value })}
      />
      {errors.email && (
        <p
          role="alert"
          id={id + "-email-error"}
          className="sul-canvas-error"
        >
          {errors.email}
        </p>
      )}
      {request.error && (
        <FormFeedback
          tone="error"
          title="저장하지 못했습니다."
          onRetry={() => submit()}
          busy={disabled}
        >
          {request.error}
        </FormFeedback>
      )}
      <div className="sul-canvas-tools">
        <Button
          type="button"
          variant="outline"
          disabled={locked}
          onClick={cancel}
        >
          변경 취소
        </Button>
        <Button
          type="submit"
          disabled={locked}
        >
          {request.busy
            ? "저장 중…"
            : split
              ? "가입 미리보기"
              : "변경사항 저장"}
        </Button>
      </div>
      {request.status === "success" && (
        <p role="status">
          {onSubmit
            ? "저장을 완료했습니다."
            : "입력 확인 완료 · 서버 전송과 계정 생성은 없습니다."}
        </p>
      )}
      <small>
        {onSubmit
          ? "서비스 처리 함수에 연결되어 있습니다."
          : "로컬 예제 · 계정 생성과 서버 전송은 없습니다."}
      </small>
    </form>
  )
  return (
    <LayoutExampleFrame label={split ? "분할 폼 레이아웃" : "중앙 폼 레이아웃"}>
      <div className="sul-canvas-form-shell">
        {split && (
          <section className="sul-canvas-intro">
            <Layers2 aria-hidden="true" />
            <span>새로운 시작</span>
            <h2>
              좋은 아이디어가
              <br />
              함께 자라는 곳.
            </h2>
            <p>
              팀의 첫 번째 프로젝트를 시작하세요. 작은 시도를 다음 가능성으로
              연결합니다.
            </p>
          </section>
        )}
        <section className="sul-canvas-form-content">
          <div className="sul-canvas-form-card">
            <span className="sul-canvas-eyebrow">
              {split ? "함께 시작하기" : "워크스페이스 설정"}
            </span>
            <h2>{split ? "함께 시작해요" : "나의 워크스페이스"}</h2>
            <p>이름과 이메일을 확인하고 다음 단계로 진행하세요.</p>
            {split ? (
              form
            ) : (
              <Tabs
                value={tab}
                onValueChange={setTab}
              >
                <TabsList aria-label="설정 섹션">
                  <TabsTrigger
                    value="overview"
                    disabled={request.busy}
                  >
                    개요
                  </TabsTrigger>
                  <TabsTrigger
                    value="profile"
                    disabled={request.busy}
                  >
                    프로필
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="overview">
                  <h3>나의 팀 프로필</h3>
                  <p>팀에서 사용할 이름과 연락처를 설정하세요.</p>
                  <Button
                    type="button"
                    disabled={disabled}
                    onClick={() => setTab("profile")}
                  >
                    프로필 설정하기
                  </Button>
                </TabsContent>
                <TabsContent value="profile">{form}</TabsContent>
              </Tabs>
            )}
          </div>
        </section>
      </div>
    </LayoutExampleFrame>
  )
}

```

### LayoutExampleFrame.tsx

설치 위치: @components/nfunction/example-layouts-2/LayoutExampleFrame.tsx

```
"use client"
import type { ReactNode } from "react"
import "./layout-example.css"
export function LayoutExampleFrame({
  label,
  className = "",
  children,
}: {
  label: string
  className?: string
  children: ReactNode
}) {
  return (
    <section
      aria-label={label}
      className={"sul-canvas-example " + className}
    >
      {children}
    </section>
  )
}

```

### layout-example.css

설치 위치: @components/nfunction/example-layouts-2/layout-example.css

```
.sul-canvas-example {
  container: sul-canvas / inline-size;
  width: 100%;
  min-width: 0;
  overflow: clip;
  color: var(--foreground);
  background: var(--card);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
  text-align: left;
}
.sul-canvas-example h2 {
  font-size: var(--font-23);
  font-weight: 600;
  line-height: 1.6;
  margin: var(--space-16) 0;
  overflow-wrap: anywhere;
}
.sul-canvas-example h3 {
  font-size: var(--font-16);
  font-weight: 600;
  margin: var(--space-16) 0;
  line-height: 1.7;
  overflow-wrap: anywhere;
}
.sul-canvas-example p {
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.8;
  margin: var(--space-14) 0;
  overflow-wrap: anywhere;
}
.sul-canvas-example small {
  display: block;
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.8;
  margin-top: var(--space-8);
}
.sul-canvas-example button,
.sul-canvas-menu button {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  height: auto;
  padding-block: var(--space-10);
  white-space: normal;
  overflow-wrap: anywhere;
}
.sul-canvas-example input {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  min-width: 0;
}
.sul-canvas-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-16);
  padding: var(--space-20);
  border-bottom: var(--theme-border-width) solid var(--border);
}
.sul-canvas-header strong {
  display: flex;
  align-items: center;
  gap: var(--space-10);
  min-width: 0;
  font-size: var(--font-15);
  overflow-wrap: anywhere;
}
.sul-canvas-header strong svg {
  width: var(--space-20);
  flex-shrink: 0;
}
.sul-canvas-header > span {
  font-size: var(--font-12);
  color: var(--muted-foreground);
}
.sul-canvas-workspace {
  display: flex;
  min-height: var(--space-400);
}
.sul-canvas-navigation {
  flex: 0 0 var(--space-170);
  background: var(--sidebar);
  border-right: var(--theme-border-width) solid var(--border);
  padding: var(--space-12);
  min-width: 0;
}
.sul-canvas-navigation > button {
  width: 100%;
}
.sul-canvas-navigation nav button,
.sul-canvas-secondary nav button,
.sul-canvas-menu nav button {
  width: 100%;
  display: flex;
  gap: var(--space-10);
  align-items: center;
  text-align: left;
  border-radius: var(--radius);
  font-size: var(--font-14);
  padding: var(--space-12);
  margin: var(--space-4) 0;
}
.sul-canvas-navigation nav button svg {
  width: var(--space-18);
  height: var(--space-18);
  flex-shrink: 0;
}
.sul-canvas-example button[aria-current="page"],
.sul-canvas-menu button[aria-current="page"],
.sul-canvas-list button[aria-pressed="true"] {
  background: var(--accent);
  color: var(--accent-foreground);
}
.sul-canvas-example button:disabled,
.sul-canvas-menu button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.sul-canvas-collapsed .sul-canvas-navigation,
.sul-canvas-dual .sul-canvas-navigation {
  flex-basis: var(--space-70);
  padding: var(--space-10);
}
.sul-canvas-top .sul-canvas-workspace {
  flex-direction: column;
}
.sul-canvas-top .sul-canvas-navigation {
  flex-basis: auto;
  border-right: 0;
  border-bottom: var(--theme-border-width) solid var(--border);
}
.sul-canvas-top .sul-canvas-navigation nav {
  display: flex;
  gap: var(--space-12);
}
.sul-canvas-secondary {
  flex: 0 0 var(--space-150);
  min-width: 0;
  border-right: var(--theme-border-width) solid var(--border);
  padding: var(--space-16) var(--space-10);
}
.sul-canvas-secondary > strong {
  display: block;
  padding: var(--space-12);
  overflow-wrap: anywhere;
}
.sul-canvas-content {
  flex: 1;
  min-width: 0;
  padding: var(--space-28);
}
.sul-canvas-eyebrow {
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.sul-canvas-cards {
  display: grid;
  grid-template-columns: repeat(
    auto-fit,
    minmax(min(100%, var(--space-160)), 1fr)
  );
  gap: var(--space-16);
  margin-top: var(--space-24);
}
.sul-canvas-cards article {
  min-width: 0;
  padding: var(--space-20);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-canvas-cards article > svg {
  width: var(--space-22);
  color: var(--muted-foreground);
}
.sul-canvas-example .sul-canvas-menu-toggle {
  display: none;
  flex-shrink: 0;
}
.sul-canvas-menu {
  width: min(var(--space-340), calc(100vw - var(--space-32)));
  overflow-y: auto;
  padding-bottom: var(--space-24);
}
.sul-canvas-menu nav {
  padding: 0 var(--space-20);
}
.sul-canvas-master-detail {
  display: grid;
  grid-template-columns: minmax(var(--space-200), 34%) minmax(0, 1fr);
  min-height: var(--space-440);
}
.sul-canvas-list {
  min-width: 0;
  border-right: var(--theme-border-width) solid var(--border);
  padding: var(--space-20);
}
.sul-canvas-list > label {
  margin-bottom: var(--space-12);
  display: block;
}
.sul-canvas-list > button {
  display: flex;
  align-items: center;
  text-align: left;
  gap: var(--space-12);
  padding: var(--space-16) var(--space-8);
  width: 100%;
  border-bottom: var(--theme-border-width) solid var(--border);
  font-size: var(--font-14);
}
.sul-canvas-list > button > svg {
  width: var(--space-18);
  flex-shrink: 0;
}
.sul-canvas-list > button > span {
  min-width: 0;
  overflow-wrap: anywhere;
}
.sul-canvas-detail {
  min-width: 0;
  padding: var(--space-24);
}
.sul-canvas-placeholder {
  padding-top: var(--space-70);
  text-align: center;
}
.sul-canvas-placeholder > svg {
  margin: 0 auto;
}
.sul-canvas-example [role="tablist"] {
  max-width: 100%;
  display: flex;
  flex-wrap: wrap;
  height: auto;
}
.sul-canvas-example [role="tab"] {
  min-width: 0;
}
.sul-canvas-form-shell {
  display: flex;
  min-height: var(--space-480);
}
.sul-canvas-form-content {
  flex: 1;
  min-width: 0;
  padding: var(--space-40) var(--space-28);
  display: grid;
  place-items: center;
}
.sul-canvas-form-card {
  width: 100%;
  max-width: var(--space-400);
}
.sul-canvas-form-card form {
  display: grid;
  gap: var(--space-14);
  margin-top: var(--space-24);
}
.sul-canvas-intro {
  flex: 0 0 43%;
  min-width: 0;
  padding: var(--space-40) var(--space-28);
  background: var(--accent);
  border-right: var(--theme-border-width) solid var(--border);
}
.sul-canvas-intro > svg {
  width: var(--space-36);
  height: var(--space-36);
  margin-bottom: var(--space-28);
}
.sul-canvas-intro > span {
  display: block;
  color: var(--muted-foreground);
  font-size: var(--font-13);
}
.sul-canvas-tools {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-12);
}
.sul-canvas-example .sul-canvas-error {
  color: var(--destructive);
  font-size: var(--font-13);
  margin: 0;
}
@container sul-canvas (max-width:600px) {
  .sul-canvas-header {
    padding: var(--space-16);
  }
  .sul-canvas-example .sul-canvas-menu-toggle {
    display: inline-flex;
  }
  .sul-canvas-navigation,
  .sul-canvas-secondary {
    display: none;
  }
  .sul-canvas-content {
    padding: var(--space-24) var(--space-20);
  }
  .sul-canvas-master-detail {
    grid-template-columns: minmax(0, 1fr);
  }
  .sul-canvas-list {
    border-right: 0;
  }
  .sul-canvas-master-detail:not(.sul-canvas-has-selection) .sul-canvas-detail,
  .sul-canvas-master-detail.sul-canvas-has-selection .sul-canvas-list {
    display: none;
  }
  .sul-canvas-form-shell {
    flex-direction: column;
  }
  .sul-canvas-intro {
    padding: var(--space-28) var(--space-24);
    border-right: 0;
    border-bottom: var(--theme-border-width) solid var(--border);
  }
  .sul-canvas-form-content {
    padding: var(--space-28) var(--space-24);
  }
}

.sul-canvas-example button:focus-visible,
.sul-canvas-menu button:focus-visible,
.sul-canvas-example [tabindex]:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-2);
}

```

### dual-navigation-layout.samples.json

설치 위치: @components/nfunction/example-layouts-2/dual-navigation-layout.samples.json

```
{
  "sections": [
    {
      "id": "projects",
      "label": "프로젝트",
      "description": "아이디어를 다음 결과로 연결하세요.",
      "subsections": [
        {
          "id": "all",
          "label": "전체 프로젝트"
        },
        {
          "id": "active",
          "label": "진행 중"
        },
        {
          "id": "archived",
          "label": "보관함"
        }
      ],
      "cards": [
        {
          "id": "dashboard",
          "title": "고객 대시보드",
          "description": "디자인 팀 · 진행 중",
          "groupId": "active"
        },
        {
          "id": "brand",
          "title": "브랜드 웹사이트",
          "description": "제품 팀 · 진행 중",
          "groupId": "active"
        },
        {
          "id": "mobile",
          "title": "모바일 앱",
          "description": "개발 팀 · 보관됨",
          "groupId": "archived"
        }
      ]
    },
    {
      "id": "activity",
      "label": "팀 활동",
      "description": "팀이 함께 만든 변화를 확인하세요.",
      "subsections": [
        {
          "id": "all",
          "label": "전체 활동"
        },
        {
          "id": "comments",
          "label": "댓글"
        },
        {
          "id": "changes",
          "label": "변경 내역"
        }
      ],
      "cards": [
        {
          "id": "feedback",
          "title": "디자인 피드백 도착",
          "description": "새로운 의견을 확인하세요.",
          "groupId": "comments"
        },
        {
          "id": "done",
          "title": "이번 주 작업 완료",
          "description": "팀의 진행 상황을 확인하세요.",
          "groupId": "changes"
        }
      ]
    },
    {
      "id": "settings",
      "label": "설정",
      "description": "우리 팀에 맞는 작업 환경을 만드세요.",
      "subsections": [
        {
          "id": "all",
          "label": "전체 설정"
        },
        {
          "id": "general",
          "label": "일반"
        },
        {
          "id": "notifications",
          "label": "알림"
        }
      ],
      "cards": [
        {
          "id": "workspace",
          "title": "워크스페이스 정보",
          "description": "팀에서 사용할 기본 정보입니다.",
          "groupId": "general"
        },
        {
          "id": "notice",
          "title": "알림 수신 설정",
          "description": "필요한 소식만 확인하세요.",
          "groupId": "notifications"
        }
      ]
    }
  ]
}

```

### dual-navigation-layout.schema.json

설치 위치: @components/nfunction/example-layouts-2/dual-navigation-layout.schema.json

```
{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "sections"
  ],
  "properties": {
    "sections": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "description",
          "subsections",
          "cards"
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
          "description": {
            "type": "string",
            "minLength": 1
          },
          "subsections": {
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
          "cards": {
            "type": "array",
            "items": {
              "type": "object",
              "additionalProperties": false,
              "required": [
                "id",
                "title",
                "description",
                "groupId"
              ],
              "properties": {
                "id": {
                  "type": "string",
                  "minLength": 1
                },
                "title": {
                  "type": "string",
                  "minLength": 1
                },
                "description": {
                  "type": "string",
                  "minLength": 1
                },
                "groupId": {
                  "type": "string",
                  "minLength": 1
                }
              }
            }
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "dual-navigation-layout"
}

```

## Props 및 사용 계약

```
export type LayoutRequestContext = { signal: AbortSignal }

export type LayoutScope = {
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}

export type LayoutCard = {
  id: string
  title: string
  description: string
  groupId?: string
}

export type LayoutSection = {
  id: string
  label: string
  description: string
  subsections: readonly { id: string; label: string }[]
  cards: readonly LayoutCard[]
}

export type WorkspaceLayoutProps = LayoutScope & {
  workspaceName?: string
  sections?: readonly LayoutSection[]
  value?: string
  onValueChange?: (id: string) => void
  onNavigate?: (sectionId: string, subsectionId?: string) => void
}

export type LayoutProject = {
  id: string
  name: string
  team: string
  dueDate: string
  description: string
  tasks: readonly string[]
  activity: string
}

export type MasterDetailLayoutProps = LayoutScope & {
  projects?: readonly LayoutProject[]
  selectedId?: string | null
  onSelectedIdChange?: (id: string | null) => void
}

export type LayoutProfile = { name: string; email: string }

export type ProfileLayoutProps = LayoutScope & {
  initialValues?: LayoutProfile
  onSubmit?: (
    values: LayoutProfile,
    context: LayoutRequestContext,
  ) => Promise<void> | void
  onValueChange?: (values: LayoutProfile) => void
}
```

## 설치 파일

- @components/nfunction/example-layouts-2/DualNavigationLayoutExample.tsx
- @components/nfunction/example-layouts-2/layout-shared.tsx
- @components/nfunction/example-layouts-2/LayoutExampleFrame.tsx
- @components/nfunction/example-layouts-2/layout-example.css
- @components/nfunction/example-layouts-2/dual-navigation-layout.samples.json
- @components/nfunction/example-layouts-2/dual-navigation-layout.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-layouts-2.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-layouts-2-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-layouts-2-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-layouts-2-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
