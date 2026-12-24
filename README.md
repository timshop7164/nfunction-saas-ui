# NFunction 공개 UI Registry

이 저장소는 GitHub Pages에 Registry JSON, 원본 묶음과 사용 안내를 게시합니다. 갤러리는 SaaS UI 프로젝트에서 로컬로 실행합니다.

Registry 항목을 추가하거나 수정하면 공개 npm 원본 시험판을 게시한 뒤 `.github/workflows/registry.yml`의 원본 버전과 무결성 값을 갱신합니다. `publish-registry.mjs`에서 고정한 설치 도구는 해당 원본 묶음을 적용할 수 있어야 합니다. 설치 도구 버전을 바꿀 때는 같은 파일의 무결성 값도 함께 갱신합니다.

GitHub Actions는 생성된 Registry 목록 전체를 기준으로 각 묶음의 원본 설치, 수정 파일 미리보기, 확인 코드 적용, 변경 범위와 백업을 임시 프로젝트에서 검증합니다. 실패한 항목이 있으면 이름과 실패 이유를 로그에 남기고 GitHub Pages 게시 단계가 실행되지 않습니다. 검증에는 AI, npm 로그인, 앱 의존성 설치가 필요하지 않습니다.
