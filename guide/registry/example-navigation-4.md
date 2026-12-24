# NFunction — 메뉴·탐색 · 페이지 탐색

ID: example-navigation-4

Navigation 다음 목적지를 편안하게 찾는 방법. navigation sidebar breadcrumb command menu 헤더 내비게이션 검색

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-navigation-4
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-navigation-4.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### PageNavigationExample.tsx

설치 위치: @components/nfunction/example-navigation-4/PageNavigationExample.tsx

```
"use client"

/** 메뉴·탐색 · 페이지 탐색
 * PageNavigationExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

/** 선택 TSX, navigation-shared.tsx, NavigationExampleFrame.tsx,
 * navigation-example.css, page-navigation.samples.json을 함께 사용하세요.
 * 전체 목록의 클라이언트 페이지 처리 예제이며 서버 페이지 조회를 구현하지 않습니다.
 */
import { useEffect, useState } from "react"
import { ArrowLeft, ArrowRight, ChevronRight, Folder } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NavigationExampleFrame } from "./NavigationExampleFrame"
import {
  uniqueNavigationItems,
  useNavigationSelection,
  type NavigationStateProps,
} from "./navigation-shared"
import sampleData from "./page-navigation.samples.json"

export type NavigationFolder = { id: string; label: string; parentId?: string }
export type NavigationFile = { id: string; label: string; folderId: string }
export type PageNavigationViewProps = NavigationStateProps & {
  folders: readonly NavigationFolder[]
  items: readonly NavigationFile[]
  folderId?: string
  onFolderChange?: (id: string) => void
  page?: number
  onPageChange?: (page: number) => void
  pageSize?: number
}
export function navigationFolderPath(
  folders: readonly NavigationFolder[],
  folderId: string,
) {
  const result: NavigationFolder[] = [],
    seen = new Set<string>()
  let item = folders.find((item) => item.id === folderId)
  while (item && !seen.has(item.id)) {
    seen.add(item.id)
    result.unshift(item)
    item = folders.find((candidate) => candidate.id === item?.parentId)
  }
  return result
}
export function navigationFolderFiles(
  folders: readonly NavigationFolder[],
  items: readonly NavigationFile[],
  folderId: string,
) {
  if (!folders.some((item) => item.id === folderId)) return []
  const ids = new Set([folderId])
  let changed = true
  while (changed) {
    changed = false
    for (const folder of folders)
      if (folder.parentId && ids.has(folder.parentId) && !ids.has(folder.id)) {
        ids.add(folder.id)
        changed = true
      }
  }
  return uniqueNavigationItems(items).filter((item) => ids.has(item.folderId))
}
export function navigationPageNumbers(
  page: number,
  total: number,
): (number | string)[] {
  const pages = [
    ...new Set(
      [1, total, page - 1, page, page + 1].filter(
        (value) => value >= 1 && value <= total,
      ),
    ),
  ].sort((a, b) => a - b)
  return pages.flatMap((value, index) =>
    index && value - pages[index - 1] > 1 ? ["gap-" + value, value] : [value],
  )
}
export function PageNavigationView({
  folders,
  items,
  folderId,
  onFolderChange,
  page,
  onPageChange,
  pageSize = 3,
  ...state
}: PageNavigationViewProps) {
  const list = uniqueNavigationItems(folders),
    [folder, chooseFolder] = useNavigationSelection(
      list,
      folderId,
      onFolderChange,
    ),
    [localPage, setLocalPage] = useState(1)
  const filtered = navigationFolderFiles(list, items, folder),
    size =
      Number.isFinite(pageSize) && pageSize >= 1
        ? Math.min(100, Math.trunc(pageSize))
        : 3,
    total = Math.max(1, Math.ceil(filtered.length / size))
  const candidate = page ?? localPage,
    current = Math.max(
      1,
      Math.min(total, Number.isFinite(candidate) ? Math.trunc(candidate) : 1),
    ),
    shown = filtered.slice((current - 1) * size, current * size),
    unavailable = state.disabled || state.loading || !!state.error
  useEffect(() => {
    if (page === undefined)
      setLocalPage((previous) => Math.max(1, Math.min(total, previous)))
  }, [total, page])
  function choosePage(value: number) {
    if (unavailable) return
    if (page === undefined) setLocalPage(value)
    onPageChange?.(value)
  }
  function changeFolder(id: string) {
    if (unavailable) return
    chooseFolder(id)
    choosePage(1)
  }
  return (
    <NavigationExampleFrame
      {...state}
      title="많은 정보도 길을 잃지 않게."
      description="경로와 페이지를 바꾸며 자료를 탐색하세요."
    >
      <nav
        aria-label="현재 경로"
        className="navigation-breadcrumb"
      >
        <ol>
          {navigationFolderPath(list, folder).map((item, index, path) => (
            <li key={item.id}>
              {index > 0 && <ChevronRight aria-hidden="true" />}
              <Button
                type="button"
                variant="ghost"
                disabled={unavailable}
                aria-current={index === path.length - 1 ? "page" : undefined}
                onClick={() => changeFolder(item.id)}
              >
                {item.label}
              </Button>
            </li>
          ))}
        </ol>
      </nav>
      <nav
        aria-label="자료 폴더"
        className="navigation-folder-options"
      >
        {list.map((item) => (
          <Button
            key={item.id}
            type="button"
            variant={folder === item.id ? "secondary" : "ghost"}
            aria-pressed={folder === item.id}
            disabled={unavailable}
            onClick={() => changeFolder(item.id)}
          >
            {item.label}
          </Button>
        ))}
      </nav>
      <ul className="navigation-records">
        {shown.map((item) => (
          <li key={item.id}>
            <Folder aria-hidden="true" />
            <span>{item.label}</span>
            <small>
              {list.find((folder) => folder.id === item.folderId)?.label}
            </small>
          </li>
        ))}
      </ul>
      {!shown.length && (
        <p
          role="status"
          className="navigation-empty"
        >
          이 경로에 표시할 자료가 없습니다.
        </p>
      )}
      <p
        className="navigation-page-status"
        role="status"
      >
        총 {filtered.length}개 · {current} / {total} 페이지
      </p>
      <nav
        className="navigation-pagination"
        aria-label="자료 페이지"
      >
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="이전 자료 페이지"
          disabled={unavailable || current === 1}
          onClick={() => choosePage(current - 1)}
        >
          <ArrowLeft aria-hidden="true" />
        </Button>
        {navigationPageNumbers(current, total).map((value) =>
          typeof value === "string" ? (
            <span
              key={value}
              aria-hidden="true"
            >
              …
            </span>
          ) : (
            <Button
              key={value}
              type="button"
              variant={current === value ? "default" : "ghost"}
              size="icon"
              aria-current={current === value ? "page" : undefined}
              aria-label={"자료 " + value + "페이지"}
              disabled={unavailable || !filtered.length}
              onClick={() => choosePage(value)}
            >
              {value}
            </Button>
          ),
        )}
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="다음 자료 페이지"
          disabled={unavailable || current === total}
          onClick={() => choosePage(current + 1)}
        >
          <ArrowRight aria-hidden="true" />
        </Button>
      </nav>
    </NavigationExampleFrame>
  )
}
export default function PageNavigationExample({
  folders = sampleData.folders,
  items = sampleData.items,
  ...props
}: Omit<PageNavigationViewProps, "folders" | "items"> & {
  folders?: readonly NavigationFolder[]
  items?: readonly NavigationFile[]
} = {}) {
  return (
    <PageNavigationView
      {...props}
      folders={folders}
      items={items}
    />
  )
}

```

