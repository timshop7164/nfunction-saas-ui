# NFunction — 제품 화면 · 프로젝트 관리

ID: example-workflows-0

Product workflows 목록부터 저장과 복구까지, 실제 업무로 연결하기. product workflow project customer crm team settings 제품 화면 업무 흐름 프로젝트 고객 관리 팀 설정 검색 필터 일괄 처리 상태 권한 오류

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-workflows-0
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-workflows-0.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### ProjectManagerExample.tsx

설치 위치: @components/nfunction/example-workflows-0/ProjectManagerExample.tsx

```
"use client"

/** 제품 화면 · 프로젝트 관리
 * ProjectManagerExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import {
  ProductWorkspace,
  type ProductWorkspaceProps,
} from "./workbench-shared"
import sampleData from "./project-manager.samples.json"
export type ProjectManagerProps = Omit<
  ProductWorkspaceProps,
  "customer" | "initialItems" | "owners" | "notify"
> &
  Partial<Pick<ProductWorkspaceProps, "initialItems" | "owners">>
export default function ProjectManagerExample({
  accountKey = "demo",
  resetKey = "",
  storageKey,
  onNotice,
  ...props
}: ProjectManagerProps = {}) {
  const key =
    storageKey === null
      ? null
      : (storageKey ?? "fandf-workflows-projects-v1") +
        (accountKey === "demo" ? "" : ":" + accountKey)
  return (
    <ProductWorkspace
      key={JSON.stringify([accountKey, resetKey, key])}
      {...props}
      customer={false}
      initialItems={props.initialItems ?? sampleData.initialItems}
      owners={props.owners ?? sampleData.owners}
      storageKey={key}
      notify={onNotice}
    />
  )
}

```

### workbench-shared.tsx

설치 위치: @components/nfunction/example-workflows-0/workbench-shared.tsx

