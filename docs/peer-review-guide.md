# 동료평가 가이드

## 시작하기

[배포 사이트](https://xorua917.github.io/deburi-presents/)에서 바로 확인할 수 있습니다. 코드를 따라가려면 아래 순서로 실행하세요.

1. [main 브랜치](https://github.com/xorua917/deburi-presents/tree/main)를 내려받습니다. Git으로 받으려면 아래 명령을 사용합니다.
2. VS Code에서 저장소 루트를 열고 `index.html`에서 **Go Live**를 누릅니다. [Live Server 실행 방법](../README.md#실행-방법)
3. Chrome에서 창을 줄였다가 넓히고, 테마를 바꾼 뒤 새로고침합니다. Projects의 두 대표작을 지나 [개발 기록](http://localhost:5500/#archive)에서 언어를 골라 보세요. 마지막으로 편지를 빈 상태로 제출하고 한 칸씩 고칩니다.

```bash
git clone --branch main --single-branch https://github.com/xorua917/deburi-presents.git
```

**평가 범위** · 아래 PASS는 개선본의 코드, Chrome 실행 결과와 설명 자료를 대조한 자체 판정입니다. 각 질문의 설명 링크를 읽기 전에 화면에서 관찰한 변화를 자신의 말로 설명해 보세요. [기준 커밋과 공식 평가 상태](verification.md#검증-기준선)

## 평가 기준과 실행 근거

| 항목과 질문 | 구현 위치 | 원리와 선택 이유 | 직접 해볼 동작과 관찰한 결과 | 자체 판정 |
| --- | --- | --- | --- | --- |
| E-01 · 창 크기에 따라 배치가 바뀌는가? | [viewport](../index.html#L5), [768px](../css/style.css#L251), [1024px](../css/style.css#L288) | [가용 폭이 늘 때만 메뉴와 열을 펼칩니다.](learning-guide.md#모바일-퍼스트와-레이아웃) | 767→768px에서 햄버거가 가로 메뉴로 바뀌고 1023→1024px에서 카드가 2→3열이 됩니다. [22개 조합](verification.md#화면-폭과-테마) | PASS |
| E-02 · 테마가 전환되고 새로고침 후 유지되는가? | [savedTheme](../js/main.js#L15), [setupTheme](../js/main.js#L48) | [직접 선택을 기기 기본값보다 우선해 다음 방문에도 같은 색을 씁니다.](learning-guide.md#테마와-css-변수) | 두 방향으로 바꿔 새로고침하고 기기 설정도 바꿉니다. 저장한 선택이 유지됐습니다. [테마 실험](verification.md#상태별-검증) | PASS |
| E-03 · 메뉴, 등장 효과와 맨 위로 이동이 동작하는가? | [setMenu](../js/main.js#L39), [setupScroll](../js/main.js#L81), [setupMotion](../js/main.js#L120) | [같은 함수로 메뉴와 접근성 상태를 맞추고 스크롤 계산을 프레임당 한 번으로 묶습니다.](learning-guide.md#이벤트-연결과-위임) | 모바일 메뉴를 Esc로 닫고 About으로 이동합니다. 20% 진입 시 등장하고 300px부터 보인 버튼으로 0px에 도착했습니다. [동작 기록](verification.md#상태별-검증) | PASS |
| E-04 · 실제 저장소와 로딩·빈 목록·오류가 구분되는가? | [loadProjects](../js/main.js#L249), [상태 영역](../index.html#L172-L175) | [응답이 올 때까지 대기 안내를 띄우고 실패에만 재시도를 제공합니다.](learning-guide.md#github-응답-처리) | 새로고침해 네트워크 응답과 카드 6개를 대조합니다. 대기·빈 배열·차단도 각각 다른 화면이 됐습니다. [상태별 문구](verification.md#github-api-상태별-문구) | PASS |
| E-05 · 누락과 이메일 오류를 바로 알려 주는가? | [fieldError](../js/main.js#L281), [setupForm](../js/main.js#L287) | [입력 중 한 칸만 갱신하고 제출 때 전체를 확인해 누락을 찾습니다.](learning-guide.md#상태와-화면-갱신) | 빈 폼에서 이름으로 포커스가 옮겨집니다. 이메일을 `hello`에서 `test@example.org`로 고치면 오류가 사라집니다. [편지 실험](verification.md#상태별-검증) | PASS |
| E-06 · HTML·CSS·JS의 역할은 어떻게 나눴는가? | [link와 defer](../index.html#L18-L19) | [구조·표현·동작을 각각 수정할 수 있고 파싱 후에 DOM을 찾습니다.](learning-guide.md#파일과-브라우저) | Network에서 CSS와 JS를 확인하고 JS를 끕니다. 탐색 링크와 그림은 열리고 검증 폼은 잠깁니다. [대체 동작](verification.md#상태별-검증) | PASS |
| E-07 · 시맨틱 태그를 어떤 기준으로 골랐는가? | [header·nav](../index.html#L23-L29), [main·section](../index.html#L42-L43), [footer](../index.html#L219) | [본문 주제와 페이지 공통 정보를 구분해 영역별로 탐색하게 합니다.](learning-guide.md#시맨틱-html과-푸터) | 접근성 트리에서 탐색과 본문을 찾고 첫 Tab으로 본문 이동을 확인합니다. 폼은 본문에, 소셜 링크는 바닥글에 있습니다. [랜드마크](verification.md#상태별-검증) | PASS |
| E-08 · 색상과 서체를 왜 변수로 묶었는가? | [:root](../css/style.css#L3), [카드](../css/style.css#L168) | [여러 제목이 같은 서체를 쓰고 테마 색을 한곳에서 교체합니다.](learning-guide.md#테마와-css-변수) | 개발자 도구에서 테마를 전환합니다. `--surface`와 글자색은 변하고 `--body`와 열 수는 유지됩니다. [두 테마](design-refinement.md#github-archive) | PASS |
| E-09 · 인라인 onclick 대신 왜 리스너를 쓰는가? | [메뉴 리스너](../js/main.js#L63), [위임](../js/main.js#L378) | [부모에 한 번 연결하면 새로 생긴 버튼도 클릭을 전달합니다.](learning-guide.md#이벤트-연결과-위임) | 네트워크 차단을 해제하고 다시 시도한 뒤 새 필터를 누릅니다. 재등록 없이 목록이 바뀌었습니다. [재시도](verification.md#github-api-상태별-문구) | PASS |
| E-10 · 이벤트가 화면에 어떻게 반영되는가? | [클릭](../js/main.js#L378), [renderProjects](../js/main.js#L232) | [선택 언어를 기록하고 목록·건수·눌림 상태를 함께 갱신합니다.](learning-guide.md#상태와-화면-갱신) | 언어와 전체를 번갈아 선택합니다. Python 5개와 전체 6개가 표시됐습니다. [선택 화면](screenshots/archive/language-filter.webp) | PASS |
| E-11 · 비동기 요청의 성공과 실패를 어떻게 구분하는가? | [fetch와 예외 처리](../js/main.js#L249) | [HTTP 상태를 직접 검사하고 finally에서 중단 타이머를 항상 해제합니다.](learning-guide.md#github-응답-처리) | [회귀 검사](verification.md#archive-회귀-검사)에서 응답을 보류합니다. 12초 후 시간 초과를 알렸고 재시도 한 번으로 복구했습니다. | PASS |
| E-12 · filter와 map은 각각 무엇을 하는가? | [normalizeRepo](../js/main.js#L148), [repoCard](../js/main.js#L180), [목록 교체](../js/main.js#L232) | [조건에 맞는 항목을 고른 뒤 항목별 DOM을 만듭니다. 원본을 보존해 다시 조회할 필요가 없습니다.](learning-guide.md#필터링과-카드-생성) | 미지정 언어만 고른 뒤 전체로 돌아갑니다. 추가 요청 없이 6→3→6개로 바뀌었습니다. [고정 응답 검사](verification.md#archive-회귀-검사) | PASS |
| E-13 · Flexbox와 Grid를 어디에 썼는가? | [.header-inner](../css/style.css#L41), [.repo-grid](../css/style.css#L161) | [가로축의 여백은 Flexbox로, 두 줄의 열 정렬은 Grid로 맞춥니다.](learning-guide.md#모바일-퍼스트와-레이아웃) | 1440px에서 헤더는 한 줄, 저장소 6개는 세 열 두 행입니다. [데스크톱](screenshots/archive/desktop-light.webp) | PASS |
| E-14 · 개별 변수와 상태 객체를 어떻게 구분했는가? | [state](../js/main.js#L25), [renderFilters](../js/main.js#L208) | [관련 데이터와 선택을 함께 초기화하고 타이핑 위치처럼 한 곳에서만 쓰는 값은 지역에 둡니다.](learning-guide.md#상태와-화면-갱신) | 언어를 선택하고 테마를 바꿔도 필터 선택이 유지됩니다. 폼을 수정하면 그 폼의 확인 문구만 사라집니다. [상태 검증](verification.md#상태별-검증) | PASS |
| E-15 · 모바일 기본값부터 확장한 이유는 무엇인가? | [picture](../index.html#L55), [기본 배치](../css/style.css#L37), [확장](../css/style.css#L251) | [작은 화면에서 이름과 이동 버튼을 먼저 확보하고 폭에 맞는 이미지를 받습니다.](learning-guide.md#모바일-퍼스트와-레이아웃) | 390px과 768px에서 `picture img`의 `currentSrc`를 비교합니다. 모바일 자산이 48,560바이트 작았습니다. [자산 크기](verification.md#화면과-자산) | PASS |

## 보너스 확인

- **R-027** · 언어 버튼을 키보드로 누른 뒤 선택한 버튼, 카드 수와 실제 목록이 일치하는지 봅니다. [필터 테스트](../tests/archive.cjs)
- **R-028** · 모션 감소를 끄고 새로고침하면 말풍선 두 번째 줄이 한 글자씩 나타납니다. 모션 감소를 켜면 처음부터 문장을 읽을 수 있습니다. [타이핑](../js/main.js#L120)
- **R-030** · 새 브라우저 프로필에서 기기 색상 설정을 바꿉니다. 직접 테마를 고르기 전까지 화면이 설정을 따릅니다. [설정 우선순위](learning-guide.md#테마와-css-변수)
- **R-029** · 편지 폼은 입력 검증 데모입니다. 실제 이메일 전송은 미적용입니다. [제출 처리](../js/main.js#L287)

보너스 구현 세 건은 브라우저에서 확인했습니다. 플랫폼의 크레딧 부여 여부와 참가자의 실제 이해도는 해당 평가에서 확인합니다.
