# NFunction — 요금·결제 · 청구 내역

ID: example-billing-3

Billing 플랜부터 사용량까지 투명하게 보여주기. billing pricing subscription payment plan invoice 요금제 구독 청구 카드

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-billing-3
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-billing-3.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### InvoiceHistoryExample.tsx

설치 위치: @components/nfunction/example-billing-3/InvoiceHistoryExample.tsx

```
"use client"

/** 요금·결제 · 청구 내역
 * InvoiceHistoryExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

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
import sampleData from "./invoice-history.samples.json"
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
    "예제 청구서 (실제 영수증 아님)\n" +
    invoice.id +
    "\n일자: " +
    invoice.date +
    "\n내용: " +
    invoice.description +
    "\n금액: " +
    formatBillingAmount(invoice.amount, invoice.currency) +
    "\n상태: " +
    labels[invoice.status] +
    "\n이 파일은 UI 예제에서 생성한 샘플입니다.\n"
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
        new Blob(["\ufeff" + sampleInvoiceText(invoice)], {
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

```

### billing-shared.tsx

설치 위치: @components/nfunction/example-billing-3/billing-shared.tsx

```
"use client"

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
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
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

```

### BillingExampleFrame.tsx

설치 위치: @components/nfunction/example-billing-3/BillingExampleFrame.tsx

```
"use client"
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

```

### billing-example.css

설치 위치: @components/nfunction/example-billing-3/billing-example.css

```
.sul-billing-example {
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

```

### invoice-history.samples.json

설치 위치: @components/nfunction/example-billing-3/invoice-history.samples.json

```
{
  "invoices": [
    {
      "id": "INV-0104",
      "date": "2026-10-01",
      "description": "Pro 월간 구독",
      "amount": 29000,
      "currency": "KRW",
      "status": "paid"
    },
    {
      "id": "INV-0103",
      "date": "2026-09-01",
      "description": "Pro 월간 구독",
      "amount": 29000,
      "currency": "KRW",
      "status": "paid"
    },
    {
      "id": "INV-0102",
      "date": "2026-08-01",
      "description": "Pro 월간 구독",
      "amount": 29000,
      "currency": "KRW",
      "status": "pending"
    },
    {
      "id": "INV-0101",
      "date": "2026-07-01",
      "description": "Pro 월간 구독",
      "amount": 29000,
      "currency": "KRW",
      "status": "paid"
    }
  ]
}

```

### invoice-history.schema.json

설치 위치: @components/nfunction/example-billing-3/invoice-history.schema.json

```
{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "invoices"
  ],
  "properties": {
    "invoices": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "date",
          "description",
          "amount",
          "currency",
          "status"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "date": {
            "type": "string",
            "minLength": 1,
            "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
          },
          "description": {
            "type": "string",
            "minLength": 1
          },
          "amount": {
            "type": "number"
          },
          "currency": {
            "type": "string",
            "minLength": 1
          },
          "status": {
            "enum": [
              "paid",
              "pending",
              "void"
            ]
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "invoice-history"
}

```

## Props 및 사용 계약

```
export type BillingInvoice = {
  id: string
  date: string
  description: string
  amount: number
  currency: string
  status: "paid" | "pending" | "void"
}

export type InvoiceFilter = keyof typeof labels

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

export type BillingRequestContext = { signal: AbortSignal }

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
```

## 설치 파일

- @components/nfunction/example-billing-3/InvoiceHistoryExample.tsx
- @components/nfunction/example-billing-3/billing-shared.tsx
- @components/nfunction/example-billing-3/BillingExampleFrame.tsx
- @components/nfunction/example-billing-3/billing-example.css
- @components/nfunction/example-billing-3/invoice-history.samples.json
- @components/nfunction/example-billing-3/invoice-history.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-billing-3.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-billing-3-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-billing-3-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-billing-3-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
