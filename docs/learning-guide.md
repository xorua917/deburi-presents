# 여섯 가지 질문으로 읽는 포트폴리오 코드

화면에서 한 가지 동작을 해 본 뒤, 같은 동작을 처리한 함수와 마크업을 찾을 수 있도록 구성했습니다.

## 1. 시맨틱 HTML로 어디에 있는지 어떻게 알릴까?

상단의 `header`에는 브랜드와 `nav`가 있고 `main`에 소개·기술·프로젝트·팬 활동·문의가 들어 있습니다. 각 `section`의 `aria-labelledby`는 실제 제목을 가리킵니다. V2X 프로젝트는 독립적으로 읽을 수 있어 `article`로, 사진 설명은 `figure/figcaption`으로 묶었습니다. 첫 Tab을 누르면 반복되는 메뉴를 건너뛰는 링크가 보입니다. [문서 구조](../index.html)

## 2. Flexbox와 Grid는 어디에 썼을까?

헤더에서는 로고, 메뉴, 테마 버튼이 한 축을 따라 나란히 움직입니다. `.header-inner`의 Flexbox가 공간을 나눕니다. 저장소 목록은 행과 열을 함께 정렬해야 하므로 `.repo-grid`에 Grid를 썼습니다. `repeat(auto-fit, minmax(...))` 덕분에 한 줄에 들어갈 수 있는 카드 수가 폭에 따라 바뀝니다. 767px와 768px를 오가며 메뉴와 장면의 배치를 비교해 보세요. [레이아웃 규칙](../css/style.css)

## 3. 버튼의 클릭은 어떻게 메뉴가 될까?

`$`는 `document.querySelector`를 호출해 선택자와 일치하는 첫 요소를 반환합니다. `setupNavigation()`에서 그 요소에 `addEventListener("click", …)`로 함수를 연결합니다. `setMenu()`가 보관한 열림 상태를 읽어 메뉴의 `active` 클래스와 버튼의 `aria-expanded`를 함께 갱신합니다. 모바일에서 메뉴를 연 뒤 Esc를 눌러 보세요. 포커스가 햄버거 버튼으로 돌아옵니다. [탐색 코드](../js/main.js)

## 4. 배열 메서드는 무엇을 바꿀까?

`renderProjects()`는 구조분해 할당으로 `status, data, language, error`를 꺼냅니다. 선택한 언어가 있으면 화살표 함수를 받은 `filter()`가 표시할 저장소만 고릅니다. 이어서 `shown.map(repoCard)`가 각각의 데이터를 화면에 넣을 DOM 노드로 바꿉니다. `forEach()`는 필터 버튼의 눌림 상태를 한꺼번에 갱신합니다. 카드 링크 제목은 템플릿 리터럴로 만들고 `textContent`로 넣습니다. 필터를 바꾼 후 개발자 도구의 네트워크 탭에서 추가 API 요청이 생기는지 확인해 보세요. [카드 생성과 필터](../js/main.js)

## 5. fetch를 기다리는 동안 무엇을 보여줄까?

`loadProjects()`는 먼저 상태를 `loading`으로 정하고 곧바로 렌더링합니다. `await fetch(...)`는 응답을, `await response.json()`은 본문 해석을 기다립니다. HTTP 오류는 `fetch` 자체가 성공할 수 있어 `response.ok`와 상태 코드를 검사합니다. 정상 배열은 `success` 또는 `empty`가 되고, 연결 오류나 403은 재시도 가능한 안내가 됩니다. 브라우저를 오프라인으로 바꿔 다시 불러온 뒤 연결을 복구하고 **다시 시도**를 눌러 보세요. [비동기 처리](../js/main.js)

## 6. 이벤트, 상태, 화면이 어디에서 만날까?

| 입력 이벤트 | 바뀌는 상태 | 화면에서 확인할 변화 |
| --- | --- | --- |
| 달 버튼 클릭 | `state.theme`, `state.themeChosen` | `renderTheme()`가 `data-theme`와 버튼 상태를 갱신합니다. 다음 방문에 직접 고른 색을 복원합니다. |
| API 응답 도착 | `state.projects.status/data/error` | `renderProjects()`가 안내, 목록, 필터, 재시도 버튼을 갱신합니다. |
| 폼 입력 또는 제출 | `state.form.values/errors/submitted` | `setupForm()`에서 오류 문구·`aria-invalid`·성공 메시지를 갱신합니다. 첫 오류 필드로 포커스를 옮깁니다. |

**동료평가에서 해볼 실험.** 이름에는 공백, 이메일에는 `hello`, 메시지에는 한 문장을 넣고 제출하세요. 두 오류의 위치를 확인한 뒤 필드를 하나씩 고치면 오류와 성공 상태가 바뀝니다. 같은 페이지에 머무르는 이유는 `submit`에서 `event.preventDefault()`로 기본 폼 전송을 막았기 때문입니다. [상태와 폼 처리](../js/main.js)