```
"use client"

import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { encodeSelectValue, decodeSelectValue } from "./workbench-select-value"
import { Textarea } from "@/components/ui/textarea"
import { useEffect, useId, useRef, useState } from "react"
import {
  ArrowDownUp,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Folder,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Field } from "./WorkbenchField"
import "./workbench-example.css"
import { useLocalDocument } from "./workbench-document"
import { LocalStorageBar } from "./WorkbenchStorageBar"

export type Item = {
  id: number
  name: string
  owner: string
  status: string
  email: string
  note: string
}
type Screen = "ready" | "loading" | "empty" | "error" | "denied"

export function validItems(
  value: unknown,
  customer: boolean,
  owners: readonly string[],
): value is Item[] {
  if (!Array.isArray(value) || value.length > 10_000) return false
  const ids = new Set<number>()
  const statuses = customer
    ? ["신규", "상담 중", "계약"]
    : ["진행 중", "검토 중", "완료"]
  return value.every((item: unknown) => {
    if (!item || typeof item !== "object") return false
    const row = item as Record<string, unknown>
    if (
      typeof row.id !== "number" ||
      !Number.isSafeInteger(row.id) ||
      row.id < 1 ||
      row.id >= 1_000_000_000 ||
      ids.has(row.id)
    )
      return false
    ids.add(row.id)
    return (
      typeof row.name === "string" &&
      row.name.trim().length > 0 &&
      row.name.length <= 120 &&
      typeof row.email === "string" &&
      row.email.length <= 254 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email) &&
      typeof row.owner === "string" &&
      owners.includes(row.owner) &&
      typeof row.status === "string" &&
      statuses.includes(row.status) &&
      typeof row.note === "string" &&
      row.note.length <= 500
    )
  })
}

function PageCheckbox({
  checked,
  mixed,
  onChange,
}: {
  checked: boolean
  mixed: boolean
  onChange: () => void
}) {
  return (
    <Checkbox
      aria-label="현재 페이지 전체 선택"
      checked={mixed ? "indeterminate" : checked}
      onCheckedChange={() => onChange()}
    />
  )
}

export type WorkbenchOptions = {
  accountKey?: string
  resetKey?: string
  storageKey?: string | null
  readOnly?: boolean
  onNotice?: (message: string) => void
}
export type ProductWorkspaceProps = WorkbenchOptions & {
  customer: boolean
  initialItems: readonly Item[]
  owners: readonly string[]
  notify?: (message: string) => void
}
export function ProductWorkspace({
  customer,
  initialItems,
  owners,
  storageKey = null,
  readOnly = false,
  notify = () => {},
}: ProductWorkspaceProps) {
  const uid = useId()
  const noun = customer ? "고객" : "프로젝트"
  const statuses = customer
    ? ["신규", "상담 중", "계약"]
    : ["진행 중", "검토 중", "완료"]
  const storage = useLocalDocument<Item[]>(
    storageKey,
    () => structuredClone([...initialItems]),
    (value) => validItems(value, customer, owners),
  )
  const items = storage.value
  const storageInvalid = storage.condition === "invalid" || readOnly
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("전체")
  const [owner, setOwner] = useState("전체")
  const [ascending, setAscending] = useState(true)
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<number[]>([])
  const [bulkStatus, setBulkStatus] = useState(statuses[2])
  const [confirmBulk, setConfirmBulk] = useState(false)
  const [activeId, setActiveId] = useState<number | null>(null)
  const [editor, setEditor] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [draft, setDraft] = useState<Item>(() =>
    initialItems[0]
      ? { ...initialItems[0] }
      : {
          id: 0,
          name: "",
          email: "",
          owner: owners[0] ?? "",
          status: statuses[0],
          note: "",
        },
  )
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [failSave, setFailSave] = useState(false)
  const [saveError, setSaveError] = useState("")
  const [screen, setScreen] = useState<Screen>("ready")
  const [message, setMessage] = useState("")
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const screenTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const detailOpener = useRef<HTMLElement | null>(null)
  const editorOpener = useRef<HTMLElement | null>(null)
  const searchInput = useRef<HTMLInputElement>(null)
  const nameInput = useRef<HTMLInputElement>(null)
  const emailInput = useRef<HTMLInputElement>(null)
  const active = items.find((item) => item.id === activeId)
  const filtered = items
    .filter(
      (item) =>
        `${item.name} ${item.email} ${item.owner}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()) &&
        (status === "전체" || item.status === status) &&
        (owner === "전체" || item.owner === owner),
    )
    .sort((a, b) => (ascending ? a.id - b.id : b.id - a.id))
  const pages = Math.max(1, Math.ceil(filtered.length / 5))
  const currentPage = Math.min(page, pages)
  const visible = filtered.slice((currentPage - 1) * 5, currentPage * 5)
  const allChecked =
    visible.length > 0 && visible.every((item) => selected.includes(item.id))
  const someChecked = visible.some((item) => selected.includes(item.id))

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
      if (screenTimer.current) clearTimeout(screenTimer.current)
    },
    [],
  )

  function announce(text: string) {
    setMessage(text)
    notify(text)
  }
  function resetFilters() {
    setQuery("")
    setStatus("전체")
    setOwner("전체")
    setPage(1)
    setSelected([])
  }
  function filterChanged() {
    setPage(1)
    setSelected([])
    setMessage("")
  }
  function changeScreen(value: Screen) {
    if (screenTimer.current) clearTimeout(screenTimer.current)
    setScreen(value)
    setSelected([])
    setMessage("")
    if (value === "loading")
      screenTimer.current = setTimeout(() => {
        setScreen("ready")
        setMessage("목록을 불러왔습니다.")
      }, 1200)
  }
  function openEditor(item?: Item) {
    editorOpener.current = document.activeElement as HTMLElement
    setEditingId(item?.id ?? null)
    setDraft(
      item
        ? { ...item }
        : {
            id: 0,
            name: "",
            email: "",
            owner: owners[0],
            status: statuses[0],
            note: "",
          },
    )
    setErrors({})
    setSaveError("")
    setEditor(true)
  }
  useEffect(() => {
    if (readOnly) {
      if (timer.current) clearTimeout(timer.current)
      setSaving(false)
    }
  }, [readOnly])
  function save(event: React.FormEvent) {
    event.preventDefault()
    if (saving || storageInvalid) return
    const next: Record<string, string> = {}
    if (!draft.name.trim()) next.name = `${noun} 이름을 입력해 주세요.`
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email))
      next.email = "올바른 이메일을 입력해 주세요."
    setErrors(next)
    setSaveError("")
    if (Object.keys(next).length) {
      ;(next.name ? nameInput : emailInput).current?.focus()
      return
    }
    setSaving(true)
    timer.current = setTimeout(() => {
      setSaving(false)
      if (failSave) {
        setSaveError(
          "저장하지 못했습니다. 입력은 유지됩니다. 저장 실패 재현을 끈 뒤 다시 시도해 주세요.",
        )
        return
      }
      const id = editingId ?? Math.max(0, ...items.map((item) => item.id)) + 1
      const saved = {
        ...draft,
        id,
        name: draft.name.trim(),
        email: draft.email.trim(),
      }
      const nextItems =
        editingId === null
          ? [saved, ...items]
          : items.map((item) => (item.id === editingId ? saved : item))
      if (!storage.commit(nextItems)) {
        setSaveError(
          "브라우저에 저장하지 못했습니다. 입력은 유지됩니다. 저장 허용과 여유 공간을 확인한 뒤 다시 저장해 주세요.",
        )
        return
      }
      setEditor(false)
      if (editingId === null) {
        resetFilters()
        setAscending(false)
        setScreen("ready")
      }
      announce(
        `${saved.name} ${editingId === null ? "추가" : "변경사항 저장"} 완료`,
      )
    }, 650)
  }
  function bulkApply() {
    const count = selected.length
    if (
      storageInvalid ||
      !storage.commit(
        items.map((item) =>
          selected.includes(item.id) ? { ...item, status: bulkStatus } : item,
        ),
      )
    )
      return
    setSelected([])
    setConfirmBulk(false)
    announce(`${count}개 ${noun}의 상태를 ${bulkStatus}(으)로 변경했습니다.`)
  }

  function resetData() {
    if (readOnly || saving || !storage.reset()) return false
    if (screenTimer.current) clearTimeout(screenTimer.current)
    resetFilters()
    setAscending(true)
    setActiveId(null)
    setEditor(false)
    setConfirmBulk(false)
    setScreen("ready")
    setSaveError("")
    setFailSave(false)
    announce(noun + " 예시 데이터를 초기화했습니다.")
    return true
  }

  return (
    <section
      className="sul-workbench-workspace"
      aria-label={`${noun} 관리 화면`}
    >
      <header className="sul-workbench-header">
        <div>
          <span className="sul-workbench-eyebrow">
            ACME / {customer ? "RELATIONSHIPS" : "WORKSPACE"}
          </span>
          <h2>
            {noun} 관리 {screen !== "denied" && <span>{items.length}</span>}
          </h2>
          <p>
            {customer
              ? "첫 만남부터 다음 협업까지, 관계의 흐름을 한곳에."
              : "팀의 다음 할 일을 찾고, 진행 상황을 함께 정리하세요."}
          </p>
        </div>
        <Button
          onClick={() => openEditor()}
          disabled={
            screen === "denied" || screen === "loading" || storageInvalid
          }
        >
          <Plus />
          {noun} 추가
        </Button>
      </header>
      <LocalStorageBar
        label={noun}
        storage={storage}
        onReset={resetData}
        disabled={saving || readOnly || screen === "denied"}
      />
      <details className="sul-workbench-state-tools">
        <summary>
          <SlidersHorizontal size={14} />
          화면 상태 살펴보기
        </summary>
        <div>
          <label>
            목록 상태
            <Select
              value={encodeSelectValue(screen)}
              onValueChange={(selectedValue) =>
                changeScreen(decodeSelectValue(selectedValue) as Screen)
              }
            >
              <SelectTrigger aria-label="목록 상태">
                <SelectValue />
              </SelectTrigger>
              <SelectContent
                position="popper"
                collisionPadding={16}
              >
                <SelectItem value={encodeSelectValue("ready")}>
                  정상 목록
                </SelectItem>
                <SelectItem value={encodeSelectValue("loading")}>
                  로딩 후 복구
                </SelectItem>
                <SelectItem value={encodeSelectValue("empty")}>
                  첫 사용 · 데이터 없음
                </SelectItem>
                <SelectItem value={encodeSelectValue("error")}>
                  불러오기 오류
                </SelectItem>
                <SelectItem value={encodeSelectValue("denied")}>
                  권한 부족
                </SelectItem>
              </SelectContent>
            </Select>
          </label>
          <label className="sul-workbench-check">
            <Checkbox
              checked={failSave}
              onCheckedChange={(checked) => setFailSave(checked === true)}
            />
            저장 실패 재현
          </label>
          <small>상태를 바꿔도 저장한 예시 데이터는 유지됩니다.</small>
        </div>
      </details>
      {screen !== "denied" && (
        <div className="sul-workbench-stats">
          <div>
            <span>전체 {noun}</span>
            <strong>{items.length.toString().padStart(2, "0")}</strong>
          </div>
          <div>
            <span>{statuses[0]}</span>
            <strong>
              {items
                .filter((item) => item.status === statuses[0])
                .length.toString()
                .padStart(2, "0")}
            </strong>
          </div>
          <div>
            <span>{statuses[2]}</span>
            <strong>
              {items
                .filter((item) => item.status === statuses[2])
                .length.toString()
                .padStart(2, "0")}
            </strong>
          </div>
        </div>
      )}
      <div
        className="sul-workbench-feedback"
        role="status"
        aria-live="polite"
      >
        {message && (
          <>
            <Check size={14} />
            {message}
          </>
        )}
      </div>
      {screen === "ready" && (
        <>
          <div className="sul-workbench-filters">
            <label className="sul-workbench-search">
              <Search size={15} />
              <span className="sr-only">{noun} 검색</span>
              <Input
                ref={searchInput}
                aria-label={`${noun} 검색`}
                placeholder="이름, 이메일, 담당자 검색"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  filterChanged()
                }}
              />
            </label>
            <label>
              상태
              <Select
                value={encodeSelectValue(status)}
                onValueChange={(selectedValue) => {
                  setStatus(decodeSelectValue(selectedValue))
                  filterChanged()
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  collisionPadding={16}
                >
                  <SelectItem value={encodeSelectValue("\uC804\uCCB4")}>
                    전체
                  </SelectItem>
                  {statuses.map((value) => (
                    <SelectItem
                      key={value}
                      value={encodeSelectValue(value)}
                    >
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>
            <label>
              담당자
              <Select
                value={encodeSelectValue(owner)}
                onValueChange={(selectedValue) => {
                  setOwner(decodeSelectValue(selectedValue))
                  filterChanged()
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  collisionPadding={16}
                >
                  <SelectItem value={encodeSelectValue("\uC804\uCCB4")}>
                    전체
                  </SelectItem>
                  {owners.map((value) => (
                    <SelectItem
                      key={value}
                      value={encodeSelectValue(value)}
                    >
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>
            <Button
              size="sm"
              variant="ghost"
              onClick={resetFilters}
            >
              <RefreshCw />
              필터 초기화
            </Button>
          </div>
          {selected.length > 0 && (
            <div
              className="sul-workbench-bulk"
              aria-label="일괄 처리"
            >
              <strong>{selected.length}개 선택</strong>
              <label
                className="sr-only"
                htmlFor={uid + "-bulk-status"}
              >
                변경할 상태
              </label>
              <Select
                value={encodeSelectValue(bulkStatus)}
                onValueChange={(selectedValue) =>
                  setBulkStatus(decodeSelectValue(selectedValue))
                }
              >
                <SelectTrigger id={uid + "-bulk-status"}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  collisionPadding={16}
                >
                  {statuses.map((value) => (
                    <SelectItem
                      key={value}
                      value={encodeSelectValue(value)}
                    >
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                size="sm"
                disabled={storageInvalid}
                onClick={() => setConfirmBulk(true)}
              >
                일괄 변경
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setSelected([])}
                aria-label="선택 해제"
              >
                <X />
              </Button>
            </div>
          )}
          {filtered.length ? (
            <>
              <div className="sul-workbench-table-wrap">
                <table className="sul-workbench-table">
                  <caption className="sr-only">
                    {noun} 목록. 항목 이름을 누르면 상세 정보를 볼 수 있습니다.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">
                        <PageCheckbox
                          checked={allChecked}
                          mixed={someChecked && !allChecked}
                          onChange={() =>
                            setSelected((previous) =>
                              allChecked
                                ? previous.filter(
                                    (id) =>
                                      !visible.some((item) => item.id === id),
                                  )
                                : Array.from(
                                    new Set([
                                      ...previous,
                                      ...visible.map((item) => item.id),
                                    ]),
                                  ),
                            )
                          }
                        />
                      </th>
                      <th
                        scope="col"
                        aria-sort={ascending ? "ascending" : "descending"}
                      >
                        <button
                          aria-label={`${noun} 등록 순서 ${ascending ? "최신순으로" : "오래된 순으로"} 정렬`}
                          onClick={() => {
                            setAscending(!ascending)
                            setPage(1)
                          }}
                        >
                          {noun}
                          <small>등록순</small>
                          <ArrowDownUp size={13} />
                          <span className="sr-only">
                            등록 순서{" "}
                            {ascending ? "최신순으로" : "오래된 순으로"} 정렬
                          </span>
                        </button>
                      </th>
                      <th scope="col">상태</th>
                      <th scope="col">담당자</th>
                      <th scope="col">이메일</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map((item) => (
                      <tr
                        key={item.id}
                        data-selected={selected.includes(item.id)}
                      >
                        <td>
                          <Checkbox
                            aria-label={`${item.name} 선택`}
                            checked={selected.includes(item.id)}
                            onCheckedChange={() =>
                              setSelected((previous) =>
                                previous.includes(item.id)
                                  ? previous.filter((id) => id !== item.id)
                                  : [...previous, item.id],
                              )
                            }
                          />
                        </td>
                        <td>
                          <button
                            className="sul-workbench-item-name"
                            onClick={(event) => {
                              detailOpener.current = event.currentTarget
                              setActiveId(item.id)
                            }}
                          >
                            <span className="sul-workbench-item-icon">
                              {customer ? (
                                <Users size={15} />
                              ) : (
                                <Folder size={15} />
                              )}
                            </span>
                            <span>
                              {item.name}
                              <small>
                                #{String(item.id).padStart(3, "0")} ·{" "}
                                {customer ? "파트너" : "디자인 팀"}
                              </small>
                            </span>
                            <ChevronRight size={14} />
                          </button>
                        </td>
                        <td>
                          <span
                            className={`sul-workbench-status ${item.status === statuses[2] ? "is-complete" : ""}`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td>{item.owner}</td>
                        <td>{item.email}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <footer className="sul-workbench-pagination">
                <span>
                  총 {filtered.length}개 중 {(currentPage - 1) * 5 + 1}–
                  {Math.min(currentPage * 5, filtered.length)}{" "}
                  <small>선택은 페이지 이동 시 유지됩니다.</small>
                </span>
                <nav aria-label={`${noun} 페이지`}>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="이전 페이지"
                    disabled={currentPage === 1}
                    onClick={() => setPage(currentPage - 1)}
                  >
                    <ChevronLeft />
                  </Button>
                  <span aria-live="polite">
                    {currentPage} / {pages}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="다음 페이지"
                    disabled={currentPage === pages}
                    onClick={() => setPage(currentPage + 1)}
                  >
                    <ChevronRight />
                  </Button>
                </nav>
              </footer>
            </>
          ) : (
            <div className="sul-workbench-empty">
              <Search />
              <h3>검색 조건에 맞는 {noun}이 없어요.</h3>
              <p>검색어나 상태, 담당자 조건을 바꿔 보세요.</p>
              <Button
                variant="outline"
                onClick={resetFilters}
              >
                검색 조건 지우기
              </Button>
            </div>
          )}
        </>
      )}
      {screen !== "ready" && (
        <div
          className="sul-workbench-empty"
          role={screen === "error" ? "alert" : "status"}
          aria-busy={screen === "loading"}
        >
          {screen === "loading" ? (
            <>
              <Loader2 className="animate-spin" />
              <h3>목록을 불러오는 중이에요.</h3>
              <div
                className="sul-workbench-skeleton"
                aria-hidden="true"
              >
                <i />
                <i />
                <i />
              </div>
            </>
          ) : screen === "empty" ? (
            <>
              <Folder />
              <h3>첫 {noun}을 추가해 보세요.</h3>
              <p>팀이 함께 확인할 정보를 한곳에 모아보세요.</p>
              <Button
                disabled={storageInvalid}
                onClick={() => openEditor()}
              >
                <Plus />
                {noun} 추가
              </Button>
              <Button
                variant="ghost"
                onClick={() => changeScreen("ready")}
              >
                기존 목록 보기
              </Button>
            </>
          ) : screen === "error" ? (
            <>
              <RefreshCw />
              <h3>목록을 불러오지 못했어요.</h3>
              <p>연결 상태를 확인하고 다시 시도해 주세요.</p>
              <Button onClick={() => changeScreen("loading")}>다시 시도</Button>
            </>
          ) : (
            <>
              <ShieldCheck />
              <h3>이 화면에 접근할 권한이 없어요.</h3>
              <p>워크스페이스 관리자에게 접근 권한을 요청해 주세요.</p>
              <Button
                variant="outline"
                onClick={() => changeScreen("ready")}
              >
                관리자 권한으로 미리보기
              </Button>
            </>
          )}
        </div>
      )}
      <p className="sul-workbench-disclaimer">
        예시 데이터 · 저장 범위는 상단 저장 안내를 확인하세요. 필터 변경 시
        선택이 해제됩니다.
      </p>

      <Sheet
        open={!!active}
        onOpenChange={(open) => {
          if (!open) setActiveId(null)
        }}
      >
        <SheetContent
          className="sul-workbench-sheet"
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            detailOpener.current?.focus()
          }}
        >
          <SheetHeader>
            <span className="sul-workbench-eyebrow">{noun} 상세</span>
            <SheetTitle>{active?.name}</SheetTitle>
            <SheetDescription>
              정보를 확인하고 수정한 뒤 목록에서 결과를 비교하세요.
            </SheetDescription>
          </SheetHeader>
          {active && (
            <div className="sul-workbench-sheet-body">
              <span className="sul-workbench-status">{active.status}</span>
              <dl>
                <div>
                  <dt>담당자</dt>
                  <dd>{active.owner}</dd>
                </div>
                <div>
                  <dt>이메일</dt>
                  <dd>{active.email}</dd>
                </div>
                <div>
                  <dt>설명</dt>
                  <dd>{active.note || "등록한 설명이 없습니다."}</dd>
                </div>
              </dl>
              <h3>최근 활동</h3>
              <p>
                {active.owner}님이 이 {noun}을 담당하고 있습니다.
              </p>
            </div>
          )}
          <SheetFooter>
            <Button
              id={uid + "-sul-workbench-edit-trigger"}
              disabled={storageInvalid}
              onClick={() => active && openEditor(active)}
            >
              정보 수정
              <ArrowRight />
            </Button>
            <Button
              variant="outline"
              onClick={() => setActiveId(null)}
            >
              목록으로 돌아가기
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <Dialog
        open={editor}
        onOpenChange={(open) => {
          if (!saving) setEditor(open)
        }}
      >
        <DialogContent
          className="sul-workbench-editor"
          showCloseButton={!saving}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            editorOpener.current?.focus()
          }}
        >
          <DialogHeader>
            <DialogTitle>
              {noun} {editingId === null ? "추가" : "정보 수정"}
            </DialogTitle>
            <DialogDescription>
              저장해야 목록에 반영됩니다. 취소하면 변경을 반영하지 않습니다.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={save}
            noValidate
            aria-busy={saving}
          >
            <fieldset disabled={saving || storageInvalid}>
              <Field
                id={uid + "-sul-workbench-name"}
                label={`${noun} 이름`}
                error={errors.name}
              >
                <Input
                  ref={nameInput}
                  id={uid + "-sul-workbench-name"}
                  value={draft.name}
                  maxLength={120}
                  aria-invalid={!!errors.name}
                  aria-describedby={
                    errors.name ? uid + "-sul-workbench-name-error" : undefined
                  }
                  onChange={(event) => {
                    setDraft({ ...draft, name: event.target.value })
                    setErrors({ ...errors, name: "" })
                  }}
                />
              </Field>
              <Field
                id={uid + "-sul-workbench-email"}
                label="연락 이메일"
                error={errors.email}
              >
                <Input
                  ref={emailInput}
                  id={uid + "-sul-workbench-email"}
                  type="email"
                  maxLength={254}
                  value={draft.email}
                  aria-invalid={!!errors.email}
                  aria-describedby={
                    errors.email
                      ? uid + "-sul-workbench-email-error"
                      : undefined
                  }
                  onChange={(event) => {
                    setDraft({ ...draft, email: event.target.value })
                    setErrors({ ...errors, email: "" })
                  }}
                />
              </Field>
              <div className="sul-workbench-field-pair">
                <Field
                  id={uid + "-sul-workbench-owner"}
                  label="담당자"
                >
                  <Select
                    value={encodeSelectValue(draft.owner)}
                    onValueChange={(selectedValue) =>
                      setDraft({
                        ...draft,
                        owner: decodeSelectValue(selectedValue),
                      })
                    }
                  >
                    <SelectTrigger id={uid + "-sul-workbench-owner"}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent
                      position="popper"
                      collisionPadding={16}
                    >
                      {owners.map((value) => (
                        <SelectItem
                          key={value}
                          value={encodeSelectValue(value)}
                        >
                          {value}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field
                  id={uid + "-sul-workbench-status"}
                  label="상태"
                >
                  <Select
                    value={encodeSelectValue(draft.status)}
                    onValueChange={(selectedValue) =>
                      setDraft({
                        ...draft,
                        status: decodeSelectValue(selectedValue),
                      })
                    }
                  >
                    <SelectTrigger id={uid + "-sul-workbench-status"}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent
                      position="popper"
                      collisionPadding={16}
                    >
                      {statuses.map((value) => (
                        <SelectItem
                          key={value}
                          value={encodeSelectValue(value)}
                        >
                          {value}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <Field
                id={uid + "-sul-workbench-note"}
                label="설명"
              >
                <Textarea
                  id={uid + "-sul-workbench-note"}
                  value={draft.note}
                  maxLength={500}
                  rows={3}
                  onChange={(event) =>
                    setDraft({ ...draft, note: event.target.value })
                  }
                />
              </Field>
            </fieldset>
            {saveError && (
              <div
                className="sul-workbench-save-error"
                role="alert"
              >
                <p>{saveError}</p>
                <label className="sul-workbench-check">
                  <Checkbox
                    checked={failSave}
                    onCheckedChange={(checked) => setFailSave(checked === true)}
                  />
                  저장 실패 재현
                </label>
              </div>
            )}
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                disabled={saving}
                onClick={() => setEditor(false)}
              >
                취소
              </Button>
              <Button
                type="submit"
                disabled={saving || storageInvalid}
              >
                {saving ? <Loader2 className="animate-spin" /> : <Check />}
                {saving ? "저장 중…" : "저장"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={confirmBulk}
        onOpenChange={setConfirmBulk}
      >
        <DialogContent
          className="sul-workbench-confirm"
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            searchInput.current?.focus()
          }}
        >
          <DialogHeader>
            <DialogTitle>
              {selected.length}개 {noun}의 상태를 변경할까요?
            </DialogTitle>
            <DialogDescription>
              선택한 모든 항목에 {bulkStatus} 상태를 적용합니다. 다른 페이지에서
              선택한 항목도 포함됩니다.
            </DialogDescription>
          </DialogHeader>
          {storage.condition === "unavailable" && (
            <p
              role="alert"
              className="sul-workbench-save-error"
            >
              상태를 저장하지 못했습니다. 선택은 유지됩니다. 저장 환경을 확인한
              뒤 다시 적용해 주세요.
            </p>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setConfirmBulk(false)}
            >
              취소
            </Button>
            <Button
              disabled={storageInvalid}
              onClick={bulkApply}
            >
              상태 변경 적용
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}

export type TeamSettings = {
  name: string
  email: string
  digest: boolean
  mentions: boolean
  role: string
}

export function validTeam(value: unknown): value is TeamSettings {
  if (!value || typeof value !== "object") return false
  const team = value as Record<string, unknown>
  return (
    typeof team.name === "string" &&
    team.name.trim().length > 0 &&
    team.name.length <= 60 &&
    typeof team.email === "string" &&
    team.email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(team.email) &&
    typeof team.digest === "boolean" &&
    typeof team.mentions === "boolean" &&
    (team.role === "편집자" || team.role === "뷰어")
  )
}

export type TeamWorkspaceProps = WorkbenchOptions & {
  initialTeam: TeamSettings
  notify?: (message: string) => void
}
export function TeamWorkspace({
  initialTeam,
  storageKey = null,
  readOnly = false,
  notify = () => {},
}: TeamWorkspaceProps) {
  const uid = useId()
  const storage = useLocalDocument(
    storageKey,
    () => ({ ...initialTeam }),
    validTeam,
  )
  const saved = storage.value
  const storageInvalid = storage.condition === "invalid" || readOnly
  const [draft, setDraft] = useState(saved)
  const [tab, setTab] = useState("general")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)
  const [fail, setFail] = useState(false)
  const [readonly, setReadonly] = useState(false)
  const [message, setMessage] = useState("")
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const name = useRef<HTMLInputElement>(null)
  const email = useRef<HTMLInputElement>(null)
  const dirty = JSON.stringify(saved) !== JSON.stringify(draft)
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )
  function update(next: Partial<TeamSettings>) {
    setDraft((previous) => ({ ...previous, ...next }))
    setMessage("")
    setError("")
  }
  useEffect(() => {
    if (readOnly) {
      if (timer.current) clearTimeout(timer.current)
      setSaving(false)
    }
  }, [readOnly])
  function save(event: React.FormEvent) {
    event.preventDefault()
    if (readonly || saving || storageInvalid) return
    if (!draft.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) {
      setError("팀 이름과 올바른 연락 이메일을 입력해 주세요.")
      setTab("general")
      requestAnimationFrame(() =>
        (draft.name.trim() ? email : name).current?.focus(),
      )
      return
    }
    setError("")
    setMessage("")
    setSaving(true)
    timer.current = setTimeout(() => {
      setSaving(false)
      if (fail) {
        setError(
          "저장하지 못했습니다. 입력 내용은 유지됩니다. 저장 실패 재현을 끄고 다시 시도해 주세요.",
        )
        return
      }
      const next = {
        ...draft,
        name: draft.name.trim(),
        email: draft.email.trim(),
      }
      if (!storage.commit(next)) {
        setError(
          "브라우저에 저장하지 못했습니다. 입력은 유지됩니다. 저장 환경을 확인한 뒤 다시 저장해 주세요.",
        )
        return
      }
      setDraft(next)
      setMessage("워크스페이스 설정을 저장했습니다.")
      notify("워크스페이스 설정 저장 완료")
    }, 650)
  }
  function resetData() {
    if (readOnly || saving || !storage.reset()) return false
    setDraft({ ...initialTeam })
    setError("")
    setFail(false)
    setTab("general")
    setMessage("팀 설정 예시 데이터를 초기화했습니다.")
    notify("팀 설정 예시 데이터 초기화 완료")
    return true
  }
  return (
    <section
      className="sul-workbench-workspace sul-workbench-team"
      aria-label="팀 워크스페이스 화면"
    >
      <header className="sul-workbench-header">
        <div>
          <span className="sul-workbench-eyebrow">ACME / PREFERENCES</span>
          <h2>팀 워크스페이스</h2>
          <p>나와 팀이 함께 사용하는 환경을 조정하세요.</p>
        </div>
        <span className="sul-workbench-status">
          <ShieldCheck size={13} />
          {readonly || readOnly ? "뷰어" : "관리자"}
        </span>
      </header>
      <LocalStorageBar
        label="팀 설정"
        storage={storage}
        onReset={resetData}
        disabled={readonly || saving || readOnly}
      />
      <details className="sul-workbench-state-tools">
        <summary>
          <SlidersHorizontal size={14} />
          화면 상태 살펴보기
        </summary>
        <div>
          <label className="sul-workbench-check">
            <Checkbox
              checked={readonly || readOnly}
              disabled={saving || readOnly}
              onCheckedChange={(checked) => {
                setReadonly(checked === true)
                setError("")
                setMessage("")
              }}
            />
            읽기 전용 권한
          </label>
          <label className="sul-workbench-check">
            <Checkbox
              checked={fail}
              disabled={saving}
              onCheckedChange={(checked) => setFail(checked === true)}
            />
            저장 실패 재현
          </label>
        </div>
      </details>
      {(readonly || readOnly) && (
        <p
          className="sul-workbench-permission"
          role="status"
        >
          <ShieldCheck size={16} />
          설정을 볼 수 있습니다. 변경하려면 관리자 권한이 필요합니다.
        </p>
      )}
      <form
        onSubmit={save}
        noValidate
        aria-busy={saving}
      >
        <Tabs
          value={tab}
          onValueChange={setTab}
        >
          <TabsList
            className="sul-workbench-team-tabs"
            aria-label="워크스페이스 설정"
          >
            <TabsTrigger value="general">일반</TabsTrigger>
            <TabsTrigger value="notifications">알림</TabsTrigger>
            <TabsTrigger value="members">멤버·권한</TabsTrigger>
          </TabsList>
          <TabsContent
            value="general"
            className="sul-workbench-settings-panel"
          >
            <h3>워크스페이스 정보</h3>
            <p>팀이 알아볼 수 있는 이름과 연락처를 설정하세요.</p>
            <Field
              id={uid + "-team-name"}
              label="팀 이름"
            >
              <Input
                ref={name}
                id={uid + "-team-name"}
                disabled={readonly || saving || storageInvalid}
                maxLength={60}
                value={draft.name}
                aria-invalid={!!error && !draft.name.trim()}
                aria-describedby={error ? uid + "-team-error" : undefined}
                onChange={(event) => update({ name: event.target.value })}
              />
            </Field>
            <Field
              id={uid + "-team-email"}
              label="연락 이메일"
            >
              <Input
                ref={email}
                id={uid + "-team-email"}
                maxLength={254}
                disabled={readonly || saving || storageInvalid}
                type="email"
                value={draft.email}
                aria-invalid={
                  !!error && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)
                }
                aria-describedby={error ? uid + "-team-error" : undefined}
                onChange={(event) => update({ email: event.target.value })}
              />
            </Field>
          </TabsContent>
          <TabsContent
            value="notifications"
            className="sul-workbench-settings-panel"
          >
            <h3>필요한 소식만 원하는 방식으로.</h3>
            <p>모든 변경은 아래 저장 버튼을 눌러야 반영됩니다.</p>
            <label
              className="sul-workbench-switch-row"
              htmlFor={uid + "-team-digest"}
            >
              <span>
                주간 요약
                <small>팀의 진행 상황을 매주 한 번 모아서 받습니다.</small>
              </span>
              <Switch
                id={uid + "-team-digest"}
                checked={draft.digest}
                disabled={readonly || saving || storageInvalid}
                onCheckedChange={(value) => update({ digest: value })}
              />
            </label>
            <label
              className="sul-workbench-switch-row"
              htmlFor={uid + "-team-mentions"}
            >
              <span>
                멘션 알림<small>내가 언급된 대화의 알림을 받습니다.</small>
              </span>
              <Switch
                id={uid + "-team-mentions"}
                checked={draft.mentions}
                disabled={readonly || saving || storageInvalid}
                onCheckedChange={(value) => update({ mentions: value })}
              />
            </label>
          </TabsContent>
          <TabsContent
            value="members"
            className="sul-workbench-settings-panel"
          >
            <h3>함께 일하는 사람들</h3>
            <p>
              관리자는 팀 설정을 변경하고, 편집자는 작업을 수정하며, 뷰어는
              조회만 할 수 있습니다.
            </p>
            <div className="sul-workbench-member">
              <span className="sul-workbench-member-avatar">JK</span>
              <span>
                <strong>김지우 · 나</strong>
                <small>jiwoo@example.com</small>
              </span>
              <span className="sul-workbench-status">관리자</span>
            </div>
            <div className="sul-workbench-member">
              <span className="sul-workbench-member-avatar">SH</span>
              <span>
                <strong>서하린</strong>
                <small>harin@example.com</small>
              </span>
              <label>
                <span className="sr-only">서하린 역할</span>
                <Select
                  disabled={readonly || saving || storageInvalid}
                  value={encodeSelectValue(draft.role)}
                  onValueChange={(selectedValue) =>
                    update({ role: decodeSelectValue(selectedValue) })
                  }
                >
                  <SelectTrigger aria-label="서하린 역할">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent
                    position="popper"
                    collisionPadding={16}
                  >
                    <SelectItem value={encodeSelectValue("\uD3B8\uC9D1\uC790")}>
                      편집자
                    </SelectItem>
                    <SelectItem value={encodeSelectValue("\uBDF0\uC5B4")}>
                      뷰어
                    </SelectItem>
                  </SelectContent>
                </Select>
              </label>
            </div>
          </TabsContent>
        </Tabs>
        {error && (
          <p
            className="sul-workbench-save-error"
            id={uid + "-team-error"}
            role="alert"
          >
            {error}
          </p>
        )}
        <p
          className="sul-workbench-feedback"
          role="status"
          aria-live="polite"
        >
          {message && (
            <>
              <Check size={14} />
              {message}
            </>
          )}
        </p>
        <footer className="sul-workbench-settings-footer">
          <span>
            {dirty
              ? "저장하지 않은 변경사항이 있습니다."
              : storage.condition === "saved"
                ? "모든 변경사항이 저장되었습니다."
                : storage.condition === "memory" && storage.savedAt
                  ? "이 화면의 메모리에 반영되었습니다."
                  : "예시 데이터 · 아직 저장하지 않았습니다."}
          </span>
          <div>
            <Button
              type="button"
              variant="outline"
              disabled={!dirty || saving || readonly || storageInvalid}
              onClick={() => {
                setDraft(saved)
                setError("")
                setMessage("변경을 취소했습니다.")
              }}
            >
              변경 취소
            </Button>
            <Button
              type="submit"
              disabled={!dirty || saving || readonly || storageInvalid}
            >
              {saving ? <Loader2 className="animate-spin" /> : <Check />}
              {saving ? "저장 중…" : "변경사항 저장"}
            </Button>
          </div>
        </footer>
      </form>
      <p className="sul-workbench-disclaimer">
        저장 범위는 상단 안내를 확인하세요. 실제 알림 발송과 서버의 멤버 권한
        변경은 없습니다.
      </p>
    </section>
  )
}

```

### WorkbenchField.tsx

설치 위치: @components/nfunction/example-workflows-0/WorkbenchField.tsx

```
"use client"
import type { ReactNode } from "react"
import { FieldError } from "@/components/ui/field"
export function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: ReactNode
}) {
  return (
    <div className="sul-workbench-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <FieldError id={id + "-error"}>{error}</FieldError>}
    </div>
  )
}

```

### WorkbenchStorageBar.tsx

설치 위치: @components/nfunction/example-workflows-0/WorkbenchStorageBar.tsx

```
import { useState } from "react"
import { Check, HardDrive, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { LocalDocument } from "./workbench-document"

type StorageSummary = Pick<LocalDocument<unknown>, "condition" | "savedAt">

export function LocalStorageBar({
  label,
  storage,
  onReset,
  disabled = false,
}: {
  label: string
  storage: StorageSummary
  onReset: () => boolean
  disabled?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [error, setError] = useState(false)
  const problem =
    storage.condition === "unavailable" || storage.condition === "invalid"
  const time = storage.savedAt
    ? new Date(storage.savedAt).toLocaleString("ko-KR", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : ""
  return (
    <div className={`sul-workbench-storage ${problem ? "has-problem" : ""}`}>
      <div
        role={problem ? "alert" : "status"}
        aria-live="polite"
      >
        {storage.condition === "saved" ? (
          <Check size={15} />
        ) : (
          <HardDrive size={15} />
        )}
        <span>
          {storage.condition === "memory" ? (
            <>
              <strong>이 화면의 메모리에서만 유지됩니다.</strong>
              <small>
                새로고침·화면 해제 시 초기화됩니다. 서버로 전송하지 않습니다.
              </small>
            </>
          ) : storage.condition === "saved" ? (
            <>
              <strong>이 브라우저에 저장됨</strong>
              <small>마지막 저장 {time} · 새로고침해도 유지됩니다.</small>
            </>
          ) : storage.condition === "invalid" ? (
            <>
              <strong>저장된 데이터를 확인할 수 없습니다.</strong>
              <small>
                예시 데이터를 표시합니다. 원래 저장값은 보존하며, 초기화하기
                전까지 저장을 중지합니다.
              </small>
            </>
          ) : storage.condition === "unavailable" ? (
            <>
              <strong>브라우저 저장소를 사용할 수 없습니다.</strong>
              <small>
                기존 데이터와 입력은 유지됩니다. 저장 허용과 여유 공간을 확인한
                뒤 저장 버튼을 다시 눌러 주세요.
              </small>
            </>
          ) : (
            <>
              <strong>예시 데이터로 시작합니다.</strong>
              <small>저장한 내용은 이 브라우저에 유지됩니다.</small>
            </>
          )}
        </span>
      </div>
      <Dialog
        open={open}
        onOpenChange={(value) => {
          setOpen(value)
          setError(false)
        }}
      >
        <DialogTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            disabled={disabled}
          >
            <RefreshCw />
            예시 데이터 초기화
          </Button>
        </DialogTrigger>
        <DialogContent className="sul-workbench-reset">
          <DialogHeader>
            <DialogTitle>{label} 데이터를 초기화할까요?</DialogTitle>
            <DialogDescription>
              현재 저장 범위의 {label} 데이터를 기본 예시로 되돌립니다. 이
              화면의 저장 전 입력도 지워지며, 다른 제품 화면·즐겨찾기·테마는
              유지됩니다. 이 작업은 되돌릴 수 없습니다.
            </DialogDescription>
          </DialogHeader>
          {error && (
            <p
              role="alert"
              className="sul-workbench-save-error"
            >
              초기화 내용을 저장하지 못했습니다. 기존 데이터는 유지됩니다.
              브라우저 저장 허용과 여유 공간을 확인한 뒤 다시 시도해 주세요.
            </p>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
            >
              취소
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (onReset()) setOpen(false)
                else setError(true)
              }}
            >
              초기화 확인
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

```

### workbench-document.ts

설치 위치: @components/nfunction/example-workflows-0/workbench-document.ts

```
import { useState } from "react"

type Condition = "empty" | "saved" | "unavailable" | "invalid" | "memory"
type DocumentState<T> = {
  data: T
  condition: Condition
  savedAt: string | null
}
type Envelope<T> = { schemaVersion: 1; savedAt: string; data: T }

export type LocalDocument<T> = {
  value: T
  condition: Condition
  savedAt: string | null
  commit: (data: T) => boolean
  reset: () => boolean
}

// Read-only initialization: never overwrite a missing, unreadable or newer document.
function read<T>(
  key: string | null,
  fallback: () => T,
  valid: (value: unknown) => value is T,
): DocumentState<T> {
  if (key === null)
    return { data: fallback(), condition: "memory", savedAt: null }
  let raw: string | null
  try {
    raw = localStorage.getItem(key)
  } catch {
    return { data: fallback(), condition: "unavailable", savedAt: null }
  }
  if (raw === null)
    return { data: fallback(), condition: "empty", savedAt: null }
  try {
    if (raw.length > 2_000_000) throw new Error("Document too large")
    const document: unknown = JSON.parse(raw)
    if (!document || typeof document !== "object")
      throw new Error("Invalid document")
    const record = document as Record<string, unknown>
    if (
      record.schemaVersion !== 1 ||
      typeof record.savedAt !== "string" ||
      !Number.isFinite(Date.parse(record.savedAt)) ||
      !valid(record.data)
    )
      throw new Error("Invalid schema")
    return { data: record.data, condition: "saved", savedAt: record.savedAt }
  } catch {
    return { data: fallback(), condition: "invalid", savedAt: null }
  }
}

export function useLocalDocument<T>(
  key: string | null,
  initial: () => T,
  valid: (value: unknown) => value is T,
): LocalDocument<T> {
  const [state, setState] = useState(() => read(key, initial, valid))

  function persist(data: T, replacing = false) {
    if ((!replacing && state.condition === "invalid") || !valid(data))
      return false
    if (key === null) {
      setState({ data, condition: "memory", savedAt: new Date().toISOString() })
      return true
    }
    const document: Envelope<T> = {
      schemaVersion: 1,
      savedAt: new Date().toISOString(),
      data,
    }
    try {
      // Only acknowledge the change after the browser accepts the complete document.
      localStorage.setItem(key, JSON.stringify(document))
    } catch {
      setState((previous) => ({
        ...previous,
        condition: previous.condition === "invalid" ? "invalid" : "unavailable",
      }))
      return false
    }
    setState({ data, condition: "saved", savedAt: document.savedAt })
    return true
  }

  return {
    value: state.data,
    condition: state.condition,
    savedAt: state.savedAt,
    commit: (data) => persist(data),
    reset: () => persist(initial(), true),
  }
}

```

### workbench-select-value.ts

설치 위치: @components/nfunction/example-workflows-0/workbench-select-value.ts

```
/** Internal Radix Select values cannot be empty. Keep public state and callbacks raw. */
const prefix = "sul:"
export function encodeSelectValue(
  value: string | number | null | undefined,
): string {
  return prefix + String(value ?? "")
}
export function decodeSelectValue(value: string): string {
  return value.startsWith(prefix) ? value.slice(prefix.length) : value
}

```

### workbench-example.css

설치 위치: @components/nfunction/example-workflows-0/workbench-example.css

```
.sul-workbench-workspace {
  container-type: inline-size;
  background: var(--card);
  color: var(--foreground);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
  overflow: clip;
  text-align: left;
  width: 100%;
  min-width: 0;
}

.sul-workbench-header {
  padding: var(--space-26);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-18);
}

.sul-workbench-eyebrow {
  font-size: var(--font-9);
  letter-spacing: var(--font-1_6);
  color: var(--primary);
}

.sul-workbench-header h2 {
  font-size: var(--font-24);
  font-weight: 650;
  margin: var(--space-8) 0;
  letter-spacing: calc(var(--font-0_8) * -1);
}

.sul-workbench-header h2 > span {
  font-size: var(--font-12);
  font-weight: 500;
  vertical-align: middle;
  color: var(--muted-foreground);
  background: var(--muted);
  border-radius: calc(var(--radius) * 5 / 8);
  padding: var(--space-4) var(--space-7);
  margin-left: var(--space-6);
}

.sul-workbench-header p,
.sul-workbench-settings-panel > p {
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.8;
  margin: 0;
}

.sul-workbench-header > button {
  flex-shrink: 0;
}

.sul-workbench-state-tools {
  border-top: var(--theme-border-width) solid var(--border);
  border-bottom: var(--theme-border-width) solid var(--border);
  background: var(--sidebar);
  font-size: var(--font-11);
}

.sul-workbench-state-tools summary {
  padding: var(--space-12) var(--space-26);
  cursor: pointer;
  color: var(--muted-foreground);
}

.sul-workbench-state-tools summary svg {
  display: inline;
  vertical-align: middle;
  margin: 0 var(--space-6);
}

.sul-workbench-state-tools > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-16);
  padding: 0 var(--space-26) var(--space-18);
}

.sul-workbench-state-tools select {
  margin-left: var(--space-8);
}

.sul-workbench-state-tools small {
  color: var(--muted-foreground);
  line-height: 1.7;
}

.sul-workbench-check {
  display: inline-flex;
  align-items: center;
  gap: var(--space-7);
  font-size: var(--font-11);
}

.sul-workbench-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin: var(--space-24) var(--space-26) 0;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}

.sul-workbench-stats > div {
  padding: var(--space-18);
  border-right: var(--theme-border-width) solid var(--border);
}

.sul-workbench-stats > div:last-child {
  border-right: 0;
}

.sul-workbench-stats span {
  display: block;
  color: var(--muted-foreground);
  font-size: var(--font-11);
}

.sul-workbench-stats strong {
  display: block;
  font-size: var(--font-26);
  font-weight: 600;
  margin-top: var(--space-6);
  font-variant-numeric: tabular-nums;
}

.sul-workbench-feedback {
  display: flex;
  gap: var(--space-7);
  align-items: center;
  min-height: var(--space-36);
  padding: var(--space-8) var(--space-26);
  margin: 0;
  color: var(--primary);
  font-size: var(--font-11);
  line-height: 1.7;
}

.sul-workbench-feedback svg {
  flex-shrink: 0;
}

.sul-workbench-filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-12);
  align-items: end;
  margin: 0 var(--space-26) var(--space-18);
}

.sul-workbench-filters > label:not(.sul-workbench-search) {
  display: grid;
  gap: var(--space-6);
  font-size: var(--font-10);
  color: var(--muted-foreground);
}

.sul-workbench-filters select {
  height: var(--theme-control-height);
  min-width: var(--space-90);
}

.sul-workbench-search {
  position: relative;
  flex: 1 1 var(--space-180);
  min-width: 0;
}

.sul-workbench-search > svg {
  position: absolute;
  top: var(--space-11);
  left: var(--space-10);
  color: var(--muted-foreground);
}

.sul-workbench-search input {
  padding-left: var(--space-32);
  font-size: var(--font-12);
}

.sul-workbench-bulk {
  display: flex;
  gap: var(--space-10);
  flex-wrap: wrap;
  align-items: center;
  padding: var(--space-12) var(--space-26);
  background: var(--accent);
  color: var(--primary);
  font-size: var(--font-12);
  border-top: var(--theme-border-width) solid var(--border);
}

.sul-workbench-table-wrap {
  width: 100%;
}

.sul-workbench-table {
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  font-size: var(--font-11);
}

.sul-workbench-table th,
.sul-workbench-table td {
  padding: var(--space-15) var(--space-10);
  border-top: var(--theme-border-width) solid var(--border);
  text-align: left;
  overflow-wrap: anywhere;
}

.sul-workbench-table th {
  background: var(--sidebar);
  color: var(--muted-foreground);
  font-weight: 500;
  font-size: var(--font-10);
}

.sul-workbench-table th:first-child,
.sul-workbench-table td:first-child {
  width: var(--space-40);
  text-align: center;
}

.sul-workbench-table th:nth-child(2) {
  width: 36%;
}

.sul-workbench-table th:nth-child(3),
.sul-workbench-table th:nth-child(4) {
  width: 13%;
}

.sul-workbench-table th button {
  display: flex;
  align-items: center;
  gap: var(--space-7);
}

.sul-workbench-table tbody tr:hover,
.sul-workbench-table tr[data-selected="true"] {
  background: var(--accent);
}

.sul-workbench-item-name {
  display: flex;
  gap: var(--space-10);
  align-items: center;
  width: 100%;
  text-align: left;
  font-weight: 600;
  line-height: 1.7;
  border-radius: calc(var(--radius) * 3 / 8);
}

.sul-workbench-item-name > span:nth-child(2) {
  min-width: 0;
}

.sul-workbench-item-name > svg:last-child {
  margin-left: auto;
  color: var(--muted-foreground);
  flex-shrink: 0;
}

.sul-workbench-item-icon {
  display: grid;
  place-items: center;
  width: var(--space-30);
  height: var(--space-30);
  background: var(--accent);
  border: var(--theme-border-width) solid var(--border);
  border-radius: calc(var(--radius) * 6 / 8);
  color: var(--primary);
  flex-shrink: 0;
}

.sul-workbench-item-name small {
  display: block;
  color: var(--muted-foreground);
  font-size: var(--font-9);
  font-weight: 400;
  margin-top: var(--space-3);
}

.sul-workbench-status {
  display: inline-flex;
  align-items: center;
  gap: var(--space-5);
  border: var(--theme-border-width) solid var(--border);
  background: var(--muted);
  font-size: var(--font-10);
  border-radius: calc(var(--radius) * 5 / 8);
  padding: var(--space-4) var(--space-7);
  line-height: 1.5;
}

.sul-workbench-status.is-complete {
  color: var(--primary);
  background: var(--accent);
}

.sul-workbench-pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-12);
  border-top: var(--theme-border-width) solid var(--border);
  padding: var(--space-16) var(--space-26);
  color: var(--muted-foreground);
  font-size: var(--font-10);
}

.sul-workbench-pagination small {
  display: block;
  margin-top: var(--space-4);
  font-size: var(--font-9);
}

.sul-workbench-pagination nav {
  display: flex;
  align-items: center;
  gap: var(--space-12);
}

.sul-workbench-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-12);
  min-height: var(--space-330);
  padding: var(--space-38) var(--space-26);
  text-align: center;
}

.sul-workbench-empty > svg {
  color: var(--primary);
  width: var(--space-28);
  height: var(--space-28);
}

.sul-workbench-empty h3 {
  font-size: var(--font-17);
  font-weight: 600;
  line-height: 1.7;
  margin: var(--space-5) 0 0;
}

.sul-workbench-empty p {
  font-size: var(--font-12);
  line-height: 1.8;
  color: var(--muted-foreground);
}

.sul-workbench-skeleton {
  width: min(100%, var(--space-330));
}

.sul-workbench-skeleton i {
  display: block;
  height: var(--space-24);
  margin: var(--space-10) 0;
  border-radius: calc(var(--radius) * 4 / 8);
  background: var(--muted);
  animation: sul-workbench-pulse 1s ease-in-out infinite;
}

.sul-workbench-disclaimer {
  padding: var(--space-15) var(--space-26);
  margin: 0;
  border-top: var(--theme-border-width) solid var(--border);
  color: var(--muted-foreground);
  font-size: var(--font-10);
  line-height: 1.8;
}

.sul-workbench-sheet[data-slot="sheet-content"] {
  width: min(100%, var(--space-460));
  max-width: var(--space-460);
  overflow-y: auto;
  background: var(--card);
  color: var(--foreground);
}

.sul-workbench-sheet [data-slot="sheet-header"] {
  padding: var(--space-38) var(--space-26) var(--space-20);
  gap: var(--space-12);
}

.sul-workbench-sheet [data-slot="sheet-title"] {
  font-size: var(--font-23);
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.sul-workbench-sheet-body {
  padding: 0 var(--space-26);
}

.sul-workbench-sheet-body dl > div {
  padding: var(--space-20) 0;
  border-bottom: var(--theme-border-width) solid var(--border);
}

.sul-workbench-sheet-body dt {
  font-size: var(--font-11);
  color: var(--muted-foreground);
  margin-bottom: var(--space-8);
}

.sul-workbench-sheet-body dd,
.sul-workbench-sheet-body p {
  font-size: var(--font-13);
  line-height: 1.9;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}

.sul-workbench-sheet-body h3 {
  margin-top: var(--space-24);
  font-weight: 600;
}

.sul-workbench-sheet [data-slot="sheet-footer"] {
  padding: var(--space-26);
}

.sul-workbench-editor[data-slot="dialog-content"],
.sul-workbench-confirm[data-slot="dialog-content"] {
  max-height: calc(100dvh - var(--space-32));
  width: min(calc(100% - var(--space-32)), var(--space-480));
  max-width: var(--space-480);
  overflow-y: auto;
  background: var(--card);
  color: var(--foreground);
}

.sul-workbench-editor form fieldset {
  display: grid;
  gap: var(--space-14);
  min-width: 0;
  margin-bottom: var(--space-20);
}

.sul-workbench-editor textarea:not([data-slot]) {
  width: 100%;
  resize: vertical;
  border: var(--theme-border-width) solid var(--input);
  border-radius: var(--radius);
  background: var(--card);
  color: var(--foreground);
  padding: var(--space-10);
  font: inherit;
  font-size: var(--font-13);
}

.sul-workbench-field-pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-14);
}

.sul-workbench-save-error {
  padding: var(--space-12);
  margin-bottom: var(--space-16);
  border: var(--theme-border-width) solid var(--destructive);
  border-radius: var(--radius);
  color: var(--destructive);
  font-size: var(--font-12);
  line-height: 1.8;
}

.sul-workbench-permission {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  padding: var(--space-15) var(--space-26);
  background: var(--accent);
  font-size: var(--font-12);
  line-height: 1.8;
}

.sul-workbench-team-tabs {
  margin: var(--space-24) var(--space-26) 0;
}

.sul-workbench-settings-panel {
  padding: var(--space-24) var(--space-26);
  min-height: var(--space-310);
}

.sul-workbench-settings-panel h3 {
  font-size: var(--font-17);
  font-weight: 600;
  margin: 0 0 var(--space-8);
}

.sul-workbench-settings-panel .sul-workbench-field {
  max-width: var(--space-450);
  margin-top: var(--space-24);
}

.sul-workbench-switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-20);
  padding: var(--space-23) 0;
  border-bottom: var(--theme-border-width) solid var(--border);
  font-size: var(--font-13);
}

.sul-workbench-switch-row small {
  display: block;
  font-size: var(--font-11);
  color: var(--muted-foreground);
  margin-top: var(--space-7);
  line-height: 1.8;
}

.sul-workbench-member {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-12);
  padding: var(--space-22) 0;
  border-bottom: var(--theme-border-width) solid var(--border);
  font-size: var(--font-12);
}

.sul-workbench-member > :last-child {
  margin-left: auto;
}

.sul-workbench-member small {
  display: block;
  font-size: var(--font-10);
  color: var(--muted-foreground);
  margin-top: var(--space-5);
}

.sul-workbench-member-avatar {
  display: grid;
  place-items: center;
  width: var(--space-32);
  height: var(--space-32);
  border-radius: 50%;
  color: var(--primary);
  background: var(--accent);
}

.sul-workbench-settings-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-15);
  padding: var(--space-20) var(--space-26);
  border-top: var(--theme-border-width) solid var(--border);
  font-size: var(--font-11);
  color: var(--muted-foreground);
}

