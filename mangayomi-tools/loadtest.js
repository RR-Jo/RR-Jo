// 1.0.10 튕김 방지 모의 테스트: node loadtest.js 엔진파일
// 사이트가 안 열리는 폰에서 소스를 눌렀을 때(목록·최신 요청이 동시에 들어옴) 엔진이 요청을 얼마나 쏟아내는지 센다
const fs = require('fs'), vm = require('vm');
const engine = fs.readFileSync(process.argv[2], 'utf8');
function make(st) {
  const store = {};
  const ctx = { console, Date, Math, JSON, Promise, setTimeout, Set, Object, String, Number, RegExp, Array, Error,
    SharedPreferences: class { getString(k, d) { return store[k] ?? d } setString(k, v) { store[k] = v } get() { return undefined } },
    Client: class { async get() { st.get++; st.live++; st.maxLive = Math.max(st.maxLive, st.live); await new Promise((r) => setTimeout(r, 5)); st.live--; throw new Error('down'); } },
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
  let pass = 0;
  for (const [n, okv, v] of res) { console.log((okv ? 'PASS  ' : 'FAIL  ') + n + ' (' + v + ')'); if (okv) pass++; }
  console.log(`결과: ${pass}/${res.length}`);
})();