### navigation-shared.tsx

설치 위치: @components/nfunction/example-navigation-4/navigation-shared.tsx

```
"use client"

import { useEffect, useState, type MouseEvent, type ReactNode } from "react"
import { Folder, LayoutDashboard, Settings2, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

export type NavigationItem = {
  id: string
  label: string
  icon?: string
  description?: string
  value?: string
  metricLabel?: string
  href?: string
}
export type NavigationStateProps = {
  disabled?: boolean
  loading?: boolean
  error?: string
  onRetry?: () => void
  onNotice?: (message: string) => void
}
export type NavigationSelectionProps = {
  selectedId?: string
  onSelectedIdChange?: (id: string) => void
  onNavigate?: (item: NavigationItem, event: MouseEvent<HTMLElement>) => void
  renderContent?: (item: NavigationItem) => ReactNode
}
/** IDs must be stable and unique. Blank IDs are omitted; the first duplicate wins. */
export function uniqueNavigationItems<T extends { id: string }>(
  items: readonly T[],
): T[] {
  const seen = new Set<string>()
  return items.filter((item) => {
    if (!item.id || seen.has(item.id)) return false
    seen.add(item.id)
    return true
  })
}
/** Controlled values follow the host. Removing a locally selected item discards that draft. */
export function useNavigationSelection<T extends { id: string }>(
  items: readonly T[],
  value?: string,
  onChange?: (id: string) => void,
  selectFirst = true,
) {
  const fallback = selectFirst ? (items[0]?.id ?? "") : ""
  const [local, setLocal] = useState(fallback)
  const signature = JSON.stringify(items.map((item) => item.id)),
    candidate = value ?? local
  const selected = items.some((item) => item.id === candidate)
    ? candidate
    : fallback
  useEffect(() => {
    if (value === undefined)
      setLocal((previous) =>
        JSON.parse(signature).includes(previous) ? previous : fallback,
      )
  }, [signature, value, fallback])
  function choose(id: string) {
    if (!items.some((item) => item.id === id)) return
    if (value === undefined) setLocal(id)
    onChange?.(id)
  }
  return [selected, choose] as const
}
export function NavigationIcon({ name }: { name?: string }) {
  const Icon =
    (
      {
        dashboard: LayoutDashboard,
        projects: Folder,
        team: Users,
        settings: Settings2,
      } as Record<string, typeof Folder>
    )[name ?? ""] ?? Folder
  return <Icon aria-hidden="true" />
}
export function NavigationItemButton({
  item,
  selected,
  disabled,
  collapsed = false,
  onChoose,
  onNavigate,
}: {
  item: NavigationItem
  selected: boolean
  disabled?: boolean
  collapsed?: boolean
  onChoose: (id: string) => void
  onNavigate?: NavigationSelectionProps["onNavigate"]
}) {
  function click(event: MouseEvent<HTMLElement>) {
    if (
      disabled ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return
    onNavigate?.(item, event)
    onChoose(item.id)
  }
  const content = (
    <>
      <NavigationIcon name={item.icon} />
      {!collapsed && <span>{item.label}</span>}
    </>
  )
  return item.href && !disabled ? (
    <Button
      asChild
      variant={selected ? "secondary" : "ghost"}
    >
      <a
        href={item.href}
        aria-label={item.label}
        aria-current={selected ? "page" : undefined}
        onClick={click}
      >
        {content}
      </a>
    </Button>
  ) : (
    <Button
      type="button"
      variant={selected ? "secondary" : "ghost"}
      aria-label={item.label}
      aria-current={selected ? "page" : undefined}
      disabled={disabled}
      onClick={click}
    >
      {content}
    </Button>
  )
}
export function NavigationContent({
  item,
  renderContent,
}: {
  item?: NavigationItem
  renderContent?: NavigationSelectionProps["renderContent"]
}) {
  if (!item)
    return (
      <p
        role="status"
        className="navigation-empty"
      >
        표시할 메뉴가 없습니다.
      </p>
    )
  return (
    <div className="navigation-page">
      {renderContent ? (
        renderContent(item)
      ) : (
        <>
          <NavigationIcon name={item.icon} />
          <h4>{item.label}</h4>
          {item.description && <p>{item.description}</p>}
          {item.value !== undefined && (
            <div className="navigation-metric">
              <strong>{item.value}</strong>
              <span>{item.metricLabel}</span>
            </div>
          )}
        </>
      )}
    </div>
  )
}

```