.sul-workbench-settings-footer > div {
  display: flex;
  gap: var(--space-8);
}

.sul-workbench-team > form > .sul-workbench-save-error {
  margin: 0 var(--space-26);
}

@container (max-width: 600px) {
  .sul-workbench-header {
    padding: var(--space-22) var(--space-18);
    align-items: flex-start;
    flex-direction: column;
  }

  .sul-workbench-stats {
    margin: var(--space-20) var(--space-18) 0;
  }

  .sul-workbench-stats > div {
    padding: var(--space-13);
  }

  .sul-workbench-filters {
    margin: 0 var(--space-18) var(--space-18);
  }

  .sul-workbench-search {
    flex-basis: 100%;
  }

  .sul-workbench-filters > label:not(.sul-workbench-search) {
    flex: 1;
  }

  .sul-workbench-table th:nth-child(4),
  .sul-workbench-table td:nth-child(4),
  .sul-workbench-table th:nth-child(5),
  .sul-workbench-table td:nth-child(5) {
    display: none;
  }

  .sul-workbench-table th:nth-child(2) {
    width: auto;
  }

  .sul-workbench-table th:nth-child(3) {
    width: var(--space-80);
  }

  .sul-workbench-table th,
  .sul-workbench-table td {
    padding: var(--space-14) var(--space-7);
  }

  .sul-workbench-item-icon {
    display: none;
  }

  .sul-workbench-pagination,
  .sul-workbench-bulk {
    padding: var(--space-16) var(--space-18);
  }

  .sul-workbench-state-tools summary,
  .sul-workbench-disclaimer {
    padding-left: var(--space-18);
    padding-right: var(--space-18);
  }

  .sul-workbench-state-tools > div {
    padding-left: var(--space-18);
    padding-right: var(--space-18);
  }

  .sul-workbench-state-tools select {
    margin: var(--space-8) 0 0;
    display: block;
  }

  .sul-workbench-settings-panel,
  .sul-workbench-settings-footer {
    padding: var(--space-22) var(--space-18);
  }

  .sul-workbench-team-tabs {
    margin-left: var(--space-18);
    margin-right: var(--space-18);
  }

  .sul-workbench-settings-footer > div {
    flex-wrap: wrap;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sul-workbench-skeleton i,
  .sul-workbench-workspace .animate-spin,
  .sul-workbench-editor .animate-spin {
    animation: none;
  }
}

.sul-workbench-workspace summary:focus-visible,
.sul-workbench-editor textarea:not([data-slot]):focus-visible,
.sul-workbench-workspace input[type="checkbox"]:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-3);
}

