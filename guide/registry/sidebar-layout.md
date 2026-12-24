# NFunction — 사이드바 레이아웃

ID: sidebar-layout

메뉴·헤더·모바일 내비게이션을 갖춘 기본 뼈대입니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add sidebar-layout
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/sidebar-layout.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/sidebar-layout/Example.tsx

```
"use client"

import sampleData from "./sidebar-layout.samples.json"

import { useState } from 'react'
import { Folder, Users, Settings2 } from 'lucide-react'
import { SaasSidebarLayout } from '@/components/saas-ui-lab/sidebar-layout'

const icons = { Folder, Users, Settings2 }
const navigation = sampleData.navigation.map(item => {
  const Icon = icons[item.icon as keyof typeof icons]
  return {id:item.id,label:item.label,icon:<Icon/>,badge:item.badge || undefined,href:undefined}
})
const groups = [
  {...sampleData.groups.work,items:navigation.slice(0,2)},
  {...sampleData.groups.workspace,items:navigation.slice(2)},
]

export default function SidebarExample() {
  const [activeId, setActiveId] = useState('projects')
  const [open, setOpen] = useState(true)
  const titles: Record<string, string> = Object.fromEntries(sampleData.navigation.map(item=>[item.id,item.label]))
  return (
    <SaasSidebarLayout
      brand={sampleData.brand}
      workspaceName={sampleData.workspaceName}
      navigation={navigation}
      activeId={activeId}
      onNavigate={setActiveId}
      side="left"
      variant="sidebar"
      collapsible="none"
      width={232}
      mobileWidth={300}
      iconWidth={64}
      open={open}
      onOpenChange={setOpen}
    >
      <section>
        <h1>{titles[activeId] ?? '워크스페이스'}</h1>
        <p>이 영역을 서비스의 실제 화면으로 교체하세요.</p>
      </section>
    </SaasSidebarLayout>
  )
}

```

### sidebar-layout.samples.json

설치 위치: @components/nfunction/sidebar-layout/sidebar-layout.samples.json

```
{
  "brand": "우리 서비스",
  "workspaceName": "디자인 팀",
  "navigation": [
    {
      "id": "projects",
      "label": "프로젝트",
      "icon": "Folder",
      "badge": 12
    },
    {
      "id": "customers",
      "label": "고객",
      "icon": "Users",
      "badge": 0
    },
    {
      "id": "settings",
      "label": "설정",
      "icon": "Settings2",
      "badge": 0
    }
  ],
  "groups": {
    "work": {
      "id": "work",
      "label": "업무"
    },
    "workspace": {
      "id": "workspace",
      "label": "워크스페이스"
    },
    "manage": {
      "id": "manage",
      "label": "업무 관리"
    }
  }
}

```

### sidebar-layout.schema.json

설치 위치: @components/nfunction/sidebar-layout/sidebar-layout.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Sidebar sample navigation",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "brand",
    "workspaceName",
    "navigation",
    "groups"
  ],
  "properties": {
    "brand": {
      "type": "string"
    },
    "workspaceName": {
      "type": "string"
    },
    "navigation": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "icon",
          "badge"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "icon": {
            "type": "string"
          },
          "badge": {
            "type": "integer"
          }
        }
      }
    },
    "groups": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "work",
        "workspace",
        "manage"
      ],
      "properties": {
        "work": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "id",
            "label"
          ],
          "properties": {
            "id": {
              "type": "string"
            },
            "label": {
              "type": "string"
            }
          }
        },
        "workspace": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "id",
            "label"
          ],
          "properties": {
            "id": {
              "type": "string"
            },
            "label": {
              "type": "string"
            }
          }
        },
        "manage": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "id",
            "label"
          ],
          "properties": {
            "id": {
              "type": "string"
            },
            "label": {
              "type": "string"
            }
          }
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```
export type SaasNavigationItem = { id: string; label: string; icon?: ReactNode; badge?: string | number; href?: string; disabled?: boolean; items?: readonly SaasNavigationItem[] }

export type SaasNavigationGroup = { id: string; label?: string; items: readonly SaasNavigationItem[] }

export type SaasLinkProps = { href?: string; children: ReactNode; onClick: (event: MouseEvent<HTMLAnchorElement>) => void; 'aria-current'?: 'page'; 'aria-disabled'?: boolean; tabIndex?: number }

export type SaasSidebarLayoutProps = {
  brand?: string
  brandLogo?: ReactNode
  workspaceName: string
  navigation?: readonly SaasNavigationItem[]
  groups?: readonly SaasNavigationGroup[]
  activeId: string
  onNavigate: (id: string) => void | boolean
  children: ReactNode
  actions?: ReactNode
  footer?: ReactNode
  sidebarHeader?: ReactNode
  headerContent?: ReactNode
  side?: 'left' | 'right'
  variant?: 'sidebar' | 'floating' | 'inset'
  collapsible?: 'offcanvas' | 'icon' | 'none'
  width?: number
  mobileWidth?: number
  iconWidth?: number
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  renderLink?: (item: SaasNavigationItem, props: SaasLinkProps) => ReactElement
  className?: string
  contentClassName?: string
  style?: CSSProperties
}
```

## 설치 파일

- @components/saas-ui-lab/sidebar-layout.tsx
- @components/saas-ui-lab/sidebar-layout.css
- @components/nfunction/sidebar-layout/Example.tsx
- @components/nfunction/sidebar-layout/sidebar-layout.samples.json
- @components/nfunction/sidebar-layout/sidebar-layout.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/sidebar-layout.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-sidebar-layout-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-sidebar-layout-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-sidebar-layout-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