### NavigationExampleFrame.tsx

설치 위치: @components/nfunction/example-navigation-4/NavigationExampleFrame.tsx

```
"use client"

/** 공통 화면 틀과 navigation-example.css는 선택 예제에 필요한 파일입니다. */
import { useId, type ReactNode } from "react"
import { FormFeedback } from "@/components/ui/form-feedback"
import type { NavigationStateProps } from "./navigation-shared"
import "./navigation-example.css"

export function NavigationExampleFrame({
  title,
  description,
  children,
  disabled,
  loading,
  error,
  onRetry,
}: NavigationStateProps & {
  title: string
  description: string
  children: ReactNode
}) {
  const id = useId()
  return (
    <section
      className="sul-navigation-example"
      aria-labelledby={id}
      aria-busy={loading || undefined}
    >
      <header className="navigation-heading">
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
      </header>
      {(loading || error) && (
        <div className="navigation-feedback">
          <FormFeedback
            tone={loading ? "info" : "error"}
            title={loading ? "내비게이션 데이터를 불러오고 있습니다." : error}
            onRetry={!loading && !disabled ? onRetry : undefined}
          />
        </div>
      )}
      {children}
      <p className="navigation-note">
        기본 예제의 선택은 화면 메모리에만 유지됩니다. 실제 경로와 데이터는
        사용하는 서비스에서 연결하세요.
      </p>
    </section>
  )
}

```

