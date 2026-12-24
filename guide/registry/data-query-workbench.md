# NFunction — 상세 조회·결과 테이블

ID: data-query-workbench

기간·라디오·체크박스·셀렉트 조건과 고정 헤더·12열 결과 표를 제공합니다.

## 설치

React·TypeScript·Tailwind v4 프로젝트에서 NFunction 전용 도구로 설치하세요. 먼저 npx nfunction-saas-ui-mcp@0.1.0-beta.3 init 으로 nfunction-ui.json을 만들고 경로·별칭을 기존 프로젝트에 맞추세요. add 명령에 --dry-run을 붙이면 변경 파일만 확인합니다. 사용자 수정 파일은 보호하며 --overwrite를 명시할 때만 백업 후 교체합니다. update 명령은 선택한 패키지 버전을 재적용합니다. 유료 API 호출은 없습니다.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 add data-query-workbench
```

Registry: https://timshop7164.github.io/nfunction-saas-ui/r/data-query-workbench.json

TSX·CSS·지원 파일을 함께 설치합니다. @components·@ui·@lib·@hooks는 nfunction-ui.json의 경로·별칭입니다. src/theme.css를 호스트의 전역 CSS에서 import하여 공통 디자인 토큰을 적용하세요. 기존 테마와 충돌하면 차이를 확인하고 병합하세요.

## 사용 예제

아래 첫 TSX를 페이지에서 import해 렌더링하거나 기존 페이지에 연결하세요. 공개 기본 설정이며 라우터·데이터·API는 호스트에서 연결합니다.

### Example.tsx

설치 위치: @components/nfunction/data-query-workbench/Example.tsx

```
"use client"

import sampleData from "./data-query-workbench.samples.json"

import { useState } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { SaasDataQueryWorkbench, type SaasQueryRecord } from '@/components/saas-ui-lab/data-query-workbench'

const rows:SaasQueryRecord[]=structuredClone(sampleData.rows) as SaasQueryRecord[]

export default function Example() {
  const [items] = useState(rows)
  const [fail,setFail] = useState(false)
  return <div className="grid gap-4"><label className="flex items-center gap-2"><Checkbox checked={fail} onCheckedChange={checked => setFail(checked === true)}/>조회 실패 예제</label><SaasDataQueryWorkbench
    title={"상세 조회·결과 테이블"}
    items={items}
    currentOwner="김지우"
    layout="stacked"
    showFilters={true}
    stickyHeader
    tableHeight={420}
    pageSize={5}
    
    onSearch={async query=>{
      // Await your API here, using query as the request criteria.
      // Then replace items with the received records. The supplied records
      // are filtered/sorted/paged on the client; server paging needs an adapter.
      if(fail){setFail(false);throw Error('조회 실패 예제입니다. 기존 결과와 입력을 유지합니다.')}
      await Promise.resolve()
      console.info('Applied query',query)
    }}
    // Optional onExport(rows,query) connects a server export.
    // Otherwise the block downloads a UTF-8/BOM CSV of visible columns.
    // Connect onDirtyChange to your router's departure guard.
  /></div>
}

