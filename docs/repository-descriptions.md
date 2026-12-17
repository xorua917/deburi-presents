# 공개 저장소 설명 변경 기록

2026년 12월 18일 한국 시간 기준으로 `xorua917` 소유 공개 저장소 19개의 설명과 각 README를 대조했습니다. 표에서 저장소 이름을 누르면 근거가 된 프로젝트 소개가 열립니다. 포트폴리오 설명에 들어 있는 실명은 표에서 가렸습니다.

공개 API로 원문을 기록하고 GitHub에서 소유자와 관리 권한을 확인했습니다. 로그인된 저장소의 **About → Edit repository metadata**에서 Description만 편집한 뒤, 공개 API를 다시 조회해 변경값과 대조했습니다. 미등록 11개를 채우고 기존 4개를 다듬어 총 **15개 변경, 4개 유지, 미반영 0개**입니다. [공개 저장소 API](https://api.github.com/users/xorua917/repos?type=owner&sort=updated&direction=desc&per_page=100)

| 저장소와 README | 변경 전 | 변경 후 | 확인 근거 | 반영 상태 |
| --- | --- | --- | --- | --- |
| [codyssey-linux-monitor](https://github.com/xorua917/codyssey-linux-monitor#readme) | 미등록 | Bash로 Linux 서비스 프로세스와 포트, 자원 사용률을 1분마다 점검하고 로그를 요약하는 실습 | Bash·cron과 로그 통계 | 변경 완료 |
| [codyssey-linux-incidents](https://github.com/xorua917/codyssey-linux-incidents#readme) | 미등록 | Linux 프로세스와 스레드를 관찰해 메모리 누수, CPU 급증, 교착 상태의 원인을 분석한 기록 | 8회 실행과 스레드 관찰 | 변경 완료 |
| [codyssey-linux-server-access](https://github.com/xorua917/codyssey-linux-server-access#readme) | 미등록 | SSH 접속과 방화벽을 설정하고 그룹·ACL로 업로드와 로그 접근을 제어하는 Linux 서버 실습 | SSH·UFW·ACL 검증 | 변경 완료 |
| [codyssey-linux-permissions](https://github.com/xorua917/codyssey-linux-permissions#readme) | 미등록 | Linux 사용자와 그룹별로 파일 접근을 비교하고 상위 디렉터리 권한이 삭제에 미치는 영향을 확인한 실습 | 계정별 삭제·접근 비교 | 변경 완료 |
| [codyssey-linux-ops](https://github.com/xorua917/codyssey-linux-ops#readme) | 미등록 | Debian에서 계정 권한과 SSH 접속을 설정하고 서비스 관제부터 장애 분석까지 진행한 Linux 실습 모음 | Debian 실습 네 편 | 변경 완료 |
| [codyssey-station-notes](https://github.com/xorua917/codyssey-station-notes#readme) | 미등록 | React와 Supabase로 철도역 방문일과 노선, 여행 메모를 승차권 모양의 카드에 담는 기록장 | 승차권 카드·Supabase | 변경 완료 |
| [deburi-presents](https://github.com/xorua917/deburi-presents#readme) | 한쪽 귀에 산타 모자를 쓴 데부리가 소개하는 [이름]의 크리스마스 포트폴리오 | 동일 | 산타 모자 캐릭터와 포트폴리오 | 유지 |
| [codyssey-gitscribe](https://github.com/xorua917/codyssey-gitscribe#readme) | GITSCRIBE · Draft commit messages and pull requests from a Git diff with the Codyssey API. | Git 변경에서 민감한 값을 가린 뒤 코디세이 API로 커밋 메시지와 PR 초안을 만드는 Python CLI | 마스킹·커밋·PR 생성 | 변경 완료 |
| [codyssey-member-memo-board](https://github.com/xorua917/codyssey-member-memo-board#readme) | 미등록 | FastAPI와 SQLAlchemy로 로그인과 작성자 권한을 관리하고 회원끼리 메모를 공유하는 게시판 | 작성자별 공유 전환 | 변경 완료 |
| [codyssey-mini-redis-ttl](https://github.com/xorua917/codyssey-mini-redis-ttl#readme) | 코디세이 자료구조 미션 · Mini Redis의 TTL, LRU, FIFO와 사용량 검증 | 동일 | TTL·LRU·FIFO | 유지 |
| [codyssey-workshop-bookings](https://github.com/xorua917/codyssey-workshop-bookings#readme) | 코디세이 데이터베이스 미션 · 공방 수업 예약을 설계하는 SQLite 실습 | 동일 | 공방 회차·예약 쿼리 | 유지 |
| [codyssey-mini-redis](https://github.com/xorua917/codyssey-mini-redis#readme) | 미등록 | Python으로 해시맵과 충돌 처리를 구현하고 터미널 명령으로 문자열을 저장하고 조회하는 실습 | 체이닝 해시맵·명령 6개 | 변경 완료 |
| [codyssey-memo-board](https://github.com/xorua917/codyssey-memo-board#readme) | 미등록 | FastAPI와 Jinja2로 메모를 분류하고 제목으로 검색하는 SQLite 기반 개인 기록장 | 분류·제목 검색 | 변경 완료 |
| [codyssey-mini-git](https://github.com/xorua917/codyssey-mini-git#readme) | 미등록 | Python으로 브랜치 분기와 병합을 구현하고 커밋 그래프에서 조상과 최단 경로를 찾는 터미널 실습 | 커밋 그래프·최단 경로 | 변경 완료 |
| [allowance-ledger](https://github.com/xorua917/allowance-ledger#readme) | 코디세이 Python과 Git 심화 미션 · 나만의 용돈 기입장 | 수입과 지출을 기록하고 월별 예산 사용량을 확인하며 CSV로 내역을 옮기는 Python 콘솔 가계부 | 월 예산·CSV | 변경 완료 |
| [mini-npu-simulator](https://github.com/xorua917/mini-npu-simulator#readme) | CODYSSEY Mission 03 - Mini NPU Simulator | Python으로 NPU의 곱셈 누산 연산을 구현하고 입력 패턴과 필터의 일치 점수를 비교하는 시뮬레이터 | 필터별 MAC 점수 계산 | 변경 완료 |
| [python-quiz-game](https://github.com/xorua917/python-quiz-game#readme) | 미등록 | 직접 문제를 추가하고 최고 점수를 JSON으로 저장하는 Python 4지선다 콘솔 퀴즈 | 직접 출제·JSON 최고 점수 | 변경 완료 |
| [codyssey-workstation](https://github.com/xorua917/codyssey-workstation#readme) | CODYSSEY Mission 01 - Development Workstation | WSL 2와 Ubuntu에 개발 환경을 구성하고 Docker로 NGINX 정적 웹 서버를 실행하는 실습 | WSL 2·Docker·NGINX | 변경 완료 |
| [ia-codyssey](https://github.com/xorua917/ia-codyssey#readme) | Github과 Codyssey를 연동하기 위해 만들어진 Repository입니다. | 동일 | 학습 플랫폼 연동 용도 | 유지 |

설명은 GitHub가 관리하는 저장소 메타데이터입니다. 이 표는 그 변경 이력을 남깁니다. 설명 편집 후 `updated_at` 순서도 바뀌어 Archive의 여섯 항목이 달라졌습니다. 이후의 저장소 활동에 따라 카드와 언어 버튼도 달라집니다. [비교 화면](design-refinement.md#github-archive) · [요청과 필터](learning-guide.md#github-응답-처리)
