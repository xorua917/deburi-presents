# DEBURI PRESENTS

**김태겸의 크리스마스 포트폴리오 · Christmas Edition 2026**

한쪽 귀에 산타 모자를 쓴 데부리가 김태겸을 소개합니다. 철도·모빌리티에 대한 관심, 코디세이 팀 프로젝트에서 맡은 일, 캐릭터 팬 활동을 한 페이지에 담았습니다.

**[포트폴리오 열기 ↗](https://xorua917.github.io/deburi-presents/)**

![밝은 테마의 데스크톱 첫 화면. 왼쪽에 김태겸의 이름과 소개 링크가 있고, 오른쪽 눈밭에서 산타 모자를 쓴 데부리가 인사한다.](docs/screenshots/desktop-light.png)

[실행 방법](#실행-방법) · [주요 기능](#주요-기능) · [보너스 미션](#보너스-미션-수행-결과) · [검증 기록](docs/verification.md) · [코드 해설](docs/learning-guide.md)

## 실행 방법

1. VS Code에서 `index.html`이 있는 폴더를 엽니다.
2. 확장 탭에서 **Live Server**(`ritwickdey.LiveServer`)를 설치합니다. 이 저장소의 권장 확장에도 등록되어 있습니다.
3. `index.html`을 열고 **Go Live**를 누릅니다. 기본 주소는 [localhost:5500](http://localhost:5500)입니다.

HTML, CSS, JavaScript로 만든 정적 사이트입니다. 서체와 장면 이미지는 저장소에서 제공하고 프로젝트 목록은 방문 시 GitHub 공개 API로 조회합니다.

## 주요 기능

| 화면 | 해볼 수 있는 일 |
| --- | --- |
| 첫 화면과 탐색 | 두 버튼으로 자기소개와 프로젝트에 이동합니다. 모바일 메뉴는 항목을 고르거나 Esc를 누르면 닫힙니다. |
| 소개와 기술 | 전공, 취미, 다음 목표를 읽고 AI·창작·엔지니어링에 쓰는 도구를 확인합니다. |
| 프로젝트 | V2X 팀 프로젝트의 기획·일정 관리 역할을 읽고, 최근 수정한 공개 저장소 최대 6개를 언어별로 살펴봅니다. 요청 제한이나 연결 오류가 생기면 직접 다시 시도할 수 있습니다. |
| 데부리띵 | 후드 디테일과 팬 활동 이야기를 보고 두 인스타그램 계정으로 이동합니다. |
| 크리스마스 편지 | 이름·이메일·메시지를 입력하면 각 필드 옆에서 오류를 고칠 수 있습니다. 입력 검증 데모이며 편지 내용은 저장하거나 발송하지 않습니다. |

**스크롤과 테마.** 60px부터 헤더 배경이 바뀌고 300px부터 맨 위로 버튼이 나타납니다. 콘텐츠의 20%가 보이면 한 번 등장합니다(`IntersectionObserver`의 `threshold: 0.2`). 달 버튼으로 크리스마스이브 테마를 고르면 새로고침 후에도 유지됩니다. 동작 줄이기를 설정한 방문자에게는 완성된 인사말이 바로 보입니다.

## 보너스 미션 수행 결과

| 과제 | 결과 | 확인 방법 |
| --- | --- | --- |
| R-027 · 프로젝트 언어 필터 | VERIFIED | 언어 버튼을 눌러 카드 수와 목록을 비교합니다. [프로젝트 목록 검증](docs/verification.md#상태별-검증) |
| R-028 · 타이핑 효과 | VERIFIED | 첫 화면 말풍선의 두 번째 줄이 완성됩니다. [모션 검증](docs/verification.md#상태별-검증) |
| R-029 · 실제 이메일 전송 | 미적용 | 제작 범위는 입력 검증 데모입니다. 제출 버튼은 필수값과 이메일을 검사합니다. [폼 검증](docs/verification.md#상태별-검증) |
| R-030 · 시스템 테마 감지 | VERIFIED | 테마를 고른 적이 없는 브라우저는 기기의 색상 설정을 따릅니다. [테마 검증](docs/verification.md#상태별-검증) |

## 검증 화면

| 데스크톱 | 모바일 |
| --- | --- |
| [라이트 · 1440 × 900](docs/screenshots/desktop-light.png) | [라이트 · 390 × 844](docs/screenshots/mobile-light.png) |
| [다크 · 1440 × 900](docs/screenshots/desktop-dark.png) | [다크 · 390 × 844](docs/screenshots/mobile-dark.png) |

**아트 디렉션.** 최신 산타 모자 시안을 바탕으로 이미지 편집을 거쳐 글자 없는 장면을 제작했습니다. 이름, 메뉴, 말풍선, 버튼은 선택하고 조작할 수 있는 HTML입니다. 모바일에서는 캐릭터와 안테나가 들어오는 별도 크롭을 씁니다. 다크 테마는 같은 장면의 좌측 조명과 페이지 색을 CSS로 바꿉니다. 팬 활동 섹션의 후드 사진은 승인된 원본 시안에서 직접 자른 이미지입니다.

## 프로젝트 구조

| 경로 | 역할 |
| --- | --- |
| [index.html](index.html) | 본문과 탐색, 편지 폼, 이미지 대체 텍스트 |
| [css/style.css](css/style.css) | 두 테마, 768px·1024px 레이아웃, 모션 |
| [js/main.js](js/main.js) | 메뉴, 테마, GitHub API, 유효성 검사 |
| [images](images) · [fonts](fonts) | WebP 장면, SVG 도식·심벌, 로컬 서체와 라이선스 |
| [검증 기록](docs/verification.md) · [학습 가이드](docs/learning-guide.md) | 공식 요구사항별 실행 결과와 코드에서 따라가는 여섯 가지 학습 목표 |

## 배포

제출할 프로젝트는 [GitHub 저장소](https://github.com/xorua917/deburi-presents)의 `main` 브랜치입니다. GitHub Pages는 이 브랜치의 루트에서 사이트를 게시합니다. [배포 사이트](https://xorua917.github.io/deburi-presents/) · [배포 후 확인한 항목](docs/verification.md#공개-배포-검증)
