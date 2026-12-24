# NFunction — 요금·결제 · 요금제 비교

ID: example-billing-0

Billing 플랜부터 사용량까지 투명하게 보여주기. billing pricing subscription payment plan invoice 요금제 구독 청구 카드

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-billing-0
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-billing-0.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### PlanComparisonExample.tsx

설치 위치: @components/nfunction/example-billing-0/PlanComparisonExample.tsx

```
"use client"

/** 요금·결제 · 요금제 비교
 * PlanComparisonExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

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
import sampleData from "./plan-comparison.samples.json"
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

```

### billing-shared.tsx

설치 위치: @components/nfunction/example-billing-0/billing-shared.tsx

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

설치 위치: @components/nfunction/example-billing-0/BillingExampleFrame.tsx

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

설치 위치: @components/nfunction/example-billing-0/billing-example.css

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

### plan-comparison.samples.json

설치 위치: @components/nfunction/example-billing-0/plan-comparison.samples.json

```
{
  "plans": [
    {
      "id": "free",
      "name": "Free",
      "monthlyPrice": 0,
      "annualMonthlyPrice": 0,
      "currency": "KRW",
      "features": [
        "개인 프로젝트 3개",
        "멤버 1명",
        "기본 기능"
      ]
    },
    {
      "id": "pro",
      "name": "Pro",
      "monthlyPrice": 29000,
      "annualMonthlyPrice": 23200,
      "currency": "KRW",
      "features": [
        "프로젝트 100개",
        "멤버 10명",
        "고급 분석"
      ],
      "recommended": true
    },
    {
      "id": "business",
      "name": "Business",
      "monthlyPrice": 79000,
      "annualMonthlyPrice": 63200,
      "currency": "KRW",
      "features": [
        "프로젝트 무제한",
        "멤버 30명",
        "팀 관리와 권한"
      ]
    }
  ]
}

```

### plan-comparison.schema.json

설치 위치: @components/nfunction/example-billing-0/plan-comparison.schema.json

```
{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "plans"
  ],
  "properties": {
    "plans": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "monthlyPrice",
          "annualMonthlyPrice",
          "currency",
          "features"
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
          "monthlyPrice": {
            "type": "number",
            "minimum": 0
          },
          "annualMonthlyPrice": {
            "type": "number",
            "minimum": 0
          },
          "currency": {
            "type": "string",
            "minLength": 1
          },
          "features": {
            "type": "array",
            "items": {
              "type": "string",
              "minLength": 1
            }
          },
          "recommended": {
            "type": "boolean"
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "plan-comparison"
}

```

## Props 및 사용 계약

```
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

- @components/nfunction/example-billing-0/PlanComparisonExample.tsx
- @components/nfunction/example-billing-0/billing-shared.tsx
- @components/nfunction/example-billing-0/BillingExampleFrame.tsx
- @components/nfunction/example-billing-0/billing-example.css
- @components/nfunction/example-billing-0/plan-comparison.samples.json
- @components/nfunction/example-billing-0/plan-comparison.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-billing-0.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-billing-0-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-billing-0-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-billing-0-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
