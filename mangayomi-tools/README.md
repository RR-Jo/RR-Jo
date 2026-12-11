# 망가요미 도구

| 파일 | 하는 일 | 쓰는 법 |
|---|---|---|
| engine.js | 주소 자동 변경 엔진(신호등). 12개 소스 파일 끝에 같은 내용이 들어 있음 | 고친 뒤 putengine.py 실행 |
| putengine.py | engine.js를 12개 소스에 넣고 각 버전 +1 (index.json까지) | `python3 mangayomi-tools/putengine.py .` |
| oldaddr.py | 기본 주소가 바뀐 소스는 바로 전 주소를 옛 주소 목록에 자동 추가 + 버전 +1, 소스 파일과 index.json 주소가 다른지 검사 | 검사만: `python3 mangayomi-tools/oldaddr.py .` / 고치기: `... --fix` |
| noticetest.js | 주소 안내 페이지·몰래 리다이렉트 모의 테스트 12개 | `node mangayomi-tools/noticetest.js mangayomi-tools/engine.js` |
| addrtest.js | "지금 쓰는 주소" 표시 + Cloudflare 안내 모의 테스트 8개 | `node mangayomi-tools/addrtest.js mangayomi-tools/engine.js` |

주소 바꾸는 순서: 소스 파일 기본 주소 + index.json baseUrl 수정 → `oldaddr.py . --fix` (옛 주소 목록 추가·버전 올림 자동) → 올리기.
GitHub에 올리면 `.github/workflows/mangayomi-check.yml`이 같은 검사와 테스트를 돌려서, 옛 주소를 빠뜨리면 빨간불로 알려 준다.
