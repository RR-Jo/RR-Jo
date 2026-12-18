# 망가요미 도구

| 파일 | 하는 일 | 쓰는 법 |
|---|---|---|
| engine.js | 주소 자동 변경 엔진(신호등). 12개 소스 파일 끝에 같은 내용이 들어 있음 | 고친 뒤 putengine.py 실행 |
| putengine.py | engine.js를 12개 소스에 넣고 각 버전 +1 (index.json까지) | `python3 mangayomi-tools/putengine.py .` |
| oldaddr.py | 기본 주소가 바뀐 소스는 바로 전 주소를 옛 주소 목록에 자동 추가 + 버전 +1, 소스 파일과 index.json 주소가 다른지 검사 | 검사만: `python3 mangayomi-tools/oldaddr.py .` / 고치기: `... --fix` |
| noticetest.js | 주소 안내 페이지·몰래 리다이렉트 모의 테스트 12개 | `node mangayomi-tools/noticetest.js mangayomi-tools/engine.js` |
| uatest.js | 웹뷰에서 Cloudflare 통과 후 앱 목록이 되는지(토끼 계열 실제 소스 파일로) 모의 테스트 7개 | `node mangayomi-tools/uatest.js .` |
| addrtest.js | 주소 자동 변경 + Cloudflare 안내 모의 테스트 11개(1.0.13: Cloudflare 안 쓰는 소스는 원래 오류 그대로. 1.0.12: 설정 화면에 엔진이 줄을 덧붙이지 않는지 포함. 망가요미 0.9.615는 덧붙인 줄 때문에 앱이 튕김) | `node mangayomi-tools/addrtest.js mangayomi-tools/engine.js` |
| loadtest.js | 사이트가 안 열리는 폰에서 소스를 누를 때 엔진이 요청을 쏟아내지 않는지(동시 요청 4개, 숨은 웹뷰 1개, 탐색 30분에 한 번) 모의 테스트 6개(1.0.11: 요청 뒤 남은 타이머 0개, 점검 끄기 스위치 포함) | `node mangayomi-tools/loadtest.js mangayomi-tools/engine.js` |

주소 바꾸는 순서: 소스 파일 기본 주소 + index.json baseUrl 수정 → `oldaddr.py . --fix` (옛 주소 목록 추가·버전 올림 자동) → 올리기.
GitHub에 올리면 `.github/workflows/mangayomi-check.yml`이 같은 검사와 테스트를 돌려서, 옛 주소를 빠뜨리면 빨간불로 알려 준다.

주의(1.0.8): 소스가 앱 요청에 User-Agent를 직접 넣으면 앱이 웹뷰에서 저장한 Cloudflare 통과 쿠키가 무효가 된다. Cloudflare 사이트 요청은 User-Agent 없이 먼저 보내고 막힐 때만 고정 값으로 다시 보낼 것(toki.js의 siteGet 참고).
