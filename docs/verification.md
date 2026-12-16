# 실행 검증 기록

김태겸의 자기소개 페이지를 Windows의 Chrome 159에서 열어 확인했습니다. 브라우저의 색상 모드와 화면 폭을 바꿨고, 로컬 서버는 VS Code Live Server 5.7.10에 포함된 서버를 사용했습니다. API 장애 재현에는 테스트 브라우저에서만 응답을 대체했습니다.

## 공식 요구사항 추적표

| ID | 요구사항 | 판정 | 구현 위치 | 확인한 동작 |
| --- | --- | --- | --- | --- |
| R-001 | 기본 파일과 외부 CSS·지연 스크립트 | PASS | [HTML](../index.html) head | 하위 경로에서도 CSS·JS·폰트 로드 |
| R-002 | VS Code + Live Server | PASS | [확장 추천](../.vscode/extensions.json), [설정](../.vscode/settings.json) | 설치된 확장의 서버에서 첫 요청 HTTP 200 |
| R-003 | 시맨틱 구조와 필수 영역 | PASS | HTML의 header, nav, main, section, footer | Hero·About·Skills·Projects·Contact와 소셜 푸터 확인 |
| R-004 | 앵커·alt·레이블 | PASS | HTML의 nav, picture, form | 모든 내부 앵커에 대상이 있고 이미지가 디코딩됨. 폼의 세 레이블은 각 입력과 연결 |
| R-005 | CSS 변수와 두 테마 | PASS | [CSS](../css/style.css)의 :root, data-theme | 같은 콘텐츠에서 배경·글자·컨트롤 색 전환 |
| R-006 | Flexbox 탐색과 Grid 카드 | PASS | .header-inner, .repo-grid | 가로 메뉴와 줄 수가 달라지는 카드 배치 |
| R-007 | 768·1024px 반응형 | PASS | 두 미디어 쿼리, picture/source | 9개 화면 폭에서 문서 가로 넘침 0px |
| R-008 | hover·전환·그림자 | PASS | .repo-card, .hero-links, .icon-button | 카드의 hover/focus 강조, 버튼 반응, 모션 축소 규칙 |
| R-009 | defer·const/let·외부 이벤트 | PASS | HTML head, [JS](../js/main.js) | 초기화 후 메뉴·폼 조작, 콘솔 미처리 예외 0건 |
| R-010 | DOM 조작과 이벤트 | PASS | setupNavigation, setupForm | click·scroll·input·submit에 따른 화면 변화 |
| R-011 | 햄버거 메뉴 | PASS | setMenu | 열림/닫힘, Esc, 링크 선택, aria-expanded |
| R-012 | 부드러운 앵커 이동 | PASS | html, .section, Hero 링크 | About과 Projects 도착 시 스티키 헤더 아래에 섹션 시작 |
| R-013 | 300px 스크롤 탑 | PASS | setupNavigation → updateScroll | 299px에서 숨김, 300px에서 표시, 클릭 후 0px |
| R-014 | 60px 헤더 변화 | PASS | updateScroll, .is-scrolled | 59px와 60px에서 클래스 전환 |
| R-015 | 테마와 localStorage | PASS | renderTheme, savedTheme | 직접 고른 다크 모드가 새로고침 뒤에도 유지 |
| R-016 | IntersectionObserver | PASS | setupMotion | 20% 진입 시 is-visible 부여 |
| R-017 | 폼 검증 | PASS | fieldError, setupForm | 공백·잘못된 이메일·정상 입력·수정 확인 |
| R-018 | ES6와 배열 메서드 | PASS | renderProjects, repoCard | 구조분해·map으로 카드 생성, forEach로 버튼 상태 변경 |
| R-019 | 실제 GitHub 목록 | PASS | loadProjects, normalizeRepo | xorua917의 공개 API 응답과 실제 저장소 카드 확인 |
| R-020 | 비동기 UI 네 상태 | PASS | loadProjects, renderProjects | 로딩·성공·오류·빈 목록, 오류 후 재시도 |
| R-021 | 이벤트 → 상태 → 화면 | PASS | state.theme, state.projects, state.form | 테마·프로젝트·편지를 각각 조작해 반영 확인 |
| R-022 | 요청 제한 | PASS | loadProjects의 403/429 분기 | 403과 429가 같은 제한 안내를 표시. 다시 시도를 한 번 누르면 요청 한 번 |
| R-023 | 순수 HTML·CSS·JS와 Chrome | PASS | HTML, CSS, JS | 외부 런타임 라이브러리 없이 Chrome에서 실행 |
| R-024 | 여섯 학습 목표 | PASS | [학습 가이드](learning-guide.md) | 각 목표를 실제 함수·선택자와 화면 실험에 연결 |
| R-025 | 실행 설명과 캡처 | PASS | [README](../README.md), [캡처](screenshots) | 실제 브라우저에서 데스크톱·모바일 두 테마 촬영 |
| R-026 | GitHub와 Pages | PASS | `main` 루트 | 공개 주소 HTTP 200, 실제 저장소 6개, 모바일·데스크톱 동작 확인. [실행 결과](#공개-배포-검증) |

## 공개 배포 검증

아래 표는 2026년 12월 17일(한국 시간) 첫 공개 검증에서 GitHub에 로그인하지 않은 Chrome 159로 관찰한 결과입니다. [포트폴리오](https://xorua917.github.io/deburi-presents/) · [당시 페이지 게시 기록](https://github.com/xorua917/deburi-presents/actions/runs/49862952513)

| 확인한 대상 | 공개 주소에서 관찰한 결과 |
| --- | --- |
| 첫 화면과 파일 | 루트 주소가 HTTP 200으로 응답했습니다. HTML·CSS·JS·이미지·서체·스크린샷 등 17개 공개 파일의 바이트가 Git에 기록된 파일과 일치했습니다. |
| 모바일·데스크톱 | 390×844와 1440×900에서 해당 화면용 데부리 이미지가 로드됐고 가로 넘침은 0px였습니다. 메뉴·Esc·섹션 이동·맨 위로 버튼을 조작했습니다. |
| 프로젝트·테마·폼 | 공개 저장소 6개를 읽어 카드를 표시했습니다. 다크 모드는 새로고침 후 유지됐고, 데모 폼은 빈 값·이메일 오류·정상 입력을 구분했습니다. |

## 상태별 검증

| 실험 | 관찰 |
| --- | --- |
| 실제 공개 API | 인증 없이 최근 수정한 저장소를 최대 6개 조회합니다. 기록 당시 응답에는 `codyssey-gitscribe`와 `codyssey-member-memo-board`가 포함됐습니다. 목록은 방문 시점에 따라 달라집니다. |
| 필터·문자 처리 | 고정 응답 3개에서 **Python → 전체**를 누르자 카드 수가 **3 → 1 → 3**으로 바뀌었습니다. 매번 건수 문구와 눌린 버튼이 일치했고 API 요청은 처음 한 번이었습니다. 설명·언어가 비면 대체 문구가, 꺾쇠가 든 설명은 일반 문자로 표시됐습니다. |
| 랜드마크 | Chrome이 머리말, ‘주요 섹션’ 탐색, 본문, 바닥글을 구별했습니다. 편지 폼은 본문에, 두 소셜 링크와 저작권·비공식 안내는 바닥글에 있었습니다. |
| 테마·인사말 | 시스템 다크 설정, 시스템 설정 변경, 직접 선택, 새로고침 복원, 브라우저 저장소 차단을 시험했습니다. 타이핑이 끝난 문구는 동작 줄이기 상태의 정적 인사말과 같습니다. |
| 편지 | 빈 폼은 세 필드에 오류가 나타나고 첫 필드가 포커스를 받았습니다. 공백과 이메일 형식을 교정하면 확인 문구가 뜹니다. 이후 수정하면 확인 문구가 사라지고, 전체 흐름에서 POST는 0건이었습니다. |
| 키보드·JavaScript 끄기 | Esc는 모바일 메뉴를 닫고 버튼에 포커스를 돌려줍니다. JavaScript를 끄면 앵커 메뉴가 보이고, 검증이 필요한 폼은 비활성화됩니다. |

### GitHub API 상태별 문구

로컬 Chrome에서 같은 페이지에 아래 응답을 차례로 제공했습니다. 오류 후 **다시 시도**를 한 번 눌렀을 때 요청이 한 번 늘었고, 성공 응답으로 새로 생긴 언어 버튼도 동작했습니다.

| 조건 | 방문자에게 보인 문구 | 다음 동작 |
| --- | --- | --- |
| 응답 대기 | 프로젝트를 불러오는 중입니다. | 응답이 올 때까지 대기 |
| 정상 응답, 저장소 3개 | 전체 · 저장소 3개 | 언어 버튼으로 카드 필터링 |
| 정상 응답, 빈 배열 | 표시할 프로젝트가 없습니다. | 빈 목록 표시 |
| 연결 실패 또는 HTTP 500 | 프로젝트를 불러올 수 없습니다. 연결을 확인한 뒤 다시 시도해 주세요. | 연결 복구 후 다시 시도 |
| HTTP 403 또는 429 | GitHub API 요청이 제한되었습니다. 잠시 후 다시 시도해 주세요. | 시간을 두고 다시 시도 |

## 화면과 자산

검사한 화면 크기는 320×720, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1280×800, 1440×900, 1920×1080입니다. 가장 좁은 화면에서 이름 끝이 닿는 문제를 발견해 제목 최소 글자 크기를 60px로 조정했습니다. 왼쪽 말풍선과 캐릭터의 모자·안테나 위치, 링크 이동 후 헤더 간격을 다시 확인했습니다. [데스크톱 라이트](screenshots/desktop-light.png) · [데스크톱 다크](screenshots/desktop-dark.png) · [모바일 라이트](screenshots/mobile-light.png) · [모바일 다크](screenshots/mobile-dark.png)

반응형 경계 검증에서는 기존 9개 화면에 767px와 1023px를 추가했습니다. Chrome이 실제로 선택한 이미지(`currentSrc`), 메뉴 버튼 표시 여부, 기술 목록 각 행의 계산된 레이아웃을 확인했습니다.

| 폭 | 첫 장면 | 탐색 | 기술 이름과 설명 |
| --- | --- | --- | --- |
| 767px | 모바일 WebP | 햄버거 메뉴 | 위아래로 배치 |
| 768px · 1023px | 데스크톱 WebP | 가로 메뉴 | 위아래로 배치 |
| 1024px | 데스크톱 WebP | 가로 메뉴 | 두 열로 배치 |

| 파일 | 출처와 용도 |
| --- | --- |
| [holiday-stage.webp](../images/holiday-stage.webp) · 142,216바이트 | 제공받은 산타 모자 시안을 바탕으로 편집한 1672×941 장면. 화면 글자와 버튼은 HTML이 담당합니다. |
| [holiday-mobile.webp](../images/holiday-mobile.webp) · 93,656바이트 | 같은 장면을 960×819로 크롭했습니다. 768px 미만에서 사용합니다. |
| [deburi-portrait.webp](../images/deburi-portrait.webp) · 34,836바이트 | 장면에서 얼굴을 크롭한 프로필 사진입니다. |
| [hoodie-detail.webp](../images/hoodie-detail.webp) · 31,970바이트 | 사용자가 지정한 4K 원본에서 후드와 로고 부분을 직접 잘랐습니다. |
| [v2x.svg](../images/v2x.svg) · [deburi-mark.svg](../images/deburi-mark.svg) | 프로젝트 설명용 통신 개념도와 헤더·파비콘 심벌입니다. |
| [서체와 라이선스](../fonts) | Archivo Black과 Space Grotesk의 라틴 서체를 로컬에서 제공합니다. 한글은 방문 기기의 시스템 서체를 사용합니다. |

## 선택 기능과 범위

언어 필터, 말풍선 타이핑, 시스템 테마 감지를 실행해 확인했습니다. 실제 이메일 전송은 데모 폼 범위에서 제외했습니다. 환영 화면은 이미지 편집으로 만든 장면이라 원본과 장식 배치·포즈에 차이가 있습니다. 크리스마스이브 테마는 같은 그림 위에 CSS 조명을 적용합니다. 별도 팬 포스터는 공개할 파일을 지정받으면 추가할 수 있습니다.
