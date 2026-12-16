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
| R-007 | 768·1024px 반응형 | PASS | 두 미디어 쿼리, picture/source | 경계값을 포함해 기능 검사 11폭에서 문서 가로 넘침 0px |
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
| R-026 | GitHub와 Pages | PASS | `main` 루트 | Pages가 HTTP 200으로 열렸고, 실제 저장소 6개와 HTML·정적 파일 34개의 Git 객체 해시를 확인했습니다. [실행 결과](#공개-배포-검증) |

## 공개 배포 검증

제출 주소는 `main` 루트에 연결되어 있습니다. 게시 실행에서 **pages build and deployment**를 열면 대상 커밋과 성공 여부를 확인할 수 있습니다. [공개 사이트](https://xorua917.github.io/deburi-presents/) · [GitHub 게시 기록](https://github.com/xorua917/deburi-presents/actions)

| 공개 주소에서 확인하는 위치 | 재현 방법 |
| --- | --- |
| 대표 프로젝트 | K-BUDDY에서 팀명과 수상일을, BLACK POPCORN에서 로고 보드와 8종 커버를 확인합니다. 각 대표작에는 확대 링크 두 개가 있습니다. [K-BUDDY](https://xorua917.github.io/deburi-presents/#k-buddy) · [BLACK POPCORN](https://xorua917.github.io/deburi-presents/#black-popcorn) |
| 팬 활동 | [데부리띵](https://xorua917.github.io/deburi-presents/#deburithing)에서 정사각형 포스터를 연 뒤 Esc로 원래 위치에 돌아옵니다. |
| 동적 자료 | **GITHUB ARCHIVE**에서 실제 공개 저장소 건수와 링크를 확인합니다. 이 목록은 방문 시점에 따라 바뀝니다. |

2026년 12월 17일 개편 커밋 `2c090ae`의 Pages 배포가 완료됐습니다. 공개 HTML과 CSS·JS·서체·작품·캡처 등 총 34개 파일을 내려받아 Git 객체 해시가 일치하는지 비교했습니다. 실제 Chrome으로 접속했을 때 390×844와 1440×900에서 가로 넘침이 없었고, Archive에 ‘전체 · 저장소 6개’가 표시됐습니다. [해당 Pages 배포 기록](https://github.com/xorua917/deburi-presents/actions/runs/49896567585)

| 모델 시트 직접 접근 확인 | 결과 |
| --- | --- |
| 개편 전 공개 Pages | 기존 이미지 주소 GET → HTTP 200 |
| 개편 후 로컬 Live Server | 같은 경로 GET → HTTP 404. 공개 파일을 이전 이미지의 SHA-256과 대조해 동일 사본 0개를 확인했습니다. |
| 개편 후 공개 Pages | 기존 주소 그대로 요청한 경우와 커밋별 쿼리로 새로 요청한 경우 모두 HTTP 404였습니다. |

공개 확인 범위는 현재 `main`이 제공하는 Pages입니다. 과거 커밋과 제3자 캐시는 별도 범위입니다.

## 상태별 검증

| 실험 | 관찰 |
| --- | --- |
| 실제 공개 API | 인증 없이 최근 수정한 저장소를 최대 6개 조회합니다. 기록 당시 응답에는 `codyssey-gitscribe`와 `codyssey-member-memo-board`가 포함됐습니다. 목록은 방문 시점에 따라 달라집니다. |
| 필터·문자 처리 | 고정 응답 3개에서 **Python → 전체**를 누르자 카드 수가 **3 → 1 → 3**으로 바뀌었습니다. 매번 건수 문구와 눌린 버튼이 일치했고 API 요청은 처음 한 번이었습니다. 설명·언어가 비면 대체 문구가, 꺾쇠가 든 설명은 일반 문자로 표시됐습니다. |
| 랜드마크 | Chrome이 머리말, ‘주요 섹션’ 탐색, 본문, 바닥글을 구별했습니다. 편지 폼은 본문에, 두 인스타그램 계정, GitHub, 저작권·비공식 안내는 바닥글에 있었습니다. |
| 테마·인사말 | 시스템 다크 설정, 시스템 설정 변경, 직접 선택, 새로고침 복원, 브라우저 저장소 차단을 시험했습니다. 타이핑이 끝난 문구는 동작 줄이기 상태의 정적 인사말과 같습니다. |
| 편지 | 빈 폼은 세 필드에 오류가 나타나고 첫 필드가 포커스를 받았습니다. 공백과 이메일 형식을 교정하면 확인 문구가 뜹니다. 이후 수정하면 확인 문구가 사라지고, 전체 흐름에서 POST는 0건이었습니다. |
| 키보드·JavaScript 끄기 | Esc는 모바일 메뉴를 닫고 버튼에 포커스를 돌려줍니다. JavaScript를 끄면 앵커 메뉴가 보이고, 검증이 필요한 폼은 비활성화됩니다. 다섯 확대 링크가 각자의 WebP 이미지를 직접 엽니다. |
| 현재 섹션 | 다섯 메뉴 링크를 차례로 선택하면 도착한 섹션 한 곳에만 밑줄과 `aria-current="location"`이 남았습니다. |
| 이미지 확대 | 320×568에서 상장·역할 도감·설계 보드·커버·팬 포스터를 각각 열었습니다. **실제 크기**에서 상하좌우로 스크롤해 네 가장자리에 도달했고, **화면에 맞추기**로 복귀했습니다. Tab·Shift+Tab은 대화상자 안을 순환하고 닫기 버튼·Esc는 원래 링크로 포커스를 돌려줍니다. |

### GitHub API 상태별 문구

로컬 Chrome에서 같은 페이지에 아래 응답을 차례로 제공했습니다. 오류 후 **다시 시도**를 한 번 눌렀을 때 요청이 한 번 늘었고, 성공 응답으로 새로 생긴 언어 버튼도 동작했습니다.

| 조건 | 방문자에게 보인 문구 | 다음 동작 |
| --- | --- | --- |
| 응답 대기 | 공개 저장소를 불러오는 중입니다. | 응답이 올 때까지 대기 |
| 정상 응답, 저장소 3개 | 전체 · 저장소 3개 | 언어 버튼으로 카드 필터링 |
| 정상 응답, 빈 배열 | 표시할 공개 저장소가 없습니다. | 빈 목록 표시 |
| 연결 실패 또는 HTTP 500 | 공개 저장소를 불러올 수 없습니다. 연결을 확인한 뒤 다시 시도해 주세요. | 연결 복구 후 다시 시도 |
| HTTP 403 또는 429 | GitHub API 요청이 제한되었습니다. 잠시 후 다시 시도해 주세요. | 시간을 두고 다시 시도 |

## 화면과 자산

시각 검수는 **320×568, 390×844, 430×932, 767×900, 768×1024, 1023×900, 1024×768, 1366×768, 1440×900, 1920×1080**에서 두 테마로 각각 렌더링했습니다. 20개 조합에서 가로 넘침 0px, 깨진 본문 이미지 0개, 정상 로드 중 콘솔 오류 0건이었습니다. 모든 조합에서 두 브랜드 이미지의 왼쪽 좌표·너비가 일치했고 계산한 높이가 원본 비율과 맞았습니다. 캡션의 확대 링크 다섯 개는 모두 최소 44×44 CSS 픽셀이었습니다. [화면 전후 비교](design-refinement.md#화면-비교)

별도 기능 검사에서는 375px와 1280px를 포함한 11개 폭에서 첫 이미지의 `currentSrc`, 메뉴 표시, 기술 목록의 계산된 배치를 확인했습니다.

| 폭 | 첫 장면 | 탐색 | 기술 이름과 설명 |
| --- | --- | --- | --- |
| 767px | 모바일 WebP | 햄버거 메뉴 | 위아래로 배치 |
| 768px · 1023px | 데스크톱 WebP | 가로 메뉴 | 위아래로 배치 |
| 1024px | 데스크톱 WebP | 가로 메뉴 | 두 열로 배치 |

| 파일 | 출처와 용도 |
| --- | --- |
| [holiday-stage.webp](../images/holiday-stage.webp) · 142,216바이트 | 제공받은 산타 모자 시안을 바탕으로 편집한 1672×941 장면. 화면 글자와 버튼은 HTML이 담당합니다. |
| [holiday-mobile.webp](../images/holiday-mobile.webp) · 93,656바이트 | 같은 장면을 960×819로 크롭했습니다. 768px 미만에서 사용합니다. |
| [대상 상장 미리보기](../images/projects/k-buddy-grand-prize-preview.webp) · [확대](../images/projects/k-buddy-grand-prize.webp) | 800×600 · 37,916바이트 / 1800×1350 · 167,592바이트. 작은 사본을 표시하고 선택 시 확대본을 엽니다. |
| [역할 도감 미리보기](../images/projects/k-buddy-hackathon-roles-preview.webp) · [확대](../images/projects/k-buddy-hackathon-roles.webp) | 880×622 · 127,774바이트 / 1492×1054 · 268,874바이트. 전체 도감의 여섯 역할을 읽을 수 있습니다. |
| [THE DOUBLE DRIVER 설계 보드](../images/projects/black-popcorn.webp) | 2040×1360 · 106,880바이트 · 3∶2. 가장 넓은 표시 크기는 1056×704입니다. |
| [8종 컬러 커버](../images/projects/black-popcorn-covers.webp) | 1500×750 · 135,484바이트 · 2∶1. 최대 1056×528이며 네 장씩 두 줄입니다. |
| [프로필·팬 활동 자료](../images/fandom) | 딸기 케이크 앞의 데부리는 소개에, 650×650 미리보기와 1254×1254 팬 포스터는 팬 활동에 씁니다. |
| [데부리 심벌](../images/deburi-mark.svg) | 상단 브랜드와 파비콘에 사용합니다. |
| [서체와 라이선스](../fonts) | Archivo Black과 Space Grotesk의 라틴 서체를 로컬에서 제공합니다. 한글은 방문 기기의 시스템 서체를 사용합니다. |

프로젝트 이미지 네 개에는 고유 너비·높이와 `loading="lazy"`를 지정했습니다. BLACK POPCORN은 본문과 확대 링크가 같은 WebP를 가리키므로 별도의 확대용 파일이 필요하지 않습니다. 두 파일은 직전 버전과 Git 객체 해시가 같습니다. 실제 Pages를 새 Chrome 컨텍스트(1440×900)에서 열었을 때 첫 화면에서 두 파일 요청은 각각 0회였습니다. 스크롤해 갤러리를 본 뒤에는 각 1회, 두 그림을 확대하고 닫은 뒤에도 각 1회였습니다.

## 선택 기능과 범위

언어 필터, 말풍선 타이핑, 시스템 테마 감지를 실행해 확인했습니다. 실제 이메일 전송은 데모 폼 범위에서 제외했습니다. 소셜 링크는 공개 프로필로 연결되며, 인스타그램 로그인 뒤의 화면은 검수 범위 밖입니다.

## 접근성과 성능 측정

Chrome에서 단일 `h1`, 이름 있는 탐색 영역, 이미지 대체 텍스트, 폼 레이블과 현재 위치 표시를 확인했습니다. 테마별 본문·보조 글자·강조색·버튼·팬 섹션의 글자와 바탕 여섯 조합에서 명도 대비는 라이트 **5.53∶1 이상**, 다크 **7.53∶1 이상**이었습니다. 자료 사진 안에 작게 인쇄된 글자를 읽지 않아도 팀명, 수상 등급, 대회, 날짜를 HTML에서 확인할 수 있습니다.

로컬 Live Server, Chrome 새 브라우저 컨텍스트, 네트워크·CPU 제한 없음, 동일한 저장소 응답을 사용했습니다. 첫 화면에서 인사말이 완성될 때까지 각 폭을 세 번 열어 측정한 중앙값입니다.

| 화면 | LCP | CLS |
| --- | ---: | ---: |
| 390×844 | 164ms | 0.00020 |
| 1440×900 | 176ms | 0.00045 |

실제 방문자 INP는 수집하지 않았습니다. 키보드 검증은 Chrome으로 수행했고, 모바일 실기기와 화면 읽기 프로그램 음성 출력은 별도 검수 대상입니다.
