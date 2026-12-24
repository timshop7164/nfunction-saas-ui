# NFunction — 파일 업로드 · 여러 파일

ID: example-uploads-1

File Upload 자료를 더하는 순간에도 명확한 피드백. upload attachment file image 파일 업로드 첨부 이미지 드래그 삭제 용량 형식

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add example-uploads-1
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/example-uploads-1.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### MultipleFileUploadExample.tsx

설치 위치: @components/nfunction/example-uploads-1/MultipleFileUploadExample.tsx

```
"use client"

/** 파일 업로드 · 여러 파일
 * MultipleFileUploadExample.tsx는 선택한 예제 하나의 진입 파일입니다.
 * 공통 구현·공통 화면 틀·CSS·JSON이 표시되면 함께 저장하세요.
 */

import { UploadView, type UploadProps } from "./upload-shared"
import sampleData from "./multiple-file-upload.samples.json"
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

```

### upload-shared.tsx

설치 위치: @components/nfunction/example-uploads-1/upload-shared.tsx

```
"use client"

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

```

### UploadExampleFrame.tsx

설치 위치: @components/nfunction/example-uploads-1/UploadExampleFrame.tsx

```
"use client"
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

```

### upload-example.css

설치 위치: @components/nfunction/example-uploads-1/upload-example.css

```
.sul-upload-example {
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

```

### multiple-file-upload.samples.json

설치 위치: @components/nfunction/example-uploads-1/multiple-file-upload.samples.json

```
{
  "description": "여러 파일을 선택하거나 끌어다 놓으세요. 최대 5개까지 추가할 수 있어요."
}

```

### multiple-file-upload.schema.json

설치 위치: @components/nfunction/example-uploads-1/multiple-file-upload.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "multiple-file-upload",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "description"
  ],
  "properties": {
    "description": {
      "type": "string",
      "minLength": 1
    }
  }
}

```

## Props 및 사용 계약

```
export type UploadRequestContext = { signal: AbortSignal }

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
```

## 설치 파일

- @components/nfunction/example-uploads-1/MultipleFileUploadExample.tsx
- @components/nfunction/example-uploads-1/upload-shared.tsx
- @components/nfunction/example-uploads-1/UploadExampleFrame.tsx
- @components/nfunction/example-uploads-1/upload-example.css
- @components/nfunction/example-uploads-1/multiple-file-upload.samples.json
- @components/nfunction/example-uploads-1/multiple-file-upload.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/example-uploads-1.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-example-uploads-1-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-uploads-1-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-example-uploads-1-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