.sul-workbench-storage {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-14);
  padding: var(--space-15) var(--space-26);
  border-top: var(--theme-border-width) solid var(--border);
  background: var(--sidebar);
}

.sul-workbench-storage > div[role] {
  display: flex;
  align-items: flex-start;
  gap: var(--space-9);
  flex: 1 1 var(--space-220);
  font-size: var(--font-11);
  line-height: 1.8;
}

.sul-workbench-storage > div[role] > svg {
  margin-top: var(--space-3);
  flex-shrink: 0;
  color: var(--primary);
}

.sul-workbench-storage strong {
  display: block;
  font-weight: 550;
}

.sul-workbench-storage small {
  display: block;
  color: var(--muted-foreground);
  font-size: var(--font-10);
}

.sul-workbench-storage.has-problem {
  border-left: calc(var(--theme-border-width) * 3) solid var(--destructive);
}

.sul-workbench-reset[data-slot="dialog-content"] {
  width: min(calc(100% - var(--space-32)), var(--space-480));
  max-width: var(--space-480);
  max-height: calc(100dvh - var(--space-32));
  overflow-y: auto;
  background: var(--card);
  color: var(--foreground);
}

@container (max-width: 600px) {
  .sul-workbench-storage {
    padding: var(--space-16) var(--space-18);
  }
}

