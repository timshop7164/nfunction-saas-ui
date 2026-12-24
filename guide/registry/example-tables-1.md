# NFunction — 테이블 · 결제 내역

ID: example-tables-1

Data tables 복잡한 정보도 한눈에 이해할 수 있도록. table data 검색 정렬 필터 CSV

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-tables-1
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-tables-1.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### PaymentHistoryTableExample.tsx

설치 위치: @components/nfunction/example-tables-1/PaymentHistoryTableExample.tsx

```
"use client"

/** 테이블 · 결제 내역
 * PaymentHistoryTableExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

/** 선택한 TSX, client-table-shared.tsx, 공통 화면 틀 TableExampleFrame.tsx,
 * 전용 team-table.css, payment-history.samples.json을 같은 폴더에 저장하세요.
 * 실제 결제·API 조회·저장은 구현하지 않습니다. rows는 사용하는 서비스에서 전달합니다.
 */
import {
  ClientTable,
  type ClientColumn,
  type ClientTableStateProps,
} from "./client-table-shared"
import sampleData from "./payment-history.samples.json"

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
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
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
export default function PaymentHistoryTableExample({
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

```

### client-table-shared.tsx

설치 위치: @components/nfunction/example-tables-1/client-table-shared.tsx

```
"use client"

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
      typeof value === "string" && /^[\s\u0000-\u001f]*[=+@-]/.test(text)
        ? "'" + text
        : text
    return '"' + safe.replaceAll('"', '""') + '"'
  }
  return (
    "\ufeff" +
    [
      columns.map((column) => column.label),
      ...rows.map((row) => columns.map((column) => column.value(row))),
    ]
      .map((row) => row.map(quote).join(","))
      .join("\r\n")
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

```

### TableExampleFrame.tsx

설치 위치: @components/nfunction/example-tables-1/TableExampleFrame.tsx

```
"use client"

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

```

### team-table.css

설치 위치: @components/nfunction/example-tables-1/team-table.css

```
.sul-team-table {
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

```

### payment-history.samples.json

설치 위치: @components/nfunction/example-tables-1/payment-history.samples.json

```
{
  "rows": [
    {
      "id": "INV-0107",
      "invoiceId": "INV-0107",
      "date": "2026-10-21",
      "amount": 89000,
      "status": "완료",
      "currency": "KRW"
    },
    {
      "id": "INV-0106",
      "invoiceId": "INV-0106",
      "date": "2026-10-14",
      "amount": 49000,
      "status": "완료",
      "currency": "KRW"
    },
    {
      "id": "INV-0105",
      "invoiceId": "INV-0105",
      "date": "2026-10-07",
      "amount": 89000,
      "status": "대기",
      "currency": "KRW"
    },
    {
      "id": "INV-0104",
      "invoiceId": "INV-0104",
      "date": "2026-09-30",
      "amount": 29000,
      "status": "완료",
      "currency": "KRW"
    },
    {
      "id": "INV-0103",
      "invoiceId": "INV-0103",
      "date": "2026-09-23",
      "amount": 49000,
      "status": "완료",
      "currency": "KRW"
    },
    {
      "id": "INV-0102",
      "invoiceId": "INV-0102",
      "date": "2026-09-16",
      "amount": 89000,
      "status": "대기",
      "currency": "KRW"
    }
  ]
}

```

### payment-history.schema.json

설치 위치: @components/nfunction/example-tables-1/payment-history.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "tables 1",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "rows"
  ],
  "properties": {
    "rows": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "invoiceId",
          "date",
          "amount",
          "status",
          "currency"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "invoiceId": {
            "type": "string"
          },
          "date": {
            "type": "string",
            "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
          },
          "amount": {
            "type": "number"
          },
          "status": {
            "type": "string"
          },
          "currency": {
            "type": "string",
            "pattern": "^[A-Z]{3}$"
          }
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```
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
```

## 설치 파일

- @components/nfunction/example-tables-1/PaymentHistoryTableExample.tsx
- @components/nfunction/example-tables-1/client-table-shared.tsx
- @components/nfunction/example-tables-1/TableExampleFrame.tsx
- @components/nfunction/example-tables-1/team-table.css
- @components/nfunction/example-tables-1/payment-history.samples.json
- @components/nfunction/example-tables-1/payment-history.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-tables-1.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-tables-1-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-tables-1-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-tables-1-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
