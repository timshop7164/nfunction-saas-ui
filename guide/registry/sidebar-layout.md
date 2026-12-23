# NFunction — 사이드바 레이아웃

항목 ID: sidebar-layout

메뉴·헤더·모바일 내비게이션을 갖춘 기본 뼈대입니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.2 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.2 add sidebar-layout
```

원본 Registry: https://timshop7164.github.io/nfunction-saas-ui/r/sidebar-layout.json

전용 TSX·CSS 및 필요한 지원 파일을 함께 설치합니다. 경로의 @components·@ui·@lib·@hooks는 대상 nfunction-ui.json의 경로·별칭을 따릅니다. src/theme.css도 설치됩니다. 사용 중인 전역 CSS에서 이 파일을 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 변경점을 확인해 병합하세요.

## 사용 예제

아래 예제는 공개 기본 설정입니다. 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 실제 데이터·라우터·API는 호스트에서 연결합니다.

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

## 원본 파일

- @components/saas-ui-lab/sidebar-layout.tsx
- @components/saas-ui-lab/sidebar-layout.css
- @components/nfunction/sidebar-layout/Example.tsx
- @components/nfunction/sidebar-layout/sidebar-layout.samples.json
- @components/nfunction/sidebar-layout/sidebar-layout.schema.json

MCP는 선택 사항입니다. MCP가 없어도 위 설치 명령과 예제로 사용할 수 있습니다. 네트워크나 프로젝트 파일 접근이 없으면 적용했다고 주장하지 말고 필요한 작업을 안내하세요.