.sul-workbench-field {
  display: grid;
  gap: var(--space-10);
  min-width: 0;
}
.sul-workbench-field > label {
  font-size: var(--font-13);
  font-weight: 500;
  line-height: 1.7;
}
.sul-workbench-workspace button:not([role="checkbox"]):not([role="switch"]),
.sul-workbench-editor button:not([role="checkbox"]):not([role="switch"]),
.sul-workbench-sheet button,
.sul-workbench-reset button,
.sul-workbench-confirm button {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  height: auto;
  white-space: normal;
  padding-block: var(--space-10);
}
.sul-workbench-workspace button[data-size="icon"],
.sul-workbench-sheet [data-slot="sheet-close"] {
  min-width: var(--space-44);
}
.sul-workbench-editor [data-slot="dialog-close"] {
  min-width: var(--space-44);
  min-height: var(--space-44);
}
.sul-workbench-workspace input,
.sul-workbench-editor input {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}
.sul-workbench-header h2,
.sul-workbench-workspace p,
.sul-workbench-workspace small,
.sul-workbench-sheet dd {
  overflow-wrap: anywhere;
}
.sul-workbench-filters [data-slot="select-trigger"],
.sul-workbench-editor [data-slot="select-trigger"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}

.sul-workbench-team-tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: min(100%, var(--space-360));
  height: auto;
  padding: var(--space-4);
}
.sul-workbench-team-tabs [role="tab"] {
  min-width: 0;
  min-height: var(--space-44);
  white-space: nowrap;
  padding-inline: var(--space-8);
}
.sul-workbench-stats span {
  word-break: keep-all;
  overflow-wrap: anywhere;
  line-height: 1.8;
}
@keyframes sul-workbench-pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}

