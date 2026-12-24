# NFunction — 날짜·기간 · 빠른 기간

ID: example-dates-3

Calendar & Date Picker 하루의 일정부터 긴 흐름까지 분명하게. calendar date picker range 달력 날짜 기간 일정 예약 마감일

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-dates-3
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-dates-3.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### QuickDateRangeExample.tsx

설치 위치: @components/nfunction/example-dates-3/QuickDateRangeExample.tsx

```
"use client"

/** 날짜·기간 · 빠른 기간
 * QuickDateRangeExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { useState } from "react"
import { DateView, type DateSelection } from "./date-shared"
import sampleData from "./date-demo.samples.json"

export default function QuickDateRangeExample({onNotice}:{onNotice?:(message:string)=>void} = {}) {
  const [value,setValue] = useState<DateSelection>({from:null,to:null})
  return (
    <DateView
      variant={3}
      referenceDate={sampleData.referenceDate}
      value={value}
      onValueChange={setValue}
      onNotice={onNotice}
    />
  )
}
export * from "./date-shared"

```

### date-shared.tsx

설치 위치: @components/nfunction/example-dates-3/date-shared.tsx

```
"use client"

/** 공통 구현 파일입니다. 선택한 화면의 첫 TSX와 같은 폴더에 두세요.
 * 화면에 표시되는 공통 틀·CSS·JSON도 함께 저장합니다.
 * 아래의 공개 View와 타입은 서비스 연결에 재사용할 수 있습니다.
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
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined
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
    `${format(date, "yyyy년 M월 d일 EEEE", { locale: ko })}${modifiers.today ? ", 기준일" : ""}${modifiers.selected ? ", 선택됨" : ""}`,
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
      ? `${dateText(selectedFrom)} → ${selectedTo ? dateText(selectedTo) : "종료일 선택"}`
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
    onNotice?.(`기준일까지 최근 ${days}일을 선택했습니다.`)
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


```

### InputExampleFrame.tsx

설치 위치: @components/nfunction/example-dates-3/InputExampleFrame.tsx

```
"use client"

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

```

### input-example.css

설치 위치: @components/nfunction/example-dates-3/input-example.css

```
/* 필수 동봉 스타일: InputExampleFrame.tsx가 import합니다.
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

```

### date-demo.samples.json

설치 위치: @components/nfunction/example-dates-3/date-demo.samples.json

```
{
  "referenceDate": "2026-10-23"
}

```

### date-demo.schema.json

설치 위치: @components/nfunction/example-dates-3/date-demo.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "calendar sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "referenceDate"
  ],
  "properties": {
    "referenceDate": {
      "type": "string"
    }
  }
}

```

## Props 및 사용 계약

```
export type DateSelection = { from: string | null; to: string | null }

export type DateViewProps = {
  variant: number
  referenceDate: string
  value: DateSelection
  onValueChange: (value: DateSelection) => void
  onNotice?: (message: string) => void
  disabled?: boolean
}
```

## 설치 파일

- @components/nfunction/example-dates-3/QuickDateRangeExample.tsx
- @components/nfunction/example-dates-3/date-shared.tsx
- @components/nfunction/example-dates-3/InputExampleFrame.tsx
- @components/nfunction/example-dates-3/input-example.css
- @components/nfunction/example-dates-3/date-demo.samples.json
- @components/nfunction/example-dates-3/date-demo.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-dates-3.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-dates-3-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-dates-3-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-dates-3-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
