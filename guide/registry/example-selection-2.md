# NFunction — 선택 입력 · 다중 선택

ID: example-selection-2

Select & Combobox 필요한 항목을 찾고, 고르고, 모으는 방법. select combobox 선택 검색 다중 멀티 담당자 프로젝트

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-selection-2
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-selection-2.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### MultiProjectSelectExample.tsx

설치 위치: @components/nfunction/example-selection-2/MultiProjectSelectExample.tsx

```
"use client"

/** 선택 입력 · 다중 선택
 * MultiProjectSelectExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { useState } from "react"
import { SelectionView } from "./selection-shared"
import sampleData from "./selection-demo.samples.json"

export default function MultiProjectSelectExample({onNotice}:{onNotice?:(message:string)=>void} = {}) {
  const [value,setValue] = useState<string[]>([])
  return (
    <SelectionView
      variant={2}
      projects={sampleData.projects}
      value={value}
      onValueChange={setValue}
      onNotice={onNotice}
    />
  )
}
export * from "./selection-shared"

```

### selection-shared.tsx

설치 위치: @components/nfunction/example-selection-2/selection-shared.tsx

```
"use client"

/** 공통 구현 파일입니다. 선택한 화면의 첫 TSX와 같은 폴더에 두세요.
 * 화면에 표시되는 공통 틀·CSS·JSON도 함께 저장합니다.
 * 아래의 공개 View와 타입은 서비스 연결에 재사용할 수 있습니다.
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
        `${projects.find((project) => project.id === ids[0])?.name ?? ids[0]} 프로젝트를 선택했습니다.`,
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
                aria-label={`${names[index]} 선택 해제`}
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


```

### InputExampleFrame.tsx

설치 위치: @components/nfunction/example-selection-2/InputExampleFrame.tsx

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

설치 위치: @components/nfunction/example-selection-2/input-example.css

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

### selection-demo.samples.json

설치 위치: @components/nfunction/example-selection-2/selection-demo.samples.json

```
{
  "projects": [
    {
      "id": "website",
      "name": "웹사이트 리뉴얼",
      "detail": "디자인 팀"
    },
    {
      "id": "dashboard",
      "name": "고객 대시보드",
      "detail": "제품 팀"
    },
    {
      "id": "mobile",
      "name": "모바일 앱",
      "detail": "개발 팀"
    },
    {
      "id": "brand",
      "name": "브랜드 가이드",
      "detail": "디자인 팀"
    },
    {
      "id": "research",
      "name": "사용자 리서치",
      "detail": "제품 팀"
    }
  ]
}

```

### selection-demo.schema.json

설치 위치: @components/nfunction/example-selection-2/selection-demo.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "selection-demo preview samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "projects"
  ],
  "properties": {
    "projects": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "detail"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "detail": {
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
```

## 설치 파일

- @components/nfunction/example-selection-2/MultiProjectSelectExample.tsx
- @components/nfunction/example-selection-2/selection-shared.tsx
- @components/nfunction/example-selection-2/InputExampleFrame.tsx
- @components/nfunction/example-selection-2/input-example.css
- @components/nfunction/example-selection-2/selection-demo.samples.json
- @components/nfunction/example-selection-2/selection-demo.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-selection-2.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-selection-2-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-selection-2-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-selection-2-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