```

### project-manager.samples.json

설치 위치: @components/nfunction/example-workflows-0/project-manager.samples.json

```
{
  "owners": [
    "김지우",
    "서하린",
    "민유진"
  ],
  "initialItems": [
    {
      "id": 1,
      "name": "고객 대시보드",
      "owner": "김지우",
      "status": "진행 중",
      "email": "team1@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 2,
      "name": "브랜드 웹사이트",
      "owner": "서하린",
      "status": "검토 중",
      "email": "team2@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 3,
      "name": "모바일 앱",
      "owner": "민유진",
      "status": "완료",
      "email": "team3@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 4,
      "name": "디자인 시스템",
      "owner": "김지우",
      "status": "진행 중",
      "email": "team4@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 5,
      "name": "결제 페이지",
      "owner": "서하린",
      "status": "검토 중",
      "email": "team5@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 6,
      "name": "사용자 리서치",
      "owner": "민유진",
      "status": "완료",
      "email": "team6@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 7,
      "name": "팀 워크스페이스",
      "owner": "김지우",
      "status": "진행 중",
      "email": "team7@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 8,
      "name": "온보딩 개선",
      "owner": "서하린",
      "status": "검토 중",
      "email": "team8@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 9,
      "name": "데이터 리포트",
      "owner": "민유진",
      "status": "완료",
      "email": "team9@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 10,
      "name": "알림 센터",
      "owner": "김지우",
      "status": "진행 중",
      "email": "team10@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 11,
      "name": "도움말 페이지",
      "owner": "서하린",
      "status": "검토 중",
      "email": "team11@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 12,
      "name": "다국어 고객 경험과 접근성 개선을 위한 통합 프로젝트",
      "owner": "민유진",
      "status": "완료",
      "email": "team12@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 13,
      "name": "파트너 포털",
      "owner": "김지우",
      "status": "진행 중",
      "email": "team13@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 14,
      "name": "분기별 제품 로드맵",
      "owner": "서하린",
      "status": "검토 중",
      "email": "team14@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    }
  ]
}

```

### project-manager.schema.json

설치 위치: @components/nfunction/example-workflows-0/project-manager.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "project-manager",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "owners",
    "initialItems"
  ],
  "properties": {
    "owners": {
      "type": "array",
      "items": {
        "type": "string"
      }
    },
    "initialItems": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "owner",
          "status",
          "email",
          "note"
        ],
        "properties": {
          "id": {
            "type": "integer"
          },
          "name": {
            "type": "string"
          },
          "owner": {
            "type": "string"
          },
          "status": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "note": {
            "type": "string"
          }
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```
export type ProjectManagerProps = Omit<
  ProductWorkspaceProps,
  "customer" | "initialItems" | "owners" | "notify"
> &
  Partial<Pick<ProductWorkspaceProps, "initialItems" | "owners">>

export type Item = {
  id: number
  name: string
  owner: string
  status: string
  email: string
  note: string
}

export type WorkbenchOptions = {
  accountKey?: string
  resetKey?: string
  storageKey?: string | null
  readOnly?: boolean
  onNotice?: (message: string) => void
}

export type ProductWorkspaceProps = WorkbenchOptions & {
  customer: boolean
  initialItems: readonly Item[]
  owners: readonly string[]
  notify?: (message: string) => void
}

export type TeamSettings = {
  name: string
  email: string
  digest: boolean
  mentions: boolean
  role: string
}

export type TeamWorkspaceProps = WorkbenchOptions & {
  initialTeam: TeamSettings
  notify?: (message: string) => void
}

export type LocalDocument<T> = {
  value: T
  condition: Condition
  savedAt: string | null
  commit: (data: T) => boolean
  reset: () => boolean
}
```

## 설치 파일

- @components/nfunction/example-workflows-0/ProjectManagerExample.tsx
- @components/nfunction/example-workflows-0/workbench-shared.tsx
- @components/nfunction/example-workflows-0/WorkbenchField.tsx
- @components/nfunction/example-workflows-0/WorkbenchStorageBar.tsx
- @components/nfunction/example-workflows-0/workbench-document.ts
- @components/nfunction/example-workflows-0/workbench-select-value.ts
- @components/nfunction/example-workflows-0/workbench-example.css
- @components/nfunction/example-workflows-0/project-manager.samples.json
- @components/nfunction/example-workflows-0/project-manager.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-workflows-0.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-workflows-0-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-workflows-0-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-workflows-0-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
