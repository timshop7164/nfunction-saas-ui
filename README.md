# NFunction 공개 UI Registry

## 수정 묶음 빠른 시작

[npm 0.1.0-beta.3 시험판 바로가기](https://www.npmjs.com/package/nfunction-saas-ui-mcp/v/0.1.0-beta.3)

Node.js 22.13 이상이 설치된 React·TypeScript·Tailwind v4 프로젝트 폴더에서 실행하세요.

1. **시험판 설치**

   `npm install nfunction-saas-ui-mcp@0.1.0-beta.3`
2. **변경 파일 미리보기**

   [공개 Registry](https://timshop7164.github.io/nfunction-saas-ui/)에서 ‘원본 JSON 다운로드’를 눌러 받은 파일을 ChatGPT에 첨부하고 변경을 요청하세요. 돌려받은 전체 JSON을 프로젝트 폴더에 저장하고 아래 명령에서 실제 파일명을 사용하세요.

   `npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "수정한.json"`
3. **검토한 변경 적용**

   미리보기에서 추가·변경·보존·충돌 파일을 확인하고 출력의 `review` 값으로 `REVIEW_CODE`를 바꿔 실행하세요.

   `npx nfunction-saas-ui-mcp@0.1.0-beta.3 apply-bundle "수정한.json" --confirm REVIEW_CODE`

미리보기는 파일을 변경하지 않습니다. 기존 수정과 충돌하면 적용이 중단됩니다. 적용에는 MCP 연결이 필요하지 않습니다.

이 저장소는 GitHub Pages에 Registry JSON, 원본 묶음과 사용 안내를 게시합니다. 갤러리는 SaaS UI 프로젝트에서 로컬로 실행합니다.

Registry 항목을 추가하거나 수정하면 공개 npm 원본 시험판을 게시한 뒤 `.github/workflows/registry.yml`의 원본 버전과 무결성 값을 갱신합니다. `publish-registry.mjs`에서 고정한 설치 도구는 해당 원본 묶음을 적용할 수 있어야 합니다. 설치 도구 버전을 바꿀 때는 같은 파일의 무결성 값도 함께 갱신합니다.

GitHub Actions는 생성된 Registry 목록 전체를 기준으로 각 묶음의 원본 설치, 수정 파일 미리보기, 확인 코드 적용, 변경 범위와 백업을 임시 프로젝트에서 검증합니다. 실패한 항목이 있으면 이름과 실패 이유를 로그에 남기고 GitHub Pages 게시 단계가 실행되지 않습니다. 검증에는 AI, npm 로그인, 앱 의존성 설치가 필요하지 않습니다.

SaaS UI 원본 프로젝트에서 npm 패키지를 준비하면 `src/site-brand.css`의 HEX·RGB 색상으로 버전별 검사 파일이 자동 생성됩니다. Registry에 사용할 npm 원본 버전을 고정한 후, 원본 프로젝트에서 `node scripts/prepare-registry-brand-policy.mjs <Registry 체크아웃 경로>`를 실행하면 그 버전의 `registry-brand-policy.json`을 생성합니다. 검사 값은 색상 지문으로만 저장되며, 갤러리와 스타일시트는 배포 대상에 포함되지 않습니다.

GitHub Actions는 검사 파일과 npm 원본의 버전이 일치할 때만 계속합니다. npm과 Registry 양쪽 테마가 일치해도 사이트 전용 색상을 발견하면 배포를 중단합니다. 공통 중립색인 흰색은 허용합니다.

배포 후보에서 버튼과 사이드바 원본의 직접 다운로드도 확인합니다. 두 항목을 신규·기존 shadcn 프로젝트에 NFunction CLI와 표준 shadcn CLI로 각각 설치합니다. 네 조합에서 TypeScript 검사, 빌드, 브라우저 동작, 라이트·다크 테마 토큰과 기존 파일 보존을 확인한 뒤 게시합니다.