### navigation-example.css

설치 위치: @components/nfunction/example-navigation-4/navigation-example.css

```
.sul-navigation-example {
  width: 100%;
  max-width: var(--space-760);
  min-width: 0;
  margin-inline: auto;
  padding: var(--space-24) var(--space-16);
  color: var(--foreground);
  overflow-wrap: anywhere;
}

.sul-navigation-example .navigation-heading {
  margin-bottom: var(--space-24);
}

.sul-navigation-example .navigation-heading h3,
.sul-navigation-example h4 {
  margin: 0 0 var(--space-12);
  font-size: var(--font-18);
  font-weight: 600;
  line-height: 1.5;
}

.sul-navigation-example .navigation-heading p,
.sul-navigation-example .navigation-page p,
.sul-navigation-example .navigation-tab-panel p,
.sul-navigation-example .navigation-note {
  margin: 0;
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.7;
}

.sul-navigation-example .navigation-note {
  margin-top: var(--space-24);
}

.sul-navigation-example .navigation-feedback {
  margin-bottom: var(--space-20);
}

.sul-navigation-example [data-slot="button"] {
  max-width: 100%;
  min-width: var(--space-44);
  min-height: calc(var(--theme-control-height) * 44 / 36);
  height: auto;
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-navigation-example .navigation-sidebar {
  display: grid;
  grid-template-columns: minmax(var(--space-104), var(--space-150)) minmax(
      0,
      1fr
    );
  gap: var(--space-16);
  padding: var(--space-12);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
}

.sul-navigation-example .navigation-sidebar[data-collapsed="true"] {
  grid-template-columns: var(--space-44) minmax(0, 1fr);
}

.sul-navigation-example .navigation-sidebar aside {
  min-width: 0;
}

.sul-navigation-example .navigation-sidebar nav {
  display: grid;
  gap: var(--space-8);
  margin-top: var(--space-12);
}

.sul-navigation-example .navigation-sidebar nav [data-slot="button"] {
  justify-content: flex-start;
  width: 100%;
  padding: var(--space-10);
}

.sul-navigation-example .navigation-page {
  min-width: 0;
  padding: var(--space-12);
}

.sul-navigation-example .navigation-page > svg {
  width: var(--space-24);
  height: var(--space-24);
  margin-bottom: var(--space-12);
}

.sul-navigation-example .navigation-metric {
  display: grid;
  gap: var(--space-8);
  margin-top: var(--space-24);
}

.sul-navigation-example .navigation-metric strong {
  font-size: var(--font-28);
  font-variant-numeric: tabular-nums;
}

.sul-navigation-example .navigation-metric span {
  color: var(--muted-foreground);
  font-size: var(--font-14);
}

.sul-navigation-example .navigation-header-shell {
  overflow: hidden;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
}

.sul-navigation-example .navigation-header-shell > header {
  padding: var(--space-16);
  border-bottom: var(--theme-border-width) solid var(--border);
}

.sul-navigation-example .navigation-header-shell > nav,
.sul-navigation-example .navigation-folder-options {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-8);
  padding: var(--space-12);
}

.sul-navigation-example .navigation-header-shell .navigation-page {
  padding: var(--space-16);
}

.sul-navigation-example .navigation-workspace-label {
  padding: var(--space-12) var(--space-16) 0;
  color: var(--muted-foreground);
  font-size: var(--font-14);
}

.sul-navigation-example .navigation-tabs-scroll {
  max-width: 100%;
  overflow-x: auto;
}

.sul-navigation-example [role="tablist"] {
  height: auto;
  min-height: var(--space-48);
}

.sul-navigation-example [role="tab"] {
  min-height: var(--space-44);
  padding: var(--space-10) var(--space-16);
}

.sul-navigation-example .navigation-tab-panel {
  min-width: 0;
  padding: var(--space-20) var(--space-4);
}

.sul-navigation-example .navigation-inline-stat {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-12);
  margin-top: var(--space-24);
  padding: var(--space-16);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  font-size: var(--font-14);
}

.sul-navigation-example .navigation-records {
  display: grid;
  gap: var(--space-12);
  margin: var(--space-16) 0;
  padding: 0;
  list-style: none;
}

.sul-navigation-example .navigation-records li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-12);
  min-width: 0;
  padding: var(--space-16);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  font-size: var(--font-14);
}

.sul-navigation-example .navigation-records li > svg {
  width: var(--space-16);
  height: var(--space-16);
  flex-shrink: 0;
}

.sul-navigation-example .navigation-records li > span {
  flex: 1 1 var(--space-120);
  min-width: 0;
}

.sul-navigation-example .navigation-records small {
  color: var(--muted-foreground);
  font-size: var(--font-14);
}

.sul-navigation-example .navigation-command-trigger {
  width: 100%;
  justify-content: flex-start;
}

.sul-navigation-example .navigation-command-result {
  display: flex;
  align-items: center;
  gap: var(--space-12);
  margin-top: var(--space-20);
  padding: var(--space-16);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  font-size: var(--font-14);
}

.sul-navigation-example .navigation-command-result svg {
  width: var(--space-20);
  height: var(--space-20);
  flex-shrink: 0;
}

.sul-navigation-example .navigation-command-result strong {
  display: block;
  margin-top: var(--space-8);
}

.sul-navigation-example .navigation-breadcrumb ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

.sul-navigation-example .navigation-breadcrumb li {
  display: flex;
  align-items: center;
  min-width: 0;
}

.sul-navigation-example .navigation-breadcrumb svg {
  width: var(--space-16);
  height: var(--space-16);
  flex-shrink: 0;
}

.sul-navigation-example .navigation-page-status,
.sul-navigation-example .navigation-empty {
  margin: var(--space-20) 0;
  font-size: var(--font-14);
  line-height: 1.7;
}

.sul-navigation-example .navigation-pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--space-8);
}

.sul-navigation-popup {
  max-width: calc(100vw - var(--space-32));
}

.sul-navigation-popup [role="menuitemradio"] {
  min-height: var(--space-44);
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-navigation-command-dialog {
  max-width: min(var(--space-560), calc(100vw - var(--space-32)));
  padding: 0;
  overflow: hidden;
}

.sul-navigation-command-dialog [data-slot="command-input-wrapper"] {
  padding-right: var(--space-56);
}

.sul-navigation-command-dialog [cmdk-input] {
  min-width: 0;
  height: calc(var(--theme-control-height) * 56 / 36);
}

.sul-navigation-command-dialog [cmdk-item] {
  min-height: var(--space-44);
  padding: var(--space-12);
  white-space: normal;
  overflow-wrap: anywhere;
}

@media (max-width: 420px) {
  .sul-navigation-example .navigation-sidebar[data-collapsed="false"] {
    grid-template-columns: minmax(0, 1fr);
  }

  .sul-navigation-example .navigation-sidebar[data-collapsed="false"] nav {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

```

