// 1.0.10 튕김 방지 모의 테스트: node loadtest.js 엔진파일
// 사이트가 안 열리는 폰에서 소스를 눌렀을 때(목록·최신 요청이 동시에 들어옴) 엔진이 요청을 얼마나 쏟아내는지 센다
const fs = require('fs'), vm = require('vm');
const engine = fs.readFileSync(process.argv[2], 'utf8');
function make(st, page = null, prefsGet = {}) {
  const store = {};
  const pending = new Set();
  st.pending = pending;
  const sT = (f, ms) => { const id = setTimeout(() => { pending.delete(id); f(); }, ms); pending.add(id); return id; };
  const cT = (id) => { pending.delete(id); clearTimeout(id); };
  const ctx = { console, Date, Math, JSON, Promise, setTimeout: sT, clearTimeout: cT, Set, Object, String, Number, RegExp, Array, Error,
    SharedPreferences: class { getString(k, d) { return store[k] ?? d } setString(k, v) { store[k] = v } get(k) { return prefsGet[k] } },
    Client: class { async get() { st.get++; if (page) return { statusCode: 200, body: page, headers: {} }; st.live++; st.maxLive = Math.max(st.maxLive, st.live); await new Promise((r) => setTimeout(r, 5)); st.live--; throw new Error('down'); } },
    sendMessage: async () => { st.web++; st.webLive++; st.maxWeb = Math.max(st.maxWeb, st.webLive); await new Promise((r) => setTimeout(r, 20)); st.webLive--; return ''; } };
  vm.createContext(ctx);
  vm.runInContext(engine + `
    const mangayomiSources=[{id:1,name:"Newtoki",baseUrl:"https://newtoki1.org",hasCloudflare:true}];
    class DefaultExtension { constructor(){this.source=mangayomiSources[0]}
      get baseUrl(){ return this.source.baseUrl }
      async getPopular(){ throw new Error('down') } async getLatestUpdates(){ throw new Error('down') } }
    RRJO.install(DefaultExtension); this.E=DefaultExtension;`, ctx);
  return () => new ctx.E();
}
(async () => {
  const st = { get: 0, live: 0, maxLive: 0, web: 0, webLive: 0, maxWeb: 0 };
  const mk = make(st);
  const tap = () => Promise.all([mk().getPopular(1).catch(() => {}), mk().getLatestUpdates(1).catch(() => {})]);
  await tap(); const first = st.get;
  await tap(); await tap(); // 다시 눌러 보기 2번
  const res = [
    ['한 번 누를 때 주소 요청 120개 이하', first <= 120, first],
    ['동시 요청 4개 이하', st.maxLive <= 4, st.maxLive],
    ['숨은 웹뷰 동시에 1개', st.maxWeb <= 1, st.maxWeb],
    ['다시 눌러도 번호 탐색 안 반복', st.get - first <= 10, st.get - first],
  ];
  // 1.0.11: 정상 사이트에서 목록을 받은 뒤 남은 타이머가 없어야 함(앱이 소스를 닫은 뒤 타이머가 터지면 튕김)
  const page = '<html><title>뉴토끼</title><body>' + 'x'.repeat(5000) + '</body></html>';
  const st2 = { get: 0, live: 0, maxLive: 0, web: 0, webLive: 0, maxWeb: 0 };
  const mk2 = make(st2, page);
  await mk2().getPopular(1).catch(() => {});
  res.push(['요청 끝난 뒤 남은 타이머 0개', st2.pending.size === 0, st2.pending.size]);
  // 설정 "자동 주소 점검 끄기"를 켜면 엔진이 요청을 하나도 안 보냄
  const st3 = { get: 0, live: 0, maxLive: 0, web: 0, webLive: 0, maxWeb: 0 };
  const mk3 = make(st3, null, { rrjo_engine_off: true });
  await mk3().getPopular(1).catch(() => {});
  res.push(['점검 끄기 켜면 엔진 요청 0개', st3.get === 0 && st3.web === 0, st3.get]);
  let pass = 0;
  for (const [n, okv, v] of res) { console.log((okv ? 'PASS  ' : 'FAIL  ') + n + ' (' + v + ')'); if (okv) pass++; }
  console.log(`결과: ${pass}/${res.length}`);
})();