```

### data-query-workbench.samples.json

설치 위치: @components/nfunction/data-query-workbench/data-query-workbench.samples.json

```
{
  "rows": [
    {
      "id": "1",
      "code": "PRJ-0001",
      "name": "고객 대시보드 1",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "high",
      "amount": 110000,
      "createdAt": "2026-10-01",
      "dueDate": "2026-11-01",
      "channel": "웹",
      "archived": true
    },
    {
      "id": "2",
      "code": "PRJ-0002",
      "name": "브랜드 리뉴얼 2",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 220000,
      "createdAt": "2026-10-02",
      "dueDate": "2026-11-02",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "3",
      "code": "PRJ-0003",
      "name": "모바일 온보딩 3",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 330000,
      "createdAt": "2026-10-03",
      "dueDate": "2026-11-03",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "4",
      "code": "PRJ-0004",
      "name": "고객 대시보드 4",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 440000,
      "createdAt": "2026-10-04",
      "dueDate": "2026-11-04",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "5",
      "code": "PRJ-0005",
      "name": "브랜드 리뉴얼 5",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "high",
      "amount": 550000,
      "createdAt": "2026-10-05",
      "dueDate": "2026-11-05",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "6",
      "code": "PRJ-0006",
      "name": "모바일 온보딩 6",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 660000,
      "createdAt": "2026-10-06",
      "dueDate": "2026-11-06",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "7",
      "code": "PRJ-0007",
      "name": "고객 대시보드 7",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 770000,
      "createdAt": "2026-10-07",
      "dueDate": "2026-11-07",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "8",
      "code": "PRJ-0008",
      "name": "브랜드 리뉴얼 8",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 880000,
      "createdAt": "2026-10-08",
      "dueDate": "2026-11-08",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "9",
      "code": "PRJ-0009",
      "name": "모바일 온보딩 9",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "high",
      "amount": 990000,
      "createdAt": "2026-10-09",
      "dueDate": "2026-11-09",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "10",
      "code": "PRJ-0010",
      "name": "고객 대시보드 10",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 1100000,
      "createdAt": "2026-10-10",
      "dueDate": "2026-11-10",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "11",
      "code": "PRJ-0011",
      "name": "브랜드 리뉴얼 11",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 1210000,
      "createdAt": "2026-10-11",
      "dueDate": "2026-11-11",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "12",
      "code": "PRJ-0012",
      "name": "모바일 온보딩 12",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 1320000,
      "createdAt": "2026-10-12",
      "dueDate": "2026-11-12",
      "channel": "직접",
      "archived": true
    },
    {
      "id": "13",
      "code": "PRJ-0013",
      "name": "고객 대시보드 13",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "high",
      "amount": 1430000,
      "createdAt": "2026-10-13",
      "dueDate": "2026-11-13",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "14",
      "code": "PRJ-0014",
      "name": "브랜드 리뉴얼 14",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 1540000,
      "createdAt": "2026-10-14",
      "dueDate": "2026-11-14",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "15",
      "code": "PRJ-0015",
      "name": "모바일 온보딩 15",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 1650000,
      "createdAt": "2026-10-15",
      "dueDate": "2026-11-15",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "16",
      "code": "PRJ-0016",
      "name": "고객 대시보드 16",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 1760000,
      "createdAt": "2026-10-16",
      "dueDate": "2026-11-16",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "17",
      "code": "PRJ-0017",
      "name": "브랜드 리뉴얼 17",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "high",
      "amount": 1870000,
      "createdAt": "2026-10-17",
      "dueDate": "2026-11-17",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "18",
      "code": "PRJ-0018",
      "name": "모바일 온보딩 18",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 1980000,
      "createdAt": "2026-10-18",
      "dueDate": "2026-11-18",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "19",
      "code": "PRJ-0019",
      "name": "고객 대시보드 19",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 2090000,
      "createdAt": "2026-10-19",
      "dueDate": "2026-11-19",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "20",
      "code": "PRJ-0020",
      "name": "브랜드 리뉴얼 20",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 2200000,
      "createdAt": "2026-10-20",
      "dueDate": "2026-11-20",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "21",
      "code": "PRJ-0021",
      "name": "모바일 온보딩 21",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "high",
      "amount": 2310000,
      "createdAt": "2026-10-21",
      "dueDate": "2026-11-21",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "22",
      "code": "PRJ-0022",
      "name": "고객 대시보드 22",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 2420000,
      "createdAt": "2026-10-22",
      "dueDate": "2026-11-22",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "23",
      "code": "PRJ-0023",
      "name": "브랜드 리뉴얼 23",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 2530000,
      "createdAt": "2026-10-23",
      "dueDate": "2026-11-23",
      "channel": "파트너",
      "archived": true
    },
    {
      "id": "24",
      "code": "PRJ-0024",
      "name": "모바일 온보딩 24",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 2640000,
      "createdAt": "2026-10-24",
      "dueDate": "2026-11-24",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "25",
      "code": "PRJ-0025",
      "name": "고객 대시보드 25",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "high",
      "amount": 2750000,
      "createdAt": "2026-10-25",
      "dueDate": "2026-11-25",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "26",
      "code": "PRJ-0026",
      "name": "브랜드 리뉴얼 26",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 2860000,
      "createdAt": "2026-10-26",
      "dueDate": "2026-11-01",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "27",
      "code": "PRJ-0027",
      "name": "모바일 온보딩 27",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 2970000,
      "createdAt": "2026-10-01",
      "dueDate": "2026-11-02",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "28",
      "code": "PRJ-0028",
      "name": "고객 대시보드 28",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 3080000,
      "createdAt": "2026-10-02",
      "dueDate": "2026-11-03",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "29",
      "code": "PRJ-0029",
      "name": "브랜드 리뉴얼 29",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "high",
      "amount": 3190000,
      "createdAt": "2026-10-03",
      "dueDate": "2026-11-04",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "30",
      "code": "PRJ-0030",
      "name": "모바일 온보딩 30",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 3300000,
      "createdAt": "2026-10-04",
      "dueDate": "2026-11-05",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "31",
      "code": "PRJ-0031",
      "name": "고객 대시보드 31",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 3410000,
      "createdAt": "2026-10-05",
      "dueDate": "2026-11-06",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "32",
      "code": "PRJ-0032",
      "name": "브랜드 리뉴얼 32",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 3520000,
      "createdAt": "2026-10-06",
      "dueDate": "2026-11-07",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "33",
      "code": "PRJ-0033",
      "name": "모바일 온보딩 33",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "high",
      "amount": 3630000,
      "createdAt": "2026-10-07",
      "dueDate": "2026-11-08",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "34",
      "code": "PRJ-0034",
      "name": "고객 대시보드 34",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 3740000,
      "createdAt": "2026-10-08",
      "dueDate": "2026-11-09",
      "channel": "웹",
      "archived": true
    },
    {
      "id": "35",
      "code": "PRJ-0035",
      "name": "브랜드 리뉴얼 35",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 3850000,
      "createdAt": "2026-10-09",
      "dueDate": "2026-11-10",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "36",
      "code": "PRJ-0036",
      "name": "모바일 온보딩 36",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 3960000,
      "createdAt": "2026-10-10",
      "dueDate": "2026-11-11",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "37",
      "code": "PRJ-0037",
      "name": "고객 대시보드 37",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "high",
      "amount": 4070000,
      "createdAt": "2026-10-11",
      "dueDate": "2026-11-12",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "38",
      "code": "PRJ-0038",
      "name": "브랜드 리뉴얼 38",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 4180000,
      "createdAt": "2026-10-12",
      "dueDate": "2026-11-13",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "39",
      "code": "PRJ-0039",
      "name": "모바일 온보딩 39",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 4290000,
      "createdAt": "2026-10-13",
      "dueDate": "2026-11-14",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "40",
      "code": "PRJ-0040",
      "name": "고객 대시보드 40",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 4400000,
      "createdAt": "2026-10-14",
      "dueDate": "2026-11-15",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "41",
      "code": "PRJ-0041",
      "name": "브랜드 리뉴얼 41",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "high",
      "amount": 4510000,
      "createdAt": "2026-10-15",
      "dueDate": "2026-11-16",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "42",
      "code": "PRJ-0042",
      "name": "모바일 온보딩 42",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 4620000,
      "createdAt": "2026-10-16",
      "dueDate": "2026-11-17",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "43",
      "code": "PRJ-0043",
      "name": "고객 대시보드 43",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 4730000,
      "createdAt": "2026-10-17",
      "dueDate": "2026-11-18",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "44",
      "code": "PRJ-0044",
      "name": "브랜드 리뉴얼 44",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 4840000,
      "createdAt": "2026-10-18",
      "dueDate": "2026-11-19",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "45",
      "code": "PRJ-0045",
      "name": "모바일 온보딩 45",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "high",
      "amount": 4950000,
      "createdAt": "2026-10-19",
      "dueDate": "2026-11-20",
      "channel": "직접",
      "archived": true
    },
    {
      "id": "46",
      "code": "PRJ-0046",
      "name": "고객 대시보드 46",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 5060000,
      "createdAt": "2026-10-20",
      "dueDate": "2026-11-21",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "47",
      "code": "PRJ-0047",
      "name": "브랜드 리뉴얼 47",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 5170000,
      "createdAt": "2026-10-21",
      "dueDate": "2026-11-22",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "48",
      "code": "PRJ-0048",
      "name": "모바일 온보딩 48",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 5280000,
      "createdAt": "2026-10-22",
      "dueDate": "2026-11-23",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "49",
      "code": "PRJ-0049",
      "name": "고객 대시보드 49",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "high",
      "amount": 5390000,
      "createdAt": "2026-10-23",
      "dueDate": "2026-11-24",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "50",
      "code": "PRJ-0050",
      "name": "브랜드 리뉴얼 50",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 5500000,
      "createdAt": "2026-10-24",
      "dueDate": "2026-11-25",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "51",
      "code": "PRJ-0051",
      "name": "모바일 온보딩 51",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 5610000,
      "createdAt": "2026-10-25",
      "dueDate": "2026-11-01",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "52",
      "code": "PRJ-0052",
      "name": "고객 대시보드 52",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 5720000,
      "createdAt": "2026-10-26",
      "dueDate": "2026-11-02",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "53",
      "code": "PRJ-0053",
      "name": "브랜드 리뉴얼 53",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "high",
      "amount": 5830000,
      "createdAt": "2026-10-01",
      "dueDate": "2026-11-03",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "54",
      "code": "PRJ-0054",
      "name": "모바일 온보딩 54",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 5940000,
      "createdAt": "2026-10-02",
      "dueDate": "2026-11-04",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "55",
      "code": "PRJ-0055",
      "name": "고객 대시보드 55",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 6050000,
      "createdAt": "2026-10-03",
      "dueDate": "2026-11-05",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "56",
      "code": "PRJ-0056",
      "name": "브랜드 리뉴얼 56",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 6160000,
      "createdAt": "2026-10-04",
      "dueDate": "2026-11-06",
      "channel": "파트너",
      "archived": true
    },
    {
      "id": "57",
      "code": "PRJ-0057",
      "name": "모바일 온보딩 57",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "high",
      "amount": 6270000,
      "createdAt": "2026-10-05",
      "dueDate": "2026-11-07",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "58",
      "code": "PRJ-0058",
      "name": "고객 대시보드 58",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 6380000,
      "createdAt": "2026-10-06",
      "dueDate": "2026-11-08",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "59",
      "code": "PRJ-0059",
      "name": "브랜드 리뉴얼 59",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 6490000,
      "createdAt": "2026-10-07",
      "dueDate": "2026-11-09",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "60",
      "code": "PRJ-0060",
      "name": "모바일 온보딩 60",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 6600000,
      "createdAt": "2026-10-08",
      "dueDate": "2026-11-10",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "61",
      "code": "PRJ-0061",
      "name": "고객 대시보드 61",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "high",
      "amount": 6710000,
      "createdAt": "2026-10-09",
      "dueDate": "2026-11-11",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "62",
      "code": "PRJ-0062",
      "name": "브랜드 리뉴얼 62",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 6820000,
      "createdAt": "2026-10-10",
      "dueDate": "2026-11-12",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "63",
      "code": "PRJ-0063",
      "name": "모바일 온보딩 63",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 6930000,
      "createdAt": "2026-10-11",
      "dueDate": "2026-11-13",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "64",
      "code": "PRJ-0064",
      "name": "고객 대시보드 64",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 7040000,
      "createdAt": "2026-10-12",
      "dueDate": "2026-11-14",
      "channel": "웹",
      "archived": false
    }
  ]
}

