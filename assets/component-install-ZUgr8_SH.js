import{o as e,r as t,t as n}from"./query-block-example-nphNvUzw.js";import{_ as r}from"./index-C2ePO8pR.js";import{n as i}from"./ui-installer-BXAIq8bW.js";import{t as a}from"./dashboard-samples-Dx_NtADA.js";var o=`"use client"
import {
  ProductWorkspace,
  type ProductWorkspaceProps,
} from "./workbench-shared"
import sampleData from "@/sample-data/previews/project-manager.samples.json"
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
`,s=`"use client"
import {
  ProductWorkspace,
  type ProductWorkspaceProps,
} from "./workbench-shared"
import sampleData from "@/sample-data/previews/customer-manager.samples.json"
export type CustomerManagerProps = Omit<
  ProductWorkspaceProps,
  "customer" | "initialItems" | "owners" | "notify"
> &
  Partial<Pick<ProductWorkspaceProps, "initialItems" | "owners">>
export default function CustomerManagerExample({
  accountKey = "demo",
  resetKey = "",
  storageKey,
  onNotice,
  ...props
}: CustomerManagerProps = {}) {
  const key =
    storageKey === null
      ? null
      : (storageKey ?? "fandf-workflows-customers-v1") +
        (accountKey === "demo" ? "" : ":" + accountKey)
  return (
    <ProductWorkspace
      key={JSON.stringify([accountKey, resetKey, key])}
      {...props}
      customer={true}
      initialItems={props.initialItems ?? sampleData.initialItems}
      owners={props.owners ?? sampleData.owners}
      storageKey={key}
      notify={onNotice}
    />
  )
}
`,c=`"use client"
import {
  TeamWorkspace,
  type TeamWorkspaceProps as TeamWorkspaceViewProps,
} from "./workbench-shared"
import sampleData from "@/sample-data/previews/team-workspace.samples.json"
export type TeamWorkspaceProps = Omit<
  TeamWorkspaceViewProps,
  "initialTeam" | "notify"
> &
  Partial<Pick<TeamWorkspaceViewProps, "initialTeam">>
export default function TeamWorkspaceExample({
  accountKey = "demo",
  resetKey = "",
  storageKey,
  onNotice,
  ...props
}: TeamWorkspaceProps = {}) {
  const key =
    storageKey === null
      ? null
      : (storageKey ?? "fandf-workflows-team-v1") +
        (accountKey === "demo" ? "" : ":" + accountKey)
  return (
    <TeamWorkspace
      key={JSON.stringify([accountKey, resetKey, key])}
      {...props}
      initialTeam={props.initialTeam ?? sampleData.initialTeam}
      storageKey={key}
      notify={onNotice}
    />
  )
}
`,l=`"use client"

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
      /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(row.email) &&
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
        \`\${item.name} \${item.email} \${item.owner}\`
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
    if (!draft.name.trim()) next.name = \`\${noun} 이름을 입력해 주세요.\`
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(draft.email))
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
        \`\${saved.name} \${editingId === null ? "추가" : "변경사항 저장"} 완료\`,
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
    announce(\`\${count}개 \${noun}의 상태를 \${bulkStatus}(으)로 변경했습니다.\`)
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
      aria-label={\`\${noun} 관리 화면\`}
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
                aria-label={\`\${noun} 검색\`}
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
                  <SelectItem value={encodeSelectValue("\\uC804\\uCCB4")}>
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
                  <SelectItem value={encodeSelectValue("\\uC804\\uCCB4")}>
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
                          aria-label={\`\${noun} 등록 순서 \${ascending ? "최신순으로" : "오래된 순으로"} 정렬\`}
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
                            aria-label={\`\${item.name} 선택\`}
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
                            className={\`sul-workbench-status \${item.status === statuses[2] ? "is-complete" : ""}\`}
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
                <nav aria-label={\`\${noun} 페이지\`}>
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
                label={\`\${noun} 이름\`}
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
    /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(team.email) &&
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
    if (!draft.name.trim() || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(draft.email)) {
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
                  !!error && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(draft.email)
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
                    <SelectItem value={encodeSelectValue("\\uD3B8\\uC9D1\\uC790")}>
                      편집자
                    </SelectItem>
                    <SelectItem value={encodeSelectValue("\\uBDF0\\uC5B4")}>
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
`,u=`"use client"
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
`,d=`import { useState } from "react"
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
    <div className={\`sul-workbench-storage \${problem ? "has-problem" : ""}\`}>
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
`,ee=`import { useState } from "react"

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
`,te=`/** Internal Radix Select values cannot be empty. Keep public state and callbacks raw. */
const prefix = "sul:"
export function encodeSelectValue(
  value: string | number | null | undefined,
): string {
  return prefix + String(value ?? "")
}
export function decodeSelectValue(value: string): string {
  return value.startsWith(prefix) ? value.slice(prefix.length) : value
}
`,ne=`.sul-workbench-workspace {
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
`,f=[`ProjectManager`,`CustomerManager`,`TeamWorkspace`];function re(t){let n=[o,s,c][t];if(!n)throw Error(`알 수 없는 업무 흐름 예제: `+t);let r=e(n,f[t]+`Example.tsx`);return[r[0],{path:`workbench-shared.tsx`,content:l},{path:`WorkbenchField.tsx`,content:u},{path:`WorkbenchStorageBar.tsx`,content:d},{path:`workbench-document.ts`,content:ee},{path:`workbench-select-value.ts`,content:te},{path:`workbench-example.css`,content:ne},...r.slice(1)]}function p(e){if(e<0||e>2)throw Error(`알 수 없는 업무 흐름 안내: `+e);return{components:[`button`,`input`,`textarea`,`checkbox`,`select`,`switch`,`dialog`,`sheet`,`tabs`,`field`],docs:[`dialog`,`sheet`,`tabs`,`select`],summary:f[e]+`Example.tsx와 공통 구현·입력 틀·저장 안내·저장 도우미·선택 값 변환·CSS·샘플 JSON·스키마 아홉 파일을 함께 저장하세요. 미리보기와 같은 브라우저 저장 예제입니다.`,source:`src/components/examples/`+f[e]+`Example.tsx`,integration:`기본 예제는 브라우저 저장소에만 저장하며 서버로 전송하지 않습니다. storageKey=null이면 브라우저 저장소를 읽거나 쓰지 않고 화면 메모리에서 실행합니다. 초기값은 최초 표시·초기화에 사용하며, 같은 계정의 이후 props 갱신을 서버 데이터와 동기화하는 제어 모드는 아닙니다. accountKey 또는 resetKey가 바뀌면 화면을 다시 구성하고 대기 중인 로컬 저장 타이머를 취소합니다. resetKey는 저장된 데이터를 지우지 않습니다. 실제 서버 저장은 workbench-document.ts의 읽기·저장 경계를 서비스 API와 연결하고, 비동기 대기·실패 처리와 서버의 권한 검증을 구현하세요. 화면의 상태·권한 재현 버튼은 로컬 예시이며 실제 인증을 대신하지 않습니다.`,props:[...e<2?[[`initialItems / owners`,`readonly Item[] / readonly string[]`,`안정적인 양의 정수 id와 이름·이메일·담당자·상태·설명을 전달합니다. owners에 없는 담당자는 저장할 수 없습니다. 빈 목록도 지원합니다.`]]:[[`initialTeam`,`TeamSettings`,`name·email·digest·mentions·role(편집자/뷰어)의 초기 설정을 전달합니다.`]],[`storageKey`,`string|null`,`기본 키는 예제별로 분리합니다. 문자열은 저장 키의 기본 이름, null은 메모리 전용입니다. 실제 사용자 데이터가 필요 없는 곳에서는 null을 사용하세요.`],[`accountKey / resetKey`,`string / string`,`계정별 저장 키와 화면 상태를 분리합니다. 보안 권한을 보장하는 기능은 아닙니다. resetKey는 화면 상태만 다시 읽습니다.`],[`readOnly`,`boolean`,`추가·편집·일괄 변경·초기화를 막고 진행 중인 로컬 저장을 취소합니다.`],[`onNotice`,`(message:string)=>void`,`성공과 초기화 안내를 호스트에서 표시할 때 사용합니다. 서버 저장 콜백은 아닙니다.`]].map(e=>e)}}var ie=`"use client"
import { WorkspaceLayoutView, type WorkspaceLayoutProps } from "./layout-shared"
import sampleData from "@/sample-data/previews/sidebar-layout.samples.json"
export { LayoutActionError } from "./layout-shared"
export type { WorkspaceLayoutProps } from "./layout-shared"
export default function SidebarLayoutExample(props: WorkspaceLayoutProps = {}) {
  return (
    <WorkspaceLayoutView
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
      sections={props.sections ?? sampleData.sections}
      mode="sidebar"
    />
  )
}
`,ae=`"use client"
import { WorkspaceLayoutView, type WorkspaceLayoutProps } from "./layout-shared"
import sampleData from "@/sample-data/previews/top-navigation-layout.samples.json"
export { LayoutActionError } from "./layout-shared"
export type { WorkspaceLayoutProps } from "./layout-shared"
export default function TopNavigationLayoutExample(
  props: WorkspaceLayoutProps = {},
) {
  return (
    <WorkspaceLayoutView
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
      sections={props.sections ?? sampleData.sections}
      mode="top"
    />
  )
}
`,oe=`"use client"
import { WorkspaceLayoutView, type WorkspaceLayoutProps } from "./layout-shared"
import sampleData from "@/sample-data/previews/dual-navigation-layout.samples.json"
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
`,se=`"use client"
import {
  MasterDetailLayoutView,
  type MasterDetailLayoutProps,
} from "./layout-shared"
import sampleData from "@/sample-data/previews/master-detail-layout.samples.json"
export { LayoutActionError } from "./layout-shared"
export type { MasterDetailLayoutProps } from "./layout-shared"
export default function MasterDetailLayoutExample(
  props: MasterDetailLayoutProps = {},
) {
  return (
    <MasterDetailLayoutView
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
      projects={props.projects ?? sampleData.projects}
    />
  )
}
`,ce=`"use client"
import { ProfileLayoutView, type ProfileLayoutProps } from "./layout-shared"
import sampleData from "@/sample-data/previews/centered-layout.samples.json"
export { LayoutActionError } from "./layout-shared"
export type { ProfileLayoutProps } from "./layout-shared"
export default function CenteredLayoutExample(props: ProfileLayoutProps = {}) {
  return (
    <ProfileLayoutView
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
      initialValues={props.initialValues ?? sampleData.profile}
      split={false}
    />
  )
}
`,le=`"use client"
import { ProfileLayoutView, type ProfileLayoutProps } from "./layout-shared"
import sampleData from "@/sample-data/previews/split-layout.samples.json"
export { LayoutActionError } from "./layout-shared"
export type { ProfileLayoutProps } from "./layout-shared"
export default function SplitLayoutExample(props: ProfileLayoutProps = {}) {
  return (
    <ProfileLayoutView
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
      initialValues={props.initialValues ?? sampleData.profile}
      split={true}
    />
  )
}
`,ue=`"use client"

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
    !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value.email.trim())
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
`,de=`"use client"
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
`,fe=`.sul-canvas-example {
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
`,m=[`SidebarLayout`,`TopNavigationLayout`,`DualNavigationLayout`,`MasterDetailLayout`,`CenteredLayout`,`SplitLayout`];function pe(t){let n=[ie,ae,oe,se,ce,le][t];if(!n)throw Error(`알 수 없는 레이아웃 예제: `+t);let r=e(n,m[t]+`Example.tsx`);return[r[0],{path:`layout-shared.tsx`,content:ue},{path:`LayoutExampleFrame.tsx`,content:de},{path:`layout-example.css`,content:fe},...r.slice(1)]}function h(e){if(e<0||e>5)throw Error(`알 수 없는 레이아웃 안내: `+e);return{components:[`button`,`input`,`label`,`sheet`,`tabs`,`form-feedback`],docs:[`sheet`,`tabs`,`input`],summary:m[e]+`Example.tsx와 layout-shared.tsx, LayoutExampleFrame.tsx, layout-example.css, 선택별 샘플 JSON·스키마 여섯 파일을 함께 저장하세요.`,source:`src/components/examples/`+m[e]+`Example.tsx`,integration:e<3?`sections에 안정적인 id·label·description·subsections·cards를 전달하세요. value/onValueChange로 선택을 제어하거나 내부 상태를 사용합니다. onNavigate는 섹션과 보조 메뉴 이동을 알립니다. 600px 이하 컨테이너에서 Sheet 메뉴를 사용하며 키보드 초점 이동·닫기를 지원합니다. 카드의 groupId는 보조 메뉴 필터에 사용합니다.`:e===3?`projects에 id·name·team·dueDate·description·tasks·activity를 전달하세요. selectedId/onSelectedIdChange로 선택을 제어할 수 있습니다. 검색은 이름과 팀을 포함하며, id 기준으로 재정렬 후 선택을 유지합니다. 선택 항목이 삭제되면 빈 상세를 표시합니다. 작은 화면에서는 목록과 상세를 번갈아 표시하고 선택·복귀 시 초점을 옮깁니다.`:`initialValues의 이름·이메일을 초안으로 편집하고 onSubmit(values,{signal}) 성공 후 onValueChange를 알립니다. 저장 실패 시 초안을 유지하고 재시도합니다. 같은 계정의 외부 갱신은 편집 초안을 덮어쓰지 않으며 변경 취소는 최신 값을 사용합니다. 기본 예제는 입력만 확인하고 서버 전송·계정 생성을 하지 않습니다. 실제 저장과 권한 검증은 호스트가 처리하세요.`,props:[...e<3?[[`sections / workspaceName`,`readonly LayoutSection[] / string`,`메뉴와 카드, 워크스페이스 이름을 교체합니다. 빈 목록은 빈 상태입니다.`],[`value / onValueChange / onNavigate`,`string / 함수 / 함수`,`제어형 선택은 콜백에서 호스트 값을 반영하세요. 보조 이동은 (sectionId,subsectionId)입니다.`]]:e===3?[[`projects / selectedId / onSelectedIdChange`,`readonly LayoutProject[] / string|null / 함수`,`안정적인 id의 프로젝트 목록과 선택 값을 전달합니다.`]]:[[`initialValues / onValueChange`,`LayoutProfile / 함수`,`이름 1~60자와 올바른 이메일(최대 254자)을 전달하고 저장 결과를 반영합니다.`],[`onSubmit / LayoutActionError`,`(values,{signal})=>Promise<void>|void / Error`,`실제 요청에 signal을 연결하세요. 공개 가능한 오류만 LayoutActionError로 전달합니다.`]],[`accountKey / resetKey / disabled`,`string / string / boolean`,`계정·키 변경은 초안·메뉴·선택을 초기화하고 이전 요청을 취소합니다. 제어 값은 호스트가 교체하세요. disabled는 변경과 새 요청을 막습니다.`]].map(e=>e)}}var me=`"use client"
import { UploadView, type UploadProps } from "./upload-shared"
import sampleData from "@/sample-data/previews/single-file-upload.samples.json"
export { UploadActionError } from "./upload-shared"
export type { UploadProps } from "./upload-shared"
export default function SingleFileUploadExample(props: UploadProps = {}) {
  return (
    <UploadView
      {...props}
      title="첫 번째 자료를 더하세요."
      description={sampleData.description}
      multiple={false}
      imagesOnly={false}
      showErrorExamples={false}
    />
  )
}
`,he=`"use client"
import { UploadView, type UploadProps } from "./upload-shared"
import sampleData from "@/sample-data/previews/multiple-file-upload.samples.json"
export { UploadActionError } from "./upload-shared"
export type { UploadProps } from "./upload-shared"
export default function MultipleFileUploadExample(props: UploadProps = {}) {
  return (
    <UploadView
      {...props}
      title="여러 자료를 한곳에."
      description={sampleData.description}
      multiple={true}
      imagesOnly={false}
      showErrorExamples={false}
    />
  )
}
`,ge=`"use client"
import { UploadView, type UploadProps } from "./upload-shared"
import sampleData from "@/sample-data/previews/image-preview-upload.samples.json"
export { UploadActionError } from "./upload-shared"
export type { UploadProps } from "./upload-shared"
export default function ImagePreviewUploadExample(props: UploadProps = {}) {
  return (
    <UploadView
      {...props}
      title="이미지의 첫인상을 확인하세요."
      description={sampleData.description}
      multiple={true}
      imagesOnly={true}
      showErrorExamples={false}
    />
  )
}
`,_e=`"use client"
import { UploadView, type UploadProps } from "./upload-shared"
import sampleData from "@/sample-data/previews/upload-errors.samples.json"
export { UploadActionError } from "./upload-shared"
export type { UploadProps } from "./upload-shared"
export default function UploadErrorsExample(props: UploadProps = {}) {
  return (
    <UploadView
      {...props}
      title="문제가 생겨도 다음 행동은 분명하게."
      description={sampleData.description}
      multiple={false}
      imagesOnly={false}
      showErrorExamples={true}
    />
  )
}
`,ve=`"use client"

import { FormFeedback } from "@/components/ui/form-feedback"
import { useCallback, useEffect, useId, useRef, useState } from "react"
import { UploadCloud, FileText, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { UploadExampleFrame } from "./UploadExampleFrame"

export type UploadRequestContext = { signal: AbortSignal }
/** 사용자에게 공개해도 되는 오류만 이 타입으로 전달하세요. */
export class UploadActionError extends Error {}

/** 중복 실행을 막고 취소·화면 해제 후 도착한 결과를 무시합니다. */
export function useUploadRequest(disabled = false, resourceKey = "") {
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
    task: (context: UploadRequestContext) => Promise<void> | void,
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
        failure instanceof UploadActionError
          ? failure.message
          : "처리하지 못했습니다. 잠시 후 다시 시도해 주세요.",
      )
      setStatus("error")
    }
  }
  return { status, error, busy: status === "loading", run, cancel }
}

export type UploadProps = {
  onUpload?: (
    files: readonly File[],
    context: UploadRequestContext,
  ) => Promise<void> | void
  onFilesChange?: (files: readonly File[]) => void
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}
export const uploadMaxSize = 5 * 1024 * 1024
const allowed: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  pdf: "application/pdf",
  txt: "text/plain",
}
export function validateUploadFile(
  file: Pick<File, "name" | "size" | "type">,
  imagesOnly = false,
): string | undefined {
  if (!file.name.trim()) return "이름이 없는 파일은 추가할 수 없습니다."
  if (!Number.isFinite(file.size) || file.size <= 0)
    return file.name + ": 비어 있거나 잘못된 파일은 추가할 수 없습니다."
  if (file.size > uploadMaxSize)
    return file.name + ": 파일당 5MB 이하로 선택해 주세요."
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "",
    mime = Object.hasOwn(allowed, extension) ? allowed[extension] : undefined
  if (
    !mime ||
    (imagesOnly && !mime.startsWith("image/")) ||
    (file.type && file.type !== mime)
  )
    return file.name + ": 지원하지 않는 파일 형식입니다."
}
export function uploadSizeText(size: number) {
  return size >= 1024 * 1024
    ? (size / (1024 * 1024)).toFixed(1) + " MB"
    : size === 0
      ? "0 KB"
      : Math.max(1, Math.round(size / 1024)) + " KB"
}
export function sameUploadFile(
  a: Pick<File, "name" | "size" | "lastModified">,
  b: Pick<File, "name" | "size" | "lastModified">,
) {
  return (
    a.name === b.name && a.size === b.size && a.lastModified === b.lastModified
  )
}
export async function readUploadPreview(file: File, signal: AbortSignal) {
  const url = URL.createObjectURL(file)
  try {
    await new Promise<void>((resolve, reject) => {
      const image = new Image()
      const cleanup = () => {
        image.onload = null
        image.onerror = null
        signal.removeEventListener("abort", abort)
      }
      const abort = () => {
        cleanup()
        image.src = ""
        reject(new Error("취소"))
      }
      image.onload = () => {
        cleanup()
        resolve()
      }
      image.onerror = () => {
        cleanup()
        reject(new Error("이미지를 읽지 못했습니다."))
      }
      if (signal.aborted) {
        abort()
        return
      }
      signal.addEventListener("abort", abort, { once: true })
      image.src = url
    })
    if (signal.aborted) throw new Error("취소")
    return url
  } catch (error) {
    URL.revokeObjectURL(url)
    throw error
  }
}
type UploadEntry = { id: number; file: File; preview?: string }
export function UploadView({
  onUpload,
  onFilesChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
  title,
  description,
  multiple = false,
  imagesOnly = false,
  showErrorExamples = false,
}: UploadProps & {
  title: string
  description: string
  multiple?: boolean
  imagesOnly?: boolean
  showErrorExamples?: boolean
}) {
  const id = useId(),
    input = useRef<HTMLInputElement>(null),
    select = useRef<HTMLButtonElement>(null),
    entriesRef = useRef<UploadEntry[]>([]),
    reader = useRef<AbortController | null>(null),
    sequence = useRef(0),
    mounted = useRef(false)
  const [entries, setEntries] = useState<UploadEntry[]>([]),
    [errors, setErrors] = useState<string[]>([]),
    [reading, setReading] = useState(false),
    [dragging, setDragging] = useState(false),
    scope = JSON.stringify([accountKey, resetKey]),
    previousScope = useRef(scope),
    request = useUploadRequest(disabled, scope),
    maximum = multiple ? 5 : 1,
    locked = disabled || reading || request.busy
  function release(list: UploadEntry[]) {
    for (const entry of list)
      if (entry.preview) URL.revokeObjectURL(entry.preview)
  }
  function replace(next: UploadEntry[], notify = true) {
    const kept = new Set(next.map((entry) => entry.id))
    release(entriesRef.current.filter((entry) => !kept.has(entry.id)))
    entriesRef.current = next
    setEntries(next)
    if (notify) onFilesChange?.(next.map((entry) => entry.file))
  }
  function cancelRead() {
    reader.current?.abort()
    reader.current = null
    setReading(false)
    setDragging(false)
  }
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      reader.current?.abort()
      reader.current = null
      release(entriesRef.current)
      entriesRef.current = []
    }
  }, [])
  useEffect(() => {
    if (previousScope.current !== scope) {
      previousScope.current = scope
      cancelRead()
      replace([], false)
      setErrors([])
    }
  }, [scope])
  useEffect(() => {
    if (disabled) cancelRead()
  }, [disabled])
  async function add(incoming: File[]) {
    if (disabled || reader.current || request.busy || !incoming.length) return
    request.cancel()
    const controller = new AbortController()
    reader.current = controller
    setReading(true)
    setDragging(false)
    const previous = [...entriesRef.current],
      accepted = [...previous],
      created: UploadEntry[] = [],
      rejected: string[] = []
    try {
      for (const file of incoming) {
        if (controller.signal.aborted) break
        const problem = validateUploadFile(file, imagesOnly)
        if (problem) {
          rejected.push(problem)
          continue
        }
        if (accepted.some((entry) => sameUploadFile(entry.file, file))) {
          rejected.push(file.name + ": 이미 추가한 파일입니다.")
          continue
        }
        if (accepted.length >= maximum) {
          rejected.push(
            "최대 " +
              maximum +
              "개까지 추가할 수 있습니다. 기존 파일을 삭제한 뒤 다시 선택하세요.",
          )
          break
        }
        try {
          const preview = imagesOnly
            ? await readUploadPreview(file, controller.signal)
            : undefined
          const entry = { id: ++sequence.current, file, preview }
          created.push(entry)
          accepted.push(entry)
        } catch {
          if (!controller.signal.aborted)
            rejected.push(
              file.name +
                ": 이미지 미리보기를 읽지 못했습니다. 다른 이미지로 다시 선택해 주세요.",
            )
        }
      }
      if (
        controller.signal.aborted ||
        !mounted.current ||
        reader.current !== controller
      ) {
        release(created)
        return
      }
      replace(accepted)
      setErrors(rejected)
    } finally {
      if (reader.current === controller) {
        reader.current = null
        if (mounted.current) setReading(false)
      }
    }
  }
  function remove(id: number) {
    if (locked) return
    request.cancel()
    replace(entriesRef.current.filter((entry) => entry.id !== id))
    setErrors([])
    select.current?.focus()
  }
  function clear() {
    if (locked) return
    request.cancel()
    replace([])
    setErrors([])
    select.current?.focus()
  }
  function upload() {
    if (locked || !entriesRef.current.length || !onUpload) return
    const files = entriesRef.current.map((entry) => entry.file)
    void request.run((context) => onUpload(files, context))
  }
  const accept = imagesOnly
    ? ".png,.jpg,.jpeg,.webp"
    : ".png,.jpg,.jpeg,.webp,.pdf,.txt"
  return (
    <UploadExampleFrame
      title={title}
      description={description}
    >
      <div
        className="sul-upload-dropzone"
        data-dragging={dragging}
        aria-busy={reading}
        onDragOver={(event) => {
          event.preventDefault()
          if (!locked) setDragging(true)
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node))
            setDragging(false)
        }}
        onDrop={(event) => {
          event.preventDefault()
          void add(Array.from(event.dataTransfer.files))
        }}
      >
        <UploadCloud aria-hidden="true" />
        <strong>
          {reading
            ? "파일을 읽고 있어요…"
            : dragging
              ? "여기에 놓아 주세요."
              : "파일을 끌어다 놓으세요."}
        </strong>
        <p id={id + "-rules"}>
          {imagesOnly ? "PNG, JPG, WEBP" : "PNG, JPG, WEBP, PDF, TXT"} · 파일당
          최대 5MB · 최대 {maximum}개
        </p>
        <Button
          ref={select}
          type="button"
          variant="outline"
          disabled={locked}
          onClick={() => input.current?.click()}
        >
          파일 선택
        </Button>
        <Input
          ref={input}
          hidden
          type="file"
          tabIndex={-1}
          aria-label="첨부 파일 선택"
          aria-describedby={id + "-rules"}
          accept={accept}
          multiple={multiple}
          disabled={locked}
          onChange={(event) => {
            void add(Array.from(event.target.files ?? []))
            event.target.value = ""
          }}
        />
      </div>
      {showErrorExamples && (
        <div className="sul-upload-tools">
          <Button
            type="button"
            variant="outline"
            disabled={locked}
            onClick={() =>
              setErrors([
                validateUploadFile({
                  name: "large-report.pdf",
                  size: uploadMaxSize + 1,
                  type: "application/pdf",
                })!,
              ])
            }
          >
            용량 오류 보기
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={locked}
            onClick={() =>
              setErrors([
                validateUploadFile({
                  name: "unsupported.exe",
                  size: 1024,
                  type: "application/octet-stream",
                })!,
              ])
            }
          >
            형식 오류 보기
          </Button>
        </div>
      )}
      {errors.length > 0 && (
        <FormFeedback
          tone="error"
          title="파일을 확인해 주세요."
          onDismiss={() => setErrors([])}
        >
          {errors.map((error, index) => (
            <p key={index}>{error}</p>
          ))}
        </FormFeedback>
      )}
      {entries.length ? (
        <ul className="sul-upload-list">
          {entries.map((entry) => (
            <li key={entry.id}>
              {entry.preview ? (
                <img
                  src={entry.preview}
                  alt={entry.file.name + " 미리보기"}
                />
              ) : (
                <FileText aria-hidden="true" />
              )}
              <div>
                <strong title={entry.file.name}>{entry.file.name}</strong>
                <small>{uploadSizeText(entry.file.size)} · 로컬에 추가됨</small>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={locked}
                aria-label={entry.file.name + " 삭제"}
                onClick={() => remove(entry.id)}
              >
                <X aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="sul-upload-quiet">아직 추가한 파일이 없어요.</p>
      )}
      <div className="sul-upload-tools">
        <p
          role="status"
          className="sul-upload-quiet"
        >
          {entries.length} / {maximum}개 ·{" "}
          {uploadSizeText(
            entries.reduce((sum, entry) => sum + entry.file.size, 0),
          )}
        </p>
        <Button
          type="button"
          variant="ghost"
          disabled={locked || !entries.length}
          onClick={clear}
        >
          모두 삭제
        </Button>
      </div>
      {reading && (
        <p
          role="status"
          className="sul-upload-quiet"
        >
          이미지 미리보기를 준비하고 있습니다.
        </p>
      )}
      {request.error && (
        <FormFeedback
          tone="error"
          title="파일을 전송하지 못했습니다."
          onRetry={upload}
          busy={disabled}
        >
          {request.error}
        </FormFeedback>
      )}
      {onUpload ? (
        <div className="sul-upload-tools">
          <Button
            type="button"
            disabled={locked || !entries.length || request.status === "success"}
            onClick={upload}
          >
            {request.busy ? "전송 중…" : "파일 전송"}
          </Button>
          {request.busy && (
            <Button
              type="button"
              variant="outline"
              onClick={request.cancel}
            >
              전송 취소
            </Button>
          )}
        </div>
      ) : (
        <p className="sul-upload-quiet">서버 전송은 연결하지 않았습니다.</p>
      )}
      {request.status === "success" && (
        <p role="status">파일 전송을 완료했습니다.</p>
      )}
    </UploadExampleFrame>
  )
}
`,ye=`"use client"
import { useId, type ReactNode } from "react"
import { UploadCloud } from "lucide-react"
import "./upload-example.css"
export function UploadExampleFrame({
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
      className="sul-upload-example"
      aria-labelledby={id}
    >
      <header className="sul-upload-heading">
        <UploadCloud aria-hidden="true" />
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="sul-upload-content">{children}</div>
      <p className="sul-upload-note">
        선택 파일은 브라우저 메모리에서 관리합니다. 전송은 서비스 처리 함수를
        연결한 경우에만 실행합니다.
      </p>
    </section>
  )
}
`,be=`.sul-upload-example {
  width: min(100%, var(--space-680));
  min-width: 0;
  margin: 0 auto;
  padding: var(--space-28);
  color: var(--foreground);
  background: var(--card);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-upload-heading {
  margin-bottom: var(--space-24);
}
.sul-upload-heading > svg {
  width: var(--space-40);
  height: var(--space-40);
  padding: var(--space-10);
  margin-bottom: var(--space-18);
  background: var(--muted);
  border-radius: var(--radius);
}
.sul-upload-heading h3 {
  margin: 0 0 var(--space-10);
  font-size: var(--font-23);
  font-weight: 600;
  line-height: 1.6;
  word-break: keep-all;
  overflow-wrap: anywhere;
}
.sul-upload-heading p,
.sul-upload-note,
.sul-upload-quiet {
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.sul-upload-content {
  display: grid;
  gap: var(--space-20);
  min-width: 0;
}
.sul-upload-dropzone {
  display: grid;
  justify-items: center;
  gap: var(--space-14);
  border: var(--theme-border-width) dashed var(--border);
  border-radius: var(--radius);
  padding: var(--space-28) var(--space-16);
  text-align: center;
  min-width: 0;
}
.sul-upload-dropzone[data-dragging="true"] {
  border-color: var(--primary);
  background: var(--accent);
}
.sul-upload-dropzone > svg {
  width: var(--space-30);
  height: var(--space-30);
  color: var(--muted-foreground);
}
.sul-upload-dropzone p {
  line-height: 1.8;
  color: var(--muted-foreground);
  font-size: var(--font-13);
}
.sul-upload-example button {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  height: auto;
  white-space: normal;
  padding-block: var(--space-10);
}
.sul-upload-example button[data-size="icon"] {
  min-width: var(--space-44);
}
.sul-upload-list {
  display: grid;
  gap: var(--space-12);
  min-width: 0;
}
.sul-upload-list li {
  display: flex;
  align-items: center;
  gap: var(--space-12);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
  padding: var(--space-12);
  min-width: 0;
}
.sul-upload-list li > svg {
  flex-shrink: 0;
  width: var(--space-24);
  height: var(--space-24);
  color: var(--muted-foreground);
}
.sul-upload-list li > img {
  width: var(--space-48);
  height: var(--space-48);
  object-fit: cover;
  flex-shrink: 0;
  border-radius: calc(var(--radius) * 6 / 8);
}
.sul-upload-list li > div {
  min-width: 0;
  flex: 1;
}
.sul-upload-list strong {
  display: block;
  font-size: var(--font-14);
  line-height: 1.7;
  overflow-wrap: anywhere;
}
.sul-upload-list small {
  display: block;
  color: var(--muted-foreground);
  line-height: 1.8;
}
.sul-upload-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-12);
  min-width: 0;
}
.sul-upload-note {
  margin-top: var(--space-24);
  padding-top: var(--space-18);
  border-top: var(--theme-border-width) solid var(--border);
}

.sul-upload-list strong {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
`,g=[`SingleFileUpload`,`MultipleFileUpload`,`ImagePreviewUpload`,`UploadErrors`];function xe(t){let n=[me,he,ge,_e][t];if(!n)throw Error(`알 수 없는 파일 업로드 예제: `+t);let r=e(n,g[t]+`Example.tsx`);return[r[0],{path:`upload-shared.tsx`,content:ve},{path:`UploadExampleFrame.tsx`,content:ye},{path:`upload-example.css`,content:be},...r.slice(1)]}function _(e){if(e<0||e>3)throw Error(`알 수 없는 파일 업로드 안내: `+e);return{components:[`button`,`input`,`form-feedback`],docs:[`input`,`button`],summary:g[e]+`Example.tsx와 upload-shared.tsx, UploadExampleFrame.tsx, upload-example.css, 선택별 샘플 JSON·스키마 여섯 파일을 함께 저장하세요.`,source:`src/components/examples/`+g[e]+`Example.tsx`,integration:`파일은 브라우저 메모리에서 관리하며 onUpload가 없으면 서버 전송 버튼을 표시하지 않습니다. 파일당 5MB 이하, 빈 파일·확장자와 MIME 불일치·중복·허용 개수를 검사합니다. 이미지 예제는 실제 읽기 성공 후에만 목록에 추가하고 제거·초기화·화면 해제 시 Object URL을 해제합니다. onUpload(files,{signal})가 성공해야 전송 완료를 표시합니다. 취소·계정 변경·비활성화는 진행 요청을 취소하고 늦은 응답을 무시합니다. 서버에서도 파일의 실제 내용·크기·권한·중복 처리를 검증하고 signal을 실제 요청에 연결하세요.`,props:[[`onUpload`,`(readonly File[], {signal})=>Promise<void>|void`,`명시적인 파일 전송 버튼에 연결합니다. 실패하면 파일을 보존하고 재시도합니다. 취소는 서버 처리 취소를 보장하지 않으므로 서버의 중복 방지도 필요합니다.`],[`onFilesChange`,`(readonly File[])=>void`,`선택·삭제 후 로컬 파일 목록 변경을 알립니다. 외부 value로 제어하는 목록은 아닙니다. 계정 초기화·해제 시에는 알리지 않습니다.`],[`accountKey / resetKey / disabled`,`string / string / boolean`,`계정·키 변경은 목록과 미리보기를 비우고 이전 요청을 취소합니다. 비활성화는 파일 읽기와 전송을 취소하고 기존 목록을 유지합니다.`],[`UploadActionError`,`Error`,`사용자에게 공개 가능한 오류만 이 타입으로 전달합니다. 일반 예외 내용은 공개하지 않습니다.`]]}}var Se=`"use client"
import {
  SingleAccordionView,
  type SingleAccordionProps,
} from "./accordion-shared"
import sampleData from "@/sample-data/previews/single-accordion.samples.json"
export type { SingleAccordionProps } from "./accordion-shared"
export default function SingleAccordionExample(
  props: SingleAccordionProps = {},
) {
  const items = props.items ?? sampleData.items
  return (
    <SingleAccordionView
      {...props}
      items={items}
      title="필요한 답부터 하나씩."
      description="하나를 열면 이전 항목이 닫히고, 다시 누르면 접힙니다."
    />
  )
}
`,Ce=`"use client"
import {
  MultipleAccordionView,
  type MultipleAccordionProps,
} from "./accordion-shared"
import sampleData from "@/sample-data/previews/multiple-accordion.samples.json"
export type { MultipleAccordionProps } from "./accordion-shared"
export default function MultipleAccordionExample(
  props: MultipleAccordionProps = {},
) {
  const items = props.items ?? sampleData.items
  return (
    <MultipleAccordionView
      {...props}
      items={items}
      title="여러 답을 나란히 확인."
      description="각 항목을 독립적으로 열어 답을 비교하세요."
    />
  )
}
`,we=`"use client"
import {
  SingleAccordionView,
  type AccordionFaqItem,
  type SingleAccordionProps,
} from "./accordion-shared"
import sampleData from "@/sample-data/previews/default-open-accordion.samples.json"
export type { SingleAccordionProps } from "./accordion-shared"
export default function DefaultOpenAccordionExample(
  props: SingleAccordionProps = {},
) {
  const items: readonly AccordionFaqItem[] = props.items ?? sampleData.items
  return (
    <SingleAccordionView
      {...props}
      items={items}
      defaultValue={
        props.defaultValue ?? items.find((item) => !item.disabled)?.id ?? ""
      }
      title="첫 번째 답을 미리 펼쳐 두세요."
      description="처음 펼친 답부터 읽고 다른 질문으로 이동해 보세요."
    />
  )
}
`,Te=`"use client"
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
import sampleData from "@/sample-data/previews/settings-accordion.samples.json"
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
`,Ee=`"use client"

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
`,De=`"use client"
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
`,Oe=`.sul-accordion-example {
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
`,v=[`SingleAccordion`,`MultipleAccordion`,`DefaultOpenAccordion`,`SettingsAccordion`];function ke(t){let n=[Se,Ce,we,Te][t];if(!n)throw Error(`알 수 없는 접이식 목록 예제: `+t);let r=e(n,v[t]+`Example.tsx`);return[r[0],{path:`accordion-shared.tsx`,content:Ee},{path:`AccordionExampleFrame.tsx`,content:De},{path:`accordion-example.css`,content:Oe},...r.slice(1)]}function y(e){if(e<0||e>3)throw Error(`알 수 없는 접이식 목록 안내: `+e);let t=[[`accountKey / resetKey / disabled`,`string / string / boolean`,`계정·초기화 키 변경은 내부 상태와 이전 저장 요청을 초기화합니다. 제어 값은 호스트가 새 계정 값으로 교체하세요. disabled는 새 동작을 막습니다.`]];return{components:e===3?[`accordion`,`button`,`input`,`label`,`switch`,`form-feedback`]:[`accordion`,`form-feedback`],docs:e===3?[`accordion`,`input`,`switch`]:[`accordion`],summary:v[e]+`Example.tsx와 accordion-shared.tsx, AccordionExampleFrame.tsx, accordion-example.css, 선택별 샘플 JSON·스키마 여섯 파일을 함께 저장하세요.`,source:`src/components/examples/`+v[e]+`Example.tsx`,integration:e===3?`설정 초안은 그룹을 접어도 유지됩니다. onSave(settings,{signal})가 성공한 뒤 onValueChange를 반영합니다. 실패 시 초안과 안전한 오류를 유지하고 재시도합니다. 빈 이름은 그룹을 열고 입력으로 초점을 옮깁니다. 변경 취소는 최신 호스트 값으로 되돌립니다. 같은 계정의 외부 갱신은 편집 중인 초안을 덮어쓰지 않습니다. 실제 권한과 저장은 서비스에서 검증하세요.`:`항목은 안정적인 id·question·answer를 전달하세요. 빈 id·중복 id·빈 질문은 제외하며 disabled 항목은 열리지 않습니다. 배열 재정렬은 id 기준으로 선택을 유지하고 삭제된 항목은 열린 개수에 포함하지 않습니다. 제목은 Radix Accordion의 키보드 이동과 aria-expanded·연결된 내용 영역을 사용합니다. defaultValue는 최초 상태이며 value를 전달하면 호스트가 변경 콜백을 반영해야 합니다.`,props:e===3?[[`value / onValueChange`,`AccordionSettings / 함수`,`workspaceName(공백 제거 후 1~36자), email·report(boolean)를 전달합니다.`],[`onSave / AccordionActionError`,`(settings,{signal})=>Promise<void>|void / Error`,`signal을 실제 요청에 연결하세요. 공개 가능한 메시지만 AccordionActionError로 전달합니다.`],[`openGroups / onOpenGroupsChange`,`readonly string[] / 함수`,`notifications와 workspace 그룹의 열림을 선택적으로 제어합니다. 검증 실패 시 workspace를 여는 콜백을 반영하세요.`],...t]:[[`items`,`readonly AccordionFaqItem[]`,`안정적인 id·question·answer와 선택적 disabled를 전달합니다. 빈 배열은 빈 상태입니다.`],[`value / defaultValue / onValueChange`,e===1?`readonly string[] / readonly string[] / 함수`:`string / string / 함수`,e===2?`defaultValue 생략 시 첫 활성 항목을 펼칩니다. value가 있으면 제어 모드입니다.`:`value를 생략하면 내부에서 관리합니다. defaultValue는 최초 선택이며 제어 모드에서는 변경 콜백을 반영하세요.`],...t]}}var Ae=`"use client"
import { useRef, useState } from "react"
import { Archive, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { HelpExampleFrame } from "./HelpExampleFrame"
import {
  HelpResult,
  useHelpRequest,
  useHelpScopeReset,
  type HelpRequestContext,
} from "./help-shared"
import sampleData from "@/sample-data/previews/context-tooltip.samples.json"
export { HelpActionError } from "./help-shared"
export type TooltipLabels = {
  favorite: string
  archive: string
  saveHint: string
  removeHint: string
  archiveHint: string
}
export type ContextTooltipProps = {
  labels?: TooltipLabels
  favorite?: boolean
  onFavoriteChange?: (value: boolean) => void
  archived?: boolean
  onArchivedChange?: (value: boolean) => void
  onToggleFavorite?: (
    next: boolean,
    context: HelpRequestContext,
  ) => Promise<void> | void
  onArchive?: (context: HelpRequestContext) => Promise<void> | void
  onRestore?: (context: HelpRequestContext) => Promise<void> | void
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}
export default function ContextTooltipExample({
  labels = sampleData.labels,
  favorite,
  onFavoriteChange,
  archived,
  onArchivedChange,
  onToggleFavorite,
  onArchive,
  onRestore,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: ContextTooltipProps = {}) {
  const [localFavorite, setLocalFavorite] = useState(false),
    [localArchived, setLocalArchived] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const saved = favorite ?? localFavorite,
    stored = archived ?? localArchived
  const scope = JSON.stringify([accountKey, resetKey]),
    request = useHelpRequest(disabled, scope)
  const last = useRef<{
    kind: "favorite" | "archive" | "restore"
    next?: boolean
  }>({ kind: "favorite" })
  useHelpScopeReset(scope, () => {
    setLocalFavorite(false)
    setLocalArchived(false)
    setHelpOpen(false)
  })
  function act(kind: "favorite" | "archive" | "restore", next = !saved) {
    if (
      (kind === "archive" && stored) ||
      (kind === "restore" && onArchive && !onRestore)
    )
      return
    last.current = { kind, next }
    void request.run(
      (context) =>
        kind === "favorite"
          ? onToggleFavorite?.(next, context)
          : kind === "archive"
            ? onArchive?.(context)
            : onRestore?.(context),
      () => {
        if (kind === "favorite") {
          if (favorite === undefined) setLocalFavorite(next)
          onFavoriteChange?.(next)
        } else {
          const value = kind === "archive"
          if (archived === undefined) setLocalArchived(value)
          onArchivedChange?.(value)
        }
      },
    )
  }
  return (
    <HelpExampleFrame
      title="짧은 설명이 필요한 순간."
      description="아이콘에 마우스를 올리거나 Tab으로 초점을 이동해 보세요."
    >
      <TooltipProvider delayDuration={200}>
        <div className="sul-help-tools">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="icon"
                variant="outline"
                aria-label={labels.favorite}
                aria-pressed={saved}
                disabled={disabled || request.busy}
                onClick={() => act("favorite")}
              >
                <Star
                  aria-hidden="true"
                  fill={saved ? "currentColor" : "none"}
                />
              </Button>
            </TooltipTrigger>
            <TooltipContent className="sul-help-tooltip">
              {saved ? labels.removeHint : labels.saveHint}
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="icon"
                variant="outline"
                aria-label={labels.archive}
                disabled={disabled || request.busy || stored}
                onClick={() => act("archive")}
              >
                <Archive aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent className="sul-help-tooltip">
              {labels.archiveHint}
            </TooltipContent>
          </Tooltip>
          <Popover
            open={helpOpen}
            onOpenChange={setHelpOpen}
          >
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                disabled={disabled}
              >
                동작 설명
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="sul-help-popover"
              aria-label="아이콘 동작 설명"
            >
              <h4>아이콘 동작 설명</h4>
              <p>즐겨찾기: {labels.saveHint}</p>
              <p>보관: {labels.archiveHint}</p>
              <Button
                type="button"
                variant="outline"
                onClick={() => setHelpOpen(false)}
              >
                도움말 닫기
              </Button>
            </PopoverContent>
          </Popover>
        </div>
      </TooltipProvider>
      <p
        role="status"
        className="sul-help-quiet"
      >
        {saved ? "즐겨찾기에 저장했습니다." : "즐겨찾기에 저장하지 않았습니다."}{" "}
        {stored ? "프로젝트를 보관했습니다." : ""}
      </p>
      {stored && (!onArchive || onRestore) && (
        <Button
          type="button"
          variant="outline"
          disabled={disabled || request.busy}
          onClick={() => act("restore")}
        >
          {onRestore ? "보관 복원" : "예제 보관 취소"}
        </Button>
      )}
      <HelpResult
        request={request}
        retry={() => act(last.current.kind, last.current.next)}
        disabled={disabled}
      />
    </HelpExampleFrame>
  )
}
`,b=`"use client"
import { useEffect, useId, useRef } from "react"
import { Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { HelpExampleFrame } from "./HelpExampleFrame"
import {
  useHelpOpen,
  useHelpScopeReset,
  type HelpOpenProps,
} from "./help-shared"
import sampleData from "@/sample-data/previews/metric-help.samples.json"
export type HelpMetric = {
  id: string
  label: string
  valueText: string
  trendText: string
  title: string
  description: string
  formula: string
  note: string
}
export type MetricHelpProps = HelpOpenProps & { metric?: HelpMetric | null }
export default function MetricHelpExample({
  metric = sampleData.metric,
  open,
  onOpenChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: MetricHelpProps = {}) {
  const id = useId(),
    trigger = useRef<HTMLButtonElement>(null),
    summary = useRef<HTMLDivElement>(null)
  const [shown, change] = useHelpOpen(open, onOpenChange),
    scope = JSON.stringify([accountKey, metric?.id, resetKey])
  useHelpScopeReset(scope, () => change(false))
  useEffect(() => {
    if (disabled) change(false)
  }, [disabled])
  return (
    <HelpExampleFrame
      title="숫자의 의미까지 가까이."
      description="지표 옆 버튼을 눌러 계산 기준을 확인하세요."
    >
      <div
        className="sul-help-metric"
        ref={summary}
        tabIndex={-1}
      >
        {metric ? (
          <>
            <div className="sul-help-tools">
              <span>{metric.label}</span>
              <Popover
                open={shown}
                onOpenChange={change}
              >
                <PopoverTrigger asChild>
                  <Button
                    ref={trigger}
                    type="button"
                    size="icon"
                    variant="ghost"
                    aria-label={metric.label + " 설명"}
                    disabled={disabled}
                  >
                    <Info aria-hidden="true" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="sul-help-popover"
                  aria-labelledby={id + "-title"}
                  aria-describedby={id + "-description"}
                  onCloseAutoFocus={(event) => {
                    if (!trigger.current || trigger.current.disabled) {
                      event.preventDefault()
                      summary.current?.focus()
                    }
                  }}
                >
                  <h4 id={id + "-title"}>{metric.title}</h4>
                  <p id={id + "-description"}>{metric.description}</p>
                  <p className="sul-help-formula">{metric.formula}</p>
                  <small>{metric.note}</small>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => change(false)}
                  >
                    설명 닫기
                  </Button>
                </PopoverContent>
              </Popover>
            </div>
            <strong>{metric.valueText}</strong>
            <p>{metric.trendText}</p>
          </>
        ) : (
          <p role="status">표시할 지표가 없습니다.</p>
        )}
      </div>
    </HelpExampleFrame>
  )
}
`,x=`"use client"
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
import sampleData from "@/sample-data/previews/quick-settings.samples.json"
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
`,S=`"use client"
import { useEffect, useId, useRef } from "react"
import { Mail, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { HelpExampleFrame } from "./HelpExampleFrame"
import {
  HelpResult,
  useHelpOpen,
  useHelpScopeReset,
  useHelpRequest,
  validHelpMember,
  type HelpMember,
  type HelpOpenProps,
  type HelpRequestContext,
} from "./help-shared"
import sampleData from "@/sample-data/previews/member-card.samples.json"
export { HelpActionError } from "./help-shared"
export type MemberCardProps = HelpOpenProps & {
  member?: HelpMember | null
  onContact?: (
    member: HelpMember,
    context: HelpRequestContext,
  ) => Promise<void> | void
}
export default function MemberCardExample({
  member = sampleData.member,
  onContact,
  open,
  onOpenChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: MemberCardProps = {}) {
  const id = useId(),
    trigger = useRef<HTMLButtonElement>(null),
    summary = useRef<HTMLDivElement>(null),
    record = validHelpMember(member) ? member : null
  const [shown, change] = useHelpOpen(open, onOpenChange),
    scope = JSON.stringify([accountKey, record?.id, resetKey]),
    request = useHelpRequest(disabled, scope)
  useHelpScopeReset(scope, () => change(false))
  useEffect(() => {
    if (disabled) change(false)
  }, [disabled])
  useEffect(() => {
    if (!shown) request.cancel()
  }, [shown, request.cancel])
  function show(next: boolean) {
    if (!request.busy) change(next)
  }
  function contact() {
    if (record) void request.run((context) => onContact?.(record, context))
  }
  return (
    <HelpExampleFrame
      title="이름 너머의 팀원을 만나세요."
      description="카드를 열어 역할과 연락 동작을 확인하세요."
    >
      <div
        ref={summary}
        tabIndex={-1}
      >
        {record ? (
          <Popover
            open={shown}
            onOpenChange={show}
          >
            <PopoverTrigger asChild>
              <Button
                ref={trigger}
                type="button"
                variant="outline"
                className="sul-help-member-trigger"
                aria-label={record.name + " 멤버 정보"}
                disabled={disabled}
              >
                <Avatar aria-hidden="true">
                  <AvatarFallback>{record.initials}</AvatarFallback>
                </Avatar>
                <span>
                  <strong>{record.name}</strong>
                  <small>{record.role}</small>
                </span>
                <Info aria-hidden="true" />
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
              <div className="sul-help-member-card">
                <Avatar aria-hidden="true">
                  <AvatarFallback>{record.initials}</AvatarFallback>
                </Avatar>
                <h4 id={id + "-title"}>{record.name}</h4>
                <p>
                  {record.role} · {record.team}
                </p>
                <span>{record.status}</span>
                <p id={id + "-description"}>{record.bio}</p>
                <Button
                  type="button"
                  disabled={disabled || request.busy}
                  onClick={contact}
                >
                  <Mail aria-hidden="true" />
                  {onContact ? "연락하기" : "연락 동작 확인"}
                </Button>
                <HelpResult
                  request={request}
                  retry={contact}
                  disabled={disabled}
                  success={
                    onContact
                      ? "연락 동작을 완료했습니다."
                      : "연락 동작을 확인했습니다. 메일은 발송되지 않았습니다."
                  }
                />
                <Button
                  type="button"
                  variant="outline"
                  disabled={request.busy}
                  onClick={() => show(false)}
                >
                  정보 닫기
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        ) : (
          <p role="status">표시할 멤버가 없습니다.</p>
        )}
      </div>
    </HelpExampleFrame>
  )
}
`,C=`"use client"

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
`,je=`"use client"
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
`,Me=`.sul-help-example {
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
`,w=[`ContextTooltip`,`MetricHelp`,`QuickSettings`,`MemberCard`];function Ne(t){let n=[Ae,b,x,S][t];if(!n)throw Error(`알 수 없는 도움말 예제: `+t);let r=e(n,w[t]+`Example.tsx`);return[r[0],{path:`help-shared.tsx`,content:C},{path:`HelpExampleFrame.tsx`,content:je},{path:`help-example.css`,content:Me},...r.slice(1)]}var T=[[`accountKey / resetKey / disabled`,`string / string / boolean`,`계정 또는 resetKey 변경은 이전 요청과 표시 상태를 초기화합니다. 비활성화는 새 동작을 막습니다. 호스트도 signal을 실제 요청에 연결하세요.`],[`HelpActionError`,`Error`,`공개 가능한 실패 메시지만 이 타입으로 전달합니다. 일반 예외의 상세 내용은 공개하지 않습니다.`]],E=[[`open / onOpenChange`,`boolean / 함수`,`열림을 선택적으로 제어합니다. 제어 값을 전달하면 호스트가 변경 콜백을 반영해야 합니다. 처음부터 열린 상태도 지원합니다.`]];function D(e){let t=[{components:[`button`,`tooltip`,`popover`,`form-feedback`],docs:[`tooltip`,`popover`,`button`],integration:`Tooltip은 짧은 비대화형 설명만 제공합니다. 버튼 자체의 접근성 이름과 상태를 유지하며 터치 사용자는 동작 설명 팝오버로 같은 설명을 읽을 수 있습니다. 즐겨찾기·보관·복원 처리 함수가 성공한 뒤 상태를 갱신합니다. 실제 보관을 연결하고 복원 함수가 없으면 가상 복원 버튼을 표시하지 않습니다. 실제 보관 확인과 권한은 서비스가 처리합니다.`,props:[[`labels`,`TooltipLabels`,`버튼 이름과 즐겨찾기·보관 설명을 전달합니다.`],[`favorite / onFavoriteChange / archived / onArchivedChange`,`boolean / 함수`,`선택과 보관 상태를 제어합니다. 콜백에서 새 값을 반영하세요.`],[`onToggleFavorite / onArchive / onRestore`,`함수와 {signal}`,`실제 저장·보관·복원을 연결합니다. 실패 시 상태를 유지하고 재시도할 수 있습니다.`],...T]},{components:[`button`,`popover`,`form-feedback`],docs:[`popover`,`button`],integration:`metric의 표시 문자열과 설명·계산식·주석을 호스트에서 전달합니다. 이 예제는 금액이나 수치를 직접 계산하지 않습니다. 클릭·키보드·터치로 설명을 열고 Escape·바깥 클릭·닫기 버튼으로 닫습니다. 대상 id가 바뀌면 닫기를 요청합니다.`,props:[[`metric`,`HelpMetric | null`,`id·label·valueText·trendText·title·description·formula·note를 전달합니다. null은 표시할 지표가 없는 상태입니다.`],...E,[`accountKey / resetKey / disabled`,`string / string / boolean`,`대상 변경과 표시 초기화·비활성화를 연결합니다.`]]},{components:[`button`,`popover`,`select`,`label`,`switch`,`form-feedback`],docs:[`popover`,`select`,`switch`],integration:`설정 초안은 적용 전 현재 화면을 바꾸지 않습니다. onApply(settings,{signal})가 성공한 뒤 onValueChange를 반영합니다. 실패하면 팝오버와 초안을 유지하며 재시도합니다. 같은 계정의 호스트 갱신은 열린 초안을 덮어쓰지 않고 다음 열기에서 최신 값을 사용합니다. 저장 대기 중 닫기와 중복 제출을 막습니다.`,props:[[`value / onValueChange`,`HelpSettings / 함수`,`density는 comfortable/compact, charts는 boolean입니다. 생략하면 샘플 설정을 메모리에서 관리합니다.`],[`rows`,`readonly {id,label}[]`,`미리보기 행을 교체합니다. 빈 id와 중복 id는 제외합니다.`],[`onApply`,`(settings,{signal})=>Promise<void>|void`,`서비스의 표시 설정 저장을 연결합니다.`],...E,...T]},{components:[`button`,`popover`,`avatar`,`form-feedback`],docs:[`popover`,`avatar`,`button`],integration:`멤버 정보는 클릭·키보드·터치로 여는 Popover입니다. 회원의 id·이름·역할·팀·상태·소개·이니셜을 전달하고 onContact(member,{signal})에 연락 동작을 연결합니다. 기본 예제는 메일을 보내거나 외부 창을 열지 않습니다. 실제 메시지 전달·이동·권한·재시도 중복 처리는 서비스가 검증하세요. 멤버 id 또는 계정 변경은 이전 요청을 취소합니다.`,props:[[`member`,`HelpMember | null`,`표시할 멤버 메타데이터입니다. 유효한 id와 이름이 없으면 빈 상태를 표시합니다.`],[`onContact`,`(member,{signal})=>Promise<void>|void`,`연락 동작을 연결합니다. 실패 시 카드를 유지하고 안전한 오류와 재시도를 표시합니다.`],...E,...T]}][e];if(!t)throw Error(`알 수 없는 도움말 안내: `+e);return{...t,summary:w[e]+`Example.tsx와 help-shared.tsx, HelpExampleFrame.tsx, help-example.css, 선택별 샘플 JSON·스키마의 여섯 파일을 함께 저장하세요. 미리보기와 같은 원본입니다.`,source:`src/components/examples/`+w[e]+`Example.tsx`}}var Pe=`"use client"
import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ContentState } from "@/components/ui/content-state"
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
  panelChoices,
  usePanelOpen,
  validPanelProject,
  type PanelChoice,
  type PanelProject,
  type PanelOpenProps,
} from "./panel-shared"
import sampleData from "@/sample-data/previews/details-sheet.samples.json"
export type DetailsSheetProps = PanelOpenProps & {
  project?: PanelProject | null
  owners?: readonly PanelChoice[]
  statuses?: readonly PanelChoice[]
  loading?: boolean
  error?: string
  onRetry?: () => void
}
export default function DetailsSheetExample({
  project = sampleData.project,
  owners = sampleData.owners,
  statuses = sampleData.statuses,
  loading = false,
  error,
  onRetry,
  open,
  onOpenChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: DetailsSheetProps = {}) {
  const trigger = useRef<HTMLButtonElement>(null),
    summary = useRef<HTMLElement>(null)
  const [shown, change] = usePanelOpen(open, onOpenChange)
  const record = validPanelProject(project) ? project : null
  const scope = JSON.stringify([accountKey, record?.id, resetKey])
  usePanelScopeReset(scope, () => {
    change(false)
  })
  useEffect(() => {
    if (disabled) change(false)
  }, [disabled])
  return (
    <PanelExampleFrame
      title="목록을 떠나지 않고 자세히."
      description="오른쪽 패널에서 프로젝트의 상세 정보를 확인하세요."
    >
      <div
        className="sul-panel-summary"
        ref={(element) => {
          summary.current = element
        }}
        tabIndex={-1}
      >
        <strong>
          {loading
            ? "프로젝트를 불러오는 중…"
            : (record?.name ?? "선택한 프로젝트가 없습니다.")}
        </strong>
        <p>
          {record && !loading
            ? (panelChoices(owners).find((owner) => owner.id === record.ownerId)
                ?.label ?? "담당자 미지정")
            : "상세 패널에서 현재 상태를 확인할 수 있습니다."}
        </p>
      </div>
      <Button
        ref={trigger}
        type="button"
        disabled={disabled || (!record && !loading && !error)}
        onClick={() => change(true)}
      >
        상세 패널 열기
      </Button>
      <Sheet
        open={shown}
        onOpenChange={change}
      >
        <SheetContent
          className="sul-panel-sheet"
          showCloseButton={false}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            panelFocusTarget(trigger.current, summary.current)
          }}
        >
          <SheetHeader>
            <SheetTitle>프로젝트 상세</SheetTitle>
            <SheetDescription>
              현재 프로젝트의 진행 정보를 확인하세요.
            </SheetDescription>
          </SheetHeader>
          <div className="sul-panel-body">
            {loading ? (
              <ContentState
                state="loading"
                title="상세 정보를 불러오는 중입니다."
              />
            ) : error ? (
              <ContentState
                state="error"
                title="정보를 불러오지 못했습니다."
                description={error}
                onAction={onRetry}
                busy={disabled}
              />
            ) : record ? (
              <>
                <h3>{record.name}</h3>
                <dl className="sul-panel-details">
                  <div>
                    <dt>담당자</dt>
                    <dd>
                      {panelChoices(owners).find(
                        (owner) => owner.id === record.ownerId,
                      )?.label ?? "담당자 미지정"}
                    </dd>
                  </div>
                  <div>
                    <dt>진행 상태</dt>
                    <dd>
                      {panelChoices(statuses).find(
                        (status) => status.id === record.statusId,
                      )?.label ?? "상태 미지정"}
                    </dd>
                  </div>
                  <div>
                    <dt>마감일</dt>
                    <dd>{record.dueDate || "미정"}</dd>
                  </div>
                  <div>
                    <dt>완료 작업</dt>
                    <dd>
                      {record.completed} / {record.total}
                    </dd>
                  </div>
                </dl>
                <p className="sul-panel-description">{record.description}</p>
              </>
            ) : (
              <ContentState
                state="empty"
                title="선택한 프로젝트가 없습니다."
              />
            )}
          </div>
          <SheetFooter>
            <Button
              type="button"
              onClick={() => change(false)}
            >
              상세 패널 닫기
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </PanelExampleFrame>
  )
}
`,Fe=`"use client"
import { useEffect, useId, useRef, useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
  usePanelOpen,
  usePanelRequest,
  validPanelProject,
  type PanelChoice,
  type PanelProject,
  type PanelOpenProps,
  type PanelRequestContext,
} from "./panel-shared"
import sampleData from "@/sample-data/previews/edit-sheet.samples.json"
export { PanelActionError } from "./panel-shared"
export type EditSheetProps = PanelOpenProps & {
  project?: PanelProject | null
  owners?: readonly PanelChoice[]
  statuses?: readonly PanelChoice[]
  onProjectChange?: (project: PanelProject) => void
  onSave?: (
    draft: PanelProject,
    context: PanelRequestContext,
  ) => Promise<void> | void
}
export function validatePanelDraft(
  draft: PanelProject,
  owners: readonly PanelChoice[],
  statuses: readonly PanelChoice[],
) {
  const errors: { name?: string; ownerId?: string; statusId?: string } = {}
  if (!draft.name.trim() || draft.name.trim().length > 40)
    errors.name = "프로젝트 이름을 1~40자로 입력해 주세요."
  if (!panelChoices(owners).some((owner) => owner.id === draft.ownerId))
    errors.ownerId = "유효한 담당자를 선택해 주세요."
  if (!panelChoices(statuses).some((status) => status.id === draft.statusId))
    errors.statusId = "유효한 진행 상태를 선택해 주세요."
  return errors
}
export default function EditSheetExample({
  project,
  owners = sampleData.owners,
  statuses = sampleData.statuses,
  onProjectChange,
  onSave,
  open,
  onOpenChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: EditSheetProps = {}) {
  const trigger = useRef<HTMLButtonElement>(null),
    summary = useRef<HTMLElement>(null)
  const id = useId(),
    nameInput = useRef<HTMLInputElement>(null),
    ownerInput = useRef<HTMLButtonElement>(null),
    statusInput = useRef<HTMLButtonElement>(null)
  const [localProject, setLocalProject] = useState<PanelProject>(
    sampleData.project,
  )
  const selected = project === undefined ? localProject : project
  const record = validPanelProject(selected) ? selected : null
  const [draft, setDraft] = useState<PanelProject>(record ?? sampleData.project)
  const [errors, setErrors] = useState<ReturnType<typeof validatePanelDraft>>(
    {},
  )
  const [shown, change] = usePanelOpen(open, onOpenChange)
  const scope = JSON.stringify([accountKey, record?.id, resetKey])
  const request = usePanelRequest(disabled, scope)
  usePanelScopeReset(scope, () => {
    change(false)
    setErrors({})
    if (record) setDraft(record)
  })
  useEffect(() => {
    setLocalProject(sampleData.project)
  }, [accountKey])
  useEffect(() => {
    if (disabled) change(false)
  }, [disabled])
  useEffect(() => {
    if (!shown) request.cancel()
    else if (record) {
      setDraft({ ...record })
      setErrors({})
    }
  }, [shown, request.cancel])
  function show(value: boolean) {
    if (request.busy) return
    if (value && record) {
      setDraft({ ...record })
      setErrors({})
      request.cancel()
    }
    change(value)
  }
  function submit(event?: FormEvent) {
    event?.preventDefault()
    if (!record || request.busy || disabled) return
    const nextErrors = validatePanelDraft(draft, owners, statuses)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      ;(nextErrors.name
        ? nameInput.current
        : nextErrors.ownerId
          ? ownerInput.current
          : statusInput.current
      )?.focus()
      return
    }
    const saved = { ...draft, name: draft.name.trim() }
    void request.run(
      (context) => onSave?.(saved, context),
      () => {
        if (project === undefined) setLocalProject(saved)
        onProjectChange?.(saved)
        change(false)
      },
    )
  }
  function update(key: "name" | "ownerId" | "statusId", value: string) {
    setDraft((current) => ({ ...current, [key]: value }))
    setErrors({})
    request.cancel()
  }
  return (
    <PanelExampleFrame
      title="필요한 정보만 빠르게 수정."
      description="저장하면 요약에 반영되고, 취소하면 입력을 되돌립니다."
    >
      <div
        className="sul-panel-summary"
        ref={(element) => {
          summary.current = element
        }}
        tabIndex={-1}
      >
        <strong>{record?.name ?? "선택한 프로젝트가 없습니다."}</strong>
        <p>
          {record
            ? (panelChoices(owners).find((owner) => owner.id === record.ownerId)
                ?.label ?? "담당자 미지정") +
              " · " +
              (panelChoices(statuses).find(
                (status) => status.id === record.statusId,
              )?.label ?? "상태 미지정")
            : "편집할 프로젝트를 먼저 선택하세요."}
        </p>
      </div>
      <Button
        ref={trigger}
        type="button"
        disabled={disabled || !record}
        onClick={() => show(true)}
      >
        프로젝트 편집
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
            <SheetTitle>프로젝트 편집</SheetTitle>
            <SheetDescription>
              변경사항은 저장을 완료해야 반영됩니다.
            </SheetDescription>
          </SheetHeader>
          <form
            noValidate
            onSubmit={submit}
            className="sul-panel-form"
          >
            <div className="sul-panel-body">
              <div className="sul-panel-field">
                <Label htmlFor={id + "-name"}>프로젝트 이름</Label>
                <Input
                  ref={nameInput}
                  id={id + "-name"}
                  value={draft.name}
                  maxLength={40}
                  disabled={disabled || request.busy}
                  aria-invalid={!!errors.name}
                  aria-describedby={
                    errors.name ? id + "-name-error" : undefined
                  }
                  onChange={(event) => update("name", event.target.value)}
                />
                {errors.name && (
                  <p
                    id={id + "-name-error"}
                    role="alert"
                  >
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="sul-panel-field">
                <Label htmlFor={id + "-owner"}>담당자</Label>
                <Select
                  value={draft.ownerId}
                  onValueChange={(value) => update("ownerId", value)}
                  disabled={disabled || request.busy}
                >
                  <SelectTrigger
                    ref={ownerInput}
                    id={id + "-owner"}
                    aria-invalid={!!errors.ownerId}
                    aria-describedby={
                      errors.ownerId ? id + "-owner-error" : undefined
                    }
                  >
                    <SelectValue placeholder="담당자 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {panelChoices(owners).map((owner) => (
                      <SelectItem
                        key={owner.id}
                        value={owner.id}
                      >
                        {owner.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.ownerId && (
                  <p
                    id={id + "-owner-error"}
                    role="alert"
                  >
                    {errors.ownerId}
                  </p>
                )}
              </div>
              <div className="sul-panel-field">
                <Label htmlFor={id + "-status"}>진행 상태</Label>
                <Select
                  value={draft.statusId}
                  onValueChange={(value) => update("statusId", value)}
                  disabled={disabled || request.busy}
                >
                  <SelectTrigger
                    ref={statusInput}
                    id={id + "-status"}
                    aria-invalid={!!errors.statusId}
                    aria-describedby={
                      errors.statusId ? id + "-status-error" : undefined
                    }
                  >
                    <SelectValue placeholder="상태 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {panelChoices(statuses).map((status) => (
                      <SelectItem
                        key={status.id}
                        value={status.id}
                      >
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.statusId && (
                  <p
                    id={id + "-status-error"}
                    role="alert"
                  >
                    {errors.statusId}
                  </p>
                )}
              </div>
              <PanelResult
                request={request}
                retry={() => submit()}
                disabled={disabled}
              />
            </div>
            <SheetFooter>
              <Button
                type="submit"
                disabled={disabled || request.busy}
              >
                {request.busy ? "저장 중…" : "변경사항 저장"}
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
          </form>
        </SheetContent>
      </Sheet>
    </PanelExampleFrame>
  )
}
`,Ie=`"use client"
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
import sampleData from "@/sample-data/previews/filter-sheet.samples.json"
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
`,Le=`"use client"
import { useEffect, useRef, useState } from "react"
import { Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
} from "@/components/ui/drawer"
import { PanelExampleFrame } from "./PanelExampleFrame"
import {
  panelFocusTarget,
  usePanelScopeReset,
  PanelResult,
  usePanelOpen,
  usePanelRequest,
  validPanelGoal,
  type PanelOpenProps,
  type PanelRequestContext,
} from "./panel-shared"
import sampleData from "@/sample-data/previews/mobile-drawer.samples.json"
export { PanelActionError } from "./panel-shared"
export type MobileDrawerProps = PanelOpenProps & {
  value?: number
  onValueChange?: (goal: number) => void
  onSave?: (goal: number, context: PanelRequestContext) => Promise<void> | void
}
export default function MobileDrawerExample({
  value,
  onValueChange,
  onSave,
  open,
  onOpenChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: MobileDrawerProps = {}) {
  const trigger = useRef<HTMLButtonElement>(null),
    summary = useRef<HTMLElement>(null)
  const [localValue, setLocalValue] = useState(sampleData.goal)
  const goal = value ?? localValue
  const [draft, setDraft] = useState(goal)
  const [shown, change] = usePanelOpen(open, onOpenChange)
  const scope = JSON.stringify([accountKey, resetKey])
  const request = usePanelRequest(disabled, scope)
  usePanelScopeReset(scope, () => {
    change(false)
    setLocalValue(sampleData.goal)
  })
  useEffect(() => {
    if (disabled) change(false)
  }, [disabled])
  useEffect(() => {
    if (!shown) request.cancel()
    else setDraft(goal)
  }, [shown, request.cancel])
  useEffect(() => {
    if (!validPanelGoal(goal)) {
      request.cancel()
      change(false)
    }
  }, [goal, request.cancel])
  function show(next: boolean) {
    if (request.busy) return
    if (next) {
      setDraft(goal)
      request.cancel()
    }
    change(next)
  }
  function save() {
    if (!validPanelGoal(draft)) return
    void request.run(
      (context) => onSave?.(draft, context),
      () => {
        if (value === undefined) setLocalValue(draft)
        onValueChange?.(draft)
        change(false)
      },
    )
  }
  return (
    <PanelExampleFrame
      title="작은 화면에서도 편안하게."
      description="하단 패널에서 목표를 조정하고 저장·취소를 비교해 보세요."
    >
      <div
        className="sul-panel-summary"
        ref={(element) => {
          summary.current = element
        }}
        tabIndex={-1}
      >
        <span>주간 작업 목표</span>
        <strong>
          {validPanelGoal(goal) ? goal + "건" : "목표 범위를 확인해 주세요."}
        </strong>
      </div>
      <Button
        ref={trigger}
        type="button"
        disabled={disabled || !validPanelGoal(goal)}
        onClick={() => show(true)}
      >
        목표 조정하기
      </Button>
      <Drawer
        autoFocus
        open={shown && validPanelGoal(goal)}
        onOpenChange={show}
        dismissible={!request.busy}
      >
        <DrawerContent
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            panelFocusTarget(trigger.current, summary.current)
          }}
          className="sul-panel-drawer"
          onEscapeKeyDown={(event) => {
            if (request.busy) event.preventDefault()
          }}
        >
          <div className="sul-panel-drawer-inner">
            <DrawerHeader>
              <DrawerTitle>이번 주의 목표</DrawerTitle>
              <DrawerDescription>
                20~200건 사이에서 10건 단위로 조정할 수 있어요.
              </DrawerDescription>
            </DrawerHeader>
            <div className="sul-panel-body">
              <div className="sul-panel-goal">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="목표 10건 줄이기"
                  disabled={
                    disabled ||
                    request.busy ||
                    !validPanelGoal(draft) ||
                    draft <= 20
                  }
                  onClick={() => {
                    setDraft((current) => Math.max(20, current - 10))
                    request.cancel()
                  }}
                >
                  <Minus aria-hidden="true" />
                </Button>
                <output
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {draft}
                  <small>건 / 주</small>
                </output>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="목표 10건 늘리기"
                  disabled={
                    disabled ||
                    request.busy ||
                    !validPanelGoal(draft) ||
                    draft >= 200
                  }
                  onClick={() => {
                    setDraft((current) => Math.min(200, current + 10))
                    request.cancel()
                  }}
                >
                  <Plus aria-hidden="true" />
                </Button>
              </div>
              <div
                className="sul-panel-goal-bars"
                aria-hidden="true"
              >
                {sampleData.bars.map((height, index) => (
                  <i
                    key={index}
                    style={{ height: (height * draft) / 200 + "%" }}
                  />
                ))}
              </div>
              <PanelResult
                request={request}
                retry={save}
                disabled={disabled}
              />
            </div>
            <DrawerFooter>
              <Button
                type="button"
                disabled={disabled || request.busy || !validPanelGoal(draft)}
                onClick={save}
              >
                {request.busy ? "저장 중…" : "목표 저장"}
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={request.busy}
                onClick={() => show(false)}
              >
                취소
              </Button>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </PanelExampleFrame>
  )
}
`,Re=`"use client"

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
`,ze=`"use client"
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
`,Be=`.sul-panel-example {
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
`,O=[`DetailsSheet`,`EditSheet`,`FilterSheet`,`MobileDrawer`];function Ve(t){let n=[Pe,Fe,Ie,Le][t];if(!n)throw Error(`알 수 없는 패널 예제: `+t);let r=e(n,O[t]+`Example.tsx`);return[r[0],{path:`panel-shared.tsx`,content:Re},{path:`PanelExampleFrame.tsx`,content:ze},{path:`panel-example.css`,content:Be},...r.slice(1)]}var k=[[`open / onOpenChange`,`boolean / 함수`,`열림을 선택적으로 제어합니다. 제어 값을 전달했다면 콜백의 새 값을 반영해야 합니다. 기본은 닫힘입니다.`],[`accountKey / resetKey / disabled`,`string / string / boolean`,`계정·조회 대상이나 resetKey가 바뀌면 이전 요청을 취소하고 초안을 초기화합니다. 비활성화하면 닫기를 요청합니다.`],[`PanelActionError / signal`,`공개 오류 / AbortSignal`,`사용자에게 공개할 오류만 명시적으로 전달합니다. 호스트도 signal을 처리해야 실제 요청이 취소됩니다.`]];function A(e){let t=[{components:[`button`,`sheet`,`content-state`,`form-feedback`],docs:[`sheet`,`empty`],integration:`project와 owners/statuses를 전달해 상세 내용을 표시합니다. null은 선택 없음, loading/error/onRetry는 호스트의 조회 상태입니다. 이 컴포넌트가 임의의 API를 호출하지 않습니다. 닫힌 뒤 열기 버튼으로 초점을 돌립니다.`,props:[[`project / owners / statuses`,`PanelProject | null / PanelChoice[]`,`안정적인 프로젝트 id와 이름·담당자/상태 id·마감일·완료/전체 작업·설명을 전달합니다.`],[`loading / error / onRetry`,`boolean / string / 함수`,`호스트의 로딩과 공개 가능한 오류·재시도를 연결합니다.`],...k]},{components:[`button`,`sheet`,`input`,`label`,`select`,`form-feedback`],docs:[`sheet`,`input`,`select`],integration:`onSave(draft,{signal})는 성공 시 resolve하고 실패 시 throw하세요. 실패하면 초안과 패널을 유지합니다. onProjectChange에서 제어형 project를 갱신합니다. 열 때 최신 프로젝트로 초안을 초기화하고 취소하면 원본을 바꾸지 않습니다. 같은 id의 실시간 값 변경은 열린 초안을 덮어쓰지 않으며 명시적인 resetKey로 초기화할 수 있습니다. 서버의 권한·수정 충돌 검증은 호스트 책임입니다.`,props:[[`project / onProjectChange`,`PanelProject | null / 함수`,`생략하면 예제 프로젝트를 메모리에서 관리합니다. 제어형 값은 성공 콜백에서 새 값을 반영하세요.`],[`owners / statuses`,`PanelChoice[]`,`유효한 담당자와 상태를 제공합니다. 빈 목록과 목록에 없는 선택은 저장을 막습니다.`],[`onSave`,`(draft,{signal})=>Promise<void>|void`,`이름 1~40자와 담당자·상태를 검증한 후 저장합니다. 대기 중 닫기와 중복 제출을 막습니다.`],...k]},{components:[`button`,`sheet`,`select`,`label`,`checkbox`,`form-feedback`],docs:[`sheet`,`select`,`checkbox`],integration:`필터 초안은 적용하기 전 현재 조회 조건을 바꾸지 않습니다. onApply(filters,{signal})를 연결하고 성공 후 onValueChange에서 제어 값을 반영하세요. 제공된 projects 전체를 메모리에서 필터하며 서버 페이지 조회 구현은 아닙니다. 실제 projects를 전달하고 내 프로젝트를 사용하려면 currentUserId를 함께 전달하세요. 실제 사용자 id를 샘플 값으로 대체하지 않습니다.`,props:[[`projects / statuses / currentUserId`,`FilterProject[] / PanelChoice[] / string`,`조회 자료와 상태 목록, 내 프로젝트 필터의 실제 사용자 id를 전달합니다.`],[`value / onValueChange`,`PanelFilters / 함수`,`statusId:null은 전체 상태이며 mineOnly는 현재 사용자 자료만 표시합니다. 취소하면 적용 값을 유지합니다.`],[`onApply`,`(filters,{signal})=>Promise<void>|void`,`적용 성공 후에만 조건을 갱신하며 실패 시 초안을 유지하고 재시도합니다.`],...k]},{components:[`button`,`drawer`,`form-feedback`],docs:[`drawer`,`button`],integration:`value/onValueChange를 선택적으로 제어하고 onSave(goal,{signal})에 실제 저장을 연결합니다. 목표는 20~200 사이의 10건 단위입니다. 범위를 벗어난 호스트 값은 임의로 바꿔 표시하지 않고 조정을 막습니다. 취소는 원본 값을 유지하고 저장 대기 중 드래그·바깥 클릭·Escape 닫기와 중복 저장을 막습니다.`,props:[[`value / onValueChange`,`number / 함수`,`20~200 사이 10건 단위 목표입니다. 생략하면 JSON의 예제 목표를 메모리에서 관리합니다.`],[`onSave`,`(goal,{signal})=>Promise<void>|void`,`저장 성공 후 값을 갱신하고 닫습니다. 실패 시 조정한 목표와 오류를 유지합니다.`],...k]}][e];if(!t)throw Error(`알 수 없는 패널 안내: `+e);return{...t,summary:O[e]+`Example.tsx와 panel-shared.tsx, PanelExampleFrame.tsx, panel-example.css, 선택별 샘플 JSON·스키마의 여섯 파일을 함께 저장하세요. 미리보기와 같은 원본입니다.`,source:`src/components/examples/`+O[e]+`Example.tsx`}}var He=`"use client"
import { useEffect, useState } from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { BillingExampleFrame } from "./BillingExampleFrame"
import {
  BillingResult,
  billingPlans,
  formatBillingAmount,
  useBillingRequest,
  type BillingPlan,
  type BillingPeriod,
  type BillingRequestContext,
} from "./billing-shared"
import sampleData from "@/sample-data/previews/plan-comparison.samples.json"
export { BillingActionError } from "./billing-shared"
export type PlanComparisonProps = {
  plans?: readonly BillingPlan[]
  period?: BillingPeriod
  onPeriodChange?: (period: BillingPeriod) => void
  selectedPlanId?: string | null
  onSelectedPlanIdChange?: (id: string | null) => void
  onSelect?: (
    plan: BillingPlan,
    period: BillingPeriod,
    context: BillingRequestContext,
  ) => Promise<void> | void
  accountKey?: string
  disabled?: boolean
}
export default function PlanComparisonExample({
  plans = sampleData.plans,
  period,
  onPeriodChange,
  selectedPlanId,
  onSelectedPlanIdChange,
  onSelect,
  accountKey = "demo",
  disabled = false,
}: PlanComparisonProps = {}) {
  const entries = billingPlans(plans)
  const [localPeriod, setLocalPeriod] = useState<BillingPeriod>("monthly")
  const [localSelection, setLocalSelection] = useState<string | null>(null)
  const [lastId, setLastId] = useState("")
  const cycle = period ?? localPeriod
  const selected =
    selectedPlanId === undefined ? localSelection : selectedPlanId
  const request = useBillingRequest(
    disabled,
    JSON.stringify([accountKey, cycle, entries]),
  )
  useEffect(() => {
    setLocalSelection(null)
    setLocalPeriod("monthly")
  }, [accountKey])
  function choose(id: string) {
    const plan = entries.find((entry) => entry.id === id)
    if (!plan) return
    setLastId(id)
    void request.run(
      (context) => onSelect?.(plan, cycle, context),
      () => {
        if (selectedPlanId === undefined) setLocalSelection(id)
        onSelectedPlanIdChange?.(id)
      },
    )
  }
  function changePeriod(value: string) {
    if (value !== "monthly" && value !== "annual") return
    request.cancel()
    if (period === undefined) setLocalPeriod(value)
    onPeriodChange?.(value)
    if (selectedPlanId === undefined) setLocalSelection(null)
    onSelectedPlanIdChange?.(null)
  }
  return (
    <BillingExampleFrame
      title="팀의 성장에 맞는 플랜."
      description="월간·연간 요금과 플랜별 구성을 비교해 보세요."
      wide
      demo={!onSelect}
    >
      <ToggleGroup
        type="single"
        variant="outline"
        value={cycle}
        onValueChange={changePeriod}
        disabled={disabled || request.busy}
        aria-label="결제 주기"
      >
        <ToggleGroupItem value="monthly">월간</ToggleGroupItem>
        <ToggleGroupItem value="annual">연간</ToggleGroupItem>
      </ToggleGroup>
      <div className="sul-billing-plans">
        {entries.map((plan) => (
          <article
            className="sul-billing-plan"
            key={plan.id}
            data-selected={selected === plan.id}
          >
            <div className="sul-billing-tools">
              <h4>{plan.name}</h4>
              {plan.recommended && <Badge variant="secondary">추천</Badge>}
            </div>
            <p className="sul-billing-price">
              {formatBillingAmount(
                cycle === "annual"
                  ? plan.annualMonthlyPrice
                  : plan.monthlyPrice,
                plan.currency,
              )}
              <small>/월</small>
            </p>
            <p className="sul-billing-quiet">
              {cycle === "annual"
                ? "연간 총액 " +
                  formatBillingAmount(
                    plan.annualMonthlyPrice * 12,
                    plan.currency,
                  )
                : "월간 청구 금액"}
            </p>
            <ul>
              {plan.features.map((feature, index) => (
                <li key={index}>
                  <Check aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button
              type="button"
              variant={plan.recommended ? "default" : "outline"}
              aria-pressed={selected === plan.id}
              disabled={disabled || request.busy}
              onClick={() => choose(plan.id)}
            >
              {selected === plan.id
                ? plan.name + " 선택됨"
                : plan.name + " 선택"}
            </Button>
          </article>
        ))}
      </div>
      {!entries.length && <p role="status">표시할 요금제가 없습니다.</p>}
      <BillingResult
        request={request}
        retry={() => choose(lastId)}
        disabled={disabled}
        success="플랜 선택을 완료했습니다."
      />
    </BillingExampleFrame>
  )
}
`,Ue=`"use client"
import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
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
import { BillingExampleFrame } from "./BillingExampleFrame"
import {
  BillingResult,
  billingPlans,
  formatBillingAmount,
  useBillingRequest,
  type BillingPlan,
  type BillingRequestContext,
} from "./billing-shared"
import sampleData from "@/sample-data/previews/change-plan.samples.json"
export { BillingActionError } from "./billing-shared"
export type ChangePlanProps = {
  plans?: readonly BillingPlan[]
  currentPlanId?: string
  onCurrentPlanIdChange?: (id: string) => void
  onChangePlan?: (
    plan: BillingPlan,
    context: BillingRequestContext,
  ) => Promise<void> | void
  effectiveDateLabel?: string
  accountKey?: string
  disabled?: boolean
}
export default function ChangePlanExample({
  plans = sampleData.plans,
  currentPlanId,
  onCurrentPlanIdChange,
  onChangePlan,
  effectiveDateLabel,
  accountKey = "demo",
  disabled = false,
}: ChangePlanProps = {}) {
  const fieldId = useId()
  const entries = billingPlans(plans)
  const [localCurrent, setLocalCurrent] = useState(sampleData.currentPlanId)
  const [targetId, setTargetId] = useState(sampleData.targetPlanId)
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const status = useRef<HTMLDivElement>(null)
  const currentId = currentPlanId ?? localCurrent
  const current = entries.find((plan) => plan.id === currentId)
  const target =
    entries.find((plan) => plan.id === targetId) ??
    entries.find((plan) => plan.id !== currentId) ??
    entries[0]
  const signature = JSON.stringify([accountKey, currentId, target?.id, entries])
  const request = useBillingRequest(disabled, signature)
  useEffect(() => {
    setOpen(false)
  }, [signature, disabled])
  useEffect(() => {
    setLocalCurrent(sampleData.currentPlanId)
    setTargetId(sampleData.targetPlanId)
  }, [accountKey])
  function apply() {
    if (!current || !target || current.id === target.id) return
    void request.run(
      (context) => onChangePlan?.(target, context),
      () => {
        if (currentPlanId === undefined) setLocalCurrent(target.id)
        onCurrentPlanIdChange?.(target.id)
        setOpen(false)
      },
    )
  }
  return (
    <BillingExampleFrame
      title="플랜 변경 전에, 한눈에 확인."
      description="현재 플랜과 변경할 플랜을 비교하고 적용해 보세요."
      demo={!onChangePlan}
    >
      <div
        ref={status}
        tabIndex={-1}
        className="sul-billing-summary"
        aria-label="현재 플랜 상태"
      >
        <span>현재 플랜</span>
        <strong>{current?.name ?? "현재 플랜을 확인해 주세요."}</strong>
      </div>
      <div className="sul-billing-field">
        <Label htmlFor={fieldId}>변경할 플랜</Label>
        <Select
          value={target?.id ?? ""}
          onValueChange={setTargetId}
          disabled={disabled || request.busy || !entries.length}
        >
          <SelectTrigger id={fieldId}>
            <SelectValue placeholder="요금제 없음" />
          </SelectTrigger>
          <SelectContent>
            {entries.map((plan) => (
              <SelectItem
                value={plan.id}
                key={plan.id}
              >
                {plan.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {target && (
        <div className="sul-billing-summary">
          <span>변경 후 월 요금</span>
          <strong>
            {formatBillingAmount(target.monthlyPrice, target.currency)}
          </strong>
          <span>적용 시점</span>
          <span>
            {effectiveDateLabel ??
              (onChangePlan
                ? "서비스의 적용 정책에 따라 결정"
                : "지금 · 예제 상태만 변경")}
          </span>
        </div>
      )}
      <Button
        type="button"
        ref={button}
        disabled={
          disabled ||
          request.busy ||
          !current ||
          !target ||
          current.id === target.id
        }
        onClick={() => {
          request.cancel()
          setOpen(true)
        }}
      >
        변경 내용 확인
      </Button>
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
          className="sul-billing-dialog"
          onEscapeKeyDown={(event) => {
            if (request.busy) event.preventDefault()
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            ;(button.current && !button.current.disabled
              ? button.current
              : status.current
            )?.focus()
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>
              {target?.name} 플랜으로 바꿀까요?
            </AlertDialogTitle>
            <AlertDialogDescription>
              {current?.name}에서 {target?.name}(으)로 변경합니다.{" "}
              {onChangePlan
                ? "연결된 서비스에 변경을 요청하며 처리 성공 후 닫습니다."
                : "예제 상태만 변경되며 실제 구독이나 청구는 없습니다."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <p className="sul-billing-price">
            {target &&
              formatBillingAmount(target.monthlyPrice, target.currency)}
            <small>/월</small>
          </p>
          <BillingResult request={request} />
          <AlertDialogFooter>
            <AlertDialogCancel disabled={request.busy}>취소</AlertDialogCancel>
            <AlertDialogAction
              disabled={disabled || request.busy}
              onClick={(event) => {
                event.preventDefault()
                apply()
              }}
            >
              {request.busy
                ? "변경 중…"
                : request.error
                  ? "다시 변경 시도"
                  : onChangePlan
                    ? "플랜 변경 요청"
                    : "데모 플랜 적용"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </BillingExampleFrame>
  )
}
`,We=`"use client"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BillingExampleFrame } from "./BillingExampleFrame"
import {
  BillingResult,
  billingRecords,
  useBillingRequest,
  type BillingRequestContext,
} from "./billing-shared"
import sampleData from "@/sample-data/previews/usage-meter.samples.json"
export { BillingActionError } from "./billing-shared"
export type UsageMeter = {
  id: string
  label: string
  value: number
  limit: number | null
  unit: string
}
export function billingMeters(meters: readonly UsageMeter[]) {
  return billingRecords(meters).filter(
    (meter) =>
      Number.isFinite(meter.value) &&
      meter.value >= 0 &&
      (meter.limit === null ||
        (Number.isFinite(meter.limit) && meter.limit >= 0)),
  )
}
export type UsageMeterProps = {
  meters?: readonly UsageMeter[]
  onRequestIncrease?: (
    meter: UsageMeter,
    context: BillingRequestContext,
  ) => Promise<void> | void
  accountKey?: string
  disabled?: boolean
}
export default function UsageMeterExample({
  meters,
  onRequestIncrease,
  accountKey = "demo",
  disabled = false,
}: UsageMeterProps = {}) {
  const [localMeters, setLocalMeters] = useState<UsageMeter[]>(
    sampleData.meters,
  )
  const entries = billingMeters(meters ?? localMeters)
  const first = entries[0]
  const demo = meters === undefined && !onRequestIncrease
  const request = useBillingRequest(
    disabled,
    JSON.stringify([accountKey, entries]),
  )
  useEffect(() => {
    setLocalMeters(sampleData.meters)
  }, [accountKey])
  function increase() {
    if (!first) return
    void request.run(
      (context) => onRequestIncrease?.(first, context),
      () => {
        if (demo)
          setLocalMeters((current) =>
            current.map((meter, index) =>
              index === 0
                ? { ...meter, limit: Math.max(200, meter.limit ?? 0) }
                : meter,
            ),
          )
      },
    )
  }
  return (
    <BillingExampleFrame
      title="한도를 알면, 다음 선택이 쉬워져요."
      description="현재 사용량과 한도, 주의 상태를 함께 확인하세요."
      demo={demo}
    >
      <div className="sul-billing-meters">
        {entries.map((meter) => {
          const ratio =
            meter.limit && meter.limit > 0
              ? (meter.value / meter.limit) * 100
              : null
          return (
            <div
              key={meter.id}
              className="sul-billing-meter"
            >
              <div>
                <strong>{meter.label}</strong>
                <span>
                  {meter.value.toLocaleString()} /{" "}
                  {meter.limit === null
                    ? "제한 없음"
                    : meter.limit.toLocaleString()}{" "}
                  {meter.unit}
                </span>
              </div>
              {ratio !== null ? (
                <Progress
                  value={Math.min(100, ratio)}
                  aria-label={meter.label + " 사용량"}
                  aria-valuetext={
                    meter.value + " / " + meter.limit + " " + meter.unit
                  }
                />
              ) : (
                <p className="sul-billing-quiet">
                  {meter.limit === null
                    ? "사용량 제한이 없습니다."
                    : "사용 한도가 설정되지 않았습니다."}
                </p>
              )}
              {ratio !== null && ratio >= 90 && (
                <p
                  role="status"
                  className="sul-billing-warning"
                >
                  {meter.label} 한도의 {Math.round(ratio)}%를 사용했어요.
                  {ratio > 100 ? " 한도를 초과했습니다." : ""}
                </p>
              )}
            </div>
          )
        })}
      </div>
      {!entries.length && <p role="status">표시할 사용량이 없습니다.</p>}
      {demo && first && (
        <div className="sul-billing-tools">
          <Button
            type="button"
            variant="outline"
            disabled={
              disabled ||
              request.busy ||
              (first.limit !== null && first.value >= first.limit)
            }
            onClick={() =>
              setLocalMeters((current) =>
                current.map((meter, index) =>
                  index === 0
                    ? {
                        ...meter,
                        value: Math.min(
                          meter.value + 5,
                          meter.limit ?? Infinity,
                        ),
                      }
                    : meter,
                ),
              )
            }
          >
            5개 추가
          </Button>
          <Button
            type="button"
            variant="ghost"
            disabled={disabled || request.busy}
            onClick={() =>
              setLocalMeters((current) =>
                current.map((meter, index) =>
                  index === 0 ? { ...meter, value: 95, limit: 100 } : meter,
                ),
              )
            }
          >
            한도 근접 보기
          </Button>
        </div>
      )}
      {(demo || onRequestIncrease) && (
        <Button
          type="button"
          disabled={
            disabled || request.busy || !first || (demo && first.limit === 200)
          }
          onClick={increase}
        >
          {demo ? "한도 늘려보기" : "한도 변경 요청"}
        </Button>
      )}
      <BillingResult
        request={request}
        retry={increase}
        disabled={disabled}
        success={
          demo ? "예제 한도를 변경했습니다." : "한도 변경 요청을 전달했습니다."
        }
      />
    </BillingExampleFrame>
  )
}
`,Ge=`"use client"
import { useState } from "react"
import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { BillingExampleFrame } from "./BillingExampleFrame"
import {
  BillingResult,
  billingRecords,
  formatBillingAmount,
  validBillingDate,
  useBillingRequest,
  type BillingRequestContext,
} from "./billing-shared"
import sampleData from "@/sample-data/previews/invoice-history.samples.json"
export { BillingActionError } from "./billing-shared"
export type BillingInvoice = {
  id: string
  date: string
  description: string
  amount: number
  currency: string
  status: "paid" | "pending" | "void"
}
export function billingInvoices(invoices: readonly BillingInvoice[]) {
  return billingRecords(invoices).filter(
    (invoice) =>
      Number.isFinite(invoice.amount) &&
      validBillingDate(invoice.date) &&
      /^[A-Z]{3}$/.test(invoice.currency) &&
      ["paid", "pending", "void"].includes(invoice.status),
  )
}
const labels = { all: "전체", paid: "납부 완료", pending: "대기", void: "취소" }
export type InvoiceFilter = keyof typeof labels
export function sampleInvoiceText(invoice: BillingInvoice) {
  return (
    "예제 청구서 (실제 영수증 아님)\\n" +
    invoice.id +
    "\\n일자: " +
    invoice.date +
    "\\n내용: " +
    invoice.description +
    "\\n금액: " +
    formatBillingAmount(invoice.amount, invoice.currency) +
    "\\n상태: " +
    labels[invoice.status] +
    "\\n이 파일은 UI 예제에서 생성한 샘플입니다.\\n"
  )
}
export type InvoiceHistoryProps = {
  invoices?: readonly BillingInvoice[]
  statusFilter?: InvoiceFilter
  onStatusFilterChange?: (value: InvoiceFilter) => void
  onDownload?: (
    invoice: BillingInvoice,
    context: BillingRequestContext,
  ) => Promise<void> | void
  accountKey?: string
  disabled?: boolean
}
export default function InvoiceHistoryExample({
  invoices = sampleData.invoices as BillingInvoice[],
  statusFilter,
  onStatusFilterChange,
  onDownload,
  accountKey = "demo",
  disabled = false,
}: InvoiceHistoryProps = {}) {
  const entries = billingInvoices(invoices)
  const [localFilter, setLocalFilter] = useState<InvoiceFilter>("all")
  const [lastId, setLastId] = useState("")
  const filter = statusFilter ?? localFilter
  const visible = entries.filter(
    (invoice) => filter === "all" || invoice.status === filter,
  )
  const request = useBillingRequest(
    disabled,
    JSON.stringify([accountKey, entries]),
  )
  function download(id: string) {
    const invoice = entries.find((entry) => entry.id === id)
    if (!invoice) return
    setLastId(id)
    void request.run(async (context) => {
      if (onDownload) {
        await onDownload(invoice, context)
        return
      }
      const url = URL.createObjectURL(
        new Blob(["\\ufeff" + sampleInvoiceText(invoice)], {
          type: "text/plain;charset=utf-8",
        }),
      )
      try {
        const link = document.createElement("a")
        link.href = url
        link.download =
          "sample-" +
          invoice.id.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 80) +
          ".txt"
        link.click()
      } finally {
        setTimeout(() => URL.revokeObjectURL(url), 1000)
      }
    })
  }
  return (
    <BillingExampleFrame
      title="지난 결제도 투명하게."
      description="상태를 필터링하고 청구 내역을 확인하세요."
      wide
      demo={!onDownload}
    >
      <div className="sul-billing-tools">
        <span>청구서 {visible.length}건</span>
        <Select
          value={filter}
          disabled={disabled || request.busy}
          onValueChange={(value) => {
            const next = value as InvoiceFilter
            if (!Object.hasOwn(labels, next)) return
            if (statusFilter === undefined) setLocalFilter(next)
            onStatusFilterChange?.(next)
          }}
        >
          <SelectTrigger aria-label="청구서 상태">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(labels).map(([key, label]) => (
              <SelectItem
                value={key}
                key={key}
              >
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <ul className="sul-billing-invoices">
        {visible.map((invoice) => (
          <li key={invoice.id}>
            <div>
              <strong>{invoice.id}</strong>
              <small>
                {invoice.date} · {invoice.description}
              </small>
            </div>
            <Badge
              variant={invoice.status === "pending" ? "secondary" : "outline"}
            >
              {labels[invoice.status]}
            </Badge>
            <strong>
              {formatBillingAmount(invoice.amount, invoice.currency)}
            </strong>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={
                invoice.id +
                (onDownload ? " 청구서 다운로드" : " 샘플 청구서 다운로드")
              }
              disabled={disabled || request.busy}
              onClick={() => download(invoice.id)}
            >
              <Download aria-hidden="true" />
            </Button>
          </li>
        ))}
      </ul>
      {!visible.length && (
        <p role="status">
          {entries.length
            ? "조건에 맞는 청구서가 없습니다."
            : "표시할 청구서가 없습니다."}
        </p>
      )}
      <BillingResult
        request={request}
        retry={() => download(lastId)}
        disabled={disabled}
        success={
          onDownload
            ? "청구서 요청을 처리했습니다."
            : "샘플 청구서를 내려받았습니다."
        }
      />
    </BillingExampleFrame>
  )
}
`,Ke=`"use client"
import { useEffect, useId, useRef, useState } from "react"
import { Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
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
import { BillingExampleFrame } from "./BillingExampleFrame"
import {
  BillingResult,
  billingRecords,
  useBillingRequest,
  type BillingRequestContext,
} from "./billing-shared"
import sampleData from "@/sample-data/previews/payment-methods.samples.json"
export { BillingActionError } from "./billing-shared"
export type PaymentMethod = { id: string; brand: string; last4: string }
export function billingMethods(methods: readonly PaymentMethod[]) {
  return billingRecords(methods).filter(
    (method) =>
      typeof method.brand === "string" &&
      method.brand.trim() &&
      typeof method.last4 === "string" &&
      /^\\d{4}$/.test(method.last4),
  )
}
export type PaymentMethodsProps = {
  methods?: readonly PaymentMethod[]
  onMethodsChange?: (methods: PaymentMethod[]) => void
  defaultMethodId?: string | null
  onDefaultMethodIdChange?: (id: string) => void
  onSetDefault?: (
    method: PaymentMethod,
    context: BillingRequestContext,
  ) => Promise<void> | void
  onRemove?: (
    method: PaymentMethod,
    context: BillingRequestContext,
  ) => Promise<void> | void
  onAdd?: (
    context: BillingRequestContext,
  ) => Promise<PaymentMethod> | PaymentMethod
  accountKey?: string
  disabled?: boolean
}
export default function PaymentMethodsExample({
  methods,
  onMethodsChange,
  defaultMethodId,
  onDefaultMethodIdChange,
  onSetDefault,
  onRemove,
  onAdd,
  accountKey = "demo",
  disabled = false,
}: PaymentMethodsProps = {}) {
  const id = useId()
  const [localMethods, setLocalMethods] = useState<PaymentMethod[]>(
    sampleData.methods,
  )
  const [localDefault, setLocalDefault] = useState(sampleData.defaultMethodId)
  const [removeId, setRemoveId] = useState<string | null>(null)
  const [lastAction, setLastAction] = useState<{
    kind: "default" | "remove" | "add"
    id?: string
  }>({ kind: "add" })
  const sequence = useRef(0)
  const region = useRef<HTMLDivElement>(null)
  const entries = billingMethods(methods ?? localMethods)
  const chosen = defaultMethodId === undefined ? localDefault : defaultMethodId
  const primary =
    chosen === null
      ? null
      : (entries.find((method) => method.id === chosen)?.id ??
        entries[0]?.id ??
        null)
  const removed = entries.find((method) => method.id === removeId)
  const controlled = methods !== undefined
  const request = useBillingRequest(
    disabled,
    JSON.stringify([accountKey, entries, primary]),
  )
  useEffect(() => {
    setRemoveId(null)
  }, [accountKey, disabled])
  useEffect(() => {
    setLocalMethods(sampleData.methods)
    setLocalDefault(sampleData.defaultMethodId)
    sequence.current = 0
  }, [accountKey])
  useEffect(() => {
    if (removeId && !removed) setRemoveId(null)
  }, [removeId, removed])
  function update(next: PaymentMethod[]) {
    if (!controlled) setLocalMethods(next)
    onMethodsChange?.(next)
  }
  function act(kind: "default" | "remove" | "add", methodId?: string) {
    const method = entries.find((entry) => entry.id === methodId)
    if (
      kind !== "add" &&
      (!method || (kind === "remove" && method.id === primary))
    )
      return
    if (
      controlled &&
      ((kind === "add" && !onAdd) ||
        (kind === "default" && !onSetDefault) ||
        (kind === "remove" && !onRemove))
    )
      return
    setLastAction({ kind, id: methodId })
    let created: PaymentMethod | undefined
    void request.run(
      async (context) => {
        if (kind === "default") await onSetDefault?.(method!, context)
        else if (kind === "remove") await onRemove?.(method!, context)
        else {
          created = onAdd
            ? await onAdd(context)
            : {
                id: "demo-added-" + ++sequence.current,
                brand: "Visa",
                last4: String(1000 + sequence.current * 137).slice(-4),
              }
          if (
            !created ||
            billingMethods([created]).length !== 1 ||
            entries.some((entry) => entry.id === created!.id)
          )
            throw new Error("Invalid payment method")
        }
      },
      () => {
        if (kind === "default") {
          if (defaultMethodId === undefined) setLocalDefault(method!.id)
          onDefaultMethodIdChange?.(method!.id)
        }
        if (kind === "remove") {
          update(entries.filter((entry) => entry.id !== methodId))
          setRemoveId(null)
        }
        if (kind === "add") {
          update([...entries, created!])
          if (!entries.length) {
            if (defaultMethodId === undefined) setLocalDefault(created!.id)
            onDefaultMethodIdChange?.(created!.id)
          }
        }
        requestAnimationFrame(() => region.current?.focus())
      },
    )
  }
  return (
    <BillingExampleFrame
      title="결제 수단도 쉽게 관리하세요."
      description="기본 결제 수단과 등록된 카드의 끝 네 자리만 확인하세요."
      demo={!onAdd && !onRemove && !onSetDefault}
    >
      <div
        ref={region}
        tabIndex={-1}
        className="sul-billing-methods"
        aria-label="결제 수단 목록"
      >
        <RadioGroup
          value={primary ?? ""}
          aria-label="기본 결제 수단"
          onValueChange={(value) => act("default", value)}
          disabled={disabled || request.busy || (controlled && !onSetDefault)}
        >
          {entries.map((method) => (
            <div
              className="sul-billing-method"
              key={method.id}
            >
              <Label
                htmlFor={id + "-" + method.id}
                className="sul-billing-method-choice"
              >
                <RadioGroupItem
                  id={id + "-" + method.id}
                  value={method.id}
                  aria-label={
                    method.brand + " " + method.last4 + " 기본 카드로 선택"
                  }
                />
                <span>
                  <strong>
                    {method.brand} · •••• {method.last4}
                  </strong>
                  <small>
                    {primary === method.id
                      ? "기본 결제 수단"
                      : "등록된 결제 수단"}
                  </small>
                </span>
                {primary === method.id && (
                  <Badge variant="secondary">기본</Badge>
                )}
              </Label>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                disabled={
                  disabled ||
                  request.busy ||
                  primary === method.id ||
                  (controlled && !onRemove)
                }
                aria-label={method.last4 + " 카드 삭제"}
                onClick={() => {
                  request.cancel()
                  setRemoveId(method.id)
                }}
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </div>
          ))}
        </RadioGroup>
        {!entries.length && <p role="status">등록된 결제 수단이 없습니다.</p>}
      </div>
      {(!controlled || onAdd) && (
        <Button
          type="button"
          variant="outline"
          disabled={disabled || request.busy}
          onClick={() => act("add")}
        >
          <Plus aria-hidden="true" />
          {onAdd ? "결제 수단 추가" : "예제 카드 추가"}
        </Button>
      )}
      {!removeId && (
        <BillingResult
          request={request}
          retry={() => act(lastAction.kind, lastAction.id)}
          disabled={disabled}
          success="결제 수단 정보를 처리했습니다."
        />
      )}
      <AlertDialog
        open={!!removed}
        onOpenChange={(value) => {
          if (!value && !request.busy) {
            setRemoveId(null)
            request.cancel()
          }
        }}
      >
        <AlertDialogContent
          className="sul-billing-dialog"
          onEscapeKeyDown={(event) => {
            if (request.busy) event.preventDefault()
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            region.current?.focus()
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>결제 수단을 삭제할까요?</AlertDialogTitle>
            <AlertDialogDescription>
              {removed?.brand} · •••• {removed?.last4} 카드를 목록에서
              제거합니다. 기본 결제 수단은 먼저 다른 카드로 변경해야 합니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <BillingResult request={request} />
          <AlertDialogFooter>
            <AlertDialogCancel disabled={request.busy}>취소</AlertDialogCancel>
            <AlertDialogAction
              disabled={disabled || request.busy}
              onClick={(event) => {
                event.preventDefault()
                act("remove", removeId ?? undefined)
              }}
            >
              {request.busy
                ? "삭제 중…"
                : request.error
                  ? "다시 삭제 시도"
                  : "카드 삭제 확인"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </BillingExampleFrame>
  )
}
`,qe=`"use client"

import { FormFeedback } from "@/components/ui/form-feedback"
import { useCallback, useEffect, useRef, useState } from "react"

export type BillingRequestContext = { signal: AbortSignal }
/** 사용자에게 공개해도 되는 오류만 이 타입으로 전달하세요. */
export class BillingActionError extends Error {}

/** 중복 실행을 막고 취소·화면 해제 후 도착한 결과를 무시합니다. */
export function useBillingRequest(disabled = false, resourceKey = "") {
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
    task: (context: BillingRequestContext) => Promise<void> | void,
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
        failure instanceof BillingActionError
          ? failure.message
          : "처리하지 못했습니다. 잠시 후 다시 시도해 주세요.",
      )
      setStatus("error")
    }
  }
  return { status, error, busy: status === "loading", run, cancel }
}

export function billingRecords<T extends { id: string }>(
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
export function billingDemoDelay(signal: AbortSignal, milliseconds = 700) {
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

export type BillingPeriod = "monthly" | "annual"
export type BillingPlan = {
  id: string
  name: string
  monthlyPrice: number
  annualMonthlyPrice: number
  currency: string
  features: readonly string[]
  recommended?: boolean
}
export function billingPlans(plans: readonly BillingPlan[]) {
  return billingRecords(plans).filter(
    (plan) =>
      typeof plan.name === "string" &&
      plan.name.trim() &&
      Number.isFinite(plan.monthlyPrice) &&
      plan.monthlyPrice >= 0 &&
      Number.isFinite(plan.annualMonthlyPrice) &&
      plan.annualMonthlyPrice >= 0 &&
      typeof plan.currency === "string" &&
      /^[A-Z]{3}$/.test(plan.currency) &&
      Array.isArray(plan.features),
  )
}
export function formatBillingAmount(value: number, currency = "KRW") {
  if (!Number.isFinite(value)) return "금액 확인 필요"
  try {
    return new Intl.NumberFormat("ko-KR", {
      style: "currency",
      currency,
    }).format(value)
  } catch {
    return "통화 확인 필요"
  }
}
export function validBillingDate(value: string) {
  const match = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(value)
  if (!match) return false
  const date = new Date(0)
  date.setUTCFullYear(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  date.setUTCHours(0, 0, 0, 0)
  return (
    date.getUTCFullYear() === Number(match[1]) &&
    date.getUTCMonth() === Number(match[2]) - 1 &&
    date.getUTCDate() === Number(match[3])
  )
}
export function BillingResult({
  request,
  retry,
  disabled = false,
  success,
}: {
  request: { busy: boolean; error: string; status: string }
  retry?: () => void
  disabled?: boolean
  success?: string
}) {
  if (request.busy)
    return (
      <p
        role="status"
        className="sul-billing-quiet"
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
    <FormFeedback
      tone="success"
      title={success}
    />
  ) : null
}
`,Je=`"use client"
import { useId, type ReactNode } from "react"
import { CreditCard } from "lucide-react"
import "./billing-example.css"
export function BillingExampleFrame({
  title,
  description,
  children,
  wide = false,
  demo = true,
}: {
  title: string
  description: string
  children: ReactNode
  wide?: boolean
  demo?: boolean
}) {
  const id = useId()
  return (
    <section
      className="sul-billing-example"
      data-wide={wide}
      aria-labelledby={id}
    >
      <header className="sul-billing-heading">
        <CreditCard aria-hidden="true" />
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="sul-billing-content">{children}</div>
      <p className="sul-billing-note">
        {demo
          ? "예시 금액과 가상 데이터입니다. 실제 결제는 진행되지 않습니다."
          : "처리 결과와 적용 시점은 연결된 서비스에서 확인하세요."}
      </p>
    </section>
  )
}
`,Ye=`.sul-billing-example {
  width: min(100%, var(--space-660));
  min-width: 0;
  margin: 0 auto;
  padding: var(--space-28);
  color: var(--foreground);
  background: var(--card);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
}
.sul-billing-example[data-wide="true"] {
  width: min(100%, var(--space-1120));
}
.sul-billing-heading {
  margin-bottom: var(--space-24);
}
.sul-billing-heading > svg {
  width: var(--space-40);
  height: var(--space-40);
  padding: var(--space-10);
  margin-bottom: var(--space-18);
  border-radius: var(--radius);
  background: var(--muted);
}
.sul-billing-heading h3 {
  margin: 0 0 var(--space-10);
  font-size: var(--font-23);
  font-weight: 600;
  line-height: 1.6;
  word-break: keep-all;
  overflow-wrap: anywhere;
}
.sul-billing-heading p,
.sul-billing-quiet,
.sul-billing-note {
  color: var(--muted-foreground);
  line-height: 1.8;
  overflow-wrap: anywhere;
  font-size: var(--font-14);
}
.sul-billing-content {
  display: grid;
  gap: var(--space-20);
  min-width: 0;
}
.sul-billing-example [data-slot="button"],
.sul-billing-example [data-slot="toggle-group-item"],
.sul-billing-example [data-slot="select-trigger"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}
.sul-billing-example [data-slot="button"] {
  white-space: normal;
  height: auto;
  padding-top: var(--space-10);
  padding-bottom: var(--space-10);
}
.sul-billing-content > [data-slot="button"],
.sul-billing-content > [data-slot="toggle-group"] {
  justify-self: start;
  max-width: 100%;
}
.sul-billing-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-12);
  min-width: 0;
}
.sul-billing-tools [data-slot="select-trigger"] {
  width: min(100%, var(--space-180));
}
.sul-billing-plans {
  display: grid;
  grid-template-columns: repeat(
    auto-fit,
    minmax(min(100%, var(--space-220)), 1fr)
  );
  gap: var(--space-16);
  min-width: 0;
}
.sul-billing-plan {
  display: flex;
  flex-direction: column;
  gap: var(--space-16);
  padding: var(--space-22);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
  min-width: 0;
}
.sul-billing-plan[data-selected="true"] {
  border-color: var(--primary);
  outline: var(--space-1) solid var(--primary);
}
.sul-billing-plan h4 {
  font-size: var(--font-20);
  font-weight: 600;
  overflow-wrap: anywhere;
}
.sul-billing-price {
  font-size: clamp(var(--font-24), 3vw, var(--font-32));
  font-weight: 650;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.sul-billing-price small {
  margin-left: var(--space-6);
  font-size: var(--font-14);
  font-weight: 400;
  color: var(--muted-foreground);
}
.sul-billing-plan ul {
  display: grid;
  gap: var(--space-12);
  padding: 0;
  margin: 0 0 var(--space-8);
  list-style: none;
  flex: 1;
}
.sul-billing-plan li {
  display: flex;
  gap: var(--space-8);
  align-items: flex-start;
  overflow-wrap: anywhere;
  line-height: 1.7;
  font-size: var(--font-14);
}
.sul-billing-plan li svg {
  flex-shrink: 0;
  width: var(--space-16);
  height: var(--space-16);
  margin-top: var(--space-4);
}
.sul-billing-plan button {
  width: 100%;
}
.sul-billing-field {
  display: grid;
  gap: var(--space-10);
}
.sul-billing-field [data-slot="select-trigger"] {
  width: 100%;
}
.sul-billing-summary {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--space-16);
  padding: var(--space-20);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
  overflow-wrap: anywhere;
}
.sul-billing-summary strong {
  text-align: end;
}
.sul-billing-summary > span {
  line-height: 1.7;
}
.sul-billing-meters {
  display: grid;
  gap: var(--space-28);
}
.sul-billing-meter {
  display: grid;
  gap: var(--space-12);
}
.sul-billing-meter > div:first-child {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-10);
}
.sul-billing-warning {
  color: var(--foreground);
  font-size: var(--font-14);
  line-height: 1.7;
  overflow-wrap: anywhere;
}
.sul-billing-invoices {
  display: grid;
  list-style: none;
  margin: 0;
  padding: 0;
}
.sul-billing-invoices > li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto var(--space-44);
  align-items: center;
  gap: var(--space-16);
  padding: var(--space-18) 0;
  border-bottom: var(--theme-border-width) solid var(--border);
  min-width: 0;
}
.sul-billing-invoices > li > div {
  display: grid;
  gap: var(--space-6);
  min-width: 0;
  overflow-wrap: anywhere;
}
.sul-billing-invoices small,
.sul-billing-method small {
  color: var(--muted-foreground);
  line-height: 1.7;
  font-size: var(--font-13);
}
.sul-billing-invoices strong {
  overflow-wrap: anywhere;
}
.sul-billing-methods {
  min-width: 0;
}
.sul-billing-method {
  display: flex;
  gap: var(--space-10);
  align-items: center;
  min-width: 0;
  padding: var(--space-16);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-billing-method-choice {
  display: flex;
  flex: 1;
  align-items: center;
  flex-wrap: wrap;
  min-height: var(--space-44);
  gap: var(--space-12);
  min-width: 0;
  cursor: pointer;
}
.sul-billing-method-choice > span {
  display: grid;
  gap: var(--space-6);
  min-width: 0;
  overflow-wrap: anywhere;
}
.sul-billing-method-choice strong {
  line-height: 1.7;
}
.sul-billing-summary:focus-visible,
.sul-billing-methods:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-4);
}
.sul-billing-note {
  margin-top: var(--space-24);
  padding-top: var(--space-20);
  border-top: var(--theme-border-width) solid var(--border);
  font-size: var(--font-12);
}
.sul-billing-dialog {
  color: var(--foreground);
  border-radius: var(--radius);
  overflow-wrap: anywhere;
}
.sul-billing-dialog button {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  white-space: normal;
}
.sul-billing-example [data-slot="alert-title"],
.sul-billing-dialog [data-slot="alert-title"] {
  display: block;
  overflow: visible;
  -webkit-line-clamp: unset;
}
@media (max-width: 600px) {
  .sul-billing-example {
    padding: var(--space-20);
  }
  .sul-billing-heading h3 {
    font-size: var(--font-20);
  }
  .sul-billing-plans {
    grid-template-columns: minmax(0, 1fr);
  }
  .sul-billing-invoices > li {
    grid-template-columns: minmax(0, 1fr) var(--space-44);
    gap: var(--space-10);
  }
  .sul-billing-invoices > li > div {
    grid-column: 1;
  }
  .sul-billing-invoices > li > button {
    grid-column: 2;
    grid-row: 1 / span 3;
  }
  .sul-billing-invoices > li > [data-slot="badge"] {
    justify-self: start;
  }
  .sul-billing-method {
    padding: var(--space-12);
  }
}
`,j=[`PlanComparison`,`ChangePlan`,`UsageMeter`,`InvoiceHistory`,`PaymentMethods`];function Xe(t){let n=[He,Ue,We,Ge,Ke][t];if(!n)throw Error(`알 수 없는 결제 예제: `+t);let r=e(n,j[t]+`Example.tsx`);return[r[0],{path:`billing-shared.tsx`,content:qe},{path:`BillingExampleFrame.tsx`,content:Je},{path:`billing-example.css`,content:Ye},...r.slice(1)]}var M=[[`accountKey / disabled`,`string / boolean`,`계정이 바뀌면 accountKey를 갱신하세요. 이전 요청을 취소하고 늦은 결과를 무시합니다. 호스트도 signal을 실제 요청에 연결해야 합니다.`],[`BillingActionError`,`Error`,`공개 가능한 오류 메시지만 이 타입으로 전달하세요. 일반 예외는 안전한 안내로 표시합니다.`]];function N(e){let t=[{components:[`button`,`badge`,`toggle-group`,`form-feedback`],docs:[`button`,`badge`,`toggle-group`],integration:`고유 id가 있는 plans를 전달합니다. monthlyPrice는 월간 월 요금, annualMonthlyPrice는 연간 계약의 월 환산 금액이며 연간 총액은 12배입니다. 기간과 선택은 선택적으로 제어하며 제어 값은 콜백에서 반영하세요. onSelect는 플랜 선택 요청이며 실제 구독·세금·할인·결제는 호스트가 검증합니다.`,props:[[`plans`,`readonly BillingPlan[]`,`id·name·monthlyPrice·annualMonthlyPrice·currency·features 및 선택적 recommended입니다. 기본 JSON은 가상 가격표입니다.`],[`period / onPeriodChange`,`monthly | annual / 함수`,`월간과 연간을 선택하며 기간 변경 시 선택 해제를 요청합니다.`],[`selectedPlanId / onSelectedPlanIdChange`,`string | null / 함수`,`선택 상태를 제어합니다. 처리 성공 후 새 id를 전달합니다.`],[`onSelect`,`(plan, period, {signal}) => Promise<void> | void`,`서비스의 플랜 선택을 연결합니다. 중복 요청을 막고 실패 시 재시도를 제공합니다.`],...M]},{components:[`button`,`label`,`select`,`alert-dialog`,`form-feedback`],docs:[`select`,`alert-dialog`,`button`],integration:`currentPlanId와 plans로 현재 플랜을 확인하고 onChangePlan(plan, {signal})에서 변경을 처리합니다. 취소가 기본 초점이며 확인 요청 성공 후에만 상태를 갱신하고 닫습니다. 실제 요금 청구·일할 계산·세금·적용 시점은 서버가 검증하고 effectiveDateLabel로 정확한 안내를 전달하세요.`,props:[[`plans / currentPlanId / onCurrentPlanIdChange`,`BillingPlan[] / string / 함수`,`현재 플랜이 목록에 없으면 변경을 막습니다. 제어 값을 전달했다면 성공 콜백에서 반영하세요.`],[`onChangePlan`,`(plan, {signal}) => Promise<void> | void`,`확인 후 변경 요청입니다. 실패하면 창과 오류를 유지하고 다시 시도합니다.`],[`effectiveDateLabel`,`string`,`서비스가 결정한 적용 시점을 전달합니다. 예제는 실제 청구 일정을 계산하지 않습니다.`],...M]},{components:[`button`,`progress`,`form-feedback`],docs:[`progress`,`button`],integration:`호스트 meters는 조회 결과 그대로 표시하고 임의로 한도를 늘리지 않습니다. onRequestIncrease는 변경 요청 이벤트이며 성공해도 호스트가 실제 meters를 갱신해야 합니다. 추가·근접 보기·200개 한도는 기본 메모리 데모에만 표시합니다. null은 무제한, 0은 한도 미설정이며 비율을 나누지 않습니다.`,props:[[`meters`,`readonly UsageMeter[]`,`id·label·value·limit·unit을 전달합니다. 음수·무한 사용량과 잘못된 한도는 제외합니다. 초과 비율은 텍스트로 유지하고 막대만 100%로 제한합니다.`],[`onRequestIncrease`,`(meter, {signal}) => Promise<void> | void`,`실제 한도 변경 요청을 연결합니다. 결제 승인이나 서버 한도 검증을 대신하지 않습니다.`],...M]},{components:[`button`,`badge`,`select`,`form-feedback`],docs:[`select`,`badge`,`button`],integration:`invoices는 날짜 YYYY-MM-DD와 숫자 amount·통화 코드·paid/pending/void 상태를 사용합니다. 음수 환불 금액도 표시합니다. onDownload(invoice, {signal})를 제공하면 샘플 파일을 만들지 않고 호스트 처리만 실행합니다. 실제 청구서 접근 권한과 다운로드는 서버에서 검증하세요. 기본 다운로드는 실제 영수증이 아닌 명시적인 텍스트 샘플입니다.`,props:[[`invoices`,`readonly BillingInvoice[]`,`고유 id·date·description·amount·currency·status를 전달합니다. 유효하지 않은 날짜·금액·중복 id는 제외합니다.`],[`statusFilter / onStatusFilterChange`,`all | paid | pending | void / 함수`,`상태 필터를 제어합니다. 현재 목록과 필터에서 건수를 계산합니다.`],[`onDownload`,`(invoice, {signal}) => Promise<void> | void`,`다운로드를 연결합니다. 실패는 재시도하며 대기 중 중복 다운로드를 막습니다.`],...M]},{components:[`button`,`badge`,`radio-group`,`label`,`alert-dialog`,`form-feedback`],docs:[`radio-group`,`alert-dialog`,`button`],integration:`methods는 제공자가 발급한 식별자·카드 브랜드·끝 네 자리만 받습니다. 실제 카드 번호·보안 코드를 이 컴포넌트에 전달하지 마세요. onAdd는 결제 제공자의 안전한 등록 흐름을 처리하고 새 메타데이터를 반환합니다. 기본 수단 변경·삭제는 성공 후에만 목록을 갱신하며 기본 수단은 삭제할 수 없습니다. 제어형 목록은 콜백에서 새 값을 반영하세요.`,props:[[`methods / onMethodsChange`,`readonly PaymentMethod[] / 함수`,`id·brand·last4를 전달합니다. 빈 식별자·중복 id·네 자리 형식이 아닌 값은 제외합니다.`],[`defaultMethodId / onDefaultMethodIdChange`,`string | null / 함수`,`기본 수단을 제어합니다. 목록에 없는 기본 id는 첫 유효 카드로 표시하며 null은 기본 수단 없음입니다.`],[`onSetDefault / onRemove`,`(method, {signal}) => Promise<void> | void`,`기본 수단 변경과 확인 창 이후 삭제를 연결합니다.`],[`onAdd`,`({signal}) => Promise<PaymentMethod> | PaymentMethod`,`등록된 새 메타데이터를 반환합니다. 중복 또는 잘못된 결과는 성공으로 반영하지 않습니다.`],...M]}][e];if(!t)throw Error(`알 수 없는 결제 안내: `+e);return{...t,summary:j[e]+`Example.tsx와 billing-shared.tsx, BillingExampleFrame.tsx, billing-example.css, 선택별 샘플 JSON·스키마의 여섯 파일을 함께 저장하세요. 미리보기와 제공 코드가 같은 원본입니다.`,source:`src/components/examples/`+j[e]+`Example.tsx`}}var Ze=`"use client"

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
import sampleData from "@/sample-data/previews/delete-confirmation.samples.json"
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
`,Qe=`"use client"

import { useRef, useState } from "react"
import { CheckCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FormFeedback } from "@/components/ui/form-feedback"
import { FeedbackExampleFrame } from "./FeedbackExampleFrame"
import {
  feedbackRecords,
  useFeedbackRequest,
  type FeedbackRequestContext,
} from "./feedback-request"
import sampleData from "@/sample-data/previews/notification-center.samples.json"
export { FeedbackActionError } from "./feedback-request"
export type FeedbackNotification = {
  id: string
  title: string
  text: string
  time: string
}
export type NotificationCenterProps = {
  notifications?: readonly FeedbackNotification[]
  readIds?: readonly string[]
  onReadIdsChange?: (ids: string[]) => void
  unreadOnly?: boolean
  onUnreadOnlyChange?: (value: boolean) => void
  onMarkRead?: (
    ids: readonly string[],
    context: FeedbackRequestContext,
  ) => Promise<void> | void
  disabled?: boolean
}
export default function NotificationCenterExample({
  notifications = sampleData.notifications,
  readIds,
  onReadIdsChange,
  unreadOnly,
  onUnreadOnlyChange,
  onMarkRead,
  disabled = false,
}: NotificationCenterProps = {}) {
  const entries = feedbackRecords(notifications)
  const [localRead, setLocalRead] = useState<string[]>([])
  const [localFilter, setLocalFilter] = useState(false)
  const filterButton = useRef<HTMLButtonElement>(null)
  const lastIds = useRef<string[]>([])
  const request = useFeedbackRequest(
    disabled,
    JSON.stringify(entries.map((entry) => entry.id)),
  )
  const read = new Set(
    (readIds ?? localRead).filter((id) =>
      entries.some((entry) => entry.id === id),
    ),
  )
  const currentRead = useRef(read)
  currentRead.current = read
  const filtered = unreadOnly ?? localFilter
  const unread = entries.filter((entry) => !read.has(entry.id))
  const visible = filtered ? unread : entries
  function mark(ids: readonly string[]) {
    const targets = [...new Set(ids)].filter(
      (id) => entries.some((entry) => entry.id === id) && !read.has(id),
    )
    if (!targets.length) return
    lastIds.current = targets
    void request.run(
      (context) => onMarkRead?.(targets, context),
      () => {
        const next = [...new Set([...currentRead.current, ...targets])]
        if (readIds === undefined) setLocalRead(next)
        onReadIdsChange?.(next)
        if (filtered) requestAnimationFrame(() => filterButton.current?.focus())
      },
    )
  }
  return (
    <FeedbackExampleFrame
      title="팀의 소식을 놓치지 않게."
      description="읽음 처리와 읽지 않은 알림 필터를 사용해 보세요."
    >
      <div className="sul-feedback-tools">
        <Button
          ref={filterButton}
          type="button"
          variant="outline"
          aria-pressed={filtered}
          disabled={disabled || request.busy}
          onClick={() => {
            if (unreadOnly === undefined) setLocalFilter(!filtered)
            onUnreadOnlyChange?.(!filtered)
          }}
        >
          읽지 않음 {unread.length}
        </Button>
        <Button
          type="button"
          variant="ghost"
          disabled={disabled || request.busy || !unread.length}
          onClick={() => mark(unread.map((entry) => entry.id))}
        >
          <CheckCheck aria-hidden="true" />
          모두 읽음
        </Button>
      </div>
      <p
        className="sul-feedback-quiet"
        role="status"
      >
        {request.busy
          ? "읽음 상태를 저장하는 중입니다…"
          : "읽지 않은 알림 " + unread.length + "개"}
      </p>
      {request.error && (
        <FormFeedback
          tone="error"
          title="읽음 상태를 저장하지 못했습니다."
          onRetry={() => mark(lastIds.current)}
          busy={disabled || request.busy}
        >
          {request.error}
        </FormFeedback>
      )}
      <div
        className="sul-feedback-notifications"
        aria-busy={request.busy}
      >
        {visible.map((entry) => (
          <Button
            type="button"
            variant="ghost"
            className="sul-feedback-notification"
            key={entry.id}
            data-read={read.has(entry.id)}
            disabled={disabled || request.busy}
            onClick={() => mark([entry.id])}
          >
            <span
              className="sul-feedback-dot"
              aria-hidden="true"
            />
            <span>
              <strong>{entry.title}</strong>
              <small>{entry.text}</small>
              <small>
                {read.has(entry.id) ? "읽음" : "읽지 않음"} · {entry.time}
              </small>
            </span>
          </Button>
        ))}
        {!visible.length && (
          <p className="sul-feedback-quiet">
            {entries.length
              ? "읽지 않은 알림이 없습니다."
              : "아직 도착한 알림이 없습니다."}
          </p>
        )}
      </div>
    </FeedbackExampleFrame>
  )
}
`,$e=`"use client"

import { useRef, useState } from "react"
import { Folder, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ContentState } from "@/components/ui/content-state"
import { FormFeedback } from "@/components/ui/form-feedback"
import { FeedbackExampleFrame } from "./FeedbackExampleFrame"
import {
  feedbackRecords,
  useFeedbackRequest,
  type FeedbackRequestContext,
} from "./feedback-request"
import sampleData from "@/sample-data/previews/empty-project-state.samples.json"
export { FeedbackActionError } from "./feedback-request"
export type EmptyStateProject = { id: string; name: string }
export type EmptyProjectStateProps = {
  projects?: readonly EmptyStateProject[]
  onCreate?: (
    context: FeedbackRequestContext,
  ) => Promise<EmptyStateProject> | EmptyStateProject
  onNotice?: (message: string) => void
  disabled?: boolean
}
export default function EmptyProjectStateExample({
  projects,
  onCreate,
  onNotice,
  disabled = false,
}: EmptyProjectStateProps = {}) {
  const [localProjects, setLocalProjects] = useState<EmptyStateProject[]>([])
  const region = useRef<HTMLDivElement>(null)
  const records = feedbackRecords(projects ?? localProjects)
  const request = useFeedbackRequest(
    disabled,
    JSON.stringify(records.map((record) => record.id)),
  )
  const controlled = projects !== undefined
  function create() {
    let created: EmptyStateProject | undefined
    void request.run(
      async (context) => {
        created = onCreate ? await onCreate(context) : sampleData.project
        if (
          !created ||
          typeof created.id !== "string" ||
          !created.id.trim() ||
          typeof created.name !== "string" ||
          !created.name.trim()
        )
          throw new Error("Invalid project")
      },
      () => {
        if (!controlled) setLocalProjects((current) => [...current, created!])
        onNotice?.("프로젝트를 만들었습니다.")
        requestAnimationFrame(() => region.current?.focus())
      },
    )
  }
  return (
    <FeedbackExampleFrame
      title="아무것도 없을 때도, 다음 행동은 명확하게."
      description="첫 항목을 만들면 빈 화면이 목록으로 바뀝니다."
    >
      <div
        className="sul-feedback-state"
        ref={region}
        tabIndex={-1}
        aria-label="프로젝트 목록"
      >
        {records.length ? (
          <ul className="sul-feedback-projects">
            {records.map((project) => (
              <li key={project.id}>
                <Folder aria-hidden="true" />
                <strong>{project.name}</strong>
                {!controlled && !onCreate && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="예제 프로젝트 비우기"
                    disabled={disabled || request.busy}
                    onClick={() => {
                      request.cancel()
                      setLocalProjects([])
                      requestAnimationFrame(() => region.current?.focus())
                    }}
                  >
                    <Trash2 aria-hidden="true" />
                  </Button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <ContentState
            state="empty"
            title="아직 프로젝트가 없어요."
            description="작은 아이디어 하나부터 시작해 보세요."
            actionLabel={request.busy ? "만드는 중…" : "첫 프로젝트 만들기"}
            onAction={controlled && !onCreate ? undefined : create}
            busy={disabled || request.busy}
          />
        )}
      </div>
      {request.error && (
        <FormFeedback
          tone="error"
          title="프로젝트를 만들지 못했습니다."
          onRetry={create}
          busy={disabled || request.busy}
        >
          {request.error}
        </FormFeedback>
      )}
      {request.busy && <p role="status">프로젝트를 만드는 중입니다…</p>}
    </FeedbackExampleFrame>
  )
}
`,et=`"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ContentState } from "@/components/ui/content-state"
import { FormFeedback } from "@/components/ui/form-feedback"
import { FeedbackExampleFrame } from "./FeedbackExampleFrame"
import {
  FeedbackActionError,
  feedbackDemoDelay,
  useFeedbackRequest,
  type FeedbackRequestContext,
} from "./feedback-request"
import sampleData from "@/sample-data/previews/loading-and-error.samples.json"
export { FeedbackActionError } from "./feedback-request"
export type LoadedProject = { id: string; name: string; status: string }
export type LoadingAndErrorProps = {
  onLoad?: (
    context: FeedbackRequestContext,
  ) => Promise<LoadedProject> | LoadedProject
  resourceKey?: string
  disabled?: boolean
}
export default function LoadingAndErrorExample({
  onLoad,
  resourceKey = "demo-project",
  disabled = false,
}: LoadingAndErrorProps = {}) {
  const [project, setProject] = useState<LoadedProject | null>(null)
  const request = useFeedbackRequest(disabled, resourceKey)
  const result = useRef<HTMLDivElement>(null)
  useEffect(() => {
    setProject(null)
  }, [resourceKey])
  function load(failDemo = false) {
    let loaded: LoadedProject | undefined
    void request.run(
      async (context) => {
        if (onLoad) loaded = await onLoad(context)
        else {
          await feedbackDemoDelay(context.signal)
          if (failDemo)
            throw new FeedbackActionError("연결을 확인하고 다시 시도해 주세요.")
          loaded = sampleData.project
        }
        if (
          !loaded ||
          typeof loaded.id !== "string" ||
          !loaded.id.trim() ||
          typeof loaded.name !== "string" ||
          typeof loaded.status !== "string"
        )
          throw new Error("Invalid project")
      },
      () => {
        setProject(loaded!)
        requestAnimationFrame(() => result.current?.focus())
      },
    )
  }
  return (
    <FeedbackExampleFrame
      title="기다림과 실패에도 친절하게."
      description="실패 상황을 확인한 뒤 다시 시도해 보세요."
    >
      <div
        className="sul-feedback-state"
        ref={result}
        tabIndex={-1}
        aria-label="프로젝트 불러오기 결과"
      >
        {request.busy ? (
          <ContentState
            state="loading"
            title="불러오는 중…"
            description="프로젝트를 불러오고 있습니다."
          />
        ) : request.error ? (
          <ContentState
            state="error"
            title="불러오지 못했어요."
            description={request.error}
            onAction={() => load()}
            busy={disabled}
          />
        ) : project ? (
          <>
            <FormFeedback
              tone="success"
              title="프로젝트를 불러왔어요."
            >
              {project.name} · {project.status}
            </FormFeedback>
            <Button
              type="button"
              variant="outline"
              disabled={disabled}
              onClick={() => {
                request.cancel()
                setProject(null)
                requestAnimationFrame(() => result.current?.focus())
              }}
            >
              처음으로
            </Button>
          </>
        ) : (
          <>
            <h4>프로젝트 불러오기</h4>
            <p className="sul-feedback-quiet">
              {onLoad
                ? "서비스에서 프로젝트를 불러옵니다."
                : "성공과 실패 두 가지 흐름을 확인할 수 있어요."}
            </p>
            <div className="sul-feedback-tools">
              <Button
                type="button"
                disabled={disabled}
                onClick={() => load()}
              >
                {onLoad ? "프로젝트 불러오기" : "정상 로딩 보기"}
              </Button>
              {!onLoad && (
                <Button
                  type="button"
                  variant="outline"
                  disabled={disabled}
                  onClick={() => load(true)}
                >
                  실패 상황 보기
                </Button>
              )}
            </div>
          </>
        )}
      </div>
    </FeedbackExampleFrame>
  )
}
`,tt=`"use client"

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
`,P=`"use client"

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
`,F=`.sul-feedback-example {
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
`,nt=`"use client"

/** 공통 화면 틀 FeedbackExampleFrame.tsx, feedback-example.css와 JSON/스키마를 함께 복사하세요. */
import { useRef, useState } from "react"
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { FeedbackExampleFrame } from "./FeedbackExampleFrame"
import sampleData from "@/sample-data/previews/inline-alert.samples.json"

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
`;function rt(){let t=e(nt,`InlineAlertExample.tsx`);return[t[0],{path:`FeedbackExampleFrame.tsx`,content:P},{path:`feedback-example.css`,content:F},...t.slice(1)]}var it={components:[`button`,`alert`,`toggle-group`],docs:[`alert`,`toggle-group`,`button`],integration:`알림 내용은 messages로 전달하고 선택·표시 상태는 선택적으로 props와 콜백으로 제어합니다. 제어 값을 전달했다면 콜백의 새 값을 반영하세요. 기본 예제는 JSON을 import하여 메모리에서 동작합니다. 실제 저장·조회·토스트 대기열은 사용하는 서비스가 연결합니다.`,summary:`알림 TSX, 공통 화면 틀 FeedbackExampleFrame.tsx, 범위가 제한된 feedback-example.css, inline-alert.samples.json/schema.json을 함께 제공합니다. 다섯 파일을 함께 복사하면 미리보기와 같은 화면을 사용합니다.`,props:[[`messages`,`readonly InlineAlertMessage[]`,`고유하고 비어 있지 않은 id, label, title, description, tone(success/error/warning/info)을 전달합니다. 기본 예제는 별도 JSON을 import합니다.`],[`selectedId / onSelectedIdChange`,`string / (id: string) => void`,`알림 종류를 제어합니다. 생략하면 컴포넌트 메모리에서 선택합니다. 현재 목록에 없는 id는 첫 알림으로 표시합니다.`],[`visible / onVisibleChange`,`boolean / (visible: boolean) => void`,`표시 여부를 제어합니다. 제어 값을 전달했다면 콜백에서 새 값을 반영하세요. 기본값은 숨김입니다.`],[`disabled`,`boolean`,`종류 선택·표시·닫기를 잠급니다. 이미 표시한 알림 내용은 유지합니다.`],[`실제 API/알림 연결`,`호스트 책임`,`이 예제는 전달받은 알림을 표시합니다. 저장·네트워크 요청이나 공통 토스트 대기열을 실행하지 않습니다.`]]},I=[`InlineAlert`,`DeleteConfirmation`,`NotificationCenter`,`EmptyProjectState`,`LoadingAndError`];function at(t){if(t===0)return rt();let n=[Ze,Qe,$e,et][t-1];if(!n)throw Error(`알 수 없는 피드백 예제: `+t);let r=e(n,I[t]+`Example.tsx`);return[r[0],{path:`feedback-request.ts`,content:tt},{path:`FeedbackExampleFrame.tsx`,content:P},{path:`feedback-example.css`,content:F},...r.slice(1)]}var L=[[`disabled`,`boolean`,`화면 동작을 잠그고 진행 중 요청의 signal을 취소합니다. 호스트도 signal을 실제 요청에 연결하세요.`],[`FeedbackActionError`,`Error`,`사용자에게 보여도 되는 오류만 이 타입으로 전달합니다. 일반 예외의 상세 내용은 공개하지 않습니다.`]];function R(e){if(e===0)return{...it,source:`src/components/examples/InlineAlertExample.tsx`};let t=[{components:[`button`,`alert-dialog`,`form-feedback`],docs:[`alert-dialog`,`button`,`alert`],integration:`project와 선택적 deleted/onDeletedChange를 전달하고 onDelete(project, {signal})를 연결하세요. 성공한 뒤에만 삭제 상태와 창을 갱신하며 실패 시 창을 유지합니다. 대기 중 중복 실행·취소·Escape를 막습니다. 실제 삭제를 연결한 경우 onRestore 없이는 복구를 제공하지 않습니다. 서버 권한과 실제 삭제·복구는 호스트 책임입니다.`,props:[[`project / deleted / onDeletedChange`,`DeleteProject / boolean / 함수`,`대상 id·이름·설명과 삭제 상태를 전달합니다. 제어 상태를 제공하면 변경 콜백을 반영하세요.`],[`onDelete / onRestore`,`(project, {signal}) => Promise<void> | void`,`성공 시 resolve하고 실패 시 throw합니다. 복구 기능은 실제 복구 콜백이 있어야 활성화됩니다.`],[`onNotice`,`(message: string) => void`,`삭제·복구 완료 안내를 연결합니다.`],...L]},{components:[`button`,`form-feedback`],docs:[`button`,`alert`],integration:`고유 id가 있는 notifications를 전달합니다. readIds/onReadIdsChange와 unreadOnly/onUnreadOnlyChange는 선택적 제어 계약입니다. 제어 값은 콜백에서 갱신하세요. onMarkRead(ids, {signal})가 성공한 뒤 읽음 상태를 요청하고 실패는 재시도할 수 있습니다. 기본값은 메모리 예제이며 실제 저장은 하지 않습니다.`,props:[[`notifications`,`readonly FeedbackNotification[]`,`id·title·text·time을 전달합니다. 빈 id와 중복 id는 제외하며 첫 항목을 유지합니다.`],[`readIds / onReadIdsChange`,`readonly string[] / 함수`,`현재 목록의 id만 집계합니다. 성공 후 새 읽음 목록을 전달합니다.`],[`unreadOnly / onUnreadOnlyChange`,`boolean / 함수`,`읽지 않은 알림 필터를 제어합니다.`],[`onMarkRead`,`(ids, {signal}) => Promise<void> | void`,`읽음 저장을 연결합니다. 대기 중 중복 실행을 막고 실패하면 상태를 유지합니다.`],...L]},{components:[`button`,`content-state`,`form-feedback`],docs:[`empty`,`button`,`alert`],integration:`onCreate({signal})에서 생성한 프로젝트의 id·name을 반환하세요. projects를 전달하면 호스트가 생성 결과를 목록에 반영합니다. 제어 목록에 생성 콜백이 없으면 만들기 버튼을 숨깁니다. 실제 생성 콜백이 연결된 경우 예제 비우기 버튼을 숨깁니다. 기본 예제는 메모리에서만 동작합니다.`,props:[[`projects`,`readonly EmptyStateProject[]`,`생략하면 예제 목록을 메모리에서 관리합니다. 전달하면 호스트가 목록을 제어합니다.`],[`onCreate`,`({signal}) => Promise<EmptyStateProject> | EmptyStateProject`,`생성 결과를 반환합니다. 빈 id·이름은 성공으로 처리하지 않습니다.`],[`onNotice`,`(message: string) => void`,`생성 완료 안내를 연결합니다.`],...L]},{components:[`button`,`content-state`,`form-feedback`,`skeleton`],docs:[`skeleton`,`alert`,`button`],integration:`onLoad({signal})에서 id·name·status가 있는 프로젝트를 반환하세요. 실패 후 다시 시도는 같은 콜백을 실행합니다. resourceKey를 바꾸면 이전 요청과 표시 결과를 초기화합니다. 기본 성공·실패 버튼은 메모리 데모이며 실제 콜백이 있으면 실패 시연 버튼을 숨깁니다.`,props:[[`onLoad`,`({signal}) => Promise<LoadedProject> | LoadedProject`,`성공 결과를 반환하거나 실패를 throw합니다. 일반 예외는 안전한 오류 안내로 표시합니다.`],[`resourceKey`,`string`,`조회 대상이 바뀌면 값을 바꾸세요. 이전 요청을 취소하고 늦은 결과를 무시합니다.`],...L]}][e-1];if(!t)throw Error(`알 수 없는 피드백 안내: `+e);return{...t,summary:I[e]+`Example.tsx와 공통 요청 도우미 feedback-request.ts, 화면 틀 FeedbackExampleFrame.tsx, feedback-example.css, 선택별 샘플 JSON·스키마를 함께 저장하세요. 여섯 파일이 미리보기와 같은 원본을 사용합니다.`,source:`src/components/examples/`+I[e]+`Example.tsx`}}var ot=`"use client"

/** 이 TSX와 navigation-shared.tsx, NavigationExampleFrame.tsx, navigation-example.css,
 * sidebar-navigation.samples.json을 함께 사용하세요. 공통 화면 틀과 스타일이 필요합니다.
 */
import { useId, useState } from "react"
import { PanelLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NavigationExampleFrame } from "./NavigationExampleFrame"
import {
  NavigationContent,
  NavigationItemButton,
  uniqueNavigationItems,
  useNavigationSelection,
  type NavigationItem,
  type NavigationSelectionProps,
  type NavigationStateProps,
} from "./navigation-shared"
import sampleData from "@/sample-data/previews/sidebar-navigation.samples.json"

export type SidebarNavigationViewProps = NavigationStateProps &
  NavigationSelectionProps & {
    items: readonly NavigationItem[]
    collapsed?: boolean
    onCollapsedChange?: (collapsed: boolean) => void
  }
export function SidebarNavigationView({
  items,
  selectedId,
  onSelectedIdChange,
  onNavigate,
  renderContent,
  collapsed,
  onCollapsedChange,
  ...state
}: SidebarNavigationViewProps) {
  const id = useId(),
    list = uniqueNavigationItems(items),
    [active, choose] = useNavigationSelection(
      list,
      selectedId,
      onSelectedIdChange,
    ),
    [localCollapsed, setLocalCollapsed] = useState(false)
  const folded = collapsed ?? localCollapsed,
    unavailable = state.disabled || state.loading || !!state.error
  function toggle() {
    if (unavailable) return
    if (collapsed === undefined) setLocalCollapsed(!folded)
    onCollapsedChange?.(!folded)
  }
  return (
    <NavigationExampleFrame
      {...state}
      title="모든 작업의 출발점."
      description="사이드바를 접거나 메뉴를 선택해 보세요."
    >
      <div
        className="navigation-sidebar"
        data-collapsed={folded}
      >
        <aside>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={folded ? "사이드바 펼치기" : "사이드바 접기"}
            aria-expanded={!folded}
            aria-controls={id}
            disabled={unavailable}
            onClick={toggle}
          >
            <PanelLeft aria-hidden="true" />
          </Button>
          <nav
            id={id}
            aria-label="워크스페이스 메뉴"
          >
            {list.map((item) => (
              <NavigationItemButton
                key={item.id}
                item={item}
                selected={active === item.id}
                disabled={unavailable}
                collapsed={folded}
                onChoose={choose}
                onNavigate={onNavigate}
              />
            ))}
          </nav>
        </aside>
        <NavigationContent
          item={list.find((item) => item.id === active)}
          renderContent={renderContent}
        />
      </div>
    </NavigationExampleFrame>
  )
}
export default function Example({
  items = sampleData.items,
  ...props
}: Omit<SidebarNavigationViewProps, "items"> & {
  items?: readonly NavigationItem[]
} = {}) {
  return (
    <SidebarNavigationView
      {...props}
      items={items}
    />
  )
}
`,st=`"use client"

/** 선택 TSX, navigation-shared.tsx, 공통 화면 틀 NavigationExampleFrame.tsx,
 * navigation-example.css, header-navigation.samples.json을 함께 사용하세요.
 */
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu"
import { NavigationExampleFrame } from "./NavigationExampleFrame"
import {
  NavigationContent,
  NavigationItemButton,
  uniqueNavigationItems,
  useNavigationSelection,
  type NavigationItem,
  type NavigationSelectionProps,
  type NavigationStateProps,
} from "./navigation-shared"
import sampleData from "@/sample-data/previews/header-navigation.samples.json"

export type NavigationWorkspace = { id: string; label: string }
export type HeaderNavigationViewProps = NavigationStateProps &
  NavigationSelectionProps & {
    items: readonly NavigationItem[]
    workspaces: readonly NavigationWorkspace[]
    workspaceId?: string
    onWorkspaceChange?: (id: string) => void
  }
export function HeaderNavigationView({
  items,
  workspaces,
  selectedId,
  onSelectedIdChange,
  onNavigate,
  renderContent,
  workspaceId,
  onWorkspaceChange,
  ...state
}: HeaderNavigationViewProps) {
  const list = uniqueNavigationItems(items),
    spaces = uniqueNavigationItems(workspaces),
    [active, choose] = useNavigationSelection(
      list,
      selectedId,
      onSelectedIdChange,
    ),
    [space, chooseSpace] = useNavigationSelection(
      spaces,
      workspaceId,
      onWorkspaceChange,
    )
  const unavailable = state.disabled || state.loading || !!state.error
  return (
    <NavigationExampleFrame
      {...state}
      title="가볍고 명확한 상단 메뉴."
      description="메뉴와 워크스페이스를 전환해 보세요."
    >
      <div className="navigation-header-shell">
        <header>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="outline"
                aria-label="워크스페이스 선택"
                disabled={unavailable || !spaces.length}
              >
                {spaces.find((item) => item.id === space)?.label ??
                  "워크스페이스 없음"}
                <ChevronDown aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="sul-navigation-popup"
              align="start"
              collisionPadding={16}
            >
              <DropdownMenuLabel>워크스페이스 전환</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup
                value={space}
                onValueChange={(id) => {
                  if (!unavailable) chooseSpace(id)
                }}
              >
                {spaces.map((item) => (
                  <DropdownMenuRadioItem
                    key={item.id}
                    value={item.id}
                    disabled={unavailable}
                  >
                    {item.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <nav aria-label="상단 메뉴">
          {list.map((item) => (
            <NavigationItemButton
              key={item.id}
              item={item}
              selected={active === item.id}
              disabled={unavailable}
              onChoose={choose}
              onNavigate={onNavigate}
            />
          ))}
        </nav>
        <div className="navigation-workspace-label">
          {spaces.find((item) => item.id === space)?.label}
        </div>
        <NavigationContent
          item={list.find((item) => item.id === active)}
          renderContent={renderContent}
        />
      </div>
    </NavigationExampleFrame>
  )
}
export default function Example({
  items = sampleData.items,
  workspaces = sampleData.workspaces,
  ...props
}: Omit<HeaderNavigationViewProps, "items" | "workspaces"> & {
  items?: readonly NavigationItem[]
  workspaces?: readonly NavigationWorkspace[]
} = {}) {
  return (
    <HeaderNavigationView
      {...props}
      items={items}
      workspaces={workspaces}
    />
  )
}
`,ct=`"use client"

/** 이 TSX와 navigation-shared.tsx, 공통 화면 틀 NavigationExampleFrame.tsx,
 * navigation-example.css, project-tabs.samples.json을 함께 사용하세요.
 */
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { NavigationExampleFrame } from "./NavigationExampleFrame"
import {
  uniqueNavigationItems,
  useNavigationSelection,
  type NavigationStateProps,
} from "./navigation-shared"
import sampleData from "@/sample-data/previews/project-tabs.samples.json"

export type NavigationTab = {
  id: string
  label: string
  title: string
  description?: string
  metric?: { label: string; value: string }
  entries?: readonly { id: string; label: string; meta?: string }[]
}
export type ProjectTabsViewProps = NavigationStateProps & {
  tabs: readonly NavigationTab[]
  value?: string
  onValueChange?: (value: string) => void
}
export function ProjectTabsView({
  tabs,
  value,
  onValueChange,
  ...state
}: ProjectTabsViewProps) {
  const list = uniqueNavigationItems(tabs),
    [active, choose] = useNavigationSelection(list, value, onValueChange),
    unavailable = state.disabled || state.loading || !!state.error
  return (
    <NavigationExampleFrame
      {...state}
      title="같은 맥락, 다른 정보."
      description="탭을 클릭하거나 방향키로 이동할 수 있어요."
    >
      {list.length ? (
        <Tabs
          value={active}
          onValueChange={(id) => {
            if (!unavailable) choose(id)
          }}
        >
          <div className="navigation-tabs-scroll">
            <TabsList aria-label="프로젝트 정보">
              {list.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  disabled={unavailable}
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          {list.map((tab) => (
            <TabsContent
              key={tab.id}
              value={tab.id}
            >
              <div className="navigation-tab-panel">
                <h4>{tab.title}</h4>
                {tab.description && <p>{tab.description}</p>}
                {tab.metric && (
                  <div className="navigation-inline-stat">
                    <span>{tab.metric.label}</span>
                    <strong>{tab.metric.value}</strong>
                  </div>
                )}
                {tab.entries && (
                  <ul className="navigation-records">
                    {uniqueNavigationItems(tab.entries).map((entry) => (
                      <li key={entry.id}>
                        <span>{entry.label}</span>
                        {entry.meta && <small>{entry.meta}</small>}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        <p
          role="status"
          className="navigation-empty"
        >
          표시할 탭이 없습니다.
        </p>
      )}
    </NavigationExampleFrame>
  )
}
export default function Example({
  tabs = sampleData.tabs,
  ...props
}: Omit<ProjectTabsViewProps, "tabs"> & {
  tabs?: readonly NavigationTab[]
} = {}) {
  return (
    <ProjectTabsView
      {...props}
      tabs={tabs}
    />
  )
}
`,lt=`"use client"

/** 선택 TSX와 navigation-shared.tsx, NavigationExampleFrame.tsx,
 * navigation-example.css, command-search.samples.json을 함께 사용하세요.
 * 명령 선택 이벤트만 전달합니다. 실제 실행/권한/확인은 호스트가 처리합니다.
 */
import { useEffect, useState } from "react"
import { useCommandState } from "cmdk"
import { ArrowRight, Check, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { NavigationExampleFrame } from "./NavigationExampleFrame"
import {
  uniqueNavigationItems,
  useNavigationSelection,
  type NavigationStateProps,
} from "./navigation-shared"
import sampleData from "@/sample-data/previews/command-search.samples.json"

function NavigationCommandEmpty() {
  const empty = useCommandState((state) => state.filtered.count === 0)
  return empty ? (
    <div
      role="option"
      aria-selected={false}
      aria-disabled="true"
    >
      <CommandEmpty>일치하는 명령이 없습니다.</CommandEmpty>
    </div>
  ) : null
}
export type NavigationCommand = {
  id: string
  label: string
  keywords?: string[]
  disabled?: boolean
}
export type CommandSearchViewProps = NavigationStateProps & {
  commands: readonly NavigationCommand[]
  selectedId?: string
  onSelectCommand?: (command: NavigationCommand) => void
}
export function CommandSearchView({
  commands,
  selectedId,
  onSelectCommand,
  ...state
}: CommandSearchViewProps) {
  const list = uniqueNavigationItems(commands),
    [picked, choose] = useNavigationSelection(
      list,
      selectedId,
      undefined,
      false,
    ),
    [open, setOpen] = useState(false),
    [query, setQuery] = useState("")
  const unavailable = state.disabled || state.loading || !!state.error
  useEffect(() => {
    if (unavailable) setOpen(false)
  }, [unavailable])
  function select(id: string) {
    const item = list.find((item) => item.id === id)
    if (!item || item.disabled || unavailable) return
    choose(id)
    setOpen(false)
    onSelectCommand?.(item)
    state.onNotice?.(item.label + " 명령을 선택했습니다.")
  }
  return (
    <NavigationExampleFrame
      {...state}
      title="필요한 행동으로 바로."
      description="명령을 검색하고 방향키와 Enter로 선택해 보세요."
    >
      <Dialog
        open={open}
        onOpenChange={(value) => {
          if (value && unavailable) return
          if (value) setQuery("")
          setOpen(value)
        }}
      >
        <DialogTrigger asChild>
          <Button
            type="button"
            variant="outline"
            className="navigation-command-trigger"
            disabled={unavailable}
          >
            <Search aria-hidden="true" />
            명령 검색 열기
          </Button>
        </DialogTrigger>
        <DialogContent className="sul-navigation-command-dialog">
          <DialogHeader className="sr-only">
            <DialogTitle>무엇을 할까요?</DialogTitle>
            <DialogDescription>
              명령을 입력하거나 목록에서 선택하세요. 실제 작업은 연결한 서비스가
              처리합니다.
            </DialogDescription>
          </DialogHeader>
          <Command label="명령 검색어">
            <CommandInput
              aria-label="명령 검색어"
              placeholder="프로젝트, 초대, 설정…"
              value={query}
              onValueChange={setQuery}
            />
            <CommandList>
              <NavigationCommandEmpty />
              <CommandGroup heading="작업">
                {list.map((item) => (
                  <CommandItem
                    key={item.id}
                    value={item.id}
                    keywords={[item.label, ...(item.keywords ?? [])]}
                    disabled={item.disabled}
                    onSelect={select}
                  >
                    <Search aria-hidden="true" />
                    <span>{item.label}</span>
                    <ArrowRight aria-hidden="true" />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
      {picked && (
        <div
          className="navigation-command-result"
          role="status"
        >
          <Check aria-hidden="true" />
          <span>
            선택한 명령
            <strong>{list.find((item) => item.id === picked)?.label}</strong>
          </span>
        </div>
      )}
    </NavigationExampleFrame>
  )
}
export default function Example({
  commands = sampleData.commands,
  ...props
}: Omit<CommandSearchViewProps, "commands"> & {
  commands?: readonly NavigationCommand[]
} = {}) {
  return (
    <CommandSearchView
      {...props}
      commands={commands}
    />
  )
}
`,ut=`"use client"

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
import sampleData from "@/sample-data/previews/page-navigation.samples.json"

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
export default function Example({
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
`,dt=`"use client"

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
`,ft=`"use client"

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
`,pt=`.sul-navigation-example {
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
`,z=[`SidebarNavigation`,`HeaderNavigation`,`ProjectTabs`,`CommandSearch`,`PageNavigation`];function mt(t){let n=[ot,st,ct,lt,ut][t];if(!n)throw Error(`Unknown navigation example: `+t);let r=e(n,z[t]+`Example.tsx`);return[r[0],{path:`navigation-shared.tsx`,content:dt},{path:`NavigationExampleFrame.tsx`,content:ft},{path:`navigation-example.css`,content:pt},...r.slice(1)]}var ht=[[`loading / error / onRetry`,`boolean / string / 함수`,`호스트의 로딩·안전한 오류 안내·재시도를 표시합니다. 실제 조회는 호스트가 처리합니다.`],[`disabled`,`boolean`,`메뉴·탭·검색·페이지 조작을 잠급니다.`]],B=[[`selectedId / onSelectedIdChange`,`string / 함수`,`현재 메뉴를 제어합니다. 생략하면 화면 메모리에서 선택을 유지합니다.`],[`onNavigate / item.href`,`함수 / 문자열`,`메뉴는 기본적으로 선택만 바꿉니다. href는 실제 링크이며 라우터 콜백은 필요 시 event.preventDefault()를 호출하고 외부 경로와 selectedId를 동기화하세요.`],[`renderContent`,`(item) => ReactNode`,`선택 메뉴의 본문을 교체합니다.`]];function V(e){let t=[[[`items`,`readonly NavigationItem[]`,`고유하고 안정적인 id·label, 선택적 icon/description/value/metricLabel/href를 전달합니다.`],...B,[`collapsed / onCollapsedChange`,`boolean / 함수`,`사이드바 접기를 제어합니다. 아이콘만 보여도 메뉴 이름은 유지합니다.`]],[[`items / workspaces`,`읽기 전용 배열`,`메뉴와 워크스페이스의 고유 id·label을 전달합니다.`],...B,[`workspaceId / onWorkspaceChange`,`string / 함수`,`워크스페이스 선택을 연결합니다. 다른 공간의 데이터 조회/권한 처리는 호스트가 담당합니다.`]],[[`tabs`,`readonly NavigationTab[]`,`id·label·title과 선택적 설명·지표·목록을 전달합니다.`],[`value / onValueChange`,`string / 함수`,`탭을 제어하며 공통 Tabs의 방향키·Home/End·초점 기능을 사용합니다.`]],[[`commands`,`readonly NavigationCommand[]`,`안정적인 id·label, 선택적 검색 keywords·disabled를 전달합니다.`],[`selectedId / onSelectCommand`,`string / (command) => void`,`명령 선택 이벤트입니다. 실제 실행·실패 표시·권한·확인은 호스트가 처리합니다. 검색은 label/keywords를 사용하며 Escape/바깥 클릭/선택 후 초점이 돌아옵니다.`]],[[`folders / items`,`읽기 전용 배열`,`폴더 id·label·parentId와 자료 id·label·folderId를 전달합니다. 하위 폴더 자료를 포함해 필터합니다.`],[`folderId / onFolderChange`,`string / 함수`,`폴더를 제어합니다. 폴더 변경은 페이지1을 요청합니다.`],[`page / onPageChange / pageSize`,`number / 함수 / number`,`전체 자료를 브라우저에서 나눕니다. 기본3개, 최대100개이며 서버 페이지 조회 계약은 아닙니다. 호스트 제어 시 두 변경 콜백을 반영하세요.`]]][e];if(!t)throw Error(`Unknown navigation guide: `+e);return{source:`src/components/examples/`+z[e]+`Example.tsx`,components:[`button`,`form-feedback`,...[[],[`dropdown-menu`],[`tabs`],[`command`,`dialog`],[]][e]],summary:`선택한 내비게이션 TSX와 navigation-shared.tsx, 공통 화면 틀 NavigationExampleFrame.tsx, 전용 navigation-example.css, 해당 JSON/스키마를 함께 사용하세요. 미리보기와 제공 코드가 같은 원본입니다.`,integration:`데이터는 props와 선택별 JSON으로 전달합니다. 고정 API·라우터·실제 워크스페이스 저장에 의존하지 않습니다. 기본 선택은 메모리 데모이며 서비스 경로·뒤로 가기·권한·데이터 조회는 호스트에 연결합니다. 실제 링크/라우터는 현재 경로와 선택 값을 동기화하세요. 사이드바 예제는 메뉴 접기 패턴이며 전체 앱 레이아웃에는 설치형 sidebar-layout 블록도 사용할 수 있습니다.`,props:[...t,...ht]}}var gt=`"use client"

/** ButtonExampleFrame.tsx와 button-example.css를 함께 사용하세요.
 * 고정 API/저장소를 사용하지 않습니다. 실제 작업은 onAction으로 연결합니다.
 * 연결 전에는 메모리에서만 대기/완료를 시연합니다.
 */
import { useEffect, useRef, useState } from "react"
import { Folder, Loader2, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FormFeedback } from "@/components/ui/form-feedback"
import { ButtonExampleFrame } from "./ButtonExampleFrame"

export type ButtonStyle =
  "default" | "secondary" | "outline" | "ghost" | "link" | "destructive"
export type ButtonAction = { kind: "primary" | "context" }
export type ButtonRequestContext = { signal: AbortSignal }
export type ButtonViewProps = {
  variant: ButtonStyle
  size?: "sm" | "default" | "lg"
  label?: string
  disabled?: boolean
  radius?: number
  onAction?: (
    action: ButtonAction,
    context: ButtonRequestContext,
  ) => Promise<void> | void
  onNotice?: (message: string) => void
}
/** Only explicitly user-safe errors are displayed; other exceptions stay generic. */
export class ButtonActionError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "ButtonActionError"
  }
}
function previewAction(signal: AbortSignal, delay: number) {
  return new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Aborted", "AbortError"))
      return
    }
    const finish = () => {
      signal.removeEventListener("abort", cancel)
      resolve()
    }
    const timer = setTimeout(finish, delay)
    function cancel() {
      clearTimeout(timer)
      signal.removeEventListener("abort", cancel)
      reject(new DOMException("Aborted", "AbortError"))
    }
    signal.addEventListener("abort", cancel, { once: true })
  })
}
export function ButtonView({
  variant,
  size = "default",
  label = "프로젝트 만들기",
  disabled = false,
  radius,
  onAction,
  onNotice,
}: ButtonViewProps) {
  const [pending, setPending] = useState<ButtonAction["kind"] | null>(null)
  const [result, setResult] = useState<{
    tone: "success" | "error"
    title: string
  } | null>(null)
  const mounted = useRef(false),
    controller = useRef<AbortController | null>(null),
    lastAction = useRef<ButtonAction>({ kind: "primary" })
  const unavailable = disabled || pending !== null
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      controller.current?.abort()
      controller.current = null
    }
  }, [])
  useEffect(() => {
    if (disabled) {
      controller.current?.abort()
      controller.current = null
      setPending(null)
      setResult(null)
    }
  }, [disabled])
  async function run(action: ButtonAction) {
    if (disabled || controller.current || !mounted.current) return
    const request = new AbortController()
    controller.current = request
    lastAction.current = action
    setPending(action.kind)
    setResult(null)
    try {
      if (onAction) await onAction(action, { signal: request.signal })
      else
        await previewAction(request.signal, action.kind === "primary" ? 900 : 0)
      if (
        !mounted.current ||
        request.signal.aborted ||
        controller.current !== request
      )
        return
      const title = onAction
        ? "요청한 작업을 완료했습니다."
        : "버튼 동작 미리보기를 완료했습니다."
      setResult({ tone: "success", title })
      try {
        onNotice?.(title)
      } catch {
        /* Observers do not alter the action result. */
      }
    } catch (error) {
      if (
        !mounted.current ||
        request.signal.aborted ||
        controller.current !== request
      )
        return
      setResult({
        tone: "error",
        title:
          error instanceof ButtonActionError && error.message.trim()
            ? error.message
            : "작업을 완료하지 못했습니다. 다시 시도해 주세요.",
      })
    } finally {
      if (mounted.current && controller.current === request) {
        controller.current = null
        setPending(null)
      }
    }
  }
  return (
    <ButtonExampleFrame radius={radius}>
      <span className="button-example-overline">
        YOUR NEXT GREAT IDEA STARTS HERE.
      </span>
      <div className="button-example-focus">
        <Button
          type="button"
          variant={variant}
          size={size}
          disabled={unavailable}
          aria-busy={pending === "primary"}
          onClick={() => void run({ kind: "primary" })}
        >
          {pending === "primary" ? (
            <Loader2
              className="animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Plus aria-hidden="true" />
          )}
          {pending === "primary" ? "처리 중…" : label || "프로젝트 만들기"}
        </Button>
      </div>
      <p className="button-example-description">
        {variant === "ghost"
          ? "고스트 버튼은 기본 배경이 투명합니다. 마우스나 키보드로 강조 상태를 확인하세요."
          : variant === "link"
            ? "링크 모양의 동작 버튼입니다. 실제 페이지 이동은 Button의 asChild와 a를 조합하세요."
            : "클릭해서 로딩과 완료 피드백을 확인해 보세요."}
      </p>
      <div className="button-example-context">
        <span>제품 속에서는 이렇게.</span>
        <div>
          <span>
            <Folder aria-hidden="true" />내 프로젝트
          </span>
          <Button
            type="button"
            variant={variant}
            size="sm"
            disabled={unavailable}
            aria-busy={pending === "context"}
            onClick={() => void run({ kind: "context" })}
          >
            {pending === "context" ? (
              <Loader2
                className="animate-spin"
                aria-hidden="true"
              />
            ) : (
              <Plus aria-hidden="true" />
            )}
            {pending === "context" ? "처리 중…" : "새 프로젝트"}
          </Button>
        </div>
      </div>
      <div className="button-example-feedback">
        {pending ? (
          <FormFeedback title="작업을 처리하고 있습니다." />
        ) : result ? (
          <FormFeedback
            tone={result.tone}
            title={result.title}
            onRetry={
              result.tone === "error" && !disabled
                ? () => void run(lastAction.current)
                : undefined
            }
          />
        ) : (
          <p className="button-example-note">
            {onAction
              ? "연결한 작업의 결과를 이곳에 표시합니다."
              : "메모리 데모입니다. 실제 생성·삭제·저장은 하지 않습니다."}
          </p>
        )}
      </div>
    </ButtonExampleFrame>
  )
}
`,_t=`"use client"

/** 공통 화면 틀과 button-example.css는 선택 버튼 예제의 필수 파일입니다. */
import type { CSSProperties, ReactNode } from "react"
import "./button-example.css"

export function ButtonExampleFrame({
  children,
  radius,
}: {
  children: ReactNode
  radius?: number
}) {
  const style =
    radius !== undefined && Number.isFinite(radius)
      ? ({ "--radius": Math.max(0, radius) + "px" } as CSSProperties)
      : undefined
  return (
    <section
      className="sul-button-example"
      style={style}
    >
      {children}
    </section>
  )
}
`,vt=`.sul-button-example {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: var(--space-32) var(--space-16) var(--space-16);
  color: var(--foreground);
  text-align: center;
}

.sul-button-example .button-example-overline {
  font-size: var(--font-12);
  letter-spacing: 0.12em;
  color: var(--muted-foreground);
  overflow-wrap: anywhere;
}

.sul-button-example .button-example-focus {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: var(--space-120);
}

.sul-button-example [data-slot="button"] {
  max-width: 100%;
  height: auto;
  min-height: calc(var(--theme-control-height) * 44 / 36);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-button-example .button-example-description,
.sul-button-example .button-example-note {
  margin: 0;
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.sul-button-example .button-example-focus [data-size="default"] {
  min-height: calc(var(--theme-control-height) * 48 / 36);
}

.sul-button-example .button-example-focus [data-size="lg"] {
  min-height: calc(var(--theme-control-height) * 52 / 36);
}

.sul-button-example .button-example-context {
  width: 100%;
  max-width: var(--space-360);
  margin: var(--space-32) auto 0;
  overflow: hidden;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  text-align: left;
}

.sul-button-example .button-example-context > span {
  display: block;
  padding: var(--space-12) var(--space-16);
  border-bottom: var(--theme-border-width) solid var(--border);
  background: var(--muted);
  color: var(--foreground);
  font-size: var(--font-12);
}

.sul-button-example .button-example-context > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-12);
  padding: var(--space-16);
}

.sul-button-example .button-example-context > div > span {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  color: var(--foreground);
  font-size: var(--font-14);
}

.sul-button-example .button-example-context > div > span > svg {
  width: var(--space-16);
  height: var(--space-16);
  flex-shrink: 0;
}

.sul-button-example .button-example-feedback {
  max-width: var(--space-360);
  margin: var(--space-20) auto 0;
  text-align: left;
}

.sul-button-example .button-example-feedback [data-slot="alert-description"] {
  margin-top: var(--space-12);
}
`,yt=[`default`,`secondary`,`outline`,`ghost`,`link`,`destructive`];function bt(e,t={}){let n=yt[e];if(!n)throw Error(`Unknown button example: `+e);let r=[`sm`,`default`,`lg`].includes(t.size??``)?t.size:`default`,i=t.radius!==void 0&&Number.isFinite(t.radius)?`radius = `+Math.max(0,t.radius):`radius`;return`"use client"

/** 선택한 버튼 하나의 예제입니다. button-shared.tsx, ButtonExampleFrame.tsx,
 * button-example.css를 함께 복사하세요. 공통 화면 틀과 전용 스타일이 필요합니다.
 * onAction 미연결 시 메모리 데모이며 실제 생성/삭제/저장은 하지 않습니다.
 */
import { ButtonView, type ButtonViewProps } from "./button-shared"

type Props = Omit<ButtonViewProps, "variant">
export default function Example({ size = ${JSON.stringify(r)}, label = ${JSON.stringify(t.label??`프로젝트 만들기`)}, disabled = ${!!t.disabled}, ${i}, ...props }: Props = {}) {
  return (
    <ButtonView
      {...props}
      variant="${n}"
      size={size}
      label={label}
      disabled={disabled}
      radius={radius}
    />
  )
}
export { ButtonView, ButtonActionError } from "./button-shared"
export type { ButtonViewProps, ButtonAction, ButtonRequestContext } from "./button-shared"
`}function xt(e,t={}){return[{path:`Example.tsx`,content:bt(e,t)},{path:`button-shared.tsx`,content:gt},{path:`ButtonExampleFrame.tsx`,content:_t},{path:`button-example.css`,content:vt}]}var St=[[`onAction`,`(action, { signal }) => Promise<void> | void`,`primary/context 동작을 호스트 작업에 연결합니다. 콜백 미연결 시 메모리 데모입니다.`],[`ButtonActionError`,`사용자에게 표시할 오류`,`직접 전달한 안전한 메시지만 표시합니다. 나머지 예외는 일반 안내로 바꿉니다.`],[`size / label / disabled / radius`,`크기 / 문자열 / boolean / 숫자`,`선택한 예제의 버튼과 모서리를 조정합니다. 이 예제는 동작 버튼이며 실제 링크는 Button asChild로 조합하세요.`],[`onNotice`,`(message: string) => void`,`완료 안내를 호스트에 전달합니다. 실제 작업의 취소는 호스트도 signal을 처리해야 합니다.`]],Ct=`"use client"

/** 선택한 TSX, client-table-shared.tsx, 공통 화면 틀 TableExampleFrame.tsx,
 * 전용 team-table.css, payment-history.samples.json을 같은 폴더에 저장하세요.
 * 실제 결제·API 조회·저장은 구현하지 않습니다. rows는 사용하는 서비스에서 전달합니다.
 */
import {
  ClientTable,
  type ClientColumn,
  type ClientTableStateProps,
} from "./client-table-shared"
import sampleData from "@/sample-data/previews/payment-history.samples.json"

export type PaymentRecord = {
  id: string
  invoiceId: string
  date: string
  amount: number
  currency: string
  status: string
}
export type PaymentHistoryViewProps = ClientTableStateProps<PaymentRecord> & {
  formatAmount?: (amount: number, currency: string) => string
  formatDate?: (date: string) => string
}
/** Date-only validation uses UTC fields solely for calendar validity, never timezone conversion. */
export function validPaymentDate(value: string) {
  const match = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(value)
  if (!match) return false
  const year = Number(match[1]),
    month = Number(match[2]),
    day = Number(match[3]),
    date = new Date(0)
  date.setUTCFullYear(year, month - 1, day)
  return (
    year >= 1 &&
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  )
}
export function formatPaymentDate(value: string) {
  return validPaymentDate(value) ? value.replaceAll("-", ".") : "날짜 확인 필요"
}
export function formatPaymentAmount(amount: number, currency: string) {
  if (!Number.isFinite(amount)) return "금액 확인 필요"
  try {
    return new Intl.NumberFormat("ko-KR", {
      style: "currency",
      currency,
    }).format(amount)
  } catch {
    return amount.toLocaleString("ko-KR") + " " + currency
  }
}
export function PaymentHistoryView({
  formatAmount = formatPaymentAmount,
  formatDate = formatPaymentDate,
  ...props
}: PaymentHistoryViewProps) {
  const columns: readonly ClientColumn<PaymentRecord>[] = [
    {
      id: "invoiceId",
      label: "청구 번호",
      value: (row) => row.invoiceId,
      sortable: true,
    },
    {
      id: "date",
      label: "날짜",
      value: (row) => row.date,
      sortValue: (row) => (validPaymentDate(row.date) ? row.date : null),
      sortable: true,
      render: (row) => formatDate(row.date),
    },
    {
      id: "amount",
      label: "금액",
      value: (row) => row.amount,
      sortable: true,
      render: (row) => (
        <div className="client-table-number">
          <strong>{formatAmount(row.amount, row.currency)}</strong>
          <span data-row-muted>{row.currency}</span>
        </div>
      ),
    },
    { id: "status", label: "상태", value: (row) => row.status },
  ]
  const csvColumns = [
    ...columns.slice(0, 3),
    { label: "통화", value: (row: PaymentRecord) => row.currency },
    columns[3],
  ]
  return (
    <ClientTable
      {...props}
      columns={columns}
      csvColumns={csvColumns}
      searchValues={(row) => [
        row.invoiceId,
        row.date,
        formatDate(row.date),
        row.amount,
        formatAmount(row.amount, row.currency),
        row.currency,
        row.status,
      ]}
      title="결제 내역"
      description="청구 내역과 결제 상태를 확인하세요."
      searchLabel="결제 내역 검색"
      searchPlaceholder="청구 번호·날짜·금액 검색"
      statusLabel="결제 상태 필터"
      emptyLabel="등록된 결제 내역이 없습니다."
      loadingLabel="결제 내역을 불러오고 있습니다."
      unit="건"
      filename="payment-history.csv"
      rowLabel={(row) => row.invoiceId}
    />
  )
}
export default function Example({
  rows = sampleData.rows,
  compact = false,
  ...props
}: Omit<PaymentHistoryViewProps, "rows"> & {
  rows?: readonly PaymentRecord[]
} = {}) {
  return (
    <PaymentHistoryView
      {...props}
      rows={rows}
      compact={compact}
    />
  )
}
`,wt=`"use client"

/** 선택한 TSX와 client-table-shared.tsx, TableExampleFrame.tsx, team-table.css,
 * projects-table.samples.json을 함께 저장하세요. 공통 화면 틀과 전용 CSS도 필수입니다.
 * 실제 프로젝트 저장·API·권한 변경은 구현하지 않는 로컬 목록 예제입니다.
 */
import {
  ClientTable,
  type ClientColumn,
  type ClientTableStateProps,
} from "./client-table-shared"
import sampleData from "@/sample-data/previews/projects-table.samples.json"

export type ProjectRecord = {
  id: string
  name: string
  owner: string
  category: string
  status: string
}
export type ProjectsTableViewProps = ClientTableStateProps<ProjectRecord>
const projectColumns: readonly ClientColumn<ProjectRecord>[] = [
  {
    id: "name",
    label: "프로젝트",
    value: (row) => row.name,
    sortable: true,
    render: (row) => (
      <div className="client-table-record">
        <strong>{row.name}</strong>
        <span data-row-muted>{row.owner}</span>
      </div>
    ),
  },
  {
    id: "category",
    label: "분류",
    value: (row) => row.category,
    sortable: true,
  },
  { id: "status", label: "상태", value: (row) => row.status },
]
const projectCsvColumns = [
  { label: "프로젝트", value: (row: ProjectRecord) => row.name },
  { label: "담당자", value: (row: ProjectRecord) => row.owner },
  { label: "분류", value: (row: ProjectRecord) => row.category },
  { label: "상태", value: (row: ProjectRecord) => row.status },
]
export function ProjectsTableView(props: ProjectsTableViewProps) {
  return (
    <ClientTable
      {...props}
      columns={projectColumns}
      csvColumns={projectCsvColumns}
      searchValues={(row) => [row.name, row.owner, row.category, row.status]}
      title="프로젝트"
      description="팀이 함께 진행하는 일을 확인하세요."
      searchLabel="프로젝트 검색"
      searchPlaceholder="프로젝트·담당자·분류 검색"
      statusLabel="프로젝트 상태 필터"
      emptyLabel="등록된 프로젝트가 없습니다."
      loadingLabel="프로젝트 목록을 불러오고 있습니다."
      unit="개"
      filename="projects-table.csv"
      rowLabel={(row) => row.name}
    />
  )
}
export default function Example({
  rows = sampleData.rows,
  compact = false,
  ...props
}: Omit<ProjectsTableViewProps, "rows"> & {
  rows?: readonly ProjectRecord[]
} = {}) {
  return (
    <ProjectsTableView
      {...props}
      rows={rows}
      compact={compact}
    />
  )
}
`,Tt=`"use client"

/** 세 기본 표의 공통 구현입니다. 선택별 진입 TSX·공통 화면 틀·CSS·JSON과 함께 저장하세요. */
import { useEffect, useId, useState, type ReactNode } from "react"
import {
  ArrowDownUp,
  ChevronLeft,
  ChevronRight,
  Download,
  Search,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from "@/components/ui/table"
import { FormFeedback } from "@/components/ui/form-feedback"
import { TableExampleFrame } from "./TableExampleFrame"

export type ClientRow = { id: string; status: string }
export type ClientSort = {
  columnId: string
  direction: "none" | "ascending" | "descending"
}
export type ClientColumn<Row> = {
  id: string
  label: string
  value: (row: Row) => string | number | null
  render?: (row: Row) => ReactNode
  sortable?: boolean
  sortValue?: (row: Row) => string | number | null
}
export type ClientTableStateProps<Row extends ClientRow> = {
  rows: readonly Row[]
  compact?: boolean
  pageSize?: number
  selectedIds?: readonly string[]
  onSelectionChange?: (ids: string[]) => void
  onNotice?: (message: string) => void
  disabled?: boolean
  loading?: boolean
  /** Supply a user-safe message, not a raw exception. No transport is implemented here. */
  error?: string
  onRetry?: () => void
}
type ClientTableProps<Row extends ClientRow> = ClientTableStateProps<Row> & {
  columns: readonly ClientColumn<Row>[]
  csvColumns?: readonly Pick<ClientColumn<Row>, "label" | "value">[]
  searchValues?: (row: Row) => readonly (string | number | null)[]
  title: string
  description: string
  searchLabel: string
  searchPlaceholder: string
  statusLabel: string
  emptyLabel: string
  loadingLabel: string
  unit: string
  filename: string
  rowLabel: (row: Row) => string
}

export function filterClientRows<Row extends ClientRow>(
  rows: readonly Row[],
  query: string,
  status: string | null,
  sort: ClientSort,
  columns: readonly ClientColumn<Row>[],
  searchValues?: (row: Row) => readonly (string | number | null)[],
) {
  const normalized = query.trim().toLocaleLowerCase()
  const filtered = rows.filter(
    (row) =>
      (searchValues?.(row) ?? columns.map((column) => column.value(row)))
        .join(" ")
        .toLocaleLowerCase()
        .includes(normalized) &&
      (status === null || row.status === status),
  )
  const column = columns.find((column) => column.id === sort.columnId)
  if (sort.direction === "none" || !column?.sortable) return filtered
  const value = column.sortValue ?? column.value
  return filtered.slice().sort((a, b) => {
    const left = value(a),
      right = value(b)
    const leftInvalid =
      left === null || (typeof left === "number" && !Number.isFinite(left))
    const rightInvalid =
      right === null || (typeof right === "number" && !Number.isFinite(right))
    if (leftInvalid || rightInvalid)
      return leftInvalid === rightInvalid ? 0 : leftInvalid ? 1 : -1
    const result =
      typeof left === "number" && typeof right === "number"
        ? left - right
        : String(left).localeCompare(String(right), "ko")
    return (sort.direction === "ascending" ? 1 : -1) * result
  })
}

export function clientTableCsv<Row>(
  rows: readonly Row[],
  columns: readonly Pick<ClientColumn<Row>, "label" | "value">[],
) {
  const quote = (value: string | number | null) => {
    const text =
      value === null || (typeof value === "number" && !Number.isFinite(value))
        ? ""
        : String(value)
    const safe =
      typeof value === "string" && /^[\\s\\u0000-\\u001f]*[=+@-]/.test(text)
        ? "'" + text
        : text
    return '"' + safe.replaceAll('"', '""') + '"'
  }
  return (
    "\\ufeff" +
    [
      columns.map((column) => column.label),
      ...rows.map((row) => columns.map((column) => column.value(row))),
    ]
      .map((row) => row.map(quote).join(","))
      .join("\\r\\n")
  )
}

export function ClientTable<Row extends ClientRow>({
  rows,
  columns,
  csvColumns,
  searchValues,
  title,
  description,
  searchLabel,
  searchPlaceholder,
  statusLabel,
  emptyLabel,
  loadingLabel,
  unit,
  filename,
  rowLabel,
  compact = false,
  pageSize = 4,
  selectedIds,
  onSelectionChange,
  onNotice,
  disabled = false,
  loading = false,
  error,
  onRetry,
}: ClientTableProps<Row>) {
  const id = useId(),
    [query, setQuery] = useState(""),
    [status, setStatus] = useState<string | null>(null)
  const [sort, setSort] = useState<ClientSort>({
      columnId: columns.find((column) => column.sortable)?.id ?? "",
      direction: "none",
    }),
    [page, setPage] = useState(0),
    [localSelected, setLocalSelected] = useState<string[]>([]),
    [exportError, setExportError] = useState(false)
  const members = [
    ...new Map(
      rows.filter((row) => row.id).map((row) => [row.id, row]),
    ).values(),
  ]
  const memberSignature = JSON.stringify(members.map((row) => row.id))
  const validIds = new Set(members.map((row) => row.id)),
    selected = new Set(
      (selectedIds ?? localSelected).filter((key) => validIds.has(key)),
    )
  const statuses = [...new Set(members.map((row) => row.status))],
    signature = JSON.stringify(statuses)
  const effectiveStatus =
    status !== null && statuses.includes(status) ? status : null
  const filtered = filterClientRows(
    members,
    query,
    effectiveStatus,
    sort,
    columns,
    searchValues,
  )
  const size =
    Number.isFinite(pageSize) && pageSize >= 1
      ? Math.min(100, Math.trunc(pageSize))
      : 4
  const pages = Math.max(1, Math.ceil(filtered.length / size)),
    currentPage = Math.min(page, pages - 1),
    shown = filtered.slice(currentPage * size, (currentPage + 1) * size)
  const allChecked =
      shown.length > 0 && shown.every((row) => selected.has(row.id)),
    partlyChecked = shown.some((row) => selected.has(row.id))
  const unavailable = disabled || loading
  useEffect(() => {
    if (page !== currentPage) setPage(currentPage)
  }, [page, currentPage])
  useEffect(() => {
    if (status !== null && !JSON.parse(signature).includes(status)) {
      setStatus(null)
      setPage(0)
    }
  }, [signature, status])
  useEffect(() => {
    if (selectedIds !== undefined) return
    const ids = new Set<string>(JSON.parse(memberSignature))
    setLocalSelected((previous) =>
      previous.every((key) => ids.has(key))
        ? previous
        : previous.filter((key) => ids.has(key)),
    )
  }, [memberSignature, selectedIds])
  function choose(ids: Iterable<string>) {
    if (unavailable) return
    const next = [...new Set(ids)].filter((key) => validIds.has(key))
    if (selectedIds === undefined) setLocalSelected(next)
    onSelectionChange?.(next)
  }
  function togglePage(checked: boolean) {
    const next = new Set(selected)
    for (const row of shown)
      if (checked) next.add(row.id)
      else next.delete(row.id)
    choose(next)
  }
  function clearFilters() {
    setQuery("")
    setStatus(null)
    setPage(0)
  }
  function download() {
    if (unavailable || !filtered.length) return
    try {
      const url = URL.createObjectURL(
        new Blob([clientTableCsv(filtered, csvColumns ?? columns)], {
          type: "text/csv;charset=utf-8",
        }),
      )
      const link = document.createElement("a")
      link.href = url
      link.download = filename
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      setExportError(false)
      try {
        onNotice?.(
          "현재 검색 결과 " +
            filtered.length +
            unit +
            "의 CSV 내보내기를 시작했습니다.",
        )
      } catch {
        /* Observers do not change the download result. */
      }
    } catch {
      setExportError(true)
    }
  }
  return (
    <TableExampleFrame compact={compact}>
      <header className="team-table-heading">
        <div>
          <h3 id={id + "-title"}>
            {title} <Badge variant="secondary">{members.length}</Badge>
          </h3>
          <p>{description}</p>
        </div>
        <Button
          type="button"
          variant="outline"
          disabled={unavailable || !filtered.length}
          onClick={download}
        >
          <Download aria-hidden="true" />
          CSV 내보내기
        </Button>
      </header>
      <div className="team-table-toolbar">
        <div className="team-table-search">
          <label
            className="sr-only"
            htmlFor={id + "-search"}
          >
            {searchLabel}
          </label>
          <Search aria-hidden="true" />
          <Input
            id={id + "-search"}
            value={query}
            maxLength={200}
            disabled={unavailable}
            placeholder={searchPlaceholder}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(0)
            }}
          />
        </div>
        <Select
          value={effectiveStatus === null ? "all" : "status:" + effectiveStatus}
          disabled={unavailable}
          onValueChange={(value) => {
            setStatus(value === "all" ? null : value.slice(7))
            setPage(0)
          }}
        >
          <SelectTrigger aria-label={statusLabel}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent
            className="sul-team-table-popup"
            position="popper"
            collisionPadding={16}
          >
            <SelectItem value="all">전체 상태</SelectItem>
            {statuses.map((value) => (
              <SelectItem
                key={value}
                value={"status:" + value}
              >
                {value || "미지정"}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {loading ? (
        <div className="team-table-feedback">
          <FormFeedback title={loadingLabel} />
        </div>
      ) : error ? (
        <div className="team-table-feedback">
          <FormFeedback
            tone="error"
            title={error}
            onRetry={disabled ? undefined : onRetry}
          />
        </div>
      ) : null}
      {exportError && (
        <div className="team-table-feedback">
          <FormFeedback
            tone="error"
            title="CSV 파일을 저장하지 못했습니다."
            onRetry={unavailable ? undefined : download}
          />
        </div>
      )}
      <Table
        tabIndex={0}
        aria-labelledby={id + "-title"}
        aria-busy={loading}
      >
        <TableCaption className="sr-only">
          {title} 목록. 전체 행을 전달받아 검색·필터·정렬·페이지 이동합니다.
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="team-table-check-cell">
              <label
                className="team-table-check-target"
                htmlFor={id + "-all"}
              >
                <Checkbox
                  id={id + "-all"}
                  aria-label="현재 페이지 모두 선택"
                  checked={
                    allChecked ? true : partlyChecked ? "indeterminate" : false
                  }
                  disabled={unavailable || !shown.length}
                  onCheckedChange={(checked) => togglePage(checked === true)}
                />
              </label>
            </TableHead>
            {columns.map((column) => (
              <TableHead
                key={column.id}
                aria-sort={
                  sort.columnId === column.id ? sort.direction : undefined
                }
              >
                {column.sortable ? (
                  <Button
                    type="button"
                    variant="ghost"
                    disabled={unavailable}
                    onClick={() => {
                      setSort((current) => ({
                        columnId: column.id,
                        direction:
                          current.columnId !== column.id ||
                          current.direction === "none"
                            ? "ascending"
                            : current.direction === "ascending"
                              ? "descending"
                              : "none",
                      }))
                      setPage(0)
                    }}
                    aria-label={
                      column.label +
                      " 정렬: " +
                      (sort.columnId !== column.id || sort.direction === "none"
                        ? "기본 순서"
                        : sort.direction === "ascending"
                          ? "오름차순"
                          : "내림차순")
                    }
                    data-sort={
                      sort.columnId === column.id ? sort.direction : "none"
                    }
                    data-sort-column={column.id}
                  >
                    {column.label}
                    <ArrowDownUp aria-hidden="true" />
                  </Button>
                ) : (
                  column.label
                )}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {shown.map((row) => (
            <TableRow
              key={row.id}
              data-state={selected.has(row.id) ? "selected" : undefined}
            >
              <TableCell className="team-table-check-cell">
                <label
                  className="team-table-check-target"
                  htmlFor={id + "-row-" + encodeURIComponent(row.id)}
                >
                  <Checkbox
                    id={id + "-row-" + encodeURIComponent(row.id)}
                    aria-label={rowLabel(row) + " 선택"}
                    checked={selected.has(row.id)}
                    disabled={unavailable}
                    onCheckedChange={(checked) => {
                      const next = new Set(selected)
                      if (checked === true) next.add(row.id)
                      else next.delete(row.id)
                      choose(next)
                    }}
                  />
                </label>
              </TableCell>
              {columns.map((column) => (
                <TableCell key={column.id}>
                  {column.render ? (
                    column.render(row)
                  ) : column.id === "status" ? (
                    <Badge variant="secondary">
                      {String(column.value(row) ?? "") || "미지정"}
                    </Badge>
                  ) : (
                    String(column.value(row) ?? "")
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
          {!shown.length && (
            <TableRow>
              <TableCell colSpan={columns.length + 1}>
                <div className="team-table-empty">
                  <Search aria-hidden="true" />
                  <strong>
                    {loading
                      ? loadingLabel
                      : members.length
                        ? "일치하는 결과가 없습니다."
                        : emptyLabel}
                  </strong>
                  {!loading && members.length > 0 && (
                    <Button
                      type="button"
                      variant="outline"
                      disabled={disabled}
                      onClick={clearFilters}
                    >
                      필터 초기화
                    </Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <footer className="team-table-footer">
        <div>
          <p role="status">
            총 {filtered.length}
            {unit} · {filtered.length ? currentPage * size + 1 : 0}–
            {Math.min((currentPage + 1) * size, filtered.length)} · 선택{" "}
            {selected.size}
            {unit}
          </p>
          <Button
            type="button"
            variant="ghost"
            disabled={unavailable || !selected.size}
            onClick={() => choose([])}
          >
            선택 해제
          </Button>
        </div>
        <nav aria-label={title + " 페이지"}>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="이전 페이지"
            disabled={unavailable || currentPage === 0}
            onClick={() => setPage(currentPage - 1)}
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <span>
            {currentPage + 1} / {pages}
          </span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="다음 페이지"
            disabled={unavailable || currentPage + 1 >= pages}
            onClick={() => setPage(currentPage + 1)}
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </nav>
      </footer>
      <p className="team-table-note">
        선택은 검색·필터·페이지를 바꿔도 유지됩니다. CSV는 현재 검색 결과 전체를
        내보냅니다.
      </p>
    </TableExampleFrame>
  )
}
`,Et=`"use client"

/** 선택한 TSX와 client-table-shared.tsx, TableExampleFrame.tsx, team-table.css,
 * team-members.samples.json을 함께 저장하세요. 공통 화면 틀과 전용 CSS도 필수입니다.
 * 전체 rows의 로컬 검색·정렬·선택·페이지 이동이며 고정 API나 저장소는 없습니다.
 */
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  ClientTable,
  filterClientRows,
  clientTableCsv,
  type ClientColumn,
  type ClientTableStateProps,
} from "./client-table-shared"
import sampleData from "@/sample-data/previews/team-members.samples.json"

export type TeamMember = {
  id: string
  name: string
  email: string
  role: string
  status: string
}
export type TeamMemberSort = "none" | "ascending" | "descending"
export type TeamMembersViewProps = ClientTableStateProps<TeamMember>
const memberColumns: readonly ClientColumn<TeamMember>[] = [
  {
    id: "name",
    label: "이름",
    value: (row) => row.name,
    sortable: true,
    render: (row) => (
      <div className="team-table-person">
        <Avatar>
          <AvatarFallback>{Array.from(row.name)[0] || "?"}</AvatarFallback>
        </Avatar>
        <div>
          <strong>{row.name}</strong>
          <span data-row-muted>{row.email}</span>
        </div>
      </div>
    ),
  },
  { id: "role", label: "권한", value: (row) => row.role },
  { id: "status", label: "상태", value: (row) => row.status },
]
const memberCsvColumns = [
  { label: "이름", value: (row: TeamMember) => row.name },
  { label: "이메일", value: (row: TeamMember) => row.email },
  { label: "권한", value: (row: TeamMember) => row.role },
  { label: "상태", value: (row: TeamMember) => row.status },
]
const searchMember = (row: TeamMember) => [
  row.name,
  row.email,
  row.role,
  row.status,
]
export function filterTeamMembers(
  rows: readonly TeamMember[],
  query: string,
  status: string | null,
  sort: TeamMemberSort,
) {
  return filterClientRows(
    rows,
    query,
    status,
    { columnId: "name", direction: sort },
    memberColumns,
    searchMember,
  )
}
export function teamMembersCsv(rows: readonly TeamMember[]) {
  return clientTableCsv(rows, memberCsvColumns)
}
export function TeamMembersView(props: TeamMembersViewProps) {
  return (
    <ClientTable
      {...props}
      columns={memberColumns}
      csvColumns={memberCsvColumns}
      searchValues={searchMember}
      title="팀 멤버"
      description="함께 제품을 만드는 사람들입니다."
      searchLabel="팀 멤버 검색"
      searchPlaceholder="이름·이메일·권한 검색"
      statusLabel="멤버 상태 필터"
      emptyLabel="등록된 팀 멤버가 없습니다."
      loadingLabel="멤버 목록을 불러오고 있습니다."
      unit="명"
      filename="team-members.csv"
      rowLabel={(row) => row.name}
    />
  )
}
export default function Example({
  rows = sampleData.rows,
  compact = false,
  ...props
}: Omit<TeamMembersViewProps, "rows"> & { rows?: readonly TeamMember[] } = {}) {
  return (
    <TeamMembersView
      {...props}
      rows={rows}
      compact={compact}
    />
  )
}
`,Dt=`"use client"

/** 선택한 표 TSX와 공통 구현, 이 공통 화면 틀, team-table.css, JSON을 함께 저장하세요.
 * 공통 화면 틀과 전용 CSS도 필수입니다. 이 파일이 CSS를 import합니다.
 */
import type { ReactNode } from "react"
import "./team-table.css"

export function TableExampleFrame({
  children,
  compact = false,
}: {
  children: ReactNode
  compact?: boolean
}) {
  return (
    <section
      className="sul-team-table sul-client-table"
      data-compact={compact}
    >
      {children}
    </section>
  )
}
`,Ot=`.sul-team-table {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  color: var(--foreground);
  font-family: inherit;
  font-size: var(--font-14);
  line-height: 1.6;
  container-type: inline-size;
  container-name: sul-team-table;
}

.sul-team-table *,
.sul-team-table *::before,
.sul-team-table *::after {
  box-sizing: border-box;
}

.sul-team-table .team-table-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-16);
  padding: var(--space-20);
}

.sul-team-table .team-table-heading h3 {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  margin: 0 0 var(--space-4);
  font-size: var(--font-18);
  font-weight: 600;
}

.sul-team-table .team-table-heading p,
.sul-team-table .team-table-person span {
  margin: 0;
  color: var(--muted-foreground);
  font-size: var(--font-13);
}

.sul-team-table [data-slot="button"],
.sul-team-table [data-slot="input"],
.sul-team-table [data-slot="select-trigger"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  height: auto;
  font-size: var(--font-14);
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-team-table .team-table-toolbar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(
      var(--space-140),
      var(--space-180)
    );
  gap: var(--space-12);
  padding: 0 var(--space-20) var(--space-20);
}

.sul-team-table .team-table-toolbar [data-slot="select-trigger"] {
  width: 100%;
}

.sul-team-table .team-table-search {
  position: relative;
  min-width: 0;
}

.sul-team-table .team-table-search > svg {
  position: absolute;
  top: var(--space-14);
  left: var(--space-12);
  width: var(--space-16);
  height: var(--space-16);
  color: var(--muted-foreground);
  pointer-events: none;
}

.sul-team-table .team-table-search input {
  padding-left: var(--space-36);
}

.sul-team-table [data-slot="table"] {
  min-width: var(--space-520);
}

.sul-team-table [data-slot="table"]:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: calc(var(--space-2) * -1);
}

.sul-team-table [data-slot="table-cell"] {
  padding: var(--space-12);
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-team-table[data-compact="true"] [data-slot="table-cell"] {
  padding-block: var(--space-4);
}

.sul-team-table .team-table-check-cell {
  width: var(--space-60);
  padding: var(--space-4) var(--space-8);
}

.sul-team-table .team-table-check-target {
  display: inline-flex;
  width: var(--space-44);
  min-height: var(--space-44);
  align-items: center;
  justify-content: center;
}

.sul-team-table .team-table-person {
  display: flex;
  min-width: var(--space-180);
  max-width: var(--space-300);
  align-items: center;
  gap: var(--space-10);
}

.sul-team-table .team-table-person > div:last-child {
  display: grid;
  min-width: 0;
}

.sul-team-table .team-table-person strong {
  font-weight: 500;
}

.sul-team-table .team-table-feedback {
  margin: 0 var(--space-20) var(--space-20);
}

.sul-team-table .team-table-empty {
  display: grid;
  justify-items: center;
  gap: var(--space-16);
  padding: var(--space-28);
}

.sul-team-table .team-table-footer,
.sul-team-table .team-table-footer > div,
.sul-team-table .team-table-footer nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-12);
}

.sul-team-table .team-table-footer {
  justify-content: space-between;
  padding: var(--space-16) var(--space-20) var(--space-12);
}

.sul-team-table .team-table-footer p {
  margin: 0;
  font-size: var(--font-13);
}

.sul-team-table .team-table-footer nav [data-slot="button"] {
  min-width: var(--space-44);
}

.sul-team-table .team-table-note {
  margin: 0;
  padding: 0 var(--space-20) var(--space-20);
  color: var(--muted-foreground);
  font-size: var(--font-12);
  overflow-wrap: anywhere;
}

.sul-team-table-popup [data-slot="select-item"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  font-size: var(--font-14);
}

@container sul-team-table (max-width: 480px) {
  .sul-team-table .team-table-toolbar {
    grid-template-columns: minmax(0, 1fr);
  }

  .sul-team-table .team-table-heading,
  .sul-team-table .team-table-footer {
    padding-inline: var(--space-16);
  }

  .sul-team-table .team-table-toolbar,
  .sul-team-table .team-table-note {
    padding-inline: var(--space-16);
  }
}

.sul-team-table [data-state="selected"] .team-table-person span {
  color: var(--foreground);
}

.sul-team-table [data-slot="badge"] {
  max-width: var(--space-180);
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-team-table .client-table-record,
.sul-team-table .client-table-number {
  display: grid;
  min-width: 0;
  gap: var(--space-2);
}
.sul-team-table .client-table-number {
  text-align: end;
  font-variant-numeric: tabular-nums;
}
.sul-team-table [data-row-muted] {
  color: var(--muted-foreground);
  font-size: var(--font-13);
}
.sul-team-table [data-state="selected"] [data-row-muted] {
  color: var(--foreground);
}
`,H={components:[`table`,`checkbox`,`input`,`button`,`select`,`badge`,`avatar`,`form-feedback`],summary:`팀 멤버는 미리보기와 복사 코드가 같은 원본을 사용합니다. 선택한 TSX·공통 화면 틀 TableExampleFrame.tsx·전용 team-table.css·샘플 JSON을 함께 저장하세요.`,integration:`TeamMembersView의 rows에 전체 멤버 목록을 전달합니다. 검색·정렬·필터·페이지 이동은 브라우저에서 처리하며 고정 API는 없습니다. selectedIds와 onSelectionChange로 선택을 제어할 수 있고 loading·error·onRetry는 호스트 상태를 표시합니다. error에는 사용자용 문구만 전달하세요. 서버 페이지 조회는 별도 계약으로 구현해야 합니다. CSV는 현재 검색 결과 전체이고 선택한 행만 내보내는 기능이 아닙니다.`,props:[[`rows`,`readonly TeamMember[]`,`고유하고 안정적인 id, name, email, role, status를 가진 전체 목록입니다.`],[`selectedIds / onSelectionChange`,`readonly string[] / 함수`,`선택을 제어합니다. 생략하면 내부 상태를 사용하며 검색·페이지를 바꿔도 유지합니다.`],[`compact / pageSize`,`boolean / number`,`행 간격과 페이지 크기를 조절합니다. 기본4명, 유효 범위1~100명입니다.`],[`loading / error / onRetry`,`boolean / string / 함수`,`호스트의 로딩·사용자용 오류·재시도를 표시합니다. 실제 API는 연결하지 않습니다.`],[`disabled / onNotice`,`boolean / 함수`,`읽기 전용 잠금과 일반 안내를 연결합니다.`]]};function kt(t,n=!1){let r=[Et,Ct,wt][t],i=e(r.replace(/(export default function Example\(\{[\s\S]*?\bcompact\s*=\s*)false/,(e,t)=>t+String(n)),[`TeamMembersExample.tsx`,`PaymentHistoryExample.tsx`,`ProjectsTableExample.tsx`][t]);return[i[0],{path:`client-table-shared.tsx`,content:Tt},{path:`TableExampleFrame.tsx`,content:Dt},{path:`team-table.css`,content:Ot},...i.slice(1)]}function U(e){let t=[`TeamMember`,`PaymentRecord`,`ProjectRecord`],n=[`TeamMembersView`,`PaymentHistoryView`,`ProjectsTableView`],r=[`TeamMembersExample.tsx`,`PaymentHistoryExample.tsx`,`ProjectsTableExample.tsx`];return{...H,components:e===0?H.components:H.components.filter(e=>e!==`avatar`),source:`src/components/examples/`+r[e],summary:`선택한 표는 미리보기와 복사 코드가 같은 원본을 사용합니다. 진입 TSX·client-table-shared.tsx·TableExampleFrame.tsx·team-table.css·JSON을 함께 저장하세요. 공통 화면 틀과 전용 CSS도 필수입니다.`,integration:n[e]+`의 rows에 전체 목록을 전달합니다. 검색·필터·정렬·선택·페이지 이동은 공통 구현에서 처리하며 실제 API는 없습니다. selectedIds/onSelectionChange와 loading/error/onRetry는 호스트에서 연결합니다. CSV는 현재 검색 결과 전체이며 서버 페이지 조회나 선택한 행 전용 내보내기가 아닙니다.`+(e===1?` 금액은 숫자, 날짜는 YYYY-MM-DD, 통화는3자리 코드로 전달하세요. 금액 정렬은 환율 환산 없이 원래 숫자를 비교합니다. formatAmount/formatDate로 표시를 바꿀 수 있습니다.`:``),props:[[`rows`,`readonly `+t[e]+`[]`,`고유하고 안정적인 id와 상태를 가진 전체 목록입니다.`],...H.props.slice(1),...e===1?[[`formatAmount / formatDate`,`함수`,`통화·날짜 표시를 바꿉니다. 정렬/CSV는 원본 값으로 처리합니다.`]]:[]]}}var At={"input-groups/0":`"use client"
import sampleData from "@/sample-data/previews/input-group-example.samples.json"
import { useId, useState } from "react"
import { Search, X } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
export default function Example() {
  const id = useId()
  const [value, setValue] = useState(""),
    [visible, setVisible] = useState(false)
  const projects = structuredClone(sampleData.projects)
  const results = projects.filter((name) => name.includes(value.trim()))
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <Field>
        <FieldLabel htmlFor={id}>{"프로젝트 검색"}</FieldLabel>
        <InputGroup
          aria-label={"프로젝트 검색"}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setVisible(false)
          }}
        >
          {
            <InputGroupInput
              id={id}
              value={value}
              type={"text"}
              autoComplete="off"
              aria-describedby={id + "-hint"}
              onChange={(event) => setValue(event.target.value)}
              placeholder={"프로젝트 이름"}
            />
          }
          {
            <InputGroupAddon>
              <Search aria-hidden="true" />
            </InputGroupAddon>
          }
          <InputGroupAddon align={"inline-end"}>
            {
              <InputGroupButton
                disabled={!value}
                aria-label="검색어 지우기"
                onClick={() => {
                  setValue("")
                  document.getElementById(id)?.focus()
                }}
              >
                <X aria-hidden="true" />
              </InputGroupButton>
            }
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription id={id + "-hint"}>
          {
            "샘플 프로젝트만 검색합니다. 실제 검색은 사용하는 서비스에 연결하세요."
          }
        </FieldDescription>
      </Field>
      {
        <>
          <p role="status">{results.length}개 결과</p>
          <ul className="grid gap-2">
            {results.map((name) => (
              <li
                key={name}
                className="rounded-lg border p-3"
              >
                {name}
              </li>
            ))}
          </ul>
        </>
      }
    </section>
  )
}
`,"input-groups/1":`"use client"
import sampleData from "@/sample-data/previews/input-group-example.samples.json"
import { useId, useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
export default function Example() {
  const id = useId()
  const [value, setValue] = useState(""),
    [visible, setVisible] = useState(false)
  const projects = structuredClone(sampleData.projects)
  const results = projects.filter((name) => name.includes(value.trim()))
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <Field>
        <FieldLabel htmlFor={id}>{"예시 비밀번호"}</FieldLabel>
        <InputGroup
          aria-label={"비밀번호 입력"}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setVisible(false)
          }}
        >
          {
            <InputGroupInput
              id={id}
              value={value}
              type={!visible ? "password" : "text"}
              autoComplete="off"
              aria-describedby={id + "-hint"}
              onChange={(event) => setValue(event.target.value)}
              placeholder={"테스트용 문자열"}
            />
          }

          <InputGroupAddon align={"inline-end"}>
            {
              <InputGroupButton
                aria-label={visible ? "비밀번호 숨기기" : "비밀번호 보기"}
                aria-pressed={visible}
                aria-controls={id}
                onClick={() => setVisible(!visible)}
              >
                {visible ? (
                  <EyeOff aria-hidden="true" />
                ) : (
                  <Eye aria-hidden="true" />
                )}
              </InputGroupButton>
            }
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription id={id + "-hint"}>
          {
            "입력 영역을 벗어나면 다시 숨깁니다. 실제 비밀번호 대신 테스트 문자열을 사용하세요."
          }
        </FieldDescription>
      </Field>
    </section>
  )
}
`,"input-groups/2":`"use client"
import sampleData from "@/sample-data/previews/input-group-example.samples.json"
import { useId, useState } from "react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
export default function Example() {
  const id = useId()
  const [value, setValue] = useState(""),
    [visible, setVisible] = useState(false)
  const projects = structuredClone(sampleData.projects)
  const results = projects.filter((name) => name.includes(value.trim()))
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <Field>
        <FieldLabel htmlFor={id}>{"팀 메모"}</FieldLabel>
        <InputGroup
          aria-label={"메모 입력"}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setVisible(false)
          }}
        >
          {
            <InputGroupTextarea
              id={id}
              value={value}
              maxLength={280}
              aria-describedby={id + "-hint"}
              onChange={(event) => setValue(event.target.value)}
              placeholder="팀에 공유할 메모를 입력하세요."
            />
          }

          <InputGroupAddon align={"block-end"}>
            {<InputGroupText>{value.length}/280자</InputGroupText>}
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription id={id + "-hint"}>
          {"최대 280자입니다. 이 예제는 화면 메모리에만 보관합니다."}
        </FieldDescription>
      </Field>
    </section>
  )
}
`,"button-groups/0":`"use client"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
export default function Example() {
  const [page, setPage] = useState(1)
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">{"페이지 이동"}</h2>
      {
        <>
          <ul className="grid gap-2">
            {Array.from({ length: 4 }, (_, index) => (
              <li
                key={index}
                className="rounded-lg border p-3"
              >
                샘플 프로젝트 {(page - 1) * 4 + index + 1}
              </li>
            ))}
          </ul>
          <ButtonGroup aria-label="샘플 목록 페이지 이동">
            <Button
              type="button"
              variant="outline"
              disabled={page === 1}
              aria-label="이전 페이지"
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft aria-hidden="true" />
            </Button>
            <ButtonGroupText aria-live="polite">{page} / 3</ButtonGroupText>
            <Button
              type="button"
              variant="outline"
              disabled={page === 3}
              aria-label="다음 페이지"
              onClick={() => setPage(page + 1)}
            >
              <ChevronRight aria-hidden="true" />
            </Button>
          </ButtonGroup>
        </>
      }
      <p className="text-sm text-muted-foreground">
        Tab으로 각 버튼에 이동합니다. 실제 데이터 변경은 호스트의 콜백에
        연결하세요.
      </p>
    </section>
  )
}
`,"button-groups/1":`"use client"
import { useState } from "react"
import { Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
export default function Example() {
  const [zoom, setZoom] = useState(100)
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">{"확대·축소"}</h2>
      {
        <>
          <ButtonGroup
            orientation="vertical"
            aria-label="미리보기 확대·축소"
          >
            <Button
              type="button"
              variant="outline"
              disabled={zoom >= 150}
              aria-label="확대"
              onClick={() => setZoom(zoom + 25)}
            >
              <Plus aria-hidden="true" />
            </Button>
            <ButtonGroupText aria-live="polite">{zoom}%</ButtonGroupText>
            <Button
              type="button"
              variant="outline"
              disabled={zoom <= 50}
              aria-label="축소"
              onClick={() => setZoom(zoom - 25)}
            >
              <Minus aria-hidden="true" />
            </Button>
          </ButtonGroup>
          <p style={{ fontSize: "calc(var(--font-16) * " + zoom / 100 + ")" }}>
            작은 조합으로 만드는 작업 공간.
          </p>
        </>
      }
      <p className="text-sm text-muted-foreground">
        Tab으로 각 버튼에 이동합니다. 실제 데이터 변경은 호스트의 콜백에
        연결하세요.
      </p>
    </section>
  )
}
`,"button-groups/2":`"use client"
import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
export default function Example() {
  const [message, setMessage] = useState("")
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">{"저장 동작"}</h2>
      {
        <>
          <ButtonGroup aria-label="문서 저장">
            <Button
              type="button"
              variant="outline"
              onClick={() => setMessage("초안을 화면 메모리에 저장했습니다.")}
            >
              초안 저장
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="다른 저장 동작"
                >
                  <ChevronDown aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                collisionPadding={16}
              >
                <DropdownMenuItem
                  onSelect={() =>
                    setMessage("사본을 화면 메모리에 저장했습니다.")
                  }
                >
                  사본 저장
                </DropdownMenuItem>
                <DropdownMenuItem disabled>서버에 게시</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </ButtonGroup>
          <p role="status">{message || "저장 방법을 선택하세요."}</p>
        </>
      }
      <p className="text-sm text-muted-foreground">
        Tab으로 각 버튼에 이동합니다. 실제 데이터 변경은 호스트의 콜백에
        연결하세요.
      </p>
    </section>
  )
}
`,"sliders/0":`"use client"
import { useId, useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
export default function Example() {
  const id = useId()
  const [value, setValue] = useState([40])
  const [disabled, setDisabled] = useState(false),
    [committed, setCommitted] = useState("")
  const title = "알림 음량"
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2
        id={id}
        className="text-lg font-semibold"
      >
        {title}
      </h2>
      <Slider
        value={value}
        min={0}
        max={100}
        step={1}
        minStepsBetweenThumbs={0}
        orientation={"horizontal"}
        disabled={disabled}
        aria-labelledby={id}
        thumbLabels={[title]}
        onValueChange={setValue}
        onValueCommit={(next) => setCommitted(next.join(" ~ "))}
      />
      <output aria-live="polite">
        {value.join(" ~ ")}
        {"%"}
      </output>
      <Button
        type="button"
        variant="outline"
        aria-pressed={disabled}
        onClick={() => setDisabled(!disabled)}
      >
        {disabled ? "조작 허용" : "조작 잠금"}
      </Button>
      <p className="text-sm text-muted-foreground">
        방향키로 조절하고 Home/End로 최솟값·최댓값으로 이동합니다. 범위 손잡이는
        서로 교차하지 않습니다.
      </p>
      <p role="status">
        {committed ? "확정한 값: " + committed : "값을 조절해 보세요."}
      </p>
    </section>
  )
}
`,"sliders/1":`"use client"
import { useId, useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
export default function Example() {
  const id = useId()
  const [value, setValue] = useState([20, 80])
  const [disabled, setDisabled] = useState(false),
    [committed, setCommitted] = useState("")
  const title = "예산 범위"
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2
        id={id}
        className="text-lg font-semibold"
      >
        {title}
      </h2>
      <Slider
        value={value}
        min={0}
        max={100}
        step={5}
        minStepsBetweenThumbs={1}
        orientation={"horizontal"}
        disabled={disabled}
        aria-labelledby={id}
        thumbLabels={["최소 예산", "최대 예산"]}
        onValueChange={setValue}
        onValueCommit={(next) => setCommitted(next.join(" ~ "))}
      />
      <output aria-live="polite">
        {value.join(" ~ ")}
        {"만원"}
      </output>
      <Button
        type="button"
        variant="outline"
        aria-pressed={disabled}
        onClick={() => setDisabled(!disabled)}
      >
        {disabled ? "조작 허용" : "조작 잠금"}
      </Button>
      <p className="text-sm text-muted-foreground">
        방향키로 조절하고 Home/End로 최솟값·최댓값으로 이동합니다. 범위 손잡이는
        서로 교차하지 않습니다.
      </p>
      <p role="status">
        {committed ? "확정한 값: " + committed : "값을 조절해 보세요."}
      </p>
    </section>
  )
}
`,"sliders/2":`"use client"
import { useId, useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
export default function Example() {
  const id = useId()
  const [value, setValue] = useState([40])
  const [disabled, setDisabled] = useState(false),
    [committed, setCommitted] = useState("")
  const title = "미리보기 밝기"
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2
        id={id}
        className="text-lg font-semibold"
      >
        {title}
      </h2>
      <Slider
        value={value}
        min={0}
        max={100}
        step={1}
        minStepsBetweenThumbs={0}
        orientation={"vertical"}
        disabled={disabled}
        aria-labelledby={id}
        thumbLabels={[title]}
        onValueChange={setValue}
        onValueCommit={(next) => setCommitted(next.join(" ~ "))}
      />
      <output aria-live="polite">
        {value.join(" ~ ")}
        {"%"}
      </output>
      <Button
        type="button"
        variant="outline"
        aria-pressed={disabled}
        onClick={() => setDisabled(!disabled)}
      >
        {disabled ? "조작 허용" : "조작 잠금"}
      </Button>
      <p className="text-sm text-muted-foreground">
        방향키로 조절하고 Home/End로 최솟값·최댓값으로 이동합니다. 범위 손잡이는
        서로 교차하지 않습니다.
      </p>
      <p role="status">
        {committed ? "확정한 값: " + committed : "값을 조절해 보세요."}
      </p>
    </section>
  )
}
`,"toggle-groups/0":`"use client"
import { useState } from "react"
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
export default function Example() {
  const [align, setAlign] = useState("left"),
    [format, setFormat] = useState<string[]>([])
  const labels = {
    left: "왼쪽 정렬",
    center: "가운데 정렬",
    right: "오른쪽 정렬",
  }
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">{"단일 정렬 선택"}</h2>
      {
        <ToggleGroup
          type="single"
          value={align}
          onValueChange={(next) => {
            if (next) setAlign(next)
          }}
          orientation={"horizontal"}
          spacing={2}
          variant="outline"
          aria-label="문단 정렬"
        >
          <ToggleGroupItem
            value="left"
            aria-label={labels.left}
          >
            <AlignLeft aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="center"
            aria-label={labels.center}
          >
            <AlignCenter aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="right"
            disabled={false}
            aria-label={labels.right}
          >
            <AlignRight aria-hidden="true" />
          </ToggleGroupItem>
        </ToggleGroup>
      }
      <p
        className="rounded-lg border p-4"
        style={{
          textAlign: align as "left" | "center" | "right",
          fontWeight: format.includes("bold") ? 700 : 400,
          fontStyle: format.includes("italic") ? "italic" : "normal",
          textDecoration: format.includes("underline") ? "underline" : "none",
        }}
      >
        팀의 다음 아이디어를 함께 만듭니다.
      </p>
      <p role="status">{labels[align as keyof typeof labels]}</p>
      <p className="text-sm text-muted-foreground">
        방향키로 이동하고 Space로 선택합니다. 단일 정렬은 항상 한 항목을
        유지합니다.
      </p>
    </section>
  )
}
`,"toggle-groups/1":`"use client"
import { useState } from "react"
import { Bold, Italic, Underline } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
export default function Example() {
  const [align, setAlign] = useState("left"),
    [format, setFormat] = useState<string[]>([])
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">{"여러 서식 선택"}</h2>
      {
        <ToggleGroup
          type="multiple"
          value={format}
          onValueChange={setFormat}
          variant="outline"
          aria-label="텍스트 서식"
        >
          <ToggleGroupItem
            value="bold"
            aria-label="굵게"
          >
            <Bold aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="italic"
            aria-label="기울임"
          >
            <Italic aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="underline"
            aria-label="밑줄"
          >
            <Underline aria-hidden="true" />
          </ToggleGroupItem>
        </ToggleGroup>
      }
      <p
        className="rounded-lg border p-4"
        style={{
          textAlign: align as "left" | "center" | "right",
          fontWeight: format.includes("bold") ? 700 : 400,
          fontStyle: format.includes("italic") ? "italic" : "normal",
          textDecoration: format.includes("underline") ? "underline" : "none",
        }}
      >
        팀의 다음 아이디어를 함께 만듭니다.
      </p>
      <p role="status">
        {format.length
          ? "선택한 서식: " + format.join(", ")
          : "선택한 서식 없음"}
      </p>
      <p className="text-sm text-muted-foreground">
        방향키로 이동하고 Space로 선택합니다. 단일 정렬은 항상 한 항목을
        유지합니다.
      </p>
    </section>
  )
}
`,"toggle-groups/2":`"use client"
import { useState } from "react"
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
export default function Example() {
  const [align, setAlign] = useState("left"),
    [format, setFormat] = useState<string[]>([])
  const labels = {
    left: "왼쪽 정렬",
    center: "가운데 정렬",
    right: "오른쪽 정렬",
  }
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">{"세로 정렬 도구"}</h2>
      {
        <ToggleGroup
          type="single"
          value={align}
          onValueChange={(next) => {
            if (next) setAlign(next)
          }}
          orientation={"vertical"}
          spacing={0}
          variant="outline"
          aria-label="문단 정렬"
        >
          <ToggleGroupItem
            value="left"
            aria-label={labels.left}
          >
            <AlignLeft aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="center"
            aria-label={labels.center}
          >
            <AlignCenter aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="right"
            disabled={true}
            aria-label={labels.right}
          >
            <AlignRight aria-hidden="true" />
          </ToggleGroupItem>
        </ToggleGroup>
      }
      <p
        className="rounded-lg border p-4"
        style={{
          textAlign: align as "left" | "center" | "right",
          fontWeight: format.includes("bold") ? 700 : 400,
          fontStyle: format.includes("italic") ? "italic" : "normal",
          textDecoration: format.includes("underline") ? "underline" : "none",
        }}
      >
        팀의 다음 아이디어를 함께 만듭니다.
      </p>
      <p role="status">{labels[align as keyof typeof labels]}</p>
      <p className="text-sm text-muted-foreground">
        방향키로 이동하고 Space로 선택합니다. 단일 정렬은 항상 한 항목을
        유지합니다.
      </p>
    </section>
  )
}
`,"form-feedback/0":`"use client"
import sampleData from "@/sample-data/previews/form-feedback-example.samples.json"
import { useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import { FormFeedback } from "@/components/ui/form-feedback"
type Draft = {
  name: string
  email: string
}
type Props = {
  onSave?: (value: Draft) => Promise<void> | void
}
export default function Example({ onSave }: Props) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    lock = useRef(false)
  const [draft, setDraft] = useState<Draft>(
    structuredClone(sampleData.draft) as Draft,
  )
  const [errors, setErrors] = useState<Partial<Draft>>({}),
    [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState<{
    tone: "success" | "error"
    title: string
  } | null>(null)
  const readOnly = false
  async function save() {
    if (lock.current || readOnly) return
    const value = { name: draft.name.trim(), email: draft.email.trim() }
    const next = {
      name: value.name ? "" : "팀 이름을 입력하세요.",
      email: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value.email)
        ? ""
        : "올바른 이메일을 입력하세요.",
    }
    setErrors(next)
    setFeedback(null)
    if (next.name || next.email) {
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      )
      return
    }
    lock.current = true
    setBusy(true)
    try {
      if (onSave) await onSave(value)
      else {
        await new Promise((resolve) => setTimeout(resolve, 450))
      }
      setFeedback({ tone: "success", title: "팀 설정을 저장했습니다." })
    } catch (error) {
      setFeedback({
        tone: "error",
        title:
          error instanceof Error
            ? error.message
            : "저장하지 못했습니다. 다시 시도하세요.",
      })
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  function update(key: keyof Draft, value: string) {
    setDraft((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => ({ ...previous, [key]: "" }))
    setFeedback(null)
  }
  return (
    <form
      ref={form}
      className="mx-auto grid w-full max-w-lg gap-5 p-4"
      noValidate
      aria-busy={busy}
      onSubmit={(event) => {
        event.preventDefault()
        void save()
      }}
    >
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor={id + "-name"}>팀 이름</FieldLabel>
          <Input
            id={id + "-name"}
            required
            maxLength={60}
            readOnly={readOnly}
            disabled={busy}
            value={draft.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? id + "-name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor={id + "-email"}>연락 이메일</FieldLabel>
          <Input
            id={id + "-email"}
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            readOnly={readOnly}
            disabled={busy}
            value={draft.email}
            aria-invalid={!!errors.email}
            aria-describedby={
              id + "-hint" + (errors.email ? " " + id + "-email-error" : "")
            }
            onChange={(event) => update("email", event.target.value)}
          />
          <FieldDescription id={id + "-hint"}>
            test@example.com 같은 샘플 주소로 확인하세요.
          </FieldDescription>
          <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
        </Field>
      </FieldGroup>
      <Button
        type="submit"
        disabled={busy || readOnly}
      >
        {busy ? "저장 중…" : "팀 설정 저장"}
      </Button>
      {feedback && (
        <FormFeedback
          tone={feedback.tone}
          title={feedback.title}
          busy={busy}
          onDismiss={() => setFeedback(null)}
          onRetry={feedback.tone === "error" ? () => void save() : undefined}
        />
      )}
      <p className="text-sm text-muted-foreground">
        {onSave
          ? "호스트에서 전달한 저장 콜백을 실행합니다."
          : "화면 메모리 예제입니다. 실제 저장은 onSave에 연결하세요."}
      </p>
    </form>
  )
}
`,"form-feedback/1":`"use client"
import sampleData from "@/sample-data/previews/form-feedback-example.samples.json"
import { useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import { FormFeedback } from "@/components/ui/form-feedback"
type Draft = {
  name: string
  email: string
}
type Props = {
  onSave?: (value: Draft) => Promise<void> | void
}
export default function Example({ onSave }: Props) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    lock = useRef(false),
    attempts = useRef(0)
  const [draft, setDraft] = useState<Draft>(
    structuredClone(sampleData.draft) as Draft,
  )
  const [errors, setErrors] = useState<Partial<Draft>>({}),
    [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState<{
    tone: "success" | "error"
    title: string
  } | null>(null)
  const readOnly = false
  async function save() {
    if (lock.current || readOnly) return
    const value = { name: draft.name.trim(), email: draft.email.trim() }
    const next = {
      name: value.name ? "" : "팀 이름을 입력하세요.",
      email: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value.email)
        ? ""
        : "올바른 이메일을 입력하세요.",
    }
    setErrors(next)
    setFeedback(null)
    if (next.name || next.email) {
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      )
      return
    }
    lock.current = true
    setBusy(true)
    try {
      if (onSave) await onSave(value)
      else {
        await new Promise((resolve) => setTimeout(resolve, 450))
        if (attempts.current++ === 0)
          throw new Error("저장 연결에 실패했습니다. 입력을 유지했습니다.")
      }
      setFeedback({ tone: "success", title: "팀 설정을 저장했습니다." })
    } catch (error) {
      setFeedback({
        tone: "error",
        title:
          error instanceof Error
            ? error.message
            : "저장하지 못했습니다. 다시 시도하세요.",
      })
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  function update(key: keyof Draft, value: string) {
    setDraft((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => ({ ...previous, [key]: "" }))
    setFeedback(null)
  }
  return (
    <form
      ref={form}
      className="mx-auto grid w-full max-w-lg gap-5 p-4"
      noValidate
      aria-busy={busy}
      onSubmit={(event) => {
        event.preventDefault()
        void save()
      }}
    >
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor={id + "-name"}>팀 이름</FieldLabel>
          <Input
            id={id + "-name"}
            required
            maxLength={60}
            readOnly={readOnly}
            disabled={busy}
            value={draft.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? id + "-name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor={id + "-email"}>연락 이메일</FieldLabel>
          <Input
            id={id + "-email"}
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            readOnly={readOnly}
            disabled={busy}
            value={draft.email}
            aria-invalid={!!errors.email}
            aria-describedby={
              id + "-hint" + (errors.email ? " " + id + "-email-error" : "")
            }
            onChange={(event) => update("email", event.target.value)}
          />
          <FieldDescription id={id + "-hint"}>
            test@example.com 같은 샘플 주소로 확인하세요.
          </FieldDescription>
          <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
        </Field>
      </FieldGroup>
      <Button
        type="submit"
        disabled={busy || readOnly}
      >
        {busy ? "저장 중…" : "팀 설정 저장"}
      </Button>
      {feedback && (
        <FormFeedback
          tone={feedback.tone}
          title={feedback.title}
          busy={busy}
          onDismiss={() => setFeedback(null)}
          onRetry={feedback.tone === "error" ? () => void save() : undefined}
        />
      )}
      <p className="text-sm text-muted-foreground">
        {onSave
          ? "호스트에서 전달한 저장 콜백을 실행합니다."
          : "화면 메모리 예제입니다. 실제 저장은 onSave에 연결하세요."}
      </p>
    </form>
  )
}
`,"form-feedback/2":`"use client"
import sampleData from "@/sample-data/previews/form-feedback-example.samples.json"
import { useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import { FormFeedback } from "@/components/ui/form-feedback"
type Draft = {
  name: string
  email: string
}
type Props = {
  onSave?: (value: Draft) => Promise<void> | void
}
export default function Example({ onSave }: Props) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    lock = useRef(false)
  const [draft, setDraft] = useState<Draft>(
    structuredClone(sampleData.draft) as Draft,
  )
  const [errors, setErrors] = useState<Partial<Draft>>({}),
    [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState<{
    tone: "success" | "error"
    title: string
  } | null>(null)
  const readOnly = true
  async function save() {
    if (lock.current || readOnly) return
    const value = { name: draft.name.trim(), email: draft.email.trim() }
    const next = {
      name: value.name ? "" : "팀 이름을 입력하세요.",
      email: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value.email)
        ? ""
        : "올바른 이메일을 입력하세요.",
    }
    setErrors(next)
    setFeedback(null)
    if (next.name || next.email) {
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      )
      return
    }
    lock.current = true
    setBusy(true)
    try {
      if (onSave) await onSave(value)
      else {
        await new Promise((resolve) => setTimeout(resolve, 450))
      }
      setFeedback({ tone: "success", title: "팀 설정을 저장했습니다." })
    } catch (error) {
      setFeedback({
        tone: "error",
        title:
          error instanceof Error
            ? error.message
            : "저장하지 못했습니다. 다시 시도하세요.",
      })
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  function update(key: keyof Draft, value: string) {
    setDraft((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => ({ ...previous, [key]: "" }))
    setFeedback(null)
  }
  return (
    <form
      ref={form}
      className="mx-auto grid w-full max-w-lg gap-5 p-4"
      noValidate
      aria-busy={busy}
      onSubmit={(event) => {
        event.preventDefault()
        void save()
      }}
    >
      {
        <FormFeedback title="읽기 전용 예제">
          입력과 저장은 서비스 권한에 맞춰 제한합니다.
        </FormFeedback>
      }
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor={id + "-name"}>팀 이름</FieldLabel>
          <Input
            id={id + "-name"}
            required
            maxLength={60}
            readOnly={readOnly}
            disabled={busy}
            value={draft.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? id + "-name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor={id + "-email"}>연락 이메일</FieldLabel>
          <Input
            id={id + "-email"}
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            readOnly={readOnly}
            disabled={busy}
            value={draft.email}
            aria-invalid={!!errors.email}
            aria-describedby={
              id + "-hint" + (errors.email ? " " + id + "-email-error" : "")
            }
            onChange={(event) => update("email", event.target.value)}
          />
          <FieldDescription id={id + "-hint"}>
            test@example.com 같은 샘플 주소로 확인하세요.
          </FieldDescription>
          <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
        </Field>
      </FieldGroup>
      <Button
        type="submit"
        disabled={busy || readOnly}
      >
        {busy ? "저장 중…" : "팀 설정 저장"}
      </Button>
      {feedback && (
        <FormFeedback
          tone={feedback.tone}
          title={feedback.title}
          busy={busy}
          onDismiss={() => setFeedback(null)}
          onRetry={feedback.tone === "error" ? () => void save() : undefined}
        />
      )}
      <p className="text-sm text-muted-foreground">
        {onSave
          ? "호스트에서 전달한 저장 콜백을 실행합니다."
          : "화면 메모리 예제입니다. 실제 저장은 onSave에 연결하세요."}
      </p>
    </form>
  )
}
`,"search-selects/0":`"use client"
import { useId, useState } from "react"
import { SearchSelect } from "@/components/ui/search-select"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import sampleData from "@/sample-data/previews/search-select-example.samples.json"
export default function Example() {
  const id = useId(),
    [value, setValue] = useState<string | null>(null)
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      <Field>
        <FieldLabel htmlFor={id}>{"담당자"}</FieldLabel>
        {
          <SearchSelect
            id={id}
            label="담당자"
            value={value}
            onValueChange={setValue}
            options={sampleData.options}
            loadOptions={undefined}
            aria-describedby={id + "-hint"}
          />
        }
        <FieldDescription id={id + "-hint"}>
          {
            "검색 후 방향키와 Enter로 선택합니다. Escape로 닫으면 초점이 돌아옵니다."
          }
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        선택 값: {value ?? "없음"}
      </p>
    </div>
  )
}
`,"search-selects/1":`"use client"
import { useId, useState } from "react"
import { SearchSelect } from "@/components/ui/search-select"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import sampleData from "@/sample-data/previews/search-select-example.samples.json"
export default function Example() {
  const id = useId(),
    [values, setValues] = useState<string[]>([])
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      <Field>
        <FieldLabel htmlFor={id}>{"참여 담당자"}</FieldLabel>
        {
          <SearchSelect
            id={id}
            label="참여 담당자"
            multiple
            value={values}
            onValueChange={setValues}
            options={sampleData.options}
            aria-describedby={id + "-hint"}
          />
        }
        <FieldDescription id={id + "-hint"}>
          {
            "검색 후 방향키와 Enter로 선택합니다. Escape로 닫으면 초점이 돌아옵니다."
          }
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        선택 값: {values.join(", ") || "없음"}
      </p>
    </div>
  )
}
`,"search-selects/2":`"use client"
import { useCallback, useId, useState } from "react"
import { SearchSelect, type SearchOption } from "@/components/ui/search-select"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import sampleData from "@/sample-data/previews/search-select-example.samples.json"
export default function Example() {
  const id = useId(),
    [value, setValue] = useState<string | null>(null)
  const [fail, setFail] = useState(false)
  const loadOptions = useCallback(
    async (query: string, signal: AbortSignal): Promise<SearchOption[]> => {
      // Replace this memory demo with the host's authenticated API; forward signal to fetch.
      await new Promise<void>((resolve, reject) => {
        if (signal.aborted) {
          reject(new DOMException("Aborted", "AbortError"))
          return
        }
        const timer = window.setTimeout(() => {
          signal.removeEventListener("abort", abort)
          resolve()
        }, 250)
        function abort() {
          window.clearTimeout(timer)
          reject(new DOMException("Aborted", "AbortError"))
        }
        signal.addEventListener("abort", abort, { once: true })
      })
      if (fail) throw Error("Sample search failure")
      return sampleData.options.filter((option) =>
        option.label.includes(query.trim()),
      )
    },
    [fail],
  )
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      {
        <Button
          variant="outline"
          aria-pressed={fail}
          onClick={() => setFail((current) => !current)}
        >
          {fail ? "실패 재현 끄기" : "검색 실패 재현"}
        </Button>
      }
      <Field>
        <FieldLabel htmlFor={id}>{"담당자"}</FieldLabel>
        {
          <SearchSelect
            id={id}
            label="담당자"
            value={value}
            onValueChange={setValue}
            options={sampleData.options}
            loadOptions={loadOptions}
            aria-describedby={id + "-hint"}
          />
        }
        <FieldDescription id={id + "-hint"}>
          {
            "외부 API 대신 메모리에서 검색합니다. 새 검색은 이전 요청을 취소합니다."
          }
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        선택 값: {value ?? "없음"}
      </p>
    </div>
  )
}
`,"notifications/0":`"use client"
import { useEffect, useId, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  NotificationToaster,
  toast,
} from "@/components/ui/notification-toaster"
import sampleData from "@/sample-data/previews/notification-example.samples.json"
export default function Example() {
  const alive = useRef(true)
  const id = useId(),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("")
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      toast.dismiss(id + "-success")
      toast.dismiss(id + "-error")
      toast.dismiss(id + "-save")
    }
  }, [id])
  async function save() {
    if (busy) return
    setBusy(true)
    toast.loading(sampleData.saving, { id: id + "-save", toasterId: id })
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 500))
      if (!alive.current) return
      setMessage(sampleData.saved)
      toast.success(sampleData.saved, { id: id + "-save", toasterId: id })
    } finally {
      if (alive.current) setBusy(false)
    }
  }
  return (
    <div className="grid min-w-0 gap-4 p-4">
      <p className="text-sm leading-6">
        공통 알림의 대기열·닫기·동작을 확인합니다. 실제 저장은 호스트 콜백으로
        연결하세요.
      </p>
      {
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() =>
              toast.success(sampleData.saved, {
                id: id + "-success",
                toasterId: id,
              })
            }
          >
            성공 알림
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.error(sampleData.failed, {
                id: id + "-error",
                toasterId: id,
                duration: Infinity,
                action: { label: "다시 시도", onClick: () => void save() },
              })
            }
          >
            실패와 재시도
          </Button>
        </div>
      }
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
      <NotificationToaster
        id={id}
        theme="system"
        duration={4000}
        containerAriaLabel="업무 알림"
      />
    </div>
  )
}
`,"notifications/1":`"use client"
import { useEffect, useId, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  NotificationToaster,
  toast,
} from "@/components/ui/notification-toaster"
import sampleData from "@/sample-data/previews/notification-example.samples.json"
export default function Example() {
  const alive = useRef(true)
  const id = useId(),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("")
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      toast.dismiss(id + "-success")
      toast.dismiss(id + "-error")
      toast.dismiss(id + "-save")
    }
  }, [id])
  async function save() {
    if (busy) return
    setBusy(true)
    toast.loading(sampleData.saving, { id: id + "-save", toasterId: id })
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 500))
      if (!alive.current) return
      setMessage(sampleData.saved)
      toast.success(sampleData.saved, { id: id + "-save", toasterId: id })
    } finally {
      if (alive.current) setBusy(false)
    }
  }
  return (
    <div className="grid min-w-0 gap-4 p-4">
      <p className="text-sm leading-6">
        공통 알림의 대기열·닫기·동작을 확인합니다. 실제 저장은 호스트 콜백으로
        연결하세요.
      </p>
      {
        <Button
          className="justify-self-start"
          disabled={busy}
          onClick={() => void save()}
        >
          {busy ? "저장 중…" : "비동기 저장 알림"}
        </Button>
      }
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
      <NotificationToaster
        id={id}
        theme="system"
        duration={4000}
        containerAriaLabel="업무 알림"
      />
    </div>
  )
}
`,"notifications/2":`"use client"
import { useEffect, useId, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  NotificationToaster,
  toast,
} from "@/components/ui/notification-toaster"
import sampleData from "@/sample-data/previews/notification-example.samples.json"
export default function Example() {
  const alive = useRef(true)
  const id = useId(),
    [message, setMessage] = useState("")
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      toast.dismiss(id + "-success")
      toast.dismiss(id + "-error")
      toast.dismiss(id + "-save")
    }
  }, [id])
  return (
    <div className="grid min-w-0 gap-4 p-4">
      <p className="text-sm leading-6">
        공통 알림의 대기열·닫기·동작을 확인합니다. 실제 저장은 호스트 콜백으로
        연결하세요.
      </p>
      {
        <Button
          className="justify-self-start"
          onClick={() =>
            toast(sampleData.deleted, {
              id: id + "-success",
              toasterId: id,
              action: {
                label: "되돌리기",
                onClick: () => setMessage(sampleData.restored),
              },
            })
          }
        >
          되돌리기 알림
        </Button>
      }
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
      <NotificationToaster
        id={id}
        theme="system"
        duration={4000}
        containerAriaLabel="업무 알림"
      />
    </div>
  )
}
`,"content-states/0":`"use client"
import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ContentState } from "@/components/ui/content-state"
import sampleData from "@/sample-data/previews/content-state-example.samples.json"
export default function Example() {
  const [done, setDone] = useState(false),
    [busy, setBusy] = useState(false),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )
  function retry() {
    if (busy) return
    setBusy(true)
    timer.current = setTimeout(() => {
      setBusy(false)
      setDone(true)
    }, 350)
  }
  const item = sampleData.states[0]
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      {done ? (
        <>
          <p
            role="status"
            className="text-sm"
          >
            {sampleData.complete}
          </p>
          <Button
            variant="outline"
            onClick={() => setDone(false)}
          >
            다시 확인
          </Button>
        </>
      ) : (
        <ContentState
          state={item.state as "empty" | "loading" | "error"}
          title={item.title}
          description={item.description}
          actionLabel={"첫 항목 만들기"}
          onAction={retry}
          busy={busy}
        />
      )}
    </div>
  )
}
`,"content-states/1":`"use client"
import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ContentState } from "@/components/ui/content-state"
import sampleData from "@/sample-data/previews/content-state-example.samples.json"
export default function Example() {
  const [done, setDone] = useState(false),
    [busy, setBusy] = useState(false),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )
  const item = sampleData.states[1]
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      {done ? (
        <>
          <p
            role="status"
            className="text-sm"
          >
            {sampleData.complete}
          </p>
          <Button
            variant="outline"
            onClick={() => setDone(false)}
          >
            다시 확인
          </Button>
        </>
      ) : (
        <ContentState
          state={item.state as "empty" | "loading" | "error"}
          title={item.title}
          description={item.description}
          actionLabel={undefined}
          onAction={undefined}
          busy={busy}
        />
      )}
    </div>
  )
}
`,"content-states/2":`"use client"
import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ContentState } from "@/components/ui/content-state"
import sampleData from "@/sample-data/previews/content-state-example.samples.json"
export default function Example() {
  const [done, setDone] = useState(false),
    [busy, setBusy] = useState(false),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )
  function retry() {
    if (busy) return
    setBusy(true)
    timer.current = setTimeout(() => {
      setBusy(false)
      setDone(true)
    }, 350)
  }
  const item = sampleData.states[2]
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      {done ? (
        <>
          <p
            role="status"
            className="text-sm"
          >
            {sampleData.complete}
          </p>
          <Button
            variant="outline"
            onClick={() => setDone(false)}
          >
            다시 확인
          </Button>
        </>
      ) : (
        <ContentState
          state={item.state as "empty" | "loading" | "error"}
          title={item.title}
          description={item.description}
          actionLabel={undefined}
          onAction={retry}
          busy={busy}
        />
      )}
    </div>
  )
}
`,"number-inputs/0":`"use client"
import { useId, useState } from "react"
import { NumberInput } from "@/components/ui/number-input"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import sampleData from "@/sample-data/previews/number-input-example.samples.json"
export default function Example() {
  const id = useId(),
    sample = sampleData.values[0]
  const [value, setValue] = useState<number | null>(sample.value),
    [message, setMessage] = useState("")
  return (
    <form
      className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setMessage("전달 값: " + data.get("amount"))
      }}
    >
      <Field>
        <FieldLabel htmlFor={id}>{sample.label}</FieldLabel>
        {
          <NumberInput
            id={id}
            name="amount"
            value={value}
            onValueChange={setValue}
            locale={"ko-KR"}
            decimals={0}
            min={0}
            max={100}
            step={1}
            required
            aria-describedby={id + "-hint"}
          />
        }
        <FieldDescription id={id + "-hint"}>
          {sample.description}
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        실제 숫자 값: {value === null ? "없음" : String(value)}
      </p>
      <Button
        type="submit"
        className="justify-self-start"
      >
        값 확인
      </Button>
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
    </form>
  )
}
`,"number-inputs/1":`"use client"
import { useId, useState } from "react"
import { CurrencyInput } from "@/components/ui/number-input"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import sampleData from "@/sample-data/previews/number-input-example.samples.json"
export default function Example() {
  const id = useId(),
    sample = sampleData.values[1]
  const [value, setValue] = useState<number | null>(sample.value),
    [message, setMessage] = useState("")
  return (
    <form
      className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setMessage("전달 값: " + data.get("amount"))
      }}
    >
      <Field>
        <FieldLabel htmlFor={id}>{sample.label}</FieldLabel>
        {
          <CurrencyInput
            id={id}
            name="amount"
            value={value}
            onValueChange={setValue}
            min={0}
            max={1000000000}
            required
            aria-describedby={id + "-hint"}
          />
        }
        <FieldDescription id={id + "-hint"}>
          {sample.description}
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        실제 숫자 값: {value === null ? "없음" : String(value)}
      </p>
      <Button
        type="submit"
        className="justify-self-start"
      >
        값 확인
      </Button>
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
    </form>
  )
}
`,"number-inputs/2":`"use client"
import { useId, useState } from "react"
import { NumberInput } from "@/components/ui/number-input"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import sampleData from "@/sample-data/previews/number-input-example.samples.json"
export default function Example() {
  const id = useId(),
    sample = sampleData.values[2]
  const [value, setValue] = useState<number | null>(sample.value),
    [message, setMessage] = useState("")
  return (
    <form
      className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setMessage("전달 값: " + data.get("amount"))
      }}
    >
      <Field>
        <FieldLabel htmlFor={id}>{sample.label}</FieldLabel>
        {
          <NumberInput
            id={id}
            name="amount"
            value={value}
            onValueChange={setValue}
            locale={"de-DE"}
            decimals={2}
            min={0}
            max={10000}
            step={0.25}
            required
            aria-describedby={id + "-hint"}
          />
        }
        <FieldDescription id={id + "-hint"}>
          {sample.description}
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        실제 숫자 값: {value === null ? "없음" : String(value)}
      </p>
      <Button
        type="submit"
        className="justify-self-start"
      >
        값 확인
      </Button>
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
    </form>
  )
}
`},jt={buttons:[`DefaultButton`,`SecondaryButton`,`OutlineButton`,`GhostButton`,`LinkButton`,`DestructiveButton`],forms:[`CreateWorkspace`,`InviteTeamMember`,`WorkspaceLogin`],tables:[`TeamMembersTable`,`PaymentHistoryTable`,`ProjectsTable`,`StickyHeaderTable`,`WideDataTable`],dashboards:[`RevenueDashboard`,`AcquisitionDashboard`,`ActivityDashboard`],navigation:[`CollapsibleSidebar`,`HeaderNavigation`,`ProjectTabs`,`CommandSearch`,`PageNavigation`],feedback:[`InlineAlert`,`DeleteConfirmation`,`NotificationCenter`,`EmptyProjectState`,`LoadingAndError`],auth:[`EmailLogin`,`SignUp`,`PasswordReset`,`VerifyCode`,`SocialLogin`],onboarding:[`GettingStartedChecklist`,`SetupWizard`,`WorkspacePicker`,`InterestPicker`,`OnboardingComplete`],settings:[`ProfileSettings`,`NotificationSettings`,`TeamSettings`,`RolePermissions`,`AppearanceSettings`],billing:[`PlanComparison`,`ChangePlan`,`UsageMeter`,`InvoiceHistory`,`PaymentMethods`],selection:[`ProjectSelect`,`ProjectSearch`,`MultiProjectSelect`,`NoSearchResults`],dates:[`SingleDate`,`DateRange`,`RestrictedDate`,`QuickDateRange`],panels:[`DetailsSheet`,`EditSheet`,`FilterSheet`,`MobileDrawer`],help:[`ContextTooltip`,`MetricHelp`,`QuickSettings`,`MemberCard`],accordion:[`SingleAccordion`,`MultipleAccordion`,`DefaultOpenAccordion`,`SettingsAccordion`],uploads:[`SingleFileUpload`,`MultipleFileUpload`,`ImagePreviewUpload`,`UploadErrors`],layouts:[`SidebarLayout`,`TopNavigationLayout`,`DualNavigationLayout`,`MasterDetailLayout`,`CenteredLayout`,`SplitLayout`],workflows:[`ProjectManager`,`CustomerManager`,`TeamWorkspace`,`QueryWorkbench`],"input-groups":[`SearchInputGroup`,`PasswordInputGroup`,`MemoInputGroup`],"button-groups":[`PaginationButtons`,`ZoomButtons`,`SplitSaveButton`],sliders:[`VolumeSlider`,`BudgetRangeSlider`,`VerticalSlider`],"toggle-groups":[`SingleViewToggle`,`TextFormattingToggles`,`DisabledVerticalToggles`],"form-feedback":[`ValidatedForm`,`RetryableForm`,`ReadOnlyForm`],"search-selects":[`SearchSelect`,`MultiSearchSelect`,`AsyncSearchSelect`],notifications:[`NotificationActions`,`AsyncNotification`,`UndoNotification`],"content-states":[`EmptyContent`,`LoadingContent`,`RetryableContent`],"number-inputs":[`QuantityInput`,`CurrencyInput`,`LocalizedDecimalInput`]};function Mt(e,t,n){return e===`workflows`&&t<3?p(t).props:e===`layouts`?h(t).props:e===`uploads`?_(t).props:e===`accordion`?y(t).props:e===`help`?D(t).props:e===`panels`?A(t).props:e===`billing`?N(t).props:e===`feedback`?R(t).props:e===`navigation`?V(t).props:e===`buttons`?St:e===`tables`&&t<3?U(t).props:e===`forms`?[[[`onCreateWorkspace`,`onInviteMember`,`onLogin`][t],`(action, {signal}) => Promise<void> | void`,`선택한 폼의 요청 하나를 처리합니다. 콜백이 없으면 메모리 데모입니다.`],[`FormView / FormActionError`,`form-shared.tsx`,`초기 JSON·공통 상태·오류와 고급 연결 계약을 제공합니다.`],[`onNotice / disabled`,`함수 / boolean`,`민감한 값이 없는 안내와 입력·제출 잠금을 연결합니다.`]]:e===`auth`?[[[`onLogin`,`onSignUp`,`onReset`,`onVerify`,`onSocialLogin`][t],`(action, {signal}) => Promise<void> | void`,`이 파일에서 선택한 인증 요청 하나만 처리합니다. 성공 후 resolve하고 실패하면 AuthActionError를 throw합니다.`],[`onNotice / disabled`,`함수 / boolean`,`일반 안내와 화면의 입력/동작 제한을 연결합니다.`],[`공통 AuthView / AuthActionError`,`auth-shared.tsx`,`공통 구현과 고급 공개 계약은 공통 구현 파일에서 확인합니다.`]]:n}function Nt(e){let t=e.search(/export default function Example\(/);if(t<0)throw Error(`Missing canonical example entry`);return e.slice(0,t).replace(/const modes:\s*AuthMode\[\]\s*=\s*\[[\s\S]*?\]\s*;?\n/g,``).replace(/const reports:\s*readonly Record<string,\s*DashboardData>\[\]\s*=\s*\[[\s\S]*?\]\s*;?\n/g,``)}function Pt(e){return e.replace(/^import (?:sampleData|dashboardSamples) from [^\n]+\n/gm,``)}function W(e){let t=e.find(e=>e.path.endsWith(`.json`)&&!e.path.includes(`schema`));if(!t)throw Error(`Missing sample JSON`);return`import sampleData from "./${t.path}"\n`}function Ft(e,t,n){let i=r.find(t=>t.id===e);return`"use client"\n\n/** ${i.name} · ${i.variants[t]}\n * ${n}Example.tsx는 선택한 예제 하나의 진입 파일입니다.\n * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.\n */\n`}function G(e){let t=e.filter(e=>/\.[cm]?[jt]sx?$/.test(e.path)).map(e=>e.content).join(`
`),n=e.filter(e=>e.path.endsWith(`.json`)&&!e.path.includes(`schema`)&&t.includes(`./`+e.path));return e.filter(e=>!e.path.endsWith(`.json`)||n.includes(e)||e.path.includes(`schema`)&&n.some(t=>e.path===t.path.replace(/\.samples\.json$/,`.schema.json`).replace(/^sample-data\.json$/,`sample-data.schema.json`)||e.path===`dashboard-data.schema.json`))}function It(t,n,i){let a=jt[t][n];if(!a)throw Error(`Unknown selected example: ${t}/${n}`);let o=Ft(t,n,a),s=a+`Example.tsx`,c={forms:{core:`form-shared.tsx`,view:`FormView`,props:`FormViewProps`},auth:{core:`auth-shared.tsx`,view:`AuthView`,props:`AuthViewProps`},settings:{core:`settings-shared.tsx`,view:`SettingsView`,props:`SettingsViewProps`},onboarding:{core:`onboarding-shared.tsx`,view:`OnboardingView`,props:`OnboardingViewProps`},selection:{core:`selection-shared.tsx`,view:`SelectionView`,props:`SelectionViewProps`},dates:{core:`date-shared.tsx`,view:`DateView`,props:`DateViewProps`},dashboards:{core:`dashboard-shared.tsx`,view:`DashboardView`,props:`DashboardViewProps`}}[t];if(!c){let r=At[t+`/`+n],c=r?r.includes(`@/sample-data/`)?e(r,s):[{path:s,content:r},...i.slice(1)]:i,l=c[0].content,u=[{path:s,content:o+`
`+l.replace(/^"use client"\s*;?\s*/,``).replace(/export default function Example\(/,`export default function ${a}Example(`)},...c.slice(1)];if(u.some(e=>e.path===`sample-data.json`)){let e=a.replace(/[A-Z]/g,(e,t)=>(t?`-`:``)+e.toLowerCase());u=u.map(t=>({path:t.path===`sample-data.json`?e+`.samples.json`:t.path===`sample-data.schema.json`?e+`.schema.json`:t.path,content:t.content.replaceAll(`./sample-data.json`,`./`+e+`.samples.json`)}))}return G(u)}let l=Nt(i[0].content),u=``,d=`./`+c.core.replace(/\.tsx$/,``);if([`auth`,`forms`,`selection`,`dates`,`dashboards`].includes(t)&&(l=Pt(l)),t===`dashboards`&&(l=l.replace(/^import \{ useState \} from "react"\n/m,``)),t===`forms`){let e=[`workspace`,`invite`,`login`][n],t=[`onCreateWorkspace`,`onInviteMember`,`onLogin`][n];u=`import { FormView, type FormAction, type FormRequestContext, type FormViewProps } from "${d}"
${W(i)}
type Action = Extract<FormAction, { kind: "${e}" }>
type Props = Pick<FormViewProps, "onNotice" | "disabled"${n===2?` | "minPasswordLength"`:``}> & {
  ${t}?: (action: Action, context: FormRequestContext) => Promise<void> | void
}

export default function ${a}Example({ ${t}, ...props }: Props = {}) {
  async function submit(action: FormAction, context: FormRequestContext) {
    if (action.kind === "${e}") await ${t}?.(action, context)
  }
  return (
    <FormView
      {...props}
      mode="${e}"
      initialData={sampleData}
      onAction={${t} ? submit : undefined}
    />
  )
}
export * from "${d}"
`}else if(t===`auth`){let e=[`login`,`signup`,`reset`,`verify`,`social`][n],t=[`onLogin`,`onSignUp`,`onReset`,`onVerify`,`onSocialLogin`][n],r=n>=3,o=n===1?` | "minPasswordLength" | "consentLabel"`:n===3?` | "onResend" | "verificationHint" | "resendCooldownSeconds"`:n===4?` | "providers"`:``;u=`import { AuthView, ${n===3?`AuthActionError, `:``}type AuthAction, type AuthRequestContext, type AuthViewProps } from "${d}"\n${r?W(i):``}
type Action = Extract<AuthAction, { kind: "${e}" }>
type Props = Pick<AuthViewProps, "onNotice" | "disabled"${o}> & {
  ${t}?: (action: Action, context: AuthRequestContext) => Promise<void> | void
}

export default function ${a}Example({ ${t}, ...props }: Props = {}) {
  async function submit(action: AuthAction, context: AuthRequestContext) {
    if (action.kind !== "${e}") return
    if (${t}) { await ${t}(action, context); return }
    ${n===3?`if (action.code !== sampleData.demoVerificationCode) throw new AuthActionError("예제 인증 코드가 일치하지 않습니다.", { code: "화면에 안내된 예제 코드를 입력해 주세요." })`:`// 메모리 예제입니다. 실제 서비스는 `+t+` 콜백을 전달하세요.`}
  }
  return (
    <AuthView
      {...props}
      mode="${e}"
      demoMode={!${t}}
      onAction={submit}${n===4?`
      providers={props.providers ?? (onSocialLogin ? [] : sampleData.providers)}`:``}${n===3?`
      onResend={props.onResend ?? (onVerify ? undefined : () => {})}
      resendCooldownSeconds={props.resendCooldownSeconds ?? (onVerify ? 30 : 0)}
      verificationHint={onVerify ? props.verificationHint : \`예제 인증 코드 \${sampleData.demoVerificationCode}을 입력하세요.\`}`:``}
    />
  )
}
export * from "${d}"
`}else u=t===`settings`||t===`onboarding`?`import { ${c.view}, type ${c.props} } from "${d}"\n${W(i)}\ntype Props = Omit<${c.props}, "variant" | "initialData">\n\nexport default function ${a}Example(props: Props = {}) {\n  // ${r.find(e=>e.id===t).variants[n]} 화면에만 연결합니다.\n  return (\n    <${c.view}\n      {...props}\n      variant={${n}}\n      initialData={sampleData}\n    />\n  )\n}\nexport * from "${d}"\n`:t===`selection`?`import { useState } from "react"\nimport { SelectionView } from "${d}"\n${W(i)}\nexport default function ${a}Example({onNotice}:{onNotice?:(message:string)=>void} = {}) {\n  const [value,setValue] = useState<string[]>([])\n  return (\n    <SelectionView\n      variant={${n}}\n      projects={sampleData.projects}\n      value={value}\n      onValueChange={setValue}\n      onNotice={onNotice}\n    />\n  )\n}\nexport * from "${d}"\n`:t===`dates`?`import { useState } from "react"\nimport { DateView, type DateSelection } from "${d}"\n${W(i)}\nexport default function ${a}Example({onNotice}:{onNotice?:(message:string)=>void} = {}) {\n  const [value,setValue] = useState<DateSelection>({from:null,to:null})\n  return (\n    <DateView\n      variant={${n}}\n      referenceDate={sampleData.referenceDate}\n      value={value}\n      onValueChange={setValue}\n      onNotice={onNotice}\n    />\n  )\n}\nexport * from "${d}"\n`:`import { useState } from "react"\nimport { DashboardView } from "${d}"\nimport dashboardSamples from "./dashboard-samples.json"\n\nexport default function ${a}Example() {\n  const [period,setPeriod] = useState("30d")\n  const [selectedMetricId,setSelectedMetricId] = useState("")\n  const report = dashboardSamples.${[`revenue`,`acquisition`,`activity`][n]}\n  const data = report[period as keyof typeof report] ?? report["30d"]\n  return (\n    <DashboardView\n      data={data}\n      selectedMetricId={selectedMetricId}\n      onMetricSelect={setSelectedMetricId}\n      onPeriodChange={setPeriod}\n    />\n  )\n}\nexport * from "${d}"\n`;return l=l.replaceAll(i[0].path,c.core).replace(/^"use client"\s*\/\*\*[\s\S]*?\*\//,`"use client"

/** 공통 구현 파일입니다. 선택한 화면의 첫 TSX와 같은 폴더에 두세요.
 * 화면에 표시되는 공통 틀·CSS·JSON도 함께 저장합니다.
 * 아래의 공개 View와 타입은 서비스 연결에 재사용할 수 있습니다.
 */`),G([{path:s,content:o+`
`+u},{path:c.core,content:l},...i.slice(1)])}var Lt=`"use client"

/** 선택별 진입 TSX와 form-shared.tsx, InputExampleFrame.tsx, input-example.css,
 * forms-demo.samples.json을 같은 폴더에 저장하세요. 공통 화면 틀 TSX와 전용 CSS도 필수입니다.
 * FormView는 API 주소를 가지지 않습니다. 저장·초대·인증은 호스트 콜백에서 연결합니다.
 * 비밀번호는 JSON·저장소·안내 콜백에 넣지 않으며 전환·성공·이탈 시 폐기합니다.
 */
import { useEffect, useId, useRef, useState, type FormEvent } from "react"
import { ArrowRight, Eye, EyeOff, Layers2, Loader2, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from "@/components/ui/input-group"
import { FormFeedback } from "@/components/ui/form-feedback"
import { InputExampleFrame, InputExampleNote } from "./InputExampleFrame"
import sampleData from "@/sample-data/previews/forms-demo.samples.json"

export type FormMode = "workspace" | "invite" | "login"
export type FormDraft = {
  name: string
  email: string
  role: string
  updates: boolean
}
export type FormSample = {
  draft: FormDraft
  roles: readonly { value: string; label: string; description: string }[]
}
export type FormFieldErrors = Partial<
  Record<"name" | "email" | "role" | "password", string>
>
export type FormAction =
  | { kind: "workspace"; name: string; email: string; updates: boolean }
  | { kind: "invite"; email: string; role: string }
  | { kind: "login"; email: string; password: string }
export type FormRequestContext = { signal: AbortSignal }
export type FormViewProps = {
  mode: FormMode
  initialData: FormSample
  onAction?: (
    action: FormAction,
    context: FormRequestContext,
  ) => Promise<void> | void
  onNotice?: (message: string) => void
  disabled?: boolean
  minPasswordLength?: number
}

/** Only deliberately user-safe errors are displayed. Other exceptions stay generic. */
export class FormActionError extends Error {
  readonly fieldErrors: FormFieldErrors
  constructor(message: string, fieldErrors: FormFieldErrors = {}) {
    super(message)
    this.name = "FormActionError"
    this.fieldErrors = fieldErrors
  }
}
const passwordMinimum = (value: number) =>
  Number.isFinite(value) ? Math.max(8, Math.min(128, Math.trunc(value))) : 8
export function validateFormFields(
  mode: FormMode,
  draft: FormDraft,
  password: string,
  roles: FormSample["roles"],
  minPasswordLength = 8,
): FormFieldErrors {
  const errors: FormFieldErrors = {}
  if (
    mode === "workspace" &&
    (!draft.name.trim() || draft.name.trim().length > 80)
  )
    errors.name = "워크스페이스 이름을 1~80자로 입력해 주세요."
  if (
    !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(draft.email.trim()) ||
    draft.email.trim().length > 254
  )
    errors.email = "올바른 이메일 주소를 입력해 주세요."
  if (mode === "invite" && !roles.some((role) => role.value === draft.role))
    errors.role = "초대할 팀원의 권한을 선택해 주세요."
  if (
    mode === "login" &&
    (password.length < passwordMinimum(minPasswordLength) ||
      password.length > 128)
  )
    errors.password =
      "비밀번호를 " +
      passwordMinimum(minPasswordLength) +
      "~128자로 입력해 주세요."
  return errors
}
const titles: Record<FormMode, string> = {
  workspace: "함께 만드는 공간.",
  invite: "좋은 일은, 함께.",
  login: "다시 만나 반가워요.",
}
const descriptions: Record<FormMode, string> = {
  workspace: "새로운 아이디어가 자랄 워크스페이스를 만드세요.",
  invite: "같은 프로젝트를 함께할 팀원을 초대하세요.",
  login: "이메일로 워크스페이스에 로그인하세요.",
}
const buttons: Record<FormMode, string> = {
  workspace: "워크스페이스 만들기",
  invite: "초대 보내기",
  login: "로그인",
}
const demoCompleted: Record<FormMode, string> = {
  workspace: "워크스페이스 생성 미리보기 완료",
  invite: "초대 미리보기 완료",
  login: "로그인 미리보기 완료",
}
const completed: Record<FormMode, string> = {
  workspace: "워크스페이스 생성 요청 완료",
  invite: "초대 요청 완료",
  login: "로그인 요청 완료",
}

export function FormView(props: FormViewProps) {
  // Retain ordinary drafts between examples; mode changes remount only sensitive state.
  // Changing initialData after mount does not overwrite edits. Use a key to reset explicitly.
  const [draft, setDraft] = useState<FormDraft>(() => ({
    ...props.initialData.draft,
  }))
  return (
    <FormScreen
      key={props.mode}
      {...props}
      draft={draft}
      onDraftChange={setDraft}
    />
  )
}
function FormScreen({
  mode,
  initialData,
  onAction,
  onNotice,
  disabled = false,
  minPasswordLength = 8,
  draft,
  onDraftChange,
}: FormViewProps & {
  draft: FormDraft
  onDraftChange: (value: FormDraft) => void
}) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    feedback = useRef<HTMLDivElement>(null)
  const [password, setPassword] = useState(""),
    [visible, setVisible] = useState(false)
  const [errors, setErrors] = useState<FormFieldErrors>({}),
    [busy, setBusy] = useState(false)
  const [result, setResult] = useState<{
    tone: "error" | "success"
    title: string
  } | null>(null)
  const [focusTarget, setFocusTarget] = useState<"field" | "feedback" | null>(
    null,
  )
  const mounted = useRef(false),
    locked = useRef(false),
    controller = useRef<AbortController | null>(null)
  const demo = !onAction,
    unavailable = disabled || busy
  const roles = [
    ...new Map(
      initialData.roles
        .filter((role) => role.value)
        .map((role) => [role.value, role]),
    ).values(),
  ]
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      controller.current?.abort()
    }
  }, [])
  useEffect(() => {
    if (!focusTarget || busy) return
    const target =
      focusTarget === "field"
        ? form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
        : feedback.current
    target?.focus()
    setFocusTarget(null)
  }, [focusTarget, busy])
  function clearFeedback(key?: keyof FormFieldErrors) {
    if (key) setErrors((previous) => ({ ...previous, [key]: undefined }))
    setResult(null)
  }
  function update<K extends keyof FormDraft>(key: K, value: FormDraft[K]) {
    onDraftChange({ ...draft, [key]: value })
    clearFeedback(key === "updates" ? undefined : key)
  }
  async function submit(event?: FormEvent) {
    event?.preventDefault()
    if (
      locked.current ||
      disabled ||
      !mounted.current ||
      (mode === "invite" && !roles.length)
    )
      return
    const next = validateFormFields(
      mode,
      draft,
      password,
      roles,
      minPasswordLength,
    )
    setErrors(next)
    setResult(null)
    if (Object.keys(next).length) {
      setFocusTarget("field")
      return
    }
    const action: FormAction =
      mode === "workspace"
        ? {
            kind: "workspace",
            name: draft.name.trim(),
            email: draft.email.trim(),
            updates: draft.updates,
          }
        : mode === "invite"
          ? { kind: "invite", email: draft.email.trim(), role: draft.role }
          : { kind: "login", email: draft.email.trim(), password }
    const abort = new AbortController()
    controller.current = abort
    locked.current = true
    setBusy(true)
    setVisible(false)
    try {
      await onAction?.(action, { signal: abort.signal })
      if (!mounted.current || abort.signal.aborted) return
      setPassword("")
      setErrors({})
      const title = demo ? demoCompleted[mode] : completed[mode]
      setResult({ tone: "success", title })
      setFocusTarget("feedback")
      try {
        onNotice?.(title)
      } catch {
        /* Observers cannot turn success into failure. */
      }
    } catch (cause) {
      if (!mounted.current || abort.signal.aborted) return
      const safe = cause instanceof FormActionError,
        nextErrors: FormFieldErrors = {}
      const active: (keyof FormFieldErrors)[] =
        mode === "workspace"
          ? ["name", "email"]
          : mode === "invite"
            ? ["email", "role"]
            : ["email", "password"]
      if (safe)
        for (const field of active)
          if (
            typeof cause.fieldErrors[field] === "string" &&
            cause.fieldErrors[field]
          )
            nextErrors[field] = cause.fieldErrors[field]
      setErrors(nextErrors)
      setResult({
        tone: "error",
        title: safe
          ? cause.message || "요청을 처리하지 못했습니다."
          : "요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요.",
      })
      setFocusTarget(Object.keys(nextErrors).length ? "field" : "feedback")
    } finally {
      if (mounted.current && !abort.signal.aborted) {
        locked.current = false
        setBusy(false)
      }
    }
  }
  return (
    <InputExampleFrame
      title={titles[mode]}
      description={descriptions[mode]}
      icon={
        mode === "invite" ? (
          <Users aria-hidden="true" />
        ) : (
          <Layers2 aria-hidden="true" />
        )
      }
    >
      <form
        ref={form}
        className="business-form"
        onSubmit={(event) => void submit(event)}
        noValidate
        aria-busy={busy}
      >
        {mode === "workspace" && (
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor={id + "-name"}>워크스페이스 이름</FieldLabel>
            <Input
              id={id + "-name"}
              name="name"
              value={draft.name}
              disabled={unavailable}
              required
              maxLength={80}
              autoComplete="organization"
              placeholder="예: Acme Studio"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? id + "-name-error" : undefined}
              onChange={(event) => update("name", event.target.value)}
            />
            <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
          </Field>
        )}
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor={id + "-email"}>
            {mode === "invite" ? "초대할 이메일" : "이메일"}
          </FieldLabel>
          <Input
            id={id + "-email"}
            name="email"
            type="email"
            value={draft.email}
            disabled={unavailable}
            required
            maxLength={254}
            autoComplete={
              demo ? "off" : mode === "login" ? "username" : "email"
            }
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? id + "-email-error" : undefined}
            onChange={(event) => update("email", event.target.value)}
          />
          <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
        </Field>
        {mode === "invite" && (
          <Field data-invalid={!!errors.role}>
            <FieldLabel htmlFor={id + "-role"}>권한</FieldLabel>
            <Select
              value={
                roles.some((role) => role.value === draft.role)
                  ? draft.role
                  : ""
              }
              onValueChange={(value) => update("role", value)}
              disabled={unavailable || !roles.length}
            >
              <SelectTrigger
                id={id + "-role"}
                aria-invalid={!!errors.role}
                aria-describedby={
                  id +
                  "-role-hint" +
                  (errors.role ? " " + id + "-role-error" : "")
                }
              >
                <SelectValue placeholder="권한 선택" />
              </SelectTrigger>
              <SelectContent
                className="sul-input-example-popup"
                position="popper"
                collisionPadding={16}
              >
                {roles.map((role) => (
                  <SelectItem
                    key={role.value}
                    value={role.value}
                  >
                    {role.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldDescription id={id + "-role-hint"}>
              {roles.find((role) => role.value === draft.role)?.description ??
                "사용 가능한 권한이 없습니다. 호스트에서 초대 권한을 제공해 주세요."}
            </FieldDescription>
            <FieldError id={id + "-role-error"}>{errors.role}</FieldError>
          </Field>
        )}
        {mode === "login" && (
          <Field data-invalid={!!errors.password}>
            <FieldLabel htmlFor={id + "-password"}>비밀번호</FieldLabel>
            <InputGroup
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget))
                  setVisible(false)
              }}
            >
              <InputGroupInput
                id={id + "-password"}
                name="password"
                type={visible ? "text" : "password"}
                value={password}
                disabled={unavailable}
                required
                maxLength={128}
                autoComplete={demo ? "off" : "current-password"}
                placeholder={
                  passwordMinimum(minPasswordLength) + "자 이상 입력"
                }
                aria-invalid={!!errors.password}
                aria-describedby={
                  errors.password ? id + "-password-error" : undefined
                }
                onChange={(event) => {
                  setPassword(event.target.value)
                  clearFeedback("password")
                }}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  disabled={unavailable}
                  aria-label={visible ? "비밀번호 숨기기" : "비밀번호 보기"}
                  aria-pressed={visible}
                  aria-controls={id + "-password"}
                  onClick={() => setVisible((value) => !value)}
                >
                  {visible ? (
                    <EyeOff aria-hidden="true" />
                  ) : (
                    <Eye aria-hidden="true" />
                  )}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <FieldError id={id + "-password-error"}>
              {errors.password}
            </FieldError>
          </Field>
        )}
        {mode === "workspace" && (
          <Field orientation="horizontal">
            <FieldLabel
              htmlFor={id + "-updates"}
              className="business-form-switch"
            >
              제품 업데이트 받기
              <Switch
                id={id + "-updates"}
                checked={draft.updates}
                disabled={unavailable}
                onCheckedChange={(value) => update("updates", value)}
              />
            </FieldLabel>
          </Field>
        )}
        <Button
          type="submit"
          className="business-form-submit"
          disabled={unavailable || (mode === "invite" && !roles.length)}
        >
          {busy ? (
            <>
              <Loader2
                className="animate-spin"
                aria-hidden="true"
              />
              처리 중…
            </>
          ) : (
            <>
              {buttons[mode]}
              <ArrowRight aria-hidden="true" />
            </>
          )}
        </Button>
      </form>
      {busy && (
        <FormFeedback
          className="business-form-feedback"
          title="요청을 처리하고 있습니다."
        />
      )}
      {result && (
        <FormFeedback
          ref={feedback}
          tabIndex={-1}
          className="business-form-feedback"
          tone={result.tone}
          title={result.title}
          onRetry={result.tone === "error" ? () => void submit() : undefined}
          busy={unavailable}
        >
          {result.tone === "error"
            ? "입력은 유지됩니다. 내용을 확인하고 다시 요청해 주세요."
            : demo
              ? "실제 계정 생성·초대 메일 발송·로그인은 실행하지 않았습니다."
              : "다음 화면과 실제 데이터 반영은 호스트에서 연결하세요."}
        </FormFeedback>
      )}
      <InputExampleNote>
        {demo
          ? "샘플 화면 흐름만 확인합니다. 입력 내용은 서버로 전송하거나 저장하지 않습니다."
          : "저장·초대·인증은 호스트 콜백에서 처리합니다. 권한 검사는 서버에서도 수행하세요."}
      </InputExampleNote>
    </InputExampleFrame>
  )
}

export default function Example({
  variant = 0,
  onNotice,
}: {
  variant?: number
  onNotice?: (message: string) => void
}) {
  const mode: FormMode =
    variant === 1 ? "invite" : variant === 2 ? "login" : "workspace"
  return (
    <FormView
      mode={mode}
      initialData={sampleData}
      onNotice={onNotice}
    />
  )
}
`,Rt=`"use client"

/** Keep AuthExample.tsx, InputExampleFrame.tsx, input-example.css and
 * auth-demo.samples.json in the same folder. Install the listed shared UI first.
 * 공통 화면 틀 TSX와 전용 CSS를 함께 가져오세요. JSON Schema는 선택 파일입니다.
 * AuthView delegates authentication to onAction/onResend; it has no fixed API.
 * Only the default Example checks the sample code. Never use it as server verification.
 * Credentials are never persisted, logged or sent through onNotice by this component.
 */
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react"
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Mail,
  ShieldCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from "@/components/ui/input-group"
import { FormFeedback } from "@/components/ui/form-feedback"
import { ContentState } from "@/components/ui/content-state"
import { InputExampleFrame, InputExampleNote } from "./InputExampleFrame"
import sampleData from "@/sample-data/previews/auth-demo.samples.json"

export type AuthMode = "login" | "signup" | "reset" | "verify" | "social"
export type AuthProvider = {
  id: string
  label: string
  symbol?: string
  disabled?: boolean
}
export type AuthFields = {
  name: string
  email: string
  password: string
  code: string
  consent: boolean
}
export type AuthFieldErrors = Partial<Record<keyof AuthFields, string>>
export type AuthAction =
  | { kind: "login"; email: string; password: string }
  | {
      kind: "signup"
      name: string
      email: string
      password: string
      consent: true
    }
  | { kind: "reset"; email: string }
  | { kind: "verify"; code: string }
  | { kind: "social"; providerId: string }
export type AuthRequestContext = { signal: AbortSignal }
export type AuthViewProps = {
  mode: AuthMode
  onAction: (
    action: AuthAction,
    context: AuthRequestContext,
  ) => Promise<void> | void
  onResend?: (context: AuthRequestContext) => Promise<void> | void
  providers?: readonly AuthProvider[]
  onNotice?: (message: string) => void
  disabled?: boolean
  minPasswordLength?: number
  resendCooldownSeconds?: number
  consentLabel?: ReactNode
  verificationHint?: string
  /** Only the sample wrapper enables demo copy and turns off credential autofill. */
  demoMode?: boolean
}

/** Opt in to displaying a user-safe message; ordinary server exceptions stay generic. */
export class AuthActionError extends Error {
  readonly fieldErrors: AuthFieldErrors
  constructor(message: string, fieldErrors: AuthFieldErrors = {}) {
    super(message)
    this.name = "AuthActionError"
    this.fieldErrors = fieldErrors
  }
}
const emptyFields = (): AuthFields => ({
  name: "",
  email: "",
  password: "",
  code: "",
  consent: false,
})
const fieldNames = (mode: AuthMode): (keyof AuthFields)[] =>
  mode === "signup"
    ? ["name", "email", "password", "consent"]
    : mode === "login"
      ? ["email", "password"]
      : mode === "reset"
        ? ["email"]
        : mode === "verify"
          ? ["code"]
          : []
const passwordMinimum = (value: number) =>
  Number.isFinite(value) ? Math.max(8, Math.min(128, Math.trunc(value))) : 8
export function validateAuthFields(
  mode: AuthMode,
  fields: AuthFields,
  minPasswordLength = 8,
): AuthFieldErrors {
  const errors: AuthFieldErrors = {}
  if (mode === "signup" && !fields.name.trim())
    errors.name = "이름을 입력해 주세요."
  if (mode === "signup" && fields.name.trim().length > 80)
    errors.name = "이름은 80자 이내로 입력해 주세요."
  if (
    ["login", "signup", "reset"].includes(mode) &&
    (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(fields.email.trim()) ||
      fields.email.trim().length > 254)
  )
    errors.email = "올바른 이메일 주소를 입력해 주세요."
  if (["login", "signup"].includes(mode)) {
    if (mode === "login" && !fields.password)
      errors.password = "비밀번호를 입력해 주세요."
    else if (
      mode === "signup" &&
      fields.password.length < passwordMinimum(minPasswordLength)
    )
      errors.password = \`비밀번호를 \${passwordMinimum(minPasswordLength)}자 이상 입력해 주세요.\`
    if (fields.password.length > 128)
      errors.password = "비밀번호는 128자 이내로 입력해 주세요."
  }
  if (mode === "signup" && !fields.consent)
    errors.consent = "이용 안내에 동의해 주세요."
  if (mode === "verify" && !/^\\d{6}$/.test(fields.code))
    errors.code = "숫자 6자리 인증 코드를 입력해 주세요."
  return errors
}

const titles: Record<AuthMode, string> = {
  login: "다시 만나 반가워요.",
  signup: "새로운 가능성의 시작.",
  reset: "다시 시작할 수 있도록.",
  verify: "한 단계 더 안전하게.",
  social: "익숙한 계정으로 가볍게.",
}
const descriptions: Record<AuthMode, string> = {
  login: "이메일과 비밀번호를 입력해 주세요.",
  signup: "회원가입에 필요한 입력과 동의를 확인하세요.",
  reset: "비밀번호 재설정 안내를 요청하세요.",
  verify: "받은 인증 코드 6자리를 입력하세요.",
  social: "사용할 로그인 제공자를 선택하세요.",
}
const buttons: Record<AuthMode, string> = {
  login: "로그인",
  signup: "회원가입",
  reset: "재설정 안내 요청",
  verify: "코드 확인",
  social: "로그인 연결",
}
const completed: Record<AuthMode, string> = {
  login: "로그인 요청 완료",
  signup: "가입 요청 완료",
  reset: "재설정 요청 확인",
  verify: "인증 요청 완료",
  social: "로그인 연결 요청 완료",
}

export function AuthView(props: AuthViewProps) {
  // Changing modes remounts the screen before paint and aborts the old request.
  return (
    <AuthScreen
      key={props.mode}
      {...props}
    />
  )
}
function AuthScreen({
  mode,
  onAction,
  onResend,
  providers = [],
  onNotice,
  disabled = false,
  minPasswordLength = 8,
  resendCooldownSeconds = 30,
  consentLabel,
  verificationHint,
  demoMode = false,
}: AuthViewProps) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    providerList = useRef<HTMLDivElement>(null),
    failure = useRef<HTMLDivElement>(null),
    success = useRef<HTMLHeadingElement>(null)
  const [fields, setFields] = useState(emptyFields),
    [errors, setErrors] = useState<AuthFieldErrors>({}),
    [requestError, setRequestError] = useState("")
  const [busy, setBusy] = useState(false),
    [done, setDone] = useState(false),
    [show, setShow] = useState(false),
    [message, setMessage] = useState("")
  const [acceptedProvider, setAcceptedProvider] = useState("")
  const [focusTarget, setFocusTarget] = useState<
    "fields" | "feedback" | "code" | "start" | null
  >(null)
  const [resendUntil, setResendUntil] = useState(0),
    [remaining, setRemaining] = useState(0)
  const locked = useRef(false),
    mounted = useRef(false),
    generation = useRef(0),
    controller = useRef<AbortController | null>(null)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      generation.current++
      controller.current?.abort()
    }
  }, [])
  useEffect(() => {
    if (!resendUntil) return
    const timer = window.setInterval(() => {
      const next = Math.max(0, Math.ceil((resendUntil - Date.now()) / 1000))
      setRemaining(next)
      if (next === 0) window.clearInterval(timer)
    }, 250)
    return () => window.clearInterval(timer)
  }, [resendUntil])
  useEffect(() => {
    if (done) {
      const frame = requestAnimationFrame(() => success.current?.focus())
      return () => cancelAnimationFrame(frame)
    }
  }, [done])
  useEffect(() => {
    if (busy || !focusTarget) return
    const target =
      focusTarget === "fields"
        ? form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
        : focusTarget === "feedback"
          ? failure.current
          : focusTarget === "code"
            ? document.getElementById(id + "-code")
            : (form.current?.querySelector<HTMLInputElement>("input") ??
              providerList.current?.querySelector<HTMLButtonElement>(
                "button:not(:disabled)",
              ) ??
              providerList.current)
    target?.focus()
    setFocusTarget(null)
  }, [busy, focusTarget, id])
  function focusInvalid() {
    setFocusTarget("fields")
  }
  function update<K extends keyof AuthFields>(key: K, value: AuthFields[K]) {
    setFields((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
    setRequestError("")
    setMessage("")
  }
  function notice(text: string) {
    try {
      onNotice?.(text)
    } catch {
      /* Notification observers cannot change an accepted authentication result. */
    }
  }
  async function run(action: AuthAction | "resend") {
    if (
      locked.current ||
      disabled ||
      !mounted.current ||
      (action === "resend" && (!onResend || Date.now() < resendUntil))
    )
      return
    const token = ++generation.current,
      abort = new AbortController()
    controller.current = abort
    locked.current = true
    setBusy(true)
    setRequestError("")
    setMessage("")
    setShow(false)
    setFocusTarget(null)
    try {
      if (action === "resend") await onResend!({ signal: abort.signal })
      else await onAction(action, { signal: abort.signal })
      if (
        !mounted.current ||
        abort.signal.aborted ||
        token !== generation.current
      )
        return
      if (action === "resend") {
        const seconds = Number.isFinite(resendCooldownSeconds)
          ? Math.max(0, Math.min(3600, Math.trunc(resendCooldownSeconds)))
          : 30
        setResendUntil(Date.now() + seconds * 1000)
        setRemaining(seconds)
        setFields((current) => ({ ...current, code: "" }))
        setErrors({})
        const text = demoMode
          ? "예제 코드를 다시 확인해 주세요. SMS나 메일은 발송하지 않습니다."
          : "새 인증 코드를 요청했습니다."
        setMessage(text)
        notice(text)
        setFocusTarget("code")
      } else {
        setAcceptedProvider(
          action.kind === "social"
            ? (providerOptions.find(
                (provider) => provider.id === action.providerId,
              )?.label ?? action.providerId)
            : "",
        )
        setFields(emptyFields())
        setErrors({})
        setDone(true)
        notice(
          demoMode
            ? "인증 화면 미리보기를 완료했습니다. 실제 인증은 수행하지 않았습니다."
            : completed[mode],
        )
      }
    } catch (cause) {
      if (
        !mounted.current ||
        abort.signal.aborted ||
        token !== generation.current
      )
        return
      const safe = cause instanceof AuthActionError
      const next: AuthFieldErrors = {}
      if (safe)
        for (const key of fieldNames(mode)) {
          const text = cause.fieldErrors[key]
          if (typeof text === "string" && text.trim()) next[key] = text
        }
      setErrors(next)
      setRequestError(
        safe && cause.message.trim()
          ? cause.message
          : "요청을 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.",
      )
      if (Object.keys(next).length) focusInvalid()
      else setFocusTarget("feedback")
    } finally {
      if (mounted.current && token === generation.current) {
        locked.current = false
        controller.current = null
        setBusy(false)
      }
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (locked.current || disabled) return
    const next = validateAuthFields(mode, fields, minPasswordLength)
    setErrors(next)
    setRequestError("")
    setMessage("")
    if (Object.keys(next).length) {
      focusInvalid()
      return
    }
    const email = fields.email.trim()
    if (mode === "login")
      void run({ kind: "login", email, password: fields.password })
    if (mode === "signup")
      void run({
        kind: "signup",
        name: fields.name.trim(),
        email,
        password: fields.password,
        consent: true,
      })
    if (mode === "reset") void run({ kind: "reset", email })
    if (mode === "verify") void run({ kind: "verify", code: fields.code })
  }
  const control = (key: keyof AuthFields) => ({
    id: id + "-" + key,
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? id + "-" + key + "-error" : undefined,
  })
  const providerOptions = [
    ...new Map(
      providers
        .filter((provider) => provider.id)
        .map((provider) => [provider.id, provider]),
    ).values(),
  ]
  return (
    <InputExampleFrame
      title={titles[mode]}
      description={
        mode === "verify"
          ? (verificationHint ?? descriptions.verify)
          : descriptions[mode]
      }
      icon={
        mode === "verify" || mode === "social" ? (
          <ShieldCheck aria-hidden="true" />
        ) : mode === "reset" ? (
          <KeyRound aria-hidden="true" />
        ) : (
          <Mail aria-hidden="true" />
        )
      }
    >
      {done ? (
        <div className="auth-completion">
          <div className="auth-completion-icon">
            <Check
              size={30}
              aria-hidden="true"
            />
          </div>
          <h4
            tabIndex={-1}
            ref={success}
          >
            {demoMode ? buttons[mode] + " 미리보기 완료" : completed[mode]}
          </h4>
          {mode === "social" && (
            <strong className="auth-accepted-provider">
              {acceptedProvider}
            </strong>
          )}
          <p>
            {demoMode
              ? "화면 흐름만 확인했습니다. 실제 인증·계정 생성·메일 발송은 없습니다."
              : mode === "reset"
                ? "등록된 계정이면 안내를 받을 수 있습니다."
                : "요청을 처리했습니다. 다음 화면은 서비스에서 연결하세요."}
          </p>
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            onClick={() => {
              setDone(false)
              setErrors({})
              setRequestError("")
              setFocusTarget("start")
            }}
          >
            {demoMode ? "다시 체험하기" : "다시 입력하기"}
          </Button>
        </div>
      ) : mode === "social" ? (
        <div
          className="auth-provider-list"
          ref={providerList}
          tabIndex={-1}
        >
          {providerOptions.length ? (
            providerOptions.map((provider) => (
              <Button
                type="button"
                variant="outline"
                key={provider.id}
                disabled={disabled || busy || provider.disabled}
                onClick={() =>
                  void run({ kind: "social", providerId: provider.id })
                }
              >
                <span
                  className="auth-provider-symbol"
                  aria-hidden="true"
                >
                  {provider.symbol ?? Array.from(provider.label)[0]}
                </span>
                <span>{provider.label}로 계속하기</span>
                <ArrowRight aria-hidden="true" />
              </Button>
            ))
          ) : (
            <ContentState
              state="empty"
              title="사용 가능한 로그인 수단이 없습니다."
              description="서비스의 로그인 제공자 설정을 확인하세요."
            />
          )}
        </div>
      ) : (
        <form
          ref={form}
          onSubmit={submit}
          noValidate
          className="auth-form"
        >
          {mode === "signup" && (
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor={id + "-name"}>이름</FieldLabel>
              <Input
                {...control("name")}
                value={fields.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="예: 김지우"
                autoComplete={demoMode ? "off" : "name"}
                maxLength={80}
                disabled={disabled || busy}
              />
              {errors.name && (
                <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
              )}
            </Field>
          )}
          {["login", "signup", "reset"].includes(mode) && (
            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor={id + "-email"}>이메일</FieldLabel>
              <Input
                {...control("email")}
                type="email"
                value={fields.email}
                onChange={(e) => update("email", e.target.value)}
                autoComplete={
                  demoMode ? "off" : mode === "login" ? "username" : "email"
                }
                placeholder="demo@example.com"
                maxLength={254}
                disabled={disabled || busy}
              />
              {errors.email && (
                <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
              )}
            </Field>
          )}
          {["login", "signup"].includes(mode) && (
            <Field data-invalid={!!errors.password}>
              <FieldLabel htmlFor={id + "-password"}>
                {demoMode ? "예제 비밀번호" : "비밀번호"}
              </FieldLabel>
              <InputGroup
                onBlur={(event) => {
                  if (
                    !(event.relatedTarget instanceof Node) ||
                    !event.currentTarget.contains(event.relatedTarget)
                  )
                    setShow(false)
                }}
              >
                <InputGroupInput
                  {...control("password")}
                  type={show ? "text" : "password"}
                  value={fields.password}
                  onChange={(e) => update("password", e.target.value)}
                  autoComplete={
                    demoMode
                      ? "off"
                      : mode === "signup"
                        ? "new-password"
                        : "current-password"
                  }
                  maxLength={128}
                  disabled={disabled || busy}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    type="button"
                    size="icon"
                    aria-label={show ? "비밀번호 숨기기" : "비밀번호 보기"}
                    aria-pressed={show}
                    disabled={disabled || busy}
                    onClick={() => setShow((value) => !value)}
                  >
                    {show ? (
                      <EyeOff aria-hidden="true" />
                    ) : (
                      <Eye aria-hidden="true" />
                    )}
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              {errors.password && (
                <FieldError id={id + "-password-error"}>
                  {errors.password}
                </FieldError>
              )}
              {mode === "signup" && (
                <FieldDescription>
                  비밀번호 {passwordMinimum(minPasswordLength)}~128자 · 최종
                  정책은 인증 서비스에서 확인합니다.
                </FieldDescription>
              )}
            </Field>
          )}
          {mode === "verify" && (
            <Field data-invalid={!!errors.code}>
              <FieldLabel htmlFor={id + "-code"}>인증 코드 6자리</FieldLabel>
              <Input
                {...control("code")}
                inputMode="numeric"
                className="auth-code-input"
                maxLength={6}
                placeholder="000000"
                value={fields.code}
                onChange={(e) =>
                  update(
                    "code",
                    e.target.value
                      .normalize("NFKC")
                      .replace(/\\D/g, "")
                      .slice(0, 6),
                  )
                }
                onPaste={(event) => {
                  event.preventDefault()
                  update(
                    "code",
                    event.clipboardData
                      .getData("text")
                      .normalize("NFKC")
                      .replace(/\\D/g, "")
                      .slice(0, 6),
                  )
                }}
                autoComplete={demoMode ? "off" : "one-time-code"}
                disabled={disabled || busy}
              />
              {errors.code && (
                <FieldError id={id + "-code-error"}>{errors.code}</FieldError>
              )}
            </Field>
          )}
          {mode === "signup" && (
            <Field data-invalid={!!errors.consent}>
              <div className="auth-consent">
                <Checkbox
                  {...control("consent")}
                  checked={fields.consent}
                  onCheckedChange={(value) => update("consent", value === true)}
                  disabled={disabled || busy}
                />
                <FieldLabel htmlFor={id + "-consent"}>
                  {consentLabel ??
                    (demoMode
                      ? "데모 이용 안내를 확인했습니다."
                      : "이용약관 및 개인정보 처리 안내에 동의합니다.")}
                </FieldLabel>
              </div>
              {errors.consent && (
                <FieldError id={id + "-consent-error"}>
                  {errors.consent}
                </FieldError>
              )}
            </Field>
          )}
          <Button
            className="auth-submit"
            type="submit"
            disabled={disabled || busy}
            aria-busy={busy}
          >
            {busy ? (
              <Loader2
                className="animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
            ) : (
              <ArrowRight aria-hidden="true" />
            )}
            {busy ? "처리 중…" : buttons[mode] + (demoMode ? " 미리보기" : "")}
          </Button>
          {mode === "verify" && onResend && (
            <Button
              type="button"
              variant="ghost"
              disabled={disabled || busy || remaining > 0}
              onClick={() => void run("resend")}
            >
              {remaining > 0
                ? \`\${remaining}초 후 다시 요청\`
                : demoMode
                  ? "코드 다시 확인하기"
                  : "인증 코드 다시 요청"}
            </Button>
          )}
        </form>
      )}
      {(busy || requestError || message) && (
        <div
          className="auth-feedback"
          ref={failure}
          tabIndex={-1}
        >
          {busy && (
            <FormFeedback
              tone="info"
              title="처리 중입니다. 잠시 기다려 주세요."
            />
          )}
          {requestError && (
            <FormFeedback
              tone="error"
              title={requestError}
            >
              입력은 유지됩니다. 내용을 확인한 뒤 다시 요청해 주세요.
            </FormFeedback>
          )}
          {message && (
            <FormFeedback
              tone="success"
              title={message}
            />
          )}
        </div>
      )}
      <InputExampleNote>
        {demoMode
          ? "실제 인증·계정 생성·메일 발송은 없습니다. 예제 정보로 체험하세요."
          : "인증·권한 검사·메일 발송·외부 로그인 연결은 서비스 콜백에서 처리합니다."}
      </InputExampleNote>
    </InputExampleFrame>
  )
}

const modes: AuthMode[] = ["login", "signup", "reset", "verify", "social"]
export default function Example({
  variant = 0,
  onNotice,
}: {
  variant?: number
  onNotice?: (message: string) => void
}) {
  // Memory demo only. A service renders AuthView with its own callbacks instead.
  function demoAction(action: AuthAction) {
    if (
      action.kind === "verify" &&
      action.code !== sampleData.demoVerificationCode
    )
      throw new AuthActionError("예제 인증 코드가 일치하지 않습니다.", {
        code: "화면에 안내된 예제 코드를 입력해 주세요.",
      })
  }
  return (
    <AuthView
      key={variant}
      mode={modes[variant] ?? "login"}
      providers={sampleData.providers}
      demoMode
      onAction={demoAction}
      onResend={() => {}}
      resendCooldownSeconds={0}
      onNotice={onNotice}
      verificationHint={\`예제 인증 코드 \${sampleData.demoVerificationCode}을 입력하세요.\`}
    />
  )
}
`,zt=`"use client"

/** Keep SelectionExample.tsx, InputExampleFrame.tsx, input-example.css and
 * selection-demo.samples.json in the same folder. Install the listed UI first.
 * 공통 화면 틀 TSX와 전용 CSS를 함께 가져오세요. JSON Schema는 선택 파일입니다.
 * SelectionView accepts host options and controlled value/onValueChange.
 * The default Example is a memory demo; persistence/authentication belong to the host.
 */
import { useCallback, useId, useState } from "react"
import { ListFilter, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SearchSelect, type SearchOption } from "@/components/ui/search-select"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { InputExampleFrame, InputExampleNote } from "./InputExampleFrame"
import sampleData from "@/sample-data/previews/selection-demo.samples.json"

export type SelectionProject = {
  id: string
  name: string
  detail: string
  disabled?: boolean
}
export type SelectionViewProps = {
  variant: number
  projects: readonly SelectionProject[]
  /** Single modes use at most the first ID; multiple mode uses the full array. */
  value: readonly string[]
  onValueChange: (ids: string[]) => void
  onNotice?: (message: string) => void
  disabled?: boolean
  /** Forward signal to fetch; keep selected options in projects to retain labels. */
  loadProjects?: (
    query: string,
    signal: AbortSignal,
  ) => Promise<readonly SelectionProject[]>
}
const asOptions = (projects: readonly SelectionProject[]): SearchOption[] =>
  projects.map((project) => ({
    value: project.id,
    label: project.name,
    description: project.detail,
    keywords: [project.detail],
    disabled: project.disabled,
  }))

export function SelectionView({
  variant,
  projects,
  value,
  onValueChange,
  onNotice,
  disabled = false,
  loadProjects,
}: SelectionViewProps) {
  const id = useId(),
    multiple = variant === 2,
    selected = [...new Set(multiple ? value : value.slice(0, 1))]
  const names = selected.map(
    (key) => projects.find((project) => project.id === key)?.name ?? key,
  )
  function change(ids: string[]) {
    onValueChange(ids)
    if (!multiple && ids.length)
      onNotice?.(
        \`\${projects.find((project) => project.id === ids[0])?.name ?? ids[0]} 프로젝트를 선택했습니다.\`,
      )
  }
  // Keep the loader identity stable so a rerender does not restart an open search.
  // The host should also memoize loadProjects with useCallback.
  const loader = useProjectLoader(loadProjects)
  return (
    <InputExampleFrame
      title={
        [
          "하나를 고르는 간단한 시작.",
          "이름을 찾아, 빠르게 선택.",
          "함께 볼 프로젝트를 모으세요.",
          "검색 결과가 없어도 자연스럽게.",
        ][variant] ?? "프로젝트를 선택하세요."
      }
      description={
        [
          "기본 선택창의 열기, 키보드 탐색, 선택 해제를 확인하세요.",
          "프로젝트 이름이나 팀 이름으로 검색할 수 있습니다.",
          "여러 항목을 선택하고 개별 태그를 지워 보세요.",
          "검색어를 지우거나 바꿔서 목록을 다시 확인하세요.",
        ][variant] ?? ""
      }
      icon={<ListFilter aria-hidden="true" />}
    >
      <Field className="input-example-field">
        <FieldLabel htmlFor={id}>
          프로젝트
          {multiple && (
            <span className="input-example-hint">여러 개 선택 가능</span>
          )}
        </FieldLabel>
        {variant === 0 ? (
          <Select
            value={selected[0] ?? ""}
            onValueChange={(key) => change([key])}
            disabled={disabled}
          >
            <SelectTrigger
              id={id}
              aria-describedby={id + "-hint"}
            >
              <SelectValue placeholder="프로젝트를 선택하세요" />
            </SelectTrigger>
            <SelectContent>
              {projects
                .filter((project) => project.id !== "")
                .map((project) => (
                  <SelectItem
                    key={project.id}
                    value={project.id}
                    disabled={project.disabled}
                  >
                    {project.name}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        ) : multiple ? (
          <SearchSelect
            id={id}
            label="프로젝트"
            multiple
            value={selected}
            onValueChange={change}
            options={asOptions(projects)}
            loadOptions={loader}
            disabled={disabled}
            aria-describedby={id + "-hint"}
            placeholder="프로젝트를 검색하세요"
          />
        ) : (
          <SearchSelect
            id={id}
            label="프로젝트"
            value={selected[0] ?? null}
            onValueChange={(key) => change(key === null ? [] : [key])}
            options={asOptions(projects)}
            loadOptions={loader}
            initialQuery={variant === 3 ? "없는 프로젝트" : ""}
            disabled={disabled}
            aria-describedby={id + "-hint"}
            placeholder="프로젝트를 검색하세요"
          />
        )}
        <FieldDescription id={id + "-hint"}>
          {projects.length
            ? "프로젝트 이름·팀 이름으로 선택 목록을 확인하세요."
            : "선택 가능한 프로젝트가 없습니다."}
        </FieldDescription>
      </Field>
      {multiple && selected.length > 0 && (
        <div className="input-example-tags">
          {selected.map((key, index) => (
            <span key={key}>
              {names[index]}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={disabled}
                aria-label={\`\${names[index]} 선택 해제\`}
                onClick={() => change(selected.filter((item) => item !== key))}
              >
                <X aria-hidden="true" />
              </Button>
            </span>
          ))}
        </div>
      )}
      <div
        className="input-example-result"
        role="status"
      >
        <span>선택한 프로젝트</span>
        <strong>{names.join(", ") || "아직 선택하지 않았어요."}</strong>
      </div>
      {variant === 0 && (
        <Button
          type="button"
          variant="outline"
          disabled={disabled || !selected.length}
          onClick={() => change([])}
        >
          선택 해제
        </Button>
      )}
      <InputExampleNote>
        기본 예제는 샘플 JSON을 브라우저에서 검색합니다. 실제 목록·검색 API와
        선택 값은 호스트에서 연결하세요.
      </InputExampleNote>
    </InputExampleFrame>
  )
}

function useProjectLoader(loadProjects: SelectionViewProps["loadProjects"]) {
  const loader = useCallback(
    async (query: string, signal: AbortSignal) =>
      asOptions(await loadProjects!(query, signal)),
    [loadProjects],
  )
  return loadProjects ? loader : undefined
}

export default function Example({
  variant = 0,
  onNotice,
}: {
  variant?: number
  onNotice?: (message: string) => void
}) {
  const [value, setValue] = useState<string[]>([])
  return (
    <SelectionView
      variant={variant}
      projects={sampleData.projects}
      value={value}
      onValueChange={setValue}
      onNotice={onNotice}
    />
  )
}
`,Bt=`"use client"

/** Keep DateExample.tsx, InputExampleFrame.tsx, input-example.css and
 * date-demo.samples.json in the same folder. Install the listed UI first.
 * 공통 화면 틀 TSX와 전용 CSS를 함께 가져오세요. JSON Schema는 선택 파일입니다.
 * DateView uses local YYYY-MM-DD strings; never serialize dates with toISOString().
 * Pass referenceDate from the host's business timezone. The demo date is fixed.
 */
import { useEffect, useId, useState } from "react"
import { format, subDays, differenceInCalendarDays } from "date-fns"
import { ko } from "date-fns/locale"
import type { DateRange } from "react-day-picker"
import { CalendarDays } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { FormFeedback } from "@/components/ui/form-feedback"
import { InputExampleFrame, InputExampleNote } from "./InputExampleFrame"
import sampleData from "@/sample-data/previews/date-demo.samples.json"

export type DateSelection = { from: string | null; to: string | null }
export type DateViewProps = {
  variant: number
  referenceDate: string
  value: DateSelection
  onValueChange: (value: DateSelection) => void
  onNotice?: (message: string) => void
  disabled?: boolean
}
/** Strict date-only parsing in local time, including leap years and years 0001–0099. */
export function parseLocalDate(value: string | null): Date | undefined {
  if (!value || !/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) return undefined
  const [year, month, day] = value.split("-").map(Number),
    date = new Date(0)
  if (year < 1) return undefined
  date.setHours(0, 0, 0, 0)
  date.setFullYear(year, month - 1, day)
  return date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
    ? date
    : undefined
}
const serialize = (date?: Date) => (date ? format(date, "yyyy-MM-dd") : null)
const dateText = (date?: Date) =>
  date ? format(date, "yyyy.MM.dd", { locale: ko }) : "선택 안 됨"
const labels = {
  labelPrevious: () => "이전 달",
  labelNext: () => "다음 달",
  labelDayButton: (
    date: Date,
    modifiers: { today?: boolean; selected?: boolean },
  ) =>
    \`\${format(date, "yyyy년 M월 d일 EEEE", { locale: ko })}\${modifiers.today ? ", 기준일" : ""}\${modifiers.selected ? ", 선택됨" : ""}\`,
}

export function DateView({
  variant,
  referenceDate,
  value,
  onValueChange,
  onNotice,
  disabled = false,
}: DateViewProps) {
  const id = useId(),
    reference = parseLocalDate(referenceDate),
    from = parseLocalDate(value.from),
    to = parseLocalDate(value.to)
  const [open, setOpen] = useState(false),
    [month, setMonth] = useState<Date | undefined>(() => from ?? reference)
  useEffect(() => {
    if (disabled || !parseLocalDate(referenceDate)) setOpen(false)
  }, [disabled, referenceDate])
  const rangeMode = variant === 1 || variant === 3
  const invalid =
    !reference ||
    (value.from !== null && !from) ||
    (value.to !== null && !to) ||
    !!(rangeMode && to && (!from || to < from)) ||
    !!(!rangeMode && value.to !== null) ||
    !!(
      variant === 2 &&
      from &&
      reference &&
      (from < reference || [0, 6].includes(from.getDay()))
    )
  const selectedFrom = invalid ? undefined : from,
    selectedTo = invalid ? undefined : to
  const range: DateRange | undefined = selectedFrom
    ? { from: selectedFrom, to: selectedTo }
    : undefined
  const selection = rangeMode
    ? selectedFrom
      ? \`\${dateText(selectedFrom)} → \${selectedTo ? dateText(selectedTo) : "종료일 선택"}\`
      : "기간을 선택하세요"
    : selectedFrom
      ? dateText(selectedFrom)
      : "날짜를 선택하세요"
  function change(next: DateSelection) {
    if (!disabled && reference) onValueChange(next)
  }
  const common = {
    month,
    onMonthChange: setMonth,
    locale: ko,
    labels,
    today: reference,
    numberOfMonths: 1,
    className: "input-example-calendar",
    autoFocus: open,
    disabled: disabled || !reference,
  }
  const calendar = rangeMode ? (
    <Calendar
      {...common}
      mode="range"
      selected={range}
      onSelect={(next) =>
        change({ from: serialize(next?.from), to: serialize(next?.to) })
      }
    />
  ) : (
    <Calendar
      {...common}
      mode="single"
      selected={selectedFrom}
      onSelect={(next) => change({ from: serialize(next), to: null })}
      disabled={
        disabled || !reference
          ? true
          : variant === 2
            ? [{ before: reference }, { dayOfWeek: [0, 6] }]
            : undefined
      }
    />
  )
  function preset(days: number) {
    if (!reference || disabled) return
    const start = subDays(reference, days - 1)
    change({ from: serialize(start), to: serialize(reference) })
    setMonth(start)
    onNotice?.(\`기준일까지 최근 \${days}일을 선택했습니다.\`)
  }
  return (
    <InputExampleFrame
      title={
        [
          "일정에 날짜를 더하세요.",
          "시작과 끝을 한눈에.",
          "선택 가능한 날짜만 분명하게.",
          "자주 보는 기간은 한 번에.",
        ][variant] ?? "날짜를 선택하세요."
      }
      description={
        [
          "날짜 선택과 초기화를 직접 확인해 보세요.",
          "시작일과 종료일을 차례로 선택하세요. 같은 날도 선택할 수 있습니다.",
          "기준일 이전과 주말은 선택할 수 없습니다.",
          "빠른 기간을 고른 뒤 달력에서 세부 날짜를 바꿀 수 있습니다.",
        ][variant] ?? ""
      }
      icon={<CalendarDays aria-hidden="true" />}
    >
      <p className="input-example-reference">기준일 · {dateText(reference)}</p>
      {variant === 3 && (
        <div className="input-example-presets">
          {[7, 30, 90].map((days) => (
            <Button
              type="button"
              key={days}
              variant="outline"
              disabled={disabled || !reference}
              onClick={() => preset(days)}
            >
              최근 {days}일
            </Button>
          ))}
        </div>
      )}
      {variant === 0 ? (
        <div className="input-example-inline-calendar">{calendar}</div>
      ) : (
        <Popover
          open={open && !disabled}
          onOpenChange={(next) => {
            setOpen(next)
            if (next) setMonth(selectedFrom ?? reference)
          }}
        >
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              className="input-example-date-trigger"
              aria-label={
                (rangeMode ? "기간 선택: " : "날짜 선택: ") + selection
              }
              aria-describedby={id + "-result"}
              disabled={disabled || !reference}
            >
              <CalendarDays aria-hidden="true" />
              <span>{selection}</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="center"
            className="sul-input-example-popup input-example-date-popup"
            aria-label="날짜 달력"
          >
            {calendar}
            <div className="input-example-calendar-footer">
              <Button
                type="button"
                onClick={() => setOpen(false)}
              >
                선택 완료
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      )}
      {variant === 2 && (
        <p className="input-example-reference">
          평일만 선택 가능 · {dateText(reference)} 이후
        </p>
      )}
      {invalid && (
        <div className="input-example-validation">
          <FormFeedback
            tone="error"
            title="날짜 값을 확인해 주세요."
          >
            기준일과 선택 값은 유효한 YYYY-MM-DD 형식이어야 하며, 종료일과 선택
            제한을 확인해야 합니다.
          </FormFeedback>
        </div>
      )}
      <div
        id={id + "-result"}
        className="input-example-result"
        role="status"
      >
        <span>{rangeMode ? "선택한 기간" : "선택한 날짜"}</span>
        <strong>{selection}</strong>
        {range?.from && range.to && (
          <small>
            총 {differenceInCalendarDays(range.to, range.from) + 1}일
          </small>
        )}
      </div>
      <Button
        type="button"
        variant="outline"
        disabled={
          disabled || !reference || (value.from === null && value.to === null)
        }
        onClick={() => {
          change({ from: null, to: null })
          setMonth(reference)
        }}
      >
        날짜 초기화
      </Button>
      <InputExampleNote>
        예제 기준일은 JSON의 고정 날짜입니다. 실제 서비스의 기준일·시간대와 선택
        값은 호스트에서 연결하세요. 서버에 일정을 등록하지 않습니다.
      </InputExampleNote>
    </InputExampleFrame>
  )
}

export default function Example({
  variant = 0,
  onNotice,
}: {
  variant?: number
  onNotice?: (message: string) => void
}) {
  const [value, setValue] = useState<DateSelection>({ from: null, to: null })
  return (
    <DateView
      variant={variant}
      referenceDate={sampleData.referenceDate}
      value={value}
      onValueChange={setValue}
      onNotice={onNotice}
    />
  )
}
`,Vt=`"use client"

/** 공통 화면 틀 TSX와 전용 CSS를 함께 제공합니다.
 * 선택별 진입 TSX / 공통 구현, 이 파일, input-example.css, 샘플 JSON을 같은 폴더에 두세요.
 * 이 화면 틀이 CSS를 import합니다. 사이트 전체 CSS나 내부 데모는 필요하지 않습니다.
 */
import type { ReactNode } from "react"
import "./input-example.css"

export function InputExampleFrame({
  title,
  description,
  icon,
  children,
}: {
  title: string
  description: string
  icon: ReactNode
  children: ReactNode
}) {
  return (
    <section className="sul-input-example">
      <header className="input-example-heading">
        <div className="input-example-icon">{icon}</div>
        <h3>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="input-example-content">{children}</div>
    </section>
  )
}
export function InputExampleNote({ children }: { children: ReactNode }) {
  return <p className="input-example-note">{children}</p>
}
`,Ht=`/* 필수 동봉 스타일: InputExampleFrame.tsx가 import합니다.
   사이트 전체 CSS는 필요하지 않습니다. 팝업도 전용 범위만 사용합니다. */
.sul-input-example {
  width: 100%;
  max-width: var(--space-430);
  min-width: 0;
  margin: 0 auto;
  overflow: hidden;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  color: var(--foreground);
  font-family: inherit;
  font-size: var(--font-14);
  line-height: 1.7;
  container-type: inline-size;
  container-name: sul-input;
}

.sul-input-example *,
.sul-input-example-popup *,
.sul-input-example *::before,
.sul-input-example *::after {
  box-sizing: border-box;
}

.sul-input-example .input-example-heading {
  padding: var(--space-26) var(--space-26) var(--space-18);
}

.sul-input-example .input-example-heading h3 {
  margin: var(--space-15) 0 var(--space-9);
  font-size: var(--font-22);
  font-weight: 600;
  line-height: 1.45;
  letter-spacing: calc(var(--font-0_9) * -1);
  overflow-wrap: anywhere;
}

.sul-input-example .input-example-heading p {
  margin: 0;
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.85;
}

.sul-input-example .input-example-icon {
  display: grid;
  place-items: center;
  width: var(--space-37);
  height: calc(var(--theme-control-height) * 37 / 36);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: color-mix(in srgb, var(--primary), transparent 93%);
  color: var(--primary);
}

.sul-input-example .input-example-icon svg {
  width: var(--space-20);
  height: var(--space-20);
}

.sul-input-example .input-example-content {
  min-width: 0;
  padding: 0 var(--space-26) var(--space-12);
}

.sul-input-example [data-slot="button"],
.sul-input-example [data-slot="select-trigger"] {
  height: auto;
  min-height: calc(var(--theme-control-height) * 44 / 36);
  font-size: var(--font-14);
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-input-example [data-slot="select-trigger"] {
  width: 100%;
}

.sul-input-example .input-example-field {
  gap: var(--space-9);
  margin: var(--space-6) 0 var(--space-18);
}

.sul-input-example .input-example-hint {
  margin-left: auto;
  color: var(--muted-foreground);
  font-size: var(--font-12);
  font-weight: 400;
}

.sul-input-example .input-example-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-8);
  margin: var(--space-14) 0;
}

.sul-input-example .input-example-tags > span {
  display: inline-flex;
  align-items: center;
  gap: var(--space-8);
  max-width: 100%;
  padding-left: var(--space-10);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--secondary);
  overflow-wrap: anywhere;
}

.sul-input-example .input-example-tags button {
  flex-shrink: 0;
  min-width: var(--space-44);
}

.sul-input-example .input-example-result {
  display: flex;
  flex-direction: column;
  gap: var(--space-7);
  margin: var(--space-18) 0 var(--space-14);
  padding: var(--space-14);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--muted);
  overflow-wrap: anywhere;
}

.sul-input-example .input-example-result > span,
.sul-input-example .input-example-result small,
.sul-input-example .input-example-reference {
  color: var(--muted-foreground);
  font-size: var(--font-12);
}

.sul-input-example .input-example-result > strong {
  font-weight: 500;
}

.sul-input-example .input-example-reference {
  margin: 0 0 var(--space-13);
}

.sul-input-example .input-example-note {
  margin: var(--space-20) 0 0;
  padding: var(--space-13) 0 var(--space-2);
  border-top: var(--theme-border-width) solid var(--border);
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.8;
}

.sul-input-example .input-example-presets {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-8);
  margin-bottom: var(--space-13);
}

.sul-input-example .input-example-date-trigger {
  display: flex;
  justify-content: flex-start;
  width: 100%;
  margin: var(--space-6) 0 var(--space-13);
  text-align: start;
}

.sul-input-example .input-example-date-trigger > svg {
  flex-shrink: 0;
}

.sul-input-example .input-example-inline-calendar {
  width: 100%;
  max-width: 100%;
  overflow: hidden;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
}

.sul-input-example .input-example-calendar,
.sul-input-example-popup .input-example-calendar {
  width: 100%;
  min-width: 0;
  --cell-size: var(--space-36);
  padding: var(--space-10);
  font-size: var(--font-14);
}

.sul-input-example .input-example-calendar [data-slot="button"] {
  min-height: var(--cell-size);
  height: var(--cell-size);
}

.sul-input-example-popup.input-example-date-popup {
  width: var(--space-294);
  max-width: calc(100vw - var(--space-24));
  padding: 0;
  color: var(--popover-foreground);
  font-family: inherit;
  font-size: var(--font-14);
}

.sul-input-example-popup .input-example-calendar-footer {
  display: flex;
  justify-content: flex-end;
  padding: var(--space-10) var(--space-12);
  border-top: var(--theme-border-width) solid var(--border);
}

.sul-input-example-popup .input-example-calendar-footer button {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}

.sul-input-example .input-example-validation {
  margin-block: var(--space-16);
}

@container sul-input (max-width: 420px) {
  .sul-input-example .input-example-heading {
    padding: var(--space-22) var(--space-20) var(--space-18);
  }

  .sul-input-example .input-example-content {
    padding-inline: var(--space-20);
  }
}

@container sul-input (max-width: 300px) {
  .sul-input-example .input-example-calendar {
    --cell-size: var(--space-26);
    padding: var(--space-4);
  }
}

/* AuthExample uses the same input frame. These rules affect auth classes only. */
.sul-input-example .auth-form {
  display: grid;
  gap: var(--space-20);
  min-width: 0;
}

.sul-input-example .auth-form [data-slot="field"] {
  min-width: 0;
  gap: var(--space-8);
}

.sul-input-example .auth-form [data-slot="input"],
.sul-input-example .auth-form [data-slot="input-group-control"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  font-size: var(--font-16);
}

.sul-input-example .auth-form [data-slot="input-group"] {
  flex-wrap: nowrap;
  min-height: calc(var(--theme-control-height) * 46 / 36);
}

.sul-input-example .auth-form [data-slot="input-group-button"] {
  width: calc(var(--theme-control-height) * 44 / 36);
  height: calc(var(--theme-control-height) * 44 / 36);
  flex-shrink: 0;
}

.sul-input-example .auth-form [data-slot="field-error"],
.sul-input-example .auth-form [data-slot="field-description"] {
  font-size: var(--font-12);
  line-height: 1.8;
}

.sul-input-example .auth-submit {
  width: 100%;
}

.sul-input-example .auth-consent {
  display: flex;
  align-items: flex-start;
  gap: var(--space-10);
}

.sul-input-example .auth-consent [data-slot="checkbox"] {
  flex-shrink: 0;
  margin-top: var(--space-5);
}

.sul-input-example .auth-consent [data-slot="field-label"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  align-items: flex-start;
  padding-block: var(--space-2);
  line-height: 1.8;
}

.sul-input-example .auth-form .auth-code-input {
  text-align: center;
  letter-spacing: 0.25em;
  font-size: var(--font-22);
  font-variant-numeric: tabular-nums;
}

.sul-input-example .auth-feedback {
  min-width: 0;
  margin-top: var(--space-20);
}

.sul-input-example .auth-feedback:focus-visible,
.sul-input-example .auth-completion h4:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-4);
}

.sul-input-example .auth-provider-list {
  display: grid;
  gap: var(--space-12);
}

.sul-input-example .auth-provider-list > button {
  width: 100%;
  min-width: 0;
  justify-content: flex-start;
  gap: var(--space-12);
  text-align: start;
}

.sul-input-example .auth-provider-list > button > span:nth-child(2) {
  min-width: 0;
  flex: 1;
  overflow-wrap: anywhere;
}

.sul-input-example .auth-provider-symbol {
  display: grid;
  place-items: center;
  width: var(--space-24);
  flex-shrink: 0;
  font-size: var(--font-18);
  font-weight: 600;
}

.sul-input-example .auth-completion {
  padding-block: var(--space-16) var(--space-10);
  text-align: center;
}

.sul-input-example .auth-completion-icon {
  display: grid;
  place-items: center;
  width: var(--space-68);
  height: var(--space-68);
  margin: 0 auto var(--space-24);
  border: var(--theme-border-width) solid var(--border);
  border-radius: 50%;
  background: var(--muted);
  color: var(--foreground);
}

.sul-input-example .auth-completion h4 {
  margin: 0 0 var(--space-12);
  font-size: var(--font-19);
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.sul-input-example .auth-completion p {
  margin: 0 0 var(--space-24);
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.8;
}

.sul-input-example .auth-accepted-provider {
  display: block;
  margin-block: var(--space-12);
  overflow-wrap: anywhere;
}

/* 입력 폼은 기존 공통 화면 틀 안에서만 적용합니다. */
.sul-input-example .business-form {
  display: grid;
  min-width: 0;
  gap: var(--space-20);
}

.sul-input-example .business-form [data-slot="input"],
.sul-input-example .business-form [data-slot="input-group"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  font-size: var(--font-14);
}

.sul-input-example
  .business-form
  [data-slot="input-group"]
  [data-slot="input"] {
  min-height: calc(var(--theme-control-height) * 42 / 36);
}

.sul-input-example .business-form [data-slot="input-group-button"] {
  min-width: var(--space-44);
  min-height: calc(var(--theme-control-height) * 44 / 36);
}

.sul-input-example .business-form-switch {
  display: flex;
  width: 100%;
  min-height: calc(var(--theme-control-height) * 44 / 36);
  justify-content: space-between;
  gap: var(--space-16);
}

.sul-input-example .business-form-submit {
  width: 100%;
}

.sul-input-example .business-form-feedback {
  min-width: 0;
  margin-top: var(--space-20);
}

.sul-input-example .business-form-feedback:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-4);
}
`;function K(e){return e===`forms`||e===`selection`||e===`dates`||e===`auth`}function Ut(t,n){let r=e({selection:zt,dates:Bt,auth:Rt,forms:Lt}[t].replace(`variant = 0`,`variant = `+n),{selection:`SelectionExample.tsx`,dates:`DateExample.tsx`,auth:`AuthExample.tsx`,forms:`FormExample.tsx`}[t]);return[r[0],{path:`InputExampleFrame.tsx`,content:Vt},{path:`input-example.css`,content:Ht},...r.slice(1)]}var Wt=`"use client"

/**
 * Complete example package: keep SettingsExample.tsx, WorkflowExampleFrame.tsx,
 * workflow-example.css, and settings-demo.samples.json together in one folder.
 * WorkflowExampleFrame imports the scoped CSS. Install the listed shadcn UI first.
 * 공통 화면 틀 TSX와 전용 CSS가 함께 있어야 미리보기와 같은 화면으로 동작합니다.
 * SettingsView accepts host data and onSave; this example never owns an API or database.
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
import sampleData from "@/sample-data/previews/settings-demo.samples.json"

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
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value.email))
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
      \`\${notifications.filter(Boolean).length}개 채널이 켜져 있습니다.\`,
      () => setNotificationBaseline([...notifications]),
    )
  }
  async function saveAppearance() {
    await commit(
      { kind: "appearance", value: appearance, original: appearanceBaseline },
      \`\${initialData.modes.find((item) => item.value === appearance.mode)?.label} · \${initialData.densities.find((item) => item.value === appearance.density)?.label} 설정 완료\`,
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
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) || duplicate) {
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
                    label={\`\${member.name} 역할\`}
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
                        aria-label={\`\${member.name} 역할 다시 저장\`}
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
                  aria-label={\`\${member.name} 예제 팀원 제거\`}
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
        className={\`appearance-sample\${appearance.mode === "dark" ? " sample-dark" : ""}\${appearance.density === "compact" ? " sample-compact" : ""}\`}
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
export default function Example({
  variant = 0,
  ...props
}: Omit<SettingsViewProps, "initialData" | "variant"> & {
  variant?: number
} = {}) {
  return (
    <SettingsView
      variant={variant}
      initialData={sampleData}
      {...props}
    />
  )
}
`,Gt=`"use client"

/**
 * Keep OnboardingExample.tsx, WorkflowExampleFrame.tsx, workflow-example.css,
 * and onboarding-demo.samples.json in the same folder. Install the listed UI first.
 * 공통 화면 틀 TSX와 전용 CSS를 함께 가져와야 미리보기와 같은 화면을 재현합니다.
 * The frame imports the CSS. The schema file is optional validation documentation.
 * Render OnboardingView with host data/onComplete for a real service integration.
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
import sampleData from "@/sample-data/previews/onboarding-demo.samples.json"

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
                <span className={\`workspace-symbol ws-\${index}\`}>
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
              \`\${workspace?.name} 선택 완료\`,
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
              \`\${workspace?.name} 선택 완료\`,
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
              \`\${interestLabels.join(" · ")} 중심으로 준비했어요.\`,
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
              \`\${interestLabels.join(" · ")} 중심으로 준비했어요.\`,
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
export default function Example({
  variant = 0,
  ...props
}: Omit<OnboardingViewProps, "initialData" | "variant"> & {
  variant?: number
} = {}) {
  return (
    <OnboardingView
      variant={variant}
      initialData={sampleData}
      {...props}
    />
  )
}
`,Kt=`"use client"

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
      className={\`sul-workflow-example flow-panel\${wide ? " flow-wide" : ""}\`}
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
`,qt=`/* 필수 동봉 스타일: WorkflowExampleFrame.tsx와 같은 폴더에 저장하세요.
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
`;function q(e){return e===`settings`||e===`onboarding`}function Jt(t,n){let r=e((t===`settings`?Wt:Gt).replace(`variant = 0`,`variant = `+n),t===`settings`?`SettingsExample.tsx`:`OnboardingExample.tsx`);return[r[0],{path:`WorkflowExampleFrame.tsx`,content:Kt},{path:`workflow-example.css`,content:qt},...r.slice(1)]}var Yt={},J=`"use client"

import { useState } from "react"
import {
  SaasOverviewDashboard,
  type SaasOverviewDashboardProps,
  type SaasDashboardPoint,
} from "@/components/saas-ui-lab/overview-dashboard"
import dashboardSamples from "./dashboard-samples.json"

export type DashboardMetricData = {
  id: string
  label: string
  value: number
  currency?: string
  suffix?: string
  decimals?: number
  change?: string
  series: readonly SaasDashboardPoint[]
}
export type DashboardData = {
  title: string
  description: string
  period: string
  periods: readonly { id: string; label: string }[]
  seriesLabel: string
  metrics: readonly DashboardMetricData[]
}
type DashboardViewProps = {
  data: DashboardData
  selectedMetricId?: string
  onMetricSelect?: (id: string) => void
  onPeriodChange?: (id: string) => void
  loading?: boolean
  error?: string
  onRetry?: () => void
  onRefresh?: () => Promise<void> | void
  locale?: string
  layout?: SaasOverviewDashboardProps["layout"]
}

function formatMetric(metric: DashboardMetricData, locale: string) {
  if (!Number.isFinite(metric.value)) return "값 없음"
  const decimals = Number.isInteger(metric.decimals)
    ? Math.max(0, Math.min(6, metric.decimals!))
    : 0
  try {
    return (
      new Intl.NumberFormat(locale, {
        style: metric.currency ? "currency" : "decimal",
        currency: metric.currency,
        maximumFractionDigits: decimals,
      }).format(metric.value) + (metric.suffix ?? "")
    )
  } catch {
    return metric.value.toLocaleString("ko-KR") + (metric.suffix ?? "")
  }
}

/** Pass your validated JSON response as data; the host owns requests and storage. */
export function DashboardView({
  data,
  selectedMetricId,
  onMetricSelect,
  onPeriodChange,
  loading,
  error,
  onRetry,
  onRefresh,
  locale = "ko-KR",
  layout = "overview",
}: DashboardViewProps) {
  const selected =
    data.metrics.find((metric) => metric.id === selectedMetricId) ??
    data.metrics[0]
  return (
    <SaasOverviewDashboard
      title={data.title}
      description={data.description}
      period={data.period}
      periods={data.periods}
      onPeriodChange={onPeriodChange}
      selectedMetricId={onMetricSelect ? selected?.id : undefined}
      onMetricSelect={onMetricSelect}
      metrics={data.metrics.map((metric) => ({
        id: metric.id,
        label: metric.label,
        value: formatMetric(metric, locale),
        change: metric.change,
      }))}
      chartTitle={
        selected ? \`\${selected.label} · \${data.seriesLabel}\` : data.seriesLabel
      }
      series={selected?.series ?? []}
      showActivities={false}
      layout={layout}
      loading={loading}
      error={error}
      onRetry={onRetry}
      onRefresh={onRefresh}
    />
  )
}

const reports: readonly Record<string, DashboardData>[] = [
  dashboardSamples.revenue,
  dashboardSamples.acquisition,
  dashboardSamples.activity,
]

export default function Example({ variant = 0 }: { variant?: number }) {
  const [period, setPeriod] = useState("30d")
  const [selectedMetricId, setSelectedMetricId] = useState("")
  const report = reports[variant] ?? reports[0]
  const data = report[period] ?? report["30d"]
  return (
    <DashboardView
      data={data}
      selectedMetricId={selectedMetricId}
      onMetricSelect={setSelectedMetricId}
      onPeriodChange={setPeriod}
    />
  )
}
`,Xt=[{path:`dashboard-samples.json`,content:JSON.stringify(a,null,2)+`
`},{path:`dashboard-data.schema.json`,content:JSON.stringify({$schema:`https://json-schema.org/draft/2020-12/schema`,title:`DashboardData`,description:`One report and period. Requests and callbacks are supplied separately by the host.`,type:`object`,additionalProperties:!1,required:[`title`,`description`,`period`,`periods`,`seriesLabel`,`metrics`],properties:{title:{type:`string`},description:{type:`string`},period:{type:`string`,minLength:1},seriesLabel:{type:`string`},periods:{type:`array`,items:{type:`object`,additionalProperties:!1,required:[`id`,`label`],properties:{id:{type:`string`,minLength:1},label:{type:`string`}}}},metrics:{type:`array`,items:{type:`object`,additionalProperties:!1,required:[`id`,`label`,`value`,`series`],properties:{id:{type:`string`,minLength:1},label:{type:`string`},value:{type:`number`},currency:{type:`string`,pattern:`^[A-Z]{3}$`},suffix:{type:`string`},decimals:{type:`integer`,minimum:0,maximum:6},change:{type:`string`},series:{type:`array`,items:{type:`object`,additionalProperties:!1,required:[`label`,`value`],properties:{label:{type:`string`},value:{type:`number`}}}}}}}}},null,2)+`
`}];function Zt(e){return J.replace(`variant = 0`,`variant = `+e)}function Qt(e){return[{path:`DashboardExample.tsx`,content:Zt(e)},...Xt]}function $t(e){return[a.revenue,a.acquisition,a.activity][e]?.[`30d`]??a.revenue[`30d`]}var Y={"input-groups":`"use client"

import sampleData from "@/sample-data/previews/input-group-example.samples.json"

import { useId, useState } from "react"
import { Eye, EyeOff, Search, X } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"

export default function Example({ variant = 0 }: { variant?: number }) {
  const id = useId()
  const [value, setValue] = useState(""),
    [visible, setVisible] = useState(false)
  const projects = structuredClone(sampleData.projects)
  const results = projects.filter((name) => name.includes(value.trim()))
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <Field>
        <FieldLabel htmlFor={id}>
          {variant === 1
            ? "예시 비밀번호"
            : variant === 2
              ? "팀 메모"
              : "프로젝트 검색"}
        </FieldLabel>
        <InputGroup
          aria-label={
            variant === 1
              ? "비밀번호 입력"
              : variant === 2
                ? "메모 입력"
                : "프로젝트 검색"
          }
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setVisible(false)
          }}
        >
          {variant === 2 ? (
            <InputGroupTextarea
              id={id}
              value={value}
              maxLength={280}
              aria-describedby={id + "-hint"}
              onChange={(event) => setValue(event.target.value)}
              placeholder="팀에 공유할 메모를 입력하세요."
            />
          ) : (
            <InputGroupInput
              id={id}
              value={value}
              type={variant === 1 && !visible ? "password" : "text"}
              autoComplete="off"
              aria-describedby={id + "-hint"}
              onChange={(event) => setValue(event.target.value)}
              placeholder={variant === 1 ? "테스트용 문자열" : "프로젝트 이름"}
            />
          )}
          {variant === 0 && (
            <InputGroupAddon>
              <Search aria-hidden="true" />
            </InputGroupAddon>
          )}
          <InputGroupAddon align={variant === 2 ? "block-end" : "inline-end"}>
            {variant === 2 ? (
              <InputGroupText>{value.length}/280자</InputGroupText>
            ) : variant === 1 ? (
              <InputGroupButton
                aria-label={visible ? "비밀번호 숨기기" : "비밀번호 보기"}
                aria-pressed={visible}
                aria-controls={id}
                onClick={() => setVisible(!visible)}
              >
                {visible ? (
                  <EyeOff aria-hidden="true" />
                ) : (
                  <Eye aria-hidden="true" />
                )}
              </InputGroupButton>
            ) : (
              <InputGroupButton
                disabled={!value}
                aria-label="검색어 지우기"
                onClick={() => {
                  setValue("")
                  document.getElementById(id)?.focus()
                }}
              >
                <X aria-hidden="true" />
              </InputGroupButton>
            )}
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription id={id + "-hint"}>
          {variant === 1
            ? "입력 영역을 벗어나면 다시 숨깁니다. 실제 비밀번호 대신 테스트 문자열을 사용하세요."
            : variant === 2
              ? "최대 280자입니다. 이 예제는 화면 메모리에만 보관합니다."
              : "샘플 프로젝트만 검색합니다. 실제 검색은 사용하는 서비스에 연결하세요."}
        </FieldDescription>
      </Field>
      {variant === 0 && (
        <>
          <p role="status">{results.length}개 결과</p>
          <ul className="grid gap-2">
            {results.map((name) => (
              <li
                key={name}
                className="rounded-lg border p-3"
              >
                {name}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
`,"button-groups":`"use client"

import { useState } from "react"
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"

export default function Example({ variant = 0 }: { variant?: number }) {
  const [page, setPage] = useState(1),
    [zoom, setZoom] = useState(100),
    [message, setMessage] = useState("")
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">
        {variant === 0
          ? "페이지 이동"
          : variant === 1
            ? "확대·축소"
            : "저장 동작"}
      </h2>
      {variant === 0 ? (
        <>
          <ul className="grid gap-2">
            {Array.from({ length: 4 }, (_, index) => (
              <li
                key={index}
                className="rounded-lg border p-3"
              >
                샘플 프로젝트 {(page - 1) * 4 + index + 1}
              </li>
            ))}
          </ul>
          <ButtonGroup aria-label="샘플 목록 페이지 이동">
            <Button
              type="button"
              variant="outline"
              disabled={page === 1}
              aria-label="이전 페이지"
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft aria-hidden="true" />
            </Button>
            <ButtonGroupText aria-live="polite">{page} / 3</ButtonGroupText>
            <Button
              type="button"
              variant="outline"
              disabled={page === 3}
              aria-label="다음 페이지"
              onClick={() => setPage(page + 1)}
            >
              <ChevronRight aria-hidden="true" />
            </Button>
          </ButtonGroup>
        </>
      ) : variant === 1 ? (
        <>
          <ButtonGroup
            orientation="vertical"
            aria-label="미리보기 확대·축소"
          >
            <Button
              type="button"
              variant="outline"
              disabled={zoom >= 150}
              aria-label="확대"
              onClick={() => setZoom(zoom + 25)}
            >
              <Plus aria-hidden="true" />
            </Button>
            <ButtonGroupText aria-live="polite">{zoom}%</ButtonGroupText>
            <Button
              type="button"
              variant="outline"
              disabled={zoom <= 50}
              aria-label="축소"
              onClick={() => setZoom(zoom - 25)}
            >
              <Minus aria-hidden="true" />
            </Button>
          </ButtonGroup>
          <p style={{ fontSize: "calc(var(--font-16) * " + zoom / 100 + ")" }}>
            작은 조합으로 만드는 작업 공간.
          </p>
        </>
      ) : (
        <>
          <ButtonGroup aria-label="문서 저장">
            <Button
              type="button"
              variant="outline"
              onClick={() => setMessage("초안을 화면 메모리에 저장했습니다.")}
            >
              초안 저장
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="다른 저장 동작"
                >
                  <ChevronDown aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                collisionPadding={16}
              >
                <DropdownMenuItem
                  onSelect={() =>
                    setMessage("사본을 화면 메모리에 저장했습니다.")
                  }
                >
                  사본 저장
                </DropdownMenuItem>
                <DropdownMenuItem disabled>서버에 게시</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </ButtonGroup>
          <p role="status">{message || "저장 방법을 선택하세요."}</p>
        </>
      )}
      <p className="text-sm text-muted-foreground">
        Tab으로 각 버튼에 이동합니다. 실제 데이터 변경은 호스트의 콜백에
        연결하세요.
      </p>
    </section>
  )
}
`,sliders:`"use client"

import { useId, useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"

export default function Example({ variant = 0 }: { variant?: number }) {
  const id = useId()
  const [value, setValue] = useState(variant === 1 ? [20, 80] : [40])
  const [disabled, setDisabled] = useState(false),
    [committed, setCommitted] = useState("")
  const title =
    variant === 1 ? "예산 범위" : variant === 2 ? "미리보기 밝기" : "알림 음량"
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2
        id={id}
        className="text-lg font-semibold"
      >
        {title}
      </h2>
      <Slider
        value={value}
        min={0}
        max={100}
        step={variant === 1 ? 5 : 1}
        minStepsBetweenThumbs={variant === 1 ? 1 : 0}
        orientation={variant === 2 ? "vertical" : "horizontal"}
        disabled={disabled}
        aria-labelledby={id}
        thumbLabels={variant === 1 ? ["최소 예산", "최대 예산"] : [title]}
        onValueChange={setValue}
        onValueCommit={(next) => setCommitted(next.join(" ~ "))}
      />
      <output aria-live="polite">
        {value.join(" ~ ")}
        {variant === 1 ? "만원" : "%"}
      </output>
      <Button
        type="button"
        variant="outline"
        aria-pressed={disabled}
        onClick={() => setDisabled(!disabled)}
      >
        {disabled ? "조작 허용" : "조작 잠금"}
      </Button>
      <p className="text-sm text-muted-foreground">
        방향키로 조절하고 Home/End로 최솟값·최댓값으로 이동합니다. 범위 손잡이는
        서로 교차하지 않습니다.
      </p>
      <p role="status">
        {committed ? "확정한 값: " + committed : "값을 조절해 보세요."}
      </p>
    </section>
  )
}
`,"toggle-groups":`"use client"

import { useState } from "react"
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Underline,
} from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function Example({ variant = 0 }: { variant?: number }) {
  const [align, setAlign] = useState("left"),
    [format, setFormat] = useState<string[]>([])
  const labels = {
    left: "왼쪽 정렬",
    center: "가운데 정렬",
    right: "오른쪽 정렬",
  }
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">
        {variant === 1
          ? "여러 서식 선택"
          : variant === 2
            ? "세로 정렬 도구"
            : "단일 정렬 선택"}
      </h2>
      {variant === 1 ? (
        <ToggleGroup
          type="multiple"
          value={format}
          onValueChange={setFormat}
          variant="outline"
          aria-label="텍스트 서식"
        >
          <ToggleGroupItem
            value="bold"
            aria-label="굵게"
          >
            <Bold aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="italic"
            aria-label="기울임"
          >
            <Italic aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="underline"
            aria-label="밑줄"
          >
            <Underline aria-hidden="true" />
          </ToggleGroupItem>
        </ToggleGroup>
      ) : (
        <ToggleGroup
          type="single"
          value={align}
          onValueChange={(next) => {
            if (next) setAlign(next)
          }}
          orientation={variant === 2 ? "vertical" : "horizontal"}
          spacing={variant === 2 ? 0 : 2}
          variant="outline"
          aria-label="문단 정렬"
        >
          <ToggleGroupItem
            value="left"
            aria-label={labels.left}
          >
            <AlignLeft aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="center"
            aria-label={labels.center}
          >
            <AlignCenter aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="right"
            disabled={variant === 2}
            aria-label={labels.right}
          >
            <AlignRight aria-hidden="true" />
          </ToggleGroupItem>
        </ToggleGroup>
      )}
      <p
        className="rounded-lg border p-4"
        style={{
          textAlign: align as "left" | "center" | "right",
          fontWeight: format.includes("bold") ? 700 : 400,
          fontStyle: format.includes("italic") ? "italic" : "normal",
          textDecoration: format.includes("underline") ? "underline" : "none",
        }}
      >
        팀의 다음 아이디어를 함께 만듭니다.
      </p>
      <p role="status">
        {variant === 1
          ? format.length
            ? "선택한 서식: " + format.join(", ")
            : "선택한 서식 없음"
          : labels[align as keyof typeof labels]}
      </p>
      <p className="text-sm text-muted-foreground">
        방향키로 이동하고 Space로 선택합니다. 단일 정렬은 항상 한 항목을
        유지합니다.
      </p>
    </section>
  )
}
`,"form-feedback":`"use client"

import sampleData from "@/sample-data/previews/form-feedback-example.samples.json"

import { useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import { FormFeedback } from "@/components/ui/form-feedback"

type Draft = { name: string; email: string }
type Props = {
  variant?: number
  onSave?: (value: Draft) => Promise<void> | void
}

export default function Example({ variant = 0, onSave }: Props) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    lock = useRef(false),
    attempts = useRef(0)
  const [draft, setDraft] = useState<Draft>(
    structuredClone(sampleData.draft) as Draft,
  )
  const [errors, setErrors] = useState<Partial<Draft>>({}),
    [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState<{
    tone: "success" | "error"
    title: string
  } | null>(null)
  const readOnly = variant === 2
  async function save() {
    if (lock.current || readOnly) return
    const value = { name: draft.name.trim(), email: draft.email.trim() }
    const next = {
      name: value.name ? "" : "팀 이름을 입력하세요.",
      email: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value.email)
        ? ""
        : "올바른 이메일을 입력하세요.",
    }
    setErrors(next)
    setFeedback(null)
    if (next.name || next.email) {
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      )
      return
    }
    lock.current = true
    setBusy(true)
    try {
      if (onSave) await onSave(value)
      else {
        await new Promise((resolve) => setTimeout(resolve, 450))
        if (variant === 1 && attempts.current++ === 0)
          throw new Error("저장 연결에 실패했습니다. 입력을 유지했습니다.")
      }
      setFeedback({ tone: "success", title: "팀 설정을 저장했습니다." })
    } catch (error) {
      setFeedback({
        tone: "error",
        title:
          error instanceof Error
            ? error.message
            : "저장하지 못했습니다. 다시 시도하세요.",
      })
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  function update(key: keyof Draft, value: string) {
    setDraft((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => ({ ...previous, [key]: "" }))
    setFeedback(null)
  }
  return (
    <form
      ref={form}
      className="mx-auto grid w-full max-w-lg gap-5 p-4"
      noValidate
      aria-busy={busy}
      onSubmit={(event) => {
        event.preventDefault()
        void save()
      }}
    >
      {readOnly && (
        <FormFeedback title="읽기 전용 예제">
          입력과 저장은 서비스 권한에 맞춰 제한합니다.
        </FormFeedback>
      )}
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor={id + "-name"}>팀 이름</FieldLabel>
          <Input
            id={id + "-name"}
            required
            maxLength={60}
            readOnly={readOnly}
            disabled={busy}
            value={draft.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? id + "-name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor={id + "-email"}>연락 이메일</FieldLabel>
          <Input
            id={id + "-email"}
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            readOnly={readOnly}
            disabled={busy}
            value={draft.email}
            aria-invalid={!!errors.email}
            aria-describedby={
              id + "-hint" + (errors.email ? " " + id + "-email-error" : "")
            }
            onChange={(event) => update("email", event.target.value)}
          />
          <FieldDescription id={id + "-hint"}>
            test@example.com 같은 샘플 주소로 확인하세요.
          </FieldDescription>
          <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
        </Field>
      </FieldGroup>
      <Button
        type="submit"
        disabled={busy || readOnly}
      >
        {busy ? "저장 중…" : "팀 설정 저장"}
      </Button>
      {feedback && (
        <FormFeedback
          tone={feedback.tone}
          title={feedback.title}
          busy={busy}
          onDismiss={() => setFeedback(null)}
          onRetry={feedback.tone === "error" ? () => void save() : undefined}
        />
      )}
      <p className="text-sm text-muted-foreground">
        {onSave
          ? "호스트에서 전달한 저장 콜백을 실행합니다."
          : "화면 메모리 예제입니다. 실제 저장은 onSave에 연결하세요."}
      </p>
    </form>
  )
}
`,"search-selects":`"use client"

import { useCallback, useId, useState } from "react"
import { SearchSelect, type SearchOption } from "@/components/ui/search-select"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import sampleData from "@/sample-data/previews/search-select-example.samples.json"

export default function Example({ variant = 0 }: { variant?: number }) {
  const id = useId(),
    [value, setValue] = useState<string | null>(null),
    [values, setValues] = useState<string[]>([])
  const [fail, setFail] = useState(false)
  const loadOptions = useCallback(
    async (query: string, signal: AbortSignal): Promise<SearchOption[]> => {
      // Replace this memory demo with the host's authenticated API; forward signal to fetch.
      await new Promise<void>((resolve, reject) => {
        if (signal.aborted) {
          reject(new DOMException("Aborted", "AbortError"))
          return
        }
        const timer = window.setTimeout(() => {
          signal.removeEventListener("abort", abort)
          resolve()
        }, 250)
        function abort() {
          window.clearTimeout(timer)
          reject(new DOMException("Aborted", "AbortError"))
        }
        signal.addEventListener("abort", abort, { once: true })
      })
      if (fail) throw Error("Sample search failure")
      return sampleData.options.filter((option) =>
        option.label.includes(query.trim()),
      )
    },
    [fail],
  )
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      {variant === 2 && (
        <Button
          variant="outline"
          aria-pressed={fail}
          onClick={() => setFail((current) => !current)}
        >
          {fail ? "실패 재현 끄기" : "검색 실패 재현"}
        </Button>
      )}
      <Field>
        <FieldLabel htmlFor={id}>
          {variant === 1 ? "참여 담당자" : "담당자"}
        </FieldLabel>
        {variant === 1 ? (
          <SearchSelect
            id={id}
            label="참여 담당자"
            multiple
            value={values}
            onValueChange={setValues}
            options={sampleData.options}
            aria-describedby={id + "-hint"}
          />
        ) : (
          <SearchSelect
            id={id}
            label="담당자"
            value={value}
            onValueChange={setValue}
            options={sampleData.options}
            loadOptions={variant === 2 ? loadOptions : undefined}
            aria-describedby={id + "-hint"}
          />
        )}
        <FieldDescription id={id + "-hint"}>
          {variant === 2
            ? "외부 API 대신 메모리에서 검색합니다. 새 검색은 이전 요청을 취소합니다."
            : "검색 후 방향키와 Enter로 선택합니다. Escape로 닫으면 초점이 돌아옵니다."}
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        선택 값:{" "}
        {variant === 1 ? values.join(", ") || "없음" : (value ?? "없음")}
      </p>
    </div>
  )
}
`,notifications:`"use client"

import { useEffect, useId, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  NotificationToaster,
  toast,
} from "@/components/ui/notification-toaster"
import sampleData from "@/sample-data/previews/notification-example.samples.json"

export default function Example({ variant = 0 }: { variant?: number }) {
  const alive = useRef(true)
  const id = useId(),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("")
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      toast.dismiss(id + "-success")
      toast.dismiss(id + "-error")
      toast.dismiss(id + "-save")
    }
  }, [id])
  async function save() {
    if (busy) return
    setBusy(true)
    toast.loading(sampleData.saving, { id: id + "-save", toasterId: id })
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 500))
      if (!alive.current) return
      setMessage(sampleData.saved)
      toast.success(sampleData.saved, { id: id + "-save", toasterId: id })
    } finally {
      if (alive.current) setBusy(false)
    }
  }
  return (
    <div className="grid min-w-0 gap-4 p-4">
      <p className="text-sm leading-6">
        공통 알림의 대기열·닫기·동작을 확인합니다. 실제 저장은 호스트 콜백으로
        연결하세요.
      </p>
      {variant === 0 ? (
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() =>
              toast.success(sampleData.saved, {
                id: id + "-success",
                toasterId: id,
              })
            }
          >
            성공 알림
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.error(sampleData.failed, {
                id: id + "-error",
                toasterId: id,
                duration: Infinity,
                action: { label: "다시 시도", onClick: () => void save() },
              })
            }
          >
            실패와 재시도
          </Button>
        </div>
      ) : variant === 1 ? (
        <Button
          className="justify-self-start"
          disabled={busy}
          onClick={() => void save()}
        >
          {busy ? "저장 중…" : "비동기 저장 알림"}
        </Button>
      ) : (
        <Button
          className="justify-self-start"
          onClick={() =>
            toast(sampleData.deleted, {
              id: id + "-success",
              toasterId: id,
              action: {
                label: "되돌리기",
                onClick: () => setMessage(sampleData.restored),
              },
            })
          }
        >
          되돌리기 알림
        </Button>
      )}
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
      <NotificationToaster
        id={id}
        theme="system"
        duration={4000}
        containerAriaLabel="업무 알림"
      />
    </div>
  )
}
`,"content-states":`"use client"

import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ContentState } from "@/components/ui/content-state"
import sampleData from "@/sample-data/previews/content-state-example.samples.json"

export default function Example({ variant = 0 }: { variant?: number }) {
  const [done, setDone] = useState(false),
    [busy, setBusy] = useState(false),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )
  function retry() {
    if (busy) return
    setBusy(true)
    timer.current = setTimeout(() => {
      setBusy(false)
      setDone(true)
    }, 350)
  }
  const item = sampleData.states[variant]
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      {done ? (
        <>
          <p
            role="status"
            className="text-sm"
          >
            {sampleData.complete}
          </p>
          <Button
            variant="outline"
            onClick={() => setDone(false)}
          >
            다시 확인
          </Button>
        </>
      ) : (
        <ContentState
          state={item.state as "empty" | "loading" | "error"}
          title={item.title}
          description={item.description}
          actionLabel={variant === 0 ? "첫 항목 만들기" : undefined}
          onAction={variant === 1 ? undefined : retry}
          busy={busy}
        />
      )}
    </div>
  )
}
`,"number-inputs":`"use client"

import { useId, useState } from "react"
import { NumberInput, CurrencyInput } from "@/components/ui/number-input"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import sampleData from "@/sample-data/previews/number-input-example.samples.json"

export default function Example({ variant = 0 }: { variant?: number }) {
  const id = useId(),
    sample = sampleData.values[variant]
  const [value, setValue] = useState<number | null>(sample.value),
    [message, setMessage] = useState("")
  return (
    <form
      className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setMessage("전달 값: " + data.get("amount"))
      }}
    >
      <Field>
        <FieldLabel htmlFor={id}>{sample.label}</FieldLabel>
        {variant === 1 ? (
          <CurrencyInput
            id={id}
            name="amount"
            value={value}
            onValueChange={setValue}
            min={0}
            max={1000000000}
            required
            aria-describedby={id + "-hint"}
          />
        ) : (
          <NumberInput
            id={id}
            name="amount"
            value={value}
            onValueChange={setValue}
            locale={variant === 2 ? "de-DE" : "ko-KR"}
            decimals={variant === 0 ? 0 : 2}
            min={0}
            max={variant === 0 ? 100 : 10000}
            step={variant === 0 ? 1 : 0.25}
            required
            aria-describedby={id + "-hint"}
          />
        )}
        <FieldDescription id={id + "-hint"}>
          {sample.description}
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        실제 숫자 값: {value === null ? "없음" : String(value)}
      </p>
      <Button
        type="submit"
        className="justify-self-start"
      >
        값 확인
      </Button>
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
    </form>
  )
}
`};function en(e){return e in Y}function tn(e,t){return Y[e].replace(`variant = 0`,`variant = `+t)}var nn=Yt;function rn(r,i,a={}){if(r===`workflows`&&i<3)return re(i);if(r===`layouts`)return pe(i);if(r===`uploads`)return xe(i);if(r===`accordion`)return ke(i);if(r===`help`)return Ne(i);if(r===`panels`)return Ve(i);if(r===`billing`)return Xe(i);if(r===`feedback`)return at(i);if(r===`navigation`)return mt(i);if(r===`tables`&&i<3)return kt(i,a.compact);if(K(r))return Ut(r,i);if(q(r))return Jt(r,i);if(r===`buttons`)return xt(i,a);if(r===`dashboards`)return Qt(i);if(en(r))return e(tn(r,i));if(r===`tables`&&i>=3||r===`workflows`&&i===3)return t(`data-query-workbench`,n({title:r===`tables`?i===3?`헤더 고정 테이블`:`다중열 스크롤 테이블`:`상세 조회·결과 테이블`,layout:`stacked`,pageSize:20,readOnly:!1},r===`tables`,i!==3||r===`workflows`));let o=nn[r+`/`+i];if(!o)throw Error(`Unknown component example: `+r+`/`+i);return o}function an(e,t,n={}){return It(e,t,rn(e,t,n))}var on={"input-groups":{components:[`input-group`,`field`],docs:[`input-group`],summary:`아이콘·버튼·도움말을 하나의 입력으로 조합합니다.`,props:[[`align`,`inline-start | inline-end | block-start | block-end`,`Addon은 입력 뒤에 두고 align으로 시각 위치를 정합니다.`],[`InputGroupInput / Textarea`,`기본 입력 속성`,`ref·라벨·오류 설명·자동 완성을 유지합니다.`],[`InputGroupButton`,`Button 속성`,`기본 type은 button입니다. 아이콘 버튼에 이름을 지정하세요.`]],recipes:[`검색 아이콘과 지우기 버튼을 조합하고 지운 뒤 입력으로 초점을 돌립니다.`,`보기 버튼에 선택 상태를 전달하고 입력 영역을 벗어나면 비밀번호를 숨깁니다.`,`여러 줄 입력 하단에 글자 수를 표시하고 길이를 제한합니다.`],integration:`이 미리보기와 복사 코드는 동일한 원본입니다. 샘플 상태는 메모리에서만 바뀌며 실제 데이터·저장·권한은 사용하는 서비스에 연결하세요.`,source:`src/components/examples/InputGroupExample.tsx`},"button-groups":{components:[`button-group`,`button`,`dropdown-menu`],docs:[`button-group`],summary:`관련 동작의 경계와 간격을 한 번에 정리합니다.`,props:[[`orientation`,`horizontal | vertical`,`동작 버튼을 가로나 세로로 묶습니다.`],[`aria-label`,`문자열`,`그룹의 목적을 전달합니다. 각 버튼에는 Tab으로 이동합니다.`],[`Button / Text / Separator`,`조합 요소`,`상태 선택에는 Toggle Group을 사용하세요.`]],recipes:[`이전·다음 버튼을 묶고 처음과 마지막 페이지의 동작을 비활성화합니다.`,`세로 그룹으로 확대·축소와 현재 값을 표현합니다.`,`기본 저장과 다른 저장 메뉴를 조합하고 Escape 후 초점을 복원합니다.`],integration:`이 미리보기와 복사 코드는 동일한 원본입니다. 샘플 상태는 메모리에서만 바뀌며 실제 데이터·저장·권한은 사용하는 서비스에 연결하세요.`,source:`src/components/examples/ButtonGroupExample.tsx`},sliders:{components:[`slider`,`button`],docs:[`slider`],summary:`값과 범위를 키보드와 포인터로 조절합니다.`,props:[[`value / defaultValue`,`number[]`,`단일 값은 한 요소, 범위는 두 요소 배열입니다.`],[`onValueChange / onValueCommit`,`함수`,`드래그 중 값과 조작 완료 값을 나눠 연결합니다.`],[`thumbLabels / disabled / orientation`,`이름 배열 / boolean / 방향`,`각 손잡이 이름·잠금·방향을 설정합니다.`]],recipes:[`하나의 손잡이로 값을 조절하고 확정 이벤트를 따로 표시합니다.`,`두 손잡이에 최소·최대 이름을 부여하고 최소 간격을 유지합니다.`,`세로 방향과 조작 잠금 상태를 확인합니다.`],integration:`이 미리보기와 복사 코드는 동일한 원본입니다. 샘플 상태는 메모리에서만 바뀌며 실제 데이터·저장·권한은 사용하는 서비스에 연결하세요.`,source:`src/components/examples/SliderExample.tsx`},"toggle-groups":{components:[`toggle-group`],docs:[`toggle-group`],summary:`단일·다중 선택 상태를 명확하게 표현합니다.`,props:[[`type / value / onValueChange`,`single 또는 multiple`,`단일 값은 문자열, 다중 값은 문자열 배열입니다.`],[`variant / size / spacing`,`모양 / 크기 / 간격`,`spacing=0은 연결형입니다. 기본 간격은 2입니다.`],[`orientation / disabled`,`방향 / boolean`,`Radix 키보드 이동과 선택 상태를 유지합니다.`]],recipes:[`단일 선택을 제어하고 빈 선택을 거부해 한 정렬을 유지합니다.`,`굵게·기울임·밑줄을 독립적으로 켜고 끕니다.`,`세로 이동과 비활성 항목 건너뛰기를 확인합니다.`],integration:`이 미리보기와 복사 코드는 동일한 원본입니다. 샘플 상태는 메모리에서만 바뀌며 실제 데이터·저장·권한은 사용하는 서비스에 연결하세요.`,source:`src/components/examples/ToggleGroupExample.tsx`},"form-feedback":{components:[`form-feedback`,`field`,`input`,`button`],docs:[`field`],summary:`입력 오류부터 저장 실패와 재시도까지 연결합니다.`,props:[[`FieldSet / FieldLegend / FieldContent`,`공식 Field 합성 API`,`의미 있는 필드 묶음·범례·본문을 구성합니다.`],[`Field orientation`,`vertical | horizontal | responsive`,`가로 배치 또는 컨테이너 너비에 따른 반응형 배치를 제공합니다.`],[`FieldError errors / children`,`메시지 목록 / ReactNode`,`스키마 오류 목록과 기존 자식 오류 문구를 지원합니다.`],[`onSave`,`(value) => Promise<void> | void`,`실제 저장 성공 후 resolve, 실패하면 throw/reject하세요.`],[`FieldError / aria-describedby`,`오류와 ID`,`오류 문구를 해당 필드에 연결하고 첫 오류로 초점을 옮깁니다.`],[`FormFeedback`,`tone / onRetry / onDismiss / busy`,`성공은 status, 실패는 alert로 전달합니다. 대기 중 중복 요청을 차단합니다.`]],recipes:[`빈 필드와 잘못된 이메일을 검증하고 첫 오류로 초점을 옮깁니다.`,`첫 저장만 실패하는 메모리 예제입니다. 입력 유지와 재시도·중복 요청 차단을 확인합니다.`,`읽기 전용 입력과 저장 제한을 함께 표시합니다.`],integration:`이 미리보기와 복사 코드는 동일한 원본입니다. 샘플 상태는 메모리에서만 바뀌며 실제 데이터·저장·권한은 사용하는 서비스에 연결하세요.`,source:`src/components/examples/FormFeedbackExample.tsx`},"search-selects":{components:[`search-select`,`field`,`button`],docs:[`combobox`],summary:`검색·단일/다중 선택과 호스트의 비동기 검색을 연결합니다.`,props:[[`value / onValueChange`,`string | null 또는 string[]`,`multiple에 따라 단일·다중 선택 계약을 구분합니다.`],[`options / loadOptions`,`선택지 배열 / (query, signal) => Promise`,`라벨을 가진 선택지를 전달합니다. API·인증은 호스트가 소유하고 signal을 전송에 연결하세요.`],[`label / id / aria-describedby`,`접근성 이름과 ID`,`필드 라벨과 도움말을 연결합니다.`],[`disabled / option.disabled`,`boolean`,`전체 또는 개별 항목의 선택을 제한합니다.`]],recipes:[`텍스트 검색 후 방향키·Enter로 단일 값을 선택합니다.`,`여러 값을 계속 선택하고 선택 지우기로 초기화합니다.`,`지연·실패·재시도와 요청 취소를 메모리 콜백으로 재현합니다.`],integration:`미리보기와 복사 코드가 같은 원본입니다. 샘플 JSON은 예제 자료이며 저장·권한·API는 사용하는 서비스의 콜백으로 연결합니다.`,source:`src/components/examples/SearchSelectExample.tsx`},notifications:{components:[`notification-toaster`,`button`],docs:[`sonner`],summary:`공통 알림의 대기열·닫기·재시도·되돌리기를 연결합니다.`,props:[[`NotificationToaster`,`Sonner ToasterProps`,`실제 앱에는 한 번 배치하고 host의 theme를 전달하세요. 데모는 독립 id를 사용합니다.`],[`toast / toast.success / toast.error`,`메시지, 옵션`,`실패·성공·동작 버튼과 표시 시간을 지정합니다.`],[`id / toasterId`,`문자열`,`같은 요청의 대기 알림을 결과로 갱신하고 중복 표시를 줄입니다.`]],recipes:[`성공과 지속되는 실패 알림에서 재시도를 확인합니다.`,`대기 알림을 같은 ID의 완료 알림으로 갱신합니다.`,`되돌리기 버튼에서 호스트가 원상복구를 처리합니다.`],integration:`미리보기와 복사 코드가 같은 원본입니다. 샘플 JSON은 예제 자료이며 저장·권한·API는 사용하는 서비스의 콜백으로 연결합니다.`,source:`src/components/examples/NotificationExample.tsx`},"content-states":{components:[`content-state`,`button`],docs:[`empty`],summary:`데이터 화면의 비어 있음·대기·실패를 공통으로 표현합니다.`,props:[[`state`,`empty | loading | error`,`비어 있음과 불러오는 중, 실패를 명시적으로 구분합니다.`],[`title / description`,`ReactNode`,`상태와 사용자가 할 수 있는 행동을 설명합니다.`],[`onAction / busy`,`콜백 / boolean`,`초기 생성·재시도를 연결하고 중복 동작을 잠급니다.`]],recipes:[`처음 생성할 자료가 없을 때 만들기 행동을 연결합니다.`,`스켈레톤과 불러오는 중 안내를 표시합니다.`,`공통 FormFeedback으로 실패와 재시도를 표시합니다.`],integration:`미리보기와 복사 코드가 같은 원본입니다. 샘플 JSON은 예제 자료이며 저장·권한·API는 사용하는 서비스의 콜백으로 연결합니다.`,source:`src/components/examples/ContentStateExample.tsx`},"number-inputs":{components:[`number-input`,`field`,`button`],docs:[`input-group`],summary:`표시 문자열과 실제 숫자를 나누고 범위·소수 자릿수를 검증합니다.`,props:[[`value / onValueChange`,`number | null / 콜백`,`초안 문자열과 실제 숫자를 구분합니다. 유효한 입력만 콜백으로 전달합니다.`],[`locale / currency / decimals`,`ko-KR | en-US | de-DE / ISO 통화 / 0~6`,`쉼표·소수 구분과 통화를 표시합니다. 지정한 소수 자릿수를 넘으면 오류로 알립니다.`],[`min / max / step`,`number`,`범위와 키보드·버튼 증감을 지정합니다.`],[`name / required / onInvalidChange`,`기본 폼 계약 / 콜백`,`FormData에는 숫자 문자열을 전달합니다. 잘못된 초안은 네이티브 폼 제출을 막으며 직접 저장 콜백은 오류 상태도 확인하세요.`]],recipes:[`0~100 정수 범위와 증감 버튼·방향키를 확인합니다.`,`원화 표시와 전달되는 순수 숫자 값을 확인합니다.`,`독일식 쉼표 소수·점 그룹과 두 자리 소수를 확인합니다.`],integration:`미리보기와 복사 코드가 같은 원본입니다. 샘플 JSON은 예제 자료이며 저장·권한·API는 사용하는 서비스의 콜백으로 연결합니다.`,source:`src/components/examples/NumberInputExample.tsx`}},X=[[`open / onOpenChange`,`boolean / 함수`,`열림을 부모 상태로 관리합니다.`],[`Trigger asChild`,`boolean`,`기존 버튼을 중첩 없이 열기 요소로 사용합니다.`],[`Title / Description`,`문자열`,`제목과 설명을 포함하고 닫힌 뒤 열기 버튼으로 포커스를 돌립니다.`]],Z={...on,buttons:{components:[`button`,`form-feedback`],docs:[`button`],summary:`선택한 버튼 TSX와 button-shared.tsx, 공통 화면 틀 ButtonExampleFrame.tsx, 전용 button-example.css를 함께 사용하세요. 미리보기와 같은 원본으로 크기·문구·대기·완료·실패·재시도를 제공합니다.`,props:[[`variant`,`default | secondary | outline | ghost | link | destructive`,`강조 수준과 위험한 동작의 표현을 정합니다.`],[`size`,`sm | default | lg | icon`,`아이콘만 있을 때는 aria-label을 함께 지정합니다.`],[`disabled / asChild`,`boolean`,`비활성화 또는 실제 링크와 합성합니다. form 안에서는 type을 명시합니다.`]],recipes:[`기본은 주요 저장·생성 행동입니다.`,`보조는 같은 화면의 두 번째 행동입니다.`,`아웃라인은 테두리가 필요한 보조 행동입니다.`,`고스트는 도구 모음처럼 강조를 줄일 때 사용합니다.`,`링크 변형은 모양입니다. 실제 이동에는 asChild와 a를 사용하세요.`,`위험은 삭제 등 되돌리기 어려운 행동입니다. 별도의 확인 절차를 연결하세요.`],integration:`onAction에 primary/context 작업을 연결하세요. 실제 연결 전에는 메모리 데모입니다. 대기 중 중복 실행을 막고 실패는 ButtonActionError로 안전하게 안내합니다. 재시도는 실패한 동작을 실행하며 화면 해제/비활성화 시 signal을 취소합니다. 서비스도 signal을 처리해야 실제 요청이 취소됩니다. 위험 변형은 시각적 표현이며 실제 삭제 전 확인 절차는 호스트가 연결합니다.`,source:`src/components/examples/ButtonExample.tsx · button-shared.tsx`},forms:{components:[`input`,`button`,`switch`,`select`,`field`,`input-group`,`form-feedback`],docs:[`input`,`select`,`field`,`input-group`],summary:`선택한 폼의 TSX·form-shared.tsx·InputExampleFrame.tsx·input-example.css·샘플 JSON을 같은 폴더에 저장하세요. 공통 화면 틀과 전용 CSS도 필수입니다.`,props:[[`FormView.initialData`,`FormSample`,`초기 샘플 JSON과 초대 권한 목록입니다. 이후 데이터 변경은 입력을 덮어쓰지 않으며 key로 명시적으로 초기화합니다.`]],recipes:[`워크스페이스 이름·이메일·업데이트 수신 여부를 입력합니다.`,`초대할 이메일과 권한을 공통 Select로 선택합니다.`,`이메일과 비밀번호를 입력합니다. 미리보기에서 실제 인증은 수행하지 않습니다.`],integration:`선택별 onCreateWorkspace / onInviteMember / onLogin에 필요한 요청 하나를 연결하거나, 공통 FormView의 initialData·onAction을 사용하세요. 요청에는 signal이 전달됩니다. 안전하게 표시할 오류만 FormActionError로 전달하고 서버에서 권한을 다시 검증하세요. 일반 입력은 전환 시 유지하며 비밀번호는 전환·성공 시 지웁니다. 실패한 입력은 재시도를 위해 유지합니다.`,source:`src/components/examples/FormExample.tsx`},tables:{components:[`table`,`input`,`button`,`checkbox`],docs:[`table`,`data-table`,`checkbox`],summary:`Table은 표현 요소입니다. 검색·정렬·선택·페이지 이동은 별도 상태로 관리하며 복잡한 자료에는 TanStack Table을 선택할 수 있습니다.`,props:[[`data / columns`,`호스트 데이터`,`고유 ID로 행을 식별하고 화면 순서를 ID로 사용하지 마세요.`],[`query / sort / page`,`상태`,`검색·정렬 조건 변경 시 페이지를 처음으로 돌립니다.`],[`selection / aria-sort`,`행 ID / 상태`,`선택은 페이지를 넘어 유지할 수 있으며 정렬 상태를 보조 기술에도 전달합니다.`]],recipes:[`팀 멤버의 이름·역할·상태를 표시합니다.`,`청구 내역의 금액은 숫자와 통화 형식으로 관리합니다.`,`프로젝트는 담당자·상태로 필터링합니다.`,`표 영역 높이를 제한하고 thead를 내부 스크롤에 고정합니다. 설치형 조회 블록의 showFilters=false 구성입니다.`,`11개 데이터 열과 선택 열을 가로 스크롤로 탐색하고 표시할 열·정렬·페이지별 선택·CSV를 사용합니다.`],integration:`현재 소규모 예제는 직접 상태로 구현합니다. 서버 페이지 이동을 연결할 때 전체 건수·정렬·검색을 서버 기준으로 함께 처리하세요. 대량 자료는 TanStack 가이드에 따라 확장하세요.`,source:`src/App.tsx · TableDemo`},dashboards:{components:[`card`,`button`,`select`],docs:[`card`,`chart`,`select`],summary:`설치형 overview-dashboard와 같은 구현으로 매출·유입·활동을 표시합니다. 미리보기와 복사 코드는 같은 원본이며, 샘플 JSON을 별도 파일로 저장해 import합니다. 한 파일용 코드는 보조 옵션입니다.`,props:[[`data`,`DashboardData`,`한 보고서·한 기간의 JSON 응답입니다. 지표 값은 숫자로 전달합니다.`],[`selectedMetricId / onMetricSelect`,`string / (id) => void`,`선택한 지표의 시계열을 표시합니다.`],[`onPeriodChange`,`(period) => void`,`호스트에서 기간별 데이터를 조회하고 data를 갱신합니다.`],[`loading / error / onRetry`,`boolean / string / 함수`,`대기·실패·재시도를 호스트 상태에 연결합니다.`],[`currency / suffix / decimals`,`지표의 표시 설정`,`KRW 등의 통화와 비율의 %·소수 자릿수를 지정합니다.`]],recipes:[`기간 매출·유료 고객·평균 고객 매출을 표시합니다.`,`총 방문자·신규 가입·전환율을 표시합니다.`,`활성 사용자·완료한 작업·참여율을 표시합니다.`],integration:`DashboardView data에 검증한 JSON을 전달하세요. 조회·저장·인증은 호스트가 담당합니다. 샘플의 시계열은 상대 추이 지수이며 실제 통계 API를 호출하지 않습니다. JSON Schema는 사용 방법에 제공합니다.`,source:`src/components/examples/DashboardExample.tsx · dashboard-samples.json · src/components/saas-ui-lab/overview-dashboard.tsx`},navigation:{components:[`tabs`,`button`,`command`,`dropdown-menu`],docs:[`tabs`,`sidebar`,`command`,`dropdown-menu`,`pagination`,`breadcrumb`],summary:`탭·메뉴·명령 검색은 서로 다른 역할입니다. 명령 검색은 공식 Command의 검색·방향키·활성 항목 전달을 사용합니다.`,props:[[`value / onValueChange`,`string / 함수`,`Tabs의 선택 값과 내용을 연결합니다.`],[`CommandItem onSelect`,`함수`,`검색된 명령의 실행 지점을 연결합니다.`],[`aria-current`,`page`,`현재 경로·페이지에만 지정하며 페이지 이동은 실제 URL 또는 라우터에 연결합니다.`]],recipes:[`접는 메뉴는 항목 이름을 아이콘 상태에서도 전달하세요. 설치형 사이드바에서 상세 설정을 제공합니다.`,`워크스페이스 전환은 DropdownMenu의 선택 이벤트와 연결합니다.`,`탭은 같은 맥락의 패널이며 방향키로 이동합니다.`,`명령 검색은 CommandDialog·CommandInput·CommandList·CommandItem 구성입니다.`,`경로와 페이지는 nav 이름·현재 페이지·이전/다음 비활성 상태를 제공합니다.`],integration:`내부 데모의 메뉴는 화면 상태를 바꿉니다. 실제 서비스에서는 경로·뒤로 가기와 동기화하세요.`,source:`src/components/demos/NavigationDemo.tsx`},feedback:{components:[`alert`,`alert-dialog`,`dialog`,`button`,`card`],docs:[`alert`,`alert-dialog`,`skeleton`,`empty`],summary:`안내는 Alert, 응답이 필요한 삭제 확인은 AlertDialog, 로딩의 시각적 자리 표시는 Skeleton으로 구분합니다.`,props:[...X,[`role / aria-live`,`alert | status`,`즉시 오류와 일반 완료 안내를 구분하고 같은 내용을 중복 낭독하지 않게 합니다.`]],recipes:[`성공·오류·주의·안내의 의미를 문구로도 구분합니다.`,`삭제 확인은 취소에 기본 포커스를 두고 확인 전에는 데이터를 바꾸지 않습니다.`,`읽음과 읽지 않음 필터를 상태로 관리합니다.`,`빈 상태에는 다음 행동과 첫 항목 추가를 제공합니다.`,`로딩·실패·재시도·성공 상태를 구분합니다.`],integration:`Skeleton은 장식이며 로딩 안내를 별도 상태로 전달합니다. 비동기 삭제는 요청 성공 후 닫고, 실패 시 창과 오류를 유지하세요.`,source:`src/components/demos/FeedbackDemo.tsx`},auth:{components:[`input`,`button`,`checkbox`,`field`,`input-group`,`form-feedback`,`content-state`],docs:[`input`,`field`,`input-group`],summary:`인증 5개 예제는 AuthView 원본을 미리보기와 복사 코드에서 공유합니다. AuthExample.tsx·공통 화면 틀 InputExampleFrame.tsx·전용 input-example.css·샘플 JSON을 같은 폴더에 저장하세요. JSON Schema는 선택 파일입니다.`,props:[[`mode`,`login | signup | reset | verify | social`,`인증 화면 종류입니다. 변경하면 기존 요청을 취소하고 입력·오류·완료 상태를 초기화합니다.`],[`onAction`,`(action, {signal}) => Promise<void> | void`,`실제 인증은 호스트에서 처리합니다. 제공자 ID·폼 값은 action.kind별로 전달하며, 성공 후 민감한 입력을 지웁니다.`],[`onResend / resendCooldownSeconds`,`함수 / number`,`인증 코드 재요청과 UI 대기시간입니다. 기본 30초이며 서버의 횟수 제한을 대신하지 않습니다.`],[`providers / disabled`,`AuthProvider[] / boolean`,`소셜 제공자 목록과 화면 비활성화를 전달합니다. 빈 목록 상태를 제공합니다.`],[`minPasswordLength / consentLabel`,`number / ReactNode`,`가입 비밀번호 최소 길이(8~128)와 약관 안내를 바꿉니다. 기존 계정 로그인은 서버가 검증합니다.`],[`AuthActionError`,`Error + fieldErrors`,`화면에 공개해도 되는 안내만 명시적으로 전달합니다. 일반 서버 예외의 상세 내용은 노출하지 않습니다.`]],recipes:[`이메일 로그인·비밀번호 보기/숨기기·실패 후 재제출을 제공합니다.`,`이름·이메일·가입 비밀번호·동의를 검증하고 첫 오류로 초점을 이동합니다.`,`계정 존재 여부를 드러내지 않는 재설정 요청 완료 문구를 제공합니다.`,`숫자 6자리를 호스트에서 검증하고 코드 재요청·대기시간을 연결합니다. 예제 코드 확인은 샘플 래퍼에서만 합니다.`,`안정적인 제공자 ID를 호스트에 전달합니다. 실제 OAuth 이동·세션 확정은 서비스에서 처리합니다.`],integration:`첫 TSX의 onLogin/onSignUp/onReset/onVerify/onSocialLogin을 연결하거나, 공통 구현의 AuthView에 mode/onAction을 직접 전달하세요. 로그인/가입/재설정/인증/소셜 action.kind를 분기하고 signal을 fetch에 전달합니다. 서버의 인증·권한·코드 검증·CSRF·세션·OAuth 리디렉션·속도 제한과 성공 후 화면 이동은 호스트 책임입니다. 사용자에게 보여 줄 실패만 AuthActionError로 전달하고, 실패 시 입력은 유지됩니다. onNotice는 자격증명을 받지 않습니다. demoVerificationCode는 공개 샘플 값이며 실제 인증 판단에 사용하지 않습니다.`,source:`src/components/examples/AuthExample.tsx`},onboarding:{components:[`button`,`input`,`checkbox`,`progress`,`field`,`radio-group`,`toggle-group`,`content-state`,`select`,`form-feedback`],docs:[`checkbox`,`progress`,`input`],summary:`준비 항목과 단계 상태를 구분하며 입력은 이전 단계로 돌아가도 유지합니다. 진행률은 보조 기술에도 수치를 전달합니다.`,props:[[`initialData`,`OnboardingData`,`체크리스트·팀 유형·워크스페이스·관심사와 초기 선택을 전달합니다. 항목 ID를 안정적으로 유지하세요.`],[`onComplete`,`(action: OnboardingAction) => Promise<void> | void`,`checklist/wizard/workspace/interests/continue/start-project를 연결합니다. 실패하면 throw하고 현재 단계·입력·선택을 유지합니다.`],[`onNotice / readOnly`,`알림 콜백 / boolean`,`외부 알림과 입력 제한을 연결합니다. 기본 예제는 브라우저 메모리에서만 동작합니다.`],[`key`,`사용자/워크스페이스 식별자`,`사용자나 시작 공간 자체를 바꾸면 새 key로 인스턴스를 초기화하세요.`],[`필수 동봉 파일`,`메인 TSX + WorkflowExampleFrame.tsx + workflow-example.css + JSON`,`같은 폴더에 저장합니다. 공통 화면 틀이 전용 CSS를 import하며 JSON Schema는 선택입니다.`]],recipes:[`체크리스트의 완료 수와 진행률을 계산하고 마지막 완료를 콜백에 전달합니다.`,`이전/다음 단계에서 입력을 유지하고 마지막 확인 후 완료 콜백을 기다립니다.`,`라디오 그룹으로 워크스페이스를 선택하고 성공 후 진행 상태를 표시합니다.`,`관심사를 여러 개 선택하고 하나 이상일 때 완료합니다.`,`완료 화면에서 첫 프로젝트의 빈 상태 화면으로 이동하고 시작 콜백을 연결합니다.`],integration:`미리보기와 복사 코드가 같은 실행 원본입니다. 사용 파일 탭의 메인 TSX, WorkflowExampleFrame.tsx, workflow-example.css와 샘플 JSON을 같은 폴더에 함께 저장하세요. Frame이 전용 CSS를 import합니다. initialData와 호스트 저장/완료 콜백을 연결하며 실제 API·권한·저장소는 포함하지 않습니다. 사용자 계정/워크스페이스가 바뀌면 key를 바꿔 새 인스턴스를 시작하세요.`,source:`src/components/examples/OnboardingExample.tsx`},settings:{components:[`button`,`input`,`textarea`,`switch`,`avatar`,`field`,`toggle-group`,`content-state`,`dialog`,`select`,`form-feedback`],docs:[`input`,`switch`,`avatar`],summary:`저장된 값과 편집 중인 값을 분리합니다. 취소는 저장 기준으로 되돌리고 서버 오류에서는 편집 값을 유지합니다.`,props:[[`initialData`,`SettingsData`,`프로필·알림·팀원·역할·화면 설정의 초기 데이터입니다. 샘플 JSON을 교체하거나 호스트 데이터를 전달하세요.`],[`onSave`,`(change: SettingsChange) => Promise<void> | void`,`profile/notifications/appearance/invite/role/remove 요청을 연결합니다. 실패하면 throw하고 입력을 유지합니다.`],[`onNotice / readOnly`,`알림 콜백 / boolean`,`외부 알림과 편집 잠금을 연결합니다. 권한은 서버에서 별도로 검사하세요.`],[`key`,`사용자/계정 식별자`,`계정이 바뀌면 key를 바꿔 이전 사용자 초안을 새 인스턴스에 섞지 않습니다.`],[`필수 동봉 파일`,`메인 TSX + WorkflowExampleFrame.tsx + workflow-example.css + JSON`,`같은 폴더에 저장합니다. 공통 화면 틀이 전용 CSS를 import하며 JSON Schema는 선택입니다.`]],recipes:[`프로필 검증·저장·취소·실패/재시도를 확인합니다.`,`알림 채널 선택을 유지하고 저장 콜백 성공 후 결과를 표시합니다.`,`팀원을 초대하고 역할을 변경하며, 제거 확인과 실패 후 재시도를 제공합니다.`,`JSON의 역할별 권한 매핑으로 가능한 작업을 미리 봅니다. 실제 권한 판정은 호스트 서버 책임입니다.`,`화면 샘플의 라이트/다크·밀도를 바꾸고 저장합니다. 사이트 전체 테마와는 별도 샘플입니다.`],integration:`미리보기와 복사 코드가 같은 실행 원본입니다. 사용 파일 탭의 메인 TSX, WorkflowExampleFrame.tsx, workflow-example.css와 샘플 JSON을 같은 폴더에 함께 저장하세요. Frame이 전용 CSS를 import합니다. initialData와 호스트 저장/완료 콜백을 연결하며 실제 API·권한·저장소는 포함하지 않습니다. 사용자 계정/워크스페이스가 바뀌면 key를 바꿔 새 인스턴스를 시작하세요.`,source:`src/components/examples/SettingsExample.tsx`},billing:{components:[`button`,`badge`,`progress`,`select`,`label`,`toggle-group`,`radio-group`,`alert-dialog`,`form-feedback`],docs:[`button`,`select`,`progress`,`alert-dialog`,`radio-group`],summary:`요금·결제 다섯 화면은 미리보기와 제공 코드의 같은 원본을 사용합니다. 선택한 TSX와 billing-shared.tsx·BillingExampleFrame.tsx·전용 CSS·샘플 JSON을 함께 저장하세요.`,props:[[`plans / meters / invoices / methods`,`선택별 자료 배열`,`플랜·사용량·청구서·결제 수단을 호스트에서 전달합니다.`],[`accountKey / disabled`,`string / boolean`,`계정 변경과 요청 취소·화면 잠금을 연결합니다.`],[`선택별 처리 함수`,`함수와 signal`,`선택·변경·한도 요청·다운로드·결제 수단 처리를 호스트에 연결합니다.`]],recipes:[`가격표에서 월·연 기준과 실제 청구 금액을 구분합니다.`,`플랜 변경은 확인 전 미리보기 상태로 둡니다.`,`사용량은 전체 한도와 현재 값을 함께 표시합니다.`,`청구 내역 다운로드는 호스트가 권한을 확인합니다.`,`결제 수단 데모는 실결제를 수행하지 않습니다.`],integration:`다섯 제공 예제는 미리보기와 같은 원본입니다. 선택별 처리 함수에서 서비스 요청을 연결하고 실제 요금·세금·구독 갱신·접근 권한은 서버에서 검증하세요. 카드 번호와 보안 코드는 결제 제공자의 안전한 입력에서 처리합니다.`,source:`src/components/demos/BillingDemo.tsx 및 선택별 examples 원본`},selection:{components:[`select`,`search-select`,`button`,`field`],docs:[`select`,`combobox`,`field`],summary:`미리보기와 복사 코드는 SelectionView 원본을 공유합니다. SelectionExample.tsx·공통 화면 틀 InputExampleFrame.tsx·전용 input-example.css·샘플 JSON을 같은 폴더에 저장하세요. JSON Schema는 선택 파일입니다.`,props:[[`projects`,`SelectionProject[]`,`id·name·detail·disabled를 가진 서비스 목록입니다. 원격 검색에서도 선택한 항목을 유지하면 라벨이 보존됩니다.`],[`value / onValueChange`,`string[] / 함수`,`호스트가 선택 ID를 제어합니다. 단일 모드는 첫 ID를, 복수 모드는 전체 배열을 사용합니다.`],[`loadProjects`,`(query, signal) => Promise<SelectionProject[]>`,`선택 사항입니다. 검색 API로 signal을 전달하고 useCallback으로 함수를 안정화하세요.`],[`disabled / onNotice`,`boolean / 함수`,`읽기 제한과 선택 안내를 연결합니다. 저장·인증은 호스트 책임입니다.`]],recipes:[`기본 Select로 단일 프로젝트를 선택하고 해제합니다.`,`공통 SearchSelect로 프로젝트·팀 이름을 검색합니다.`,`여러 프로젝트와 개별 태그 삭제·전체 해제를 제공합니다.`,`초기 빈 검색 결과에서 검색어를 지우고 다시 선택합니다.`],integration:`SelectionView에 projects·value·onValueChange를 연결하세요. 원격 검색은 loadProjects를 사용하며 대기·오류·재시도·이전 요청 취소를 공통 SearchSelect가 처리합니다. 저장 실패가 가능한 확정 동작은 별도 호스트 폼에서 처리하고 선택 초안은 유지하세요.`,source:`src/components/examples/SelectionExample.tsx`},dates:{components:[`calendar`,`popover`,`button`,`form-feedback`],docs:[`calendar`,`date-picker`],summary:`미리보기와 복사 코드는 DateView 원본을 공유합니다. DateExample.tsx·공통 화면 틀 InputExampleFrame.tsx·전용 input-example.css·샘플 JSON을 같은 폴더에 저장하세요. JSON Schema는 선택 파일입니다.`,props:[[`referenceDate`,`YYYY-MM-DD`,`서비스 시간대의 기준일을 전달합니다. 기본 예제는 JSON의 고정 날짜를 사용합니다.`],[`value / onValueChange`,`DateSelection / 함수`,`{from,to} 날짜 문자열 또는 null을 제어합니다. 단일 모드의 to는 null입니다. 미완성 기간도 전달합니다.`],[`disabled`,`boolean`,`달력·빠른 기간·초기화를 비활성화합니다.`],[`onNotice`,`함수`,`빠른 기간 선택 안내를 호스트 알림에 연결합니다.`]],recipes:[`공통 Calendar로 단일 날짜를 선택·해제합니다.`,`기간의 양 끝과 미완성 상태·같은 날을 지원합니다.`,`기준일 이전과 주말은 선택할 수 없습니다.`,`최근 7/30/90일은 양 끝을 포함하여 계산합니다.`],integration:`DateView에 value·onValueChange·referenceDate를 연결하세요. 날짜 전용 값은 YYYY-MM-DD 그대로 저장하며 UTC 변환으로 날짜를 이동시키지 마세요. 기준일은 호스트의 서비스 시간대로 계산합니다. 계정·기준일을 바꿀 때 새 key를 사용하면 열린 달과 검색 UI도 초기화됩니다. 서버 저장·예약 충돌 검증은 호스트가 담당합니다.`,source:`src/components/examples/DateExample.tsx`},panels:{components:[`sheet`,`drawer`,`button`,`input`,`checkbox`],docs:[`sheet`,`drawer`,`dialog`],summary:`Sheet는 측면 패널, Drawer는 모바일 하단 패널입니다. 편집값은 저장 전까지 원본에 반영하지 않습니다.`,props:[...X,[`side`,`left | right | top | bottom`,`Sheet 위치를 정합니다. 긴 내용에는 스크롤 영역을 준비하세요.`]],recipes:[`상세 패널은 제목·설명과 닫기 버튼을 제공합니다.`,`편집 시트는 저장과 취소를 구분합니다.`,`필터 시트는 적용한 조건과 초안을 분리합니다.`,`하단 Drawer는 목표 조정·취소·포커스 복원을 제공합니다.`],integration:`실제 저장 API가 실패하면 패널을 유지하세요. 저장하지 않은 편집을 보호하려면 호스트의 이탈 확인을 연결합니다.`,source:`src/components/demos/PanelDemo.tsx`},help:{components:[`tooltip`,`popover`,`button`,`switch`,`avatar`],docs:[`tooltip`,`popover`,`hover-card`],summary:`짧은 보조 설명은 Tooltip, 클릭해서 읽거나 편집하는 내용은 Popover로 제공합니다. 현재 팀원 카드는 터치로도 여는 Popover입니다.`,props:[[`TooltipProvider delayDuration`,`number · ms`,`마우스 대기 시간을 정합니다. 키보드 포커스에서도 설명을 제공합니다.`],...X],recipes:[`아이콘 자체에 aria-label을 지정하고 Tooltip에만 이름을 의존하지 않습니다.`,`지표 설명은 클릭해 읽을 수 있는 Popover로 제공합니다.`,`설정은 적용 전 값을 별도로 보관합니다.`,`멤버 카드는 클릭으로 열어 키보드·터치 사용을 지원합니다.`],integration:`Tooltip 안에 입력·링크처럼 조작할 요소를 넣지 마세요. 필수 정보는 본문에도 제공합니다.`,source:`src/components/demos/HelpDemo.tsx`},accordion:{components:[`accordion`,`button`,`input`,`switch`],docs:[`accordion`,`collapsible`],summary:`하나만 여는 single과 여러 개 여는 multiple을 구분하고 상태 자료형을 맞춥니다.`,props:[[`type`,`single | multiple`,`single은 string, multiple은 string[] 상태를 받습니다.`],[`collapsible / defaultValue`,`boolean / string 또는 string[]`,`single에서 다시 닫기와 초기 펼침을 정합니다.`],[`value / onValueChange`,`string 또는 string[] / 함수`,`제어 상태에서는 defaultValue 대신 사용합니다.`]],recipes:[`단일 펼침은 한 번에 하나를 열고 다시 눌러 닫습니다.`,`다중 펼침은 서로 독립적으로 여닫습니다.`,`기본 펼침은 초기 value 또는 defaultValue에 지정합니다.`,`설정 그룹은 닫아도 부모 상태의 입력을 유지합니다.`],integration:`오류가 접힌 영역에 있으면 해당 항목을 열고 오류 입력으로 포커스를 옮기세요.`,source:`src/components/demos/AccordionDemo.tsx`},uploads:{components:[`input`,`button`],docs:[`input`],summary:`파일 입력·드래그 처리는 자체 로컬 예제입니다. 서버 전송이나 업로드 서비스를 제공하는 shadcn 컴포넌트로 오해하지 않도록 구분합니다.`,props:[[`type / accept / multiple`,`file / 확장자 / boolean`,`파일 선택창의 조건입니다. 서버 검증을 대신하지 않습니다.`],[`files / errors / busy`,`상태`,`허용 개수·형식·크기를 검증하고 읽는 동안 중복 처리를 막습니다.`],[`preview / cleanup`,`Object URL 또는 FileReader`,`이미지 미리보기의 메모리를 해제하고 이름으로 파일을 식별합니다.`]],recipes:[`단일 파일은 최대 1개를 보관합니다.`,`복수 파일은 최대 5개를 관리합니다.`,`이미지는 로컬에서만 미리봅니다.`,`용량·형식 오류를 안내하고 올바른 파일로 다시 선택할 수 있습니다.`],integration:`실제 업로드에서는 서버의 파일 검증·권한·전송 취소·진행률을 연결하세요. 복사 예제는 파일 이름 목록을 표시하는 최소 구성입니다.`,source:`src/components/demos/UploadDemo.tsx`},layouts:{components:[`sidebar`,`sheet`,`button`,`input`,`card`],docs:[`sidebar`,`navigation-menu`,`resizable`],summary:`6가지 레이아웃은 자체 구성 예제입니다. 설치형 사이드바를 사용하면 공식 Sidebar 기반 메뉴·폭·접기를 확장할 수 있습니다.`,props:[[`navigation / groups`,`메뉴 / 그룹 배열`,`현재 메뉴와 실제 URL 처리는 호스트가 관리합니다.`],[`side / variant / collapsible`,`위치 / 모양 / 접기`,`자세한 속성과 전체 예제는 설치형 사이드바 사용 방법에 있습니다.`],[`children / actions / footer`,`ReactNode`,`본문과 상단·하단 영역을 교체합니다.`]],recipes:[`왼쪽 사이드바형은 메뉴와 본문을 분리합니다.`,`상단 메뉴형은 가로 메뉴를 작은 화면에서 줄바꿈합니다.`,`아이콘 레일과 하위 메뉴형은 레이블·현재 메뉴를 유지합니다.`,`목록과 상세형은 선택 행과 상세 상태를 연결합니다.`,`중앙 집중형은 본문 폭과 필수 행동에 집중합니다.`,`좌우 분할형은 모바일에서 세로로 바꿉니다.`],integration:`레이아웃의 형태와 업무 상태를 분리하세요. 드래그로 크기를 바꾸는 기능이 필요하면 공식 Resizable을 별도로 연결합니다.`,source:`src/components/demos/LayoutDemo.tsx`},workflows:{components:[`table`,`dialog`,`sheet`,`tabs`,`input`,`button`,`checkbox`,`select`,`switch`,`card`],docs:[`data-table`,`dialog`,`sheet`,`tabs`],summary:`프로젝트·고객·팀 화면은 여러 기본 요소를 합성한 자체 업무 흐름입니다. 설치형 목록은 호스트 데이터와 콜백을 받습니다.`,props:[[`items / onSave / onDelete`,`배열 / 비동기 콜백`,`요청 성공 후 부모 데이터만 갱신합니다. 실패하면 throw하세요.`],[`readOnly / loading / error / onRetry`,`상태 / 콜백`,`권한·대기·실패·다시 시도를 구분합니다.`],[`onDirtyChange`,`함수`,`수정 중인 입력이 있을 때 호스트의 페이지 이동 확인에 연결합니다.`]],recipes:[`프로젝트는 검색·선택·상세·편집·저장 실패·일괄 작업을 제공합니다.`,`고객은 목록과 상세 정보·상태를 연결합니다.`,`팀 설정은 탭 간 입력을 유지하고 저장·취소를 제공합니다.`,`기간·담당자·상태·라디오·체크박스 조건을 편집하고 조회를 눌러 결과에 적용합니다. 고정 헤더·다열 결과·내보내기를 설치형 블록으로 사용할 수 있습니다.`],integration:`라이브러리 데모는 브라우저 저장, 실제 로컬 워크스페이스는 서버 DB, 설치형 블록은 호스트 데이터로 각각 동작합니다.`,source:`src/components/demos/WorkbenchDemo.tsx`}};function Q(e,t){return e===`dashboards`?`overview-dashboard`:e===`tables`&&t>=3||e===`workflows`&&t===3?`data-query-workbench`:void 0}function $(e,t){return e===`workflows`&&t<3?p(t).components:e===`layouts`?h(t).components:e===`uploads`?_(t).components:e===`accordion`?y(t).components:e===`help`?D(t).components:e===`panels`?A(t).components:e===`billing`?N(t).components:e===`feedback`?R(t).components:e===`navigation`?V(t).components:e===`tables`&&t<3?U(t).components:Z[e].components}function sn(e,t,n){let r=Q(e,t);return`npx `+i+` add `+(r??$(e,t).join(` `))}export{_,an as a,K as c,V as d,R as f,y as g,D as h,Z as i,Mt as l,A as m,$ as n,$t as o,N as p,Q as r,q as s,sn as t,U as u,h as v,p as y};