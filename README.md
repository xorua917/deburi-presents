# DEVURI PRESENTS

**김태겸의 크리스마스 포트폴리오 · Christmas Edition 2026**

[동료평가 가이드](docs/peer-review-guide.md) · [실행 방법](#실행-방법) · [주요 기능](#주요-기능) · [보너스 미션](#보너스-미션-수행-결과) · [화면 설계의 이유](#화면-설계의-이유) · [학습 가이드](docs/learning-guide.md) · [검증 기록](docs/verification.md) · [프로젝트 구조](#프로젝트-구조)

한쪽 귀에 산타 모자를 쓴 데부리가 김태겸을 소개합니다. 첫 번째 대표작 **K-BUDDY**는 외국인 관광객의 한국 여행을 돕기 위해 6인 팀이 기획한 AI 여행 친구입니다. 두 번째 대표작 **BLACK POPCORN**은 스튜디오 모니터의 두 드라이버를 알파벳 B에 담은 음악 커뮤니티 브랜드 디자인입니다.

**[포트폴리오 열기](https://xorua917.github.io/deburi-presents/)** · [K-BUDDY 수상 기록](https://xorua917.github.io/deburi-presents/#k-buddy) · [BLACK POPCORN 설계 보드와 커버 8종](https://xorua917.github.io/deburi-presents/#black-popcorn)

![밝은 테마의 데스크톱 첫 화면. 왼쪽에 김태겸의 이름과 소개 링크가 있고, 오른쪽 눈밭에서 산타 모자를 쓴 데부리가 인사한다.](docs/screenshots/desktop-light.png)

## 실행 방법

1. VS Code에서 `index.html`이 있는 폴더를 엽니다.
2. 확장 탭에서 **Live Server**(`ritwickdey.LiveServer`)를 설치합니다. 이 저장소의 권장 확장에도 등록되어 있습니다.
3. `index.html`을 열고 **Go Live**를 누릅니다. 기본 주소는 [localhost:5500](http://localhost:5500)입니다.

HTML, CSS, JavaScript로 만든 정적 사이트입니다. 서체와 장면 이미지는 저장소에서 제공하고 프로젝트 목록은 방문 시 GitHub 공개 API로 조회합니다.

[GitHub Archive 바로가기](https://xorua917.github.io/deburi-presents/#archive)에서 언어 필터를 바꿔 보세요. [동료평가 가이드](docs/peer-review-guide.md)에서 화면별 확인 방법과 해당 코드를 찾을 수 있습니다.

## 주요 기능

| 화면 | 해볼 수 있는 일 |
| --- | --- |
| 첫 화면과 탐색 | 두 버튼으로 자기소개와 프로젝트에 이동합니다. 현재 읽는 섹션에 밑줄이 생깁니다. 모바일 메뉴는 항목 선택이나 Esc로 닫습니다. |
| 소개와 기술 | 전공, 취미, 다음 목표를 읽고 AI·디자인·엔지니어링·웹 개발에 쓰는 도구를 확인합니다. |
| K-BUDDY | 2026년 10월 31일 멘사코리아 청소년 AI 해커톤에서 팀 대상을 받았습니다. 상장과 사전 협업용 역할 도감을 확대해 읽을 수 있습니다. |
| BLACK POPCORN | 흑백 로고 설계 보드와 8종 컬러 커버를 같은 너비에서 비교합니다. 각 작품은 실제 크기로 확대할 수 있습니다. |
| GitHub Archive | 최근 수정한 공개 저장소를 최대 6개 표시합니다. 설명, 언어, 수정일을 읽고 언어별로 좁혀 보세요. 언어 정보가 없는 항목은 ‘언어 미지정’ 필터로 모을 수 있습니다. [화면 비교](docs/design-refinement.md#github-archive) · [저장소 설명 기록](docs/repository-descriptions.md) |
| 데부리띵 | 정사각형 굿즈 콜라주를 실제 크기로 보고 소모임의 인스타그램으로 이동합니다. [@devuri.thing](https://www.instagram.com/devuri.thing/) |
| 크리스마스 편지 | 이름·이메일·메시지를 입력하면 각 필드 옆에서 오류를 고칠 수 있습니다. 입력 검증 데모이며 편지 내용은 저장하거나 발송하지 않습니다. |

- **스크롤** · 60px부터 헤더 배경이 바뀌고, 300px부터 맨 위로 버튼이 나타납니다. 등장 효과를 적용한 요소는 20%가 보이면 한 번 재생됩니다. 동작 줄이기를 설정하면 인사말과 본문을 바로 읽을 수 있습니다.
- **테마** · 처음에는 기기 설정을 따르고, 직접 고른 테마가 있으면 다음 방문에 우선 복원합니다. 브라우저가 저장소 읽기를 막으면 기기 설정으로 시작하고, 쓰기를 막아도 현재 탭의 선택은 적용됩니다.

## 보너스 미션 수행 결과

| 과제 | 결과 | 확인 방법 |
| --- | --- | --- |
| R-027 · 프로젝트 언어 필터 | VERIFIED | 언어 버튼을 눌러 카드 수와 목록을 비교합니다. [프로젝트 목록 검증](docs/verification.md#상태별-검증) |
| R-028 · 타이핑 효과 | VERIFIED | 첫 화면 말풍선의 두 번째 줄이 완성됩니다. [모션 검증](docs/verification.md#상태별-검증) |
| R-029 · 실제 이메일 전송 | 미적용 | 제작 범위는 입력 검증 데모입니다. 제출 버튼은 필수값과 이메일을 검사합니다. [폼 검증](docs/verification.md#상태별-검증) |
| R-030 · 시스템 테마 감지 | VERIFIED | 테마를 고른 적이 없는 브라우저는 기기의 색상 설정을 따릅니다. [테마 검증](docs/verification.md#상태별-검증) |

## 화면 설계의 이유

| 설계 선택 | 이 페이지에서 필요한 이유 |
| --- | --- |
| 시맨틱 HTML | `header`는 사이트의 머리말, `nav`는 섹션 이동, `main`은 소개부터 편지 폼까지의 본문입니다. 저작권·소셜 링크·비공식 사이트 안내는 페이지 전체에 해당해 `main` 다음의 `footer`에 뒀습니다. 화면 읽기 프로그램으로 본문이나 바닥글에 바로 이동할 수 있습니다. [태그 선택 기준](docs/learning-guide.md#시맨틱-html과-푸터) |
| 이벤트 연결 | `addEventListener`로 동작을 외부 JS에 모으면 HTML 곳곳의 인라인 `onclick`을 수정할 일이 줄어듭니다. 나중에 생기는 언어 버튼은 부모 `#repo-filters`에서 클릭을 한 번만 등록해 처리합니다. [직접 연결과 이벤트 위임](docs/learning-guide.md#이벤트-연결과-위임) |
| 상태와 화면 갱신 | 선택한 언어와 원본 목록을 `state.projects`에 함께 둡니다. 언어를 바꿀 때 `renderProjects()`를 호출하면 목록·건수·눌린 버튼을 같은 선택값에서 계산하므로 세 표시가 일치합니다. [클릭에서 화면까지](docs/learning-guide.md#상태와-화면-갱신) |
| 모바일 퍼스트 | 좁은 화면에서 소개와 이동 버튼을 먼저 읽을 수 있게 기본 배치를 정했습니다. 768px부터 가로 메뉴와 좌우 구성을 쓰고, 1024px부터 기술 목록의 이름과 설명도 두 열로 펼칩니다. 작은 화면용 첫 장면은 큰 화면용보다 48,560바이트 작습니다. [폭과 이미지 선택](docs/learning-guide.md#모바일-퍼스트와-레이아웃) |

## 검증 화면

| 데스크톱 | 모바일 |
| --- | --- |
| [라이트 · 1440 × 900](docs/screenshots/desktop-light.png) | [라이트 · 390 × 844](docs/screenshots/mobile-light.png) |
| [다크 · 1440 × 900](docs/screenshots/desktop-dark.png) | [다크 · 390 × 844](docs/screenshots/mobile-dark.png) |

**아트 디렉션.** 최신 산타 모자 시안을 바탕으로 이미지 편집을 거쳐 글자 없는 장면을 제작했습니다. 이름, 메뉴, 말풍선, 버튼은 선택하고 조작할 수 있는 HTML입니다. 모바일에서는 캐릭터와 안테나가 들어오는 별도 크롭을 씁니다. 다크 테마는 같은 장면의 좌측 조명과 페이지 색을 CSS로 바꿉니다. 상장과 역할 도감은 테두리까지 보여 주며, 작은 글자는 **확대 → 실제 크기**로 읽을 수 있습니다. 데부리띵 모집 포스터는 정사각형 전체를 실었습니다.

| 전체 페이지 | 작업물 상세 |
| --- | --- |
| [데스크톱 라이트](docs/screenshots/full-desktop-light.png) · [데스크톱 다크](docs/screenshots/full-desktop-dark.png) | [K-BUDDY 데스크톱](docs/screenshots/k-buddy-desktop.png) · [K-BUDDY 모바일](docs/screenshots/k-buddy-mobile.png) |
| [모바일 라이트](docs/screenshots/full-mobile-light.png) · [모바일 다크](docs/screenshots/full-mobile-dark.png) | [BLACK POPCORN 데스크톱](docs/screenshots/black-popcorn-desktop.png) · [BLACK POPCORN 모바일](docs/screenshots/black-popcorn-mobile.png) |

소개에서는 데부리 프로필과 김태겸의 전공·관심사를 함께 볼 수 있습니다. [About 데스크톱](docs/screenshots/about-desktop.png)

GitHub Archive의 필터와 오류 화면까지 보려면 [상태별 캡처 7장](docs/design-refinement.md#github-archive)을 여세요.

## 프로젝트 구조

| 경로 | 역할 |
| --- | --- |
| [index.html](index.html) | 문서 영역과 읽기 순서, 탐색 링크, 편지 폼의 이름표와 이미지 대체 텍스트를 정합니다. |
| [css/style.css](css/style.css) | 같은 HTML에 색상·서체 변수를 적용하고 화면 폭과 동작 줄이기 설정에 맞춰 배치와 효과를 바꿉니다. |
| [js/main.js](js/main.js) | `defer`로 HTML 파싱 후 실행됩니다. 메뉴와 폼의 이벤트를 받고 GitHub 응답과 사용자 선택을 화면에 반영합니다. |
| [images](images) · [fonts](fonts) | 크리스마스 장면, 팀 수상 자료, 디자인 작업물, 로컬 서체와 라이선스 |
| [검증 기록](docs/verification.md) · [학습 가이드](docs/learning-guide.md) | 공식 요구사항별 실행 결과와 코드에서 따라가는 여섯 가지 학습 목표 |
| [Archive 회귀 테스트](tests/archive.cjs) | 고정 응답으로 빈 필드, 긴 제목, 필터, 키보드와 시간 초과를 재현합니다. [테스트 실행법](docs/verification.md#archive-회귀-검사) |

## 배포

[운영 사이트](https://xorua917.github.io/deburi-presents/)는 [main 브랜치](https://github.com/xorua917/deburi-presents/tree/main) 루트에서 게시됩니다. Archive는 GitHub의 최신 데이터를 사용하므로 저장소와 필터 목록은 캡처 시점과 달라질 수 있습니다. [배포 검증](docs/verification.md#공개-배포-검증)