```

### data-query-workbench.schema.json

설치 위치: @components/nfunction/data-query-workbench/data-query-workbench.schema.json

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "data-query-workbench sample data",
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
          "code",
          "name",
          "customer",
          "owner",
          "department",
          "status",
          "priority",
          "amount",
          "createdAt",
          "dueDate",
          "channel",
          "archived"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "code": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "customer": {
            "type": "string"
          },
          "owner": {
            "type": "string"
          },
          "department": {
            "type": "string"
          },
          "status": {
            "type": "string"
          },
          "priority": {
            "type": "string"
          },
          "amount": {
            "type": "integer"
          },
          "createdAt": {
            "type": "string"
          },
          "dueDate": {
            "type": "string"
          },
          "channel": {
            "type": "string"
          },
          "archived": {
            "type": "boolean"
          }
        }
      }
    }
  }
}

```

## Props 및 사용 계약

```
export type SaasQueryRecord = {
  id: string; code: string; name: string; customer: string; owner: string; department: string
  status: string; priority: 'high' | 'normal'; amount: number; createdAt: string; dueDate: string; channel: string; archived: boolean
}

export type SaasDataQuery = {
  search: string; from: string; to: string; dateField: 'createdAt' | 'dueDate'
  range: 'all' | '7d' | '30d' | '90d' | 'custom'; status: string; owner: string
  scope: 'all' | 'mine'; channels: string[]; highPriorityOnly: boolean; includeArchived: boolean; overdueOnly: boolean
}

export type SaasQueryColumn = Exclude<keyof SaasQueryRecord, 'id' | 'archived'>

export type SaasDataQueryWorkbenchProps = {
  items: readonly SaasQueryRecord[]
  onSearch?: (query: SaasDataQuery) => Promise<void> | void
  onExport?: (rows: readonly SaasQueryRecord[], query: SaasDataQuery) => Promise<void> | void
  onDirtyChange?: (dirty: boolean) => void
  currentOwner?: string
  initialQuery?: Partial<SaasDataQuery>
  initialColumns?: readonly SaasQueryColumn[]
  statuses?: readonly string[]
  owners?: readonly string[]
  channels?: readonly string[]
  layout?: 'stacked' | 'sidebar'
  showFilters?: boolean
  stickyHeader?: boolean
  tableHeight?: number
  pageSize?: number
  loading?: boolean
  error?: string
  onRetry?: () => void
  title?: string
  className?: string
}
```