### page-navigation.samples.json

설치 위치: @components/nfunction/example-navigation-4/page-navigation.samples.json

```
{
  "folders": [
    {
      "id": "workspace",
      "label": "워크스페이스"
    },
    {
      "id": "projects",
      "label": "프로젝트",
      "parentId": "workspace"
    },
    {
      "id": "design",
      "label": "디자인",
      "parentId": "projects"
    }
  ],
  "items": [
    {
      "id": "file-0",
      "label": "브랜드 가이드",
      "folderId": "design"
    },
    {
      "id": "file-1",
      "label": "웹사이트 리뉴얼",
      "folderId": "design"
    },
    {
      "id": "file-2",
      "label": "고객 인터뷰",
      "folderId": "design"
    },
    {
      "id": "file-3",
      "label": "온보딩 개선",
      "folderId": "design"
    },
    {
      "id": "file-4",
      "label": "디자인 시스템",
      "folderId": "design"
    },
    {
      "id": "file-5",
      "label": "신규 캠페인",
      "folderId": "projects"
    },
    {
      "id": "file-6",
      "label": "모바일 화면",
      "folderId": "projects"
    },
    {
      "id": "file-7",
      "label": "분기 회고",
      "folderId": "workspace"
    }
  ]
}

```

### page-navigation.schema.json

