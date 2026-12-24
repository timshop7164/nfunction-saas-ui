# NFunction — 요금·결제 · 사용량

ID: example-billing-2

Billing 플랜부터 사용량까지 투명하게 보여주기. billing pricing subscription payment plan invoice 요금제 구독 청구 카드

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-billing-2
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-billing-2.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### UsageMeterExample.tsx

설치 위치: @components/nfunction/example-billing-2/UsageMeterExample.tsx

```
"use client"

/** 요금·결제 · 사용량
 * UsageMeterExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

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
import sampleData from "./usage-meter.samples.json"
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

```

### billing-shared.tsx

설치 위치: @components/nfunction/example-billing-2/billing-shared.tsx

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

설치 위치: @components/nfunction/example-billing-2/BillingExampleFrame.tsx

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

설치 위치: @components/nfunction/example-billing-2/billing-example.css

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

### usage-meter.samples.json

설치 위치: @components/nfunction/example-billing-2/usage-meter.samples.json

```
{
  "meters": [
    {
      "id": "projects",
      "label": "프로젝트",
      "value": 64,
      "limit": 100,
      "unit": "개"
    },
    {
      "id": "storage",
      "label": "저장 공간",
      "value": 8,
      "limit": 10,
      "unit": "GB"
    },
    {
      "id": "members",
      "label": "팀 멤버",
      "value": 6,
      "limit": 10,
      "unit": "명"
    }
  ]
}

```

### usage-meter.schema.json

설치 위치: @components/nfunction/example-billing-2/usage-meter.schema.json

```
{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "meters"
  ],
  "properties": {
    "meters": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "value",
          "limit",
          "unit"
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
          "value": {
            "type": "number",
            "minimum": 0
          },
          "limit": {
            "type": [
              "number",
              "null"
            ],
            "minimum": 0
          },
          "unit": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "usage-meter"
}

```

## Props 및 사용 계약

```
export type UsageMeter = {
  id: string
  label: string
  value: number
  limit: number | null
  unit: string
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

- @components/nfunction/example-billing-2/UsageMeterExample.tsx
- @components/nfunction/example-billing-2/billing-shared.tsx
- @components/nfunction/example-billing-2/BillingExampleFrame.tsx
- @components/nfunction/example-billing-2/billing-example.css
- @components/nfunction/example-billing-2/usage-meter.samples.json
- @components/nfunction/example-billing-2/usage-meter.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-billing-2.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-billing-2-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-billing-2-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-billing-2-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