## 설치 파일

- @components/saas-ui-lab/data-query-workbench.tsx
- @components/saas-ui-lab/data-query-workbench.css
- @components/nfunction/data-query-workbench/Example.tsx
- @components/nfunction/data-query-workbench/data-query-workbench.samples.json
- @components/nfunction/data-query-workbench/data-query-workbench.schema.json

MCP 없이도 위 설치 명령과 예제로 사용할 수 있습니다. 실제 실행하지 않은 검사를 통과했다고 말하지 마세요.

원본 버전: nfunction-saas-ui-mcp@0.1.0-beta.2 (MIT).

## 원본 묶음

https://timshop7164.github.io/nfunction-saas-ui/r/bundles/data-query-workbench.json

TSX·CSS·JSON·테마·공통 UI를 한 파일에서 받습니다. dependencies에 나열된 외부 런타임 패키지는 프로젝트에 준비되어 있어야 합니다.

## ChatGPT 수정 묶음 미리보기·적용

원본 묶음 JSON을 ChatGPT에 첨부하고 원하는 변경을 요청하세요. 원본의 format, name, sourceVersion, entry, includedItems, dependencies, files의 경로와 메타데이터를 유지하고, 요청한 files[].content만 바꾼 전체 JSON을 nfunction-data-query-workbench-modified-bundle.json 파일로 돌려달라고 요청하세요.

받은 JSON을 대상 프로젝트 폴더에 저장한 다음 아래 명령으로 변경 파일을 미리 확인하세요. 파일명이 다르면 실제 파일명으로 바꾸세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-data-query-workbench-modified-bundle.json"
```

확인한 뒤 출력의 review 값으로 REVIEW_CODE를 바꿔 실행하세요.

```
npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "nfunction-data-query-workbench-modified-bundle.json" --confirm REVIEW_CODE
```

기존 수정과 충돌하면 적용이 중단됩니다. 교체하는 파일은 .nfunction-ui/backups/에 백업됩니다. 미리보기 후 파일이나 JSON을 바꿨다면 다시 미리 보세요. 적용에 MCP 연결이나 AI 호출은 필요하지 않습니다. 전용 도구는 현재 Registry 원본 버전 0.1.0-beta.2을 지원합니다.