설치 위치: @components/nfunction/example-navigation-4/page-navigation.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "folders",
    "items"
  ],
  "properties": {
    "folders": {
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
            "type": "string"
          },
          "parentId": {
            "type": "string"
          }
        }
      }
    },
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "folderId"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string"
          },
          "folderId": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```
export type NavigationFolder = { id: string; label: string; parentId?: string }

export type NavigationFile = { id: string; label: string; folderId: string }

export type PageNavigationViewProps = NavigationStateProps & {
  folders: readonly NavigationFolder[]
  items: readonly NavigationFile[]
  folderId?: string
  onFolderChange?: (id: string) => void
  page?: number
  onPageChange?: (page: number) => void
  pageSize?: number
}

export type NavigationItem = {
  id: string
  label: string
  icon?: string
  description?: string
  value?: string
  metricLabel?: string
  href?: string
}

export type NavigationStateProps = {
  disabled?: boolean
  loading?: boolean
  error?: string
  onRetry?: () => void
  onNotice?: (message: string) => void
}

export type NavigationSelectionProps = {
  selectedId?: string
  onSelectedIdChange?: (id: string) => void
  onNavigate?: (item: NavigationItem, event: MouseEvent<HTMLElement>) => void
  renderContent?: (item: NavigationItem) => ReactNode
}
```

## 설치 파일

- @components/nfunction/example-navigation-4/PageNavigationExample.tsx
- @components/nfunction/example-navigation-4/navigation-shared.tsx
- @components/nfunction/example-navigation-4/NavigationExampleFrame.tsx
- @components/nfunction/example-navigation-4/navigation-example.css
- @components/nfunction/example-navigation-4/page-navigation.samples.json
- @components/nfunction/example-navigation-4/page-navigation.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-navigation-4.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-navigation-4-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-navigation-4-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-navigation-4-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
