// 1.0.6 기능 모의 테스트: node addrtest.js 엔진파일
// ① 설정 맨 위 "지금 쓰는 주소" 줄  ② Cloudflare 확인창 안내 문구
const fs = require('fs'), vm = require('vm');
const engine = fs.readFileSync(process.argv[2], 'utf8');
const real = '<html><head><title>늑대닷컴 - 최신 웹툰</title></head><body>' + Array.from({ length: 30 }, (_, i) => `<a href="/list?toon=${i}">웹툰 ${i} wfwf</a>`).join('') + '<script>' + 'var a=1;'.repeat(500) + '</script></body></html>';
const cf = '<html><head><title>Just a moment...</title></head><body><div id="cf-chl-widget"></div></body></html>';
const host = (u) => (/^https?:\/\/([^\/:?#]+)/i.exec(u) || [])[1];
function make({ pages, setting = '', web = {}, popular, cfSrc = false }) {
  const store = { rrjo_signal_title: JSON.stringify({ wfwf: '늑대닷컴 - 최신 웹툰' }) };
  const ctx = { console, Date, Math, JSON, Promise, setTimeout, clearTimeout, Set, Object, String, Number, RegExp, Array, Error,
    SharedPreferences: class { getString(k, d) { return store[k] ?? d } setString(k, v) { store[k] = v } get(k) { return k === 'site_url' ? setting : undefined } },
    Client: class { async get(u) { const p = pages[host(u)]; if (p === 'HANG') return new Promise(() => {}); if (p == null) throw new Error('down'); return { statusCode: p === cf ? 403 : 200, body: p, headers: {} }; } },
    sendMessage: async (m, a) => { const u = JSON.parse(a)[0]; return web[host(u)] || ''; } };
  vm.createContext(ctx);
  ctx.popular = popular;
  vm.runInContext(engine + `
    const mangayomiSources=[{id:1,name:"WFWF",baseUrl:"https://wfwf556.com",hasCloudflare:${cfSrc}}];
    class DefaultExtension { constructor(){this.source=mangayomiSources[0]}
      get baseUrl(){ const s=new SharedPreferences().get("site_url"); return s||this.source.baseUrl }
      async getPopular(){ return popular(this.baseUrl) }
      getSourcePreferences(){ return [{key:"site_url",editTextPreference:{title:"사이트 주소",summary:"",value:""}}] } }
    RRJO.install(DefaultExtension); this.E=DefaultExtension;`, ctx);
  return new ctx.E();
}
const ok = (b) => ({ list: [{ name: 'x', link: b }], hasNextPage: false });
const T = [
  // 1.0.12: 설정 화면엔 소스 원래 줄만 (망가요미 0.9.615는 엔진이 덧붙인 줄 때문에 앱이 튕김)
  ['A_주소_자동변경', async () => {
    const e = make({ pages: { 'wfwf556.com': '<html><title>늑대닷컴</title><body><a href="https://wfwf557.com">새로운 주소로 이동</a></body></html>', 'wfwf557.com': real }, popular: ok });
    const r = await e.getPopular(1); const p = e.getSourcePreferences();
    return r.list[0].link === 'https://wfwf557.com' && p.length === 1 && p[0].key === 'site_url' ? '' : JSON.stringify([r, p]);
  }],
  ['B_옛_설정주소_대신_새기본', async () => {
    const e = make({ pages: { 'wfwf556.com': real }, setting: 'https://wfwf553.com', popular: ok });
    const r = await e.getPopular(1);
    return r.list[0].link === 'https://wfwf556.com' ? '' : JSON.stringify(r);
  }],
  ['C_설정에_덧붙인_줄_없음', async () => {
    const e = make({ pages: { 'wfwf556.com': real }, popular: ok });
    const p0 = e.getSourcePreferences(); await e.getPopular(1); const p1 = e.getSourcePreferences();
    return JSON.stringify(p0) === JSON.stringify(p1) && p1.length === 1 && p1[0].key === 'site_url' ? '' : JSON.stringify(p1);
  }],
  ['E_CF_오류를_안내로', async () => {
    const e = make({ pages: { 'wfwf556.com': cf }, popular: async () => { throw new Error('사이트 요청에 실패했습니다 (HTTP 403).'); } });
    try { await e.getPopular(1); return '오류가 안 남'; } catch (x) { return /Cloudflare 확인 화면.*wfwf556\.com.*지구본\(웹뷰\)/.test(x.message) ? '' : x.message; }
  }],
  ['F_CF_빈목록도_안내', async () => {
    const e = make({ pages: { 'wfwf556.com': cf }, popular: async () => ({ list: [], hasNextPage: false }) });
    try { await e.getPopular(1); return '안내 안 뜸'; } catch (x) { return /Cloudflare 확인 화면/.test(x.message) ? '' : x.message; }
  }],
  ['G_NEG_보통오류는_그대로', async () => {
    const e = make({ pages: { 'wfwf556.com': real }, popular: async () => { throw new Error('작품 정보를 찾을 수 없습니다.'); } });
    try { await e.getPopular(1); return '오류가 안 남'; } catch (x) { return x.message === '작품 정보를 찾을 수 없습니다.' ? '' : x.message; }
  }],
  // 1.0.9: Cloudflare 안내가 빨리 뜨는지
  ['I_CF확인창_바로안내_목록요청안함', async () => {
    let called = 0; const e = make({ pages: { 'wfwf556.com': cf }, popular: async (b) => { called++; return ok(b); } });
    const t0 = Date.now(); try { await e.getPopular(1); return '안내 안 뜸'; } catch (x) { return /Cloudflare 확인 화면/.test(x.message) && !called && Date.now() - t0 < 2000 ? '' : x.message + ' called=' + called; }
  }],
  ['J_CF소스_무응답이면_7초안에_안내', async () => {
    let called = 0; const e = make({ pages: { 'wfwf556.com': 'HANG' }, cfSrc: true, popular: async (b) => { called++; return ok(b); } });
    const t0 = Date.now(); try { await e.getPopular(1); return '안내 안 뜸'; } catch (x) { const ms = Date.now() - t0; return /Cloudflare 확인 화면/.test(x.message) && !called && ms < 9000 ? '' : x.message + ' ms=' + ms; }
  }],
  ['K_통과후엔_바로_목록', async () => {
    const pages = { 'wfwf556.com': cf }; const e = make({ pages, popular: ok });
    try { await e.getPopular(1); } catch (x) {} pages['wfwf556.com'] = real; // 웹뷰에서 통과
    const r = await e.getPopular(1); return r.list.length ? '' : '목록 없음';
  }],
  // 1.0.13: Cloudflare를 안 쓰는 소스(티비착 등)는 확인창을 직접 봤을 때만 Cloudflare 안내
  ['L_NEG_CF없는소스_403은_원래오류', async () => {
    const e = make({ pages: { 'wfwf556.com': real }, popular: async () => { throw new Error('사이트 요청에 실패했습니다 (HTTP 403).'); } });
    try { await e.getPopular(1); return '오류가 안 남'; } catch (x) { return x.message === '사이트 요청에 실패했습니다 (HTTP 403).' ? '' : x.message; }
  }],
  ['M_NEG_CF없는소스_웹뷰로만열림도_원래오류', async () => {
    const e = make({ pages: {}, web: { 'wfwf556.com': 'ok' }, popular: async () => { throw new Error('사이트 요청에 실패했습니다 (HTTP 502).'); } });
    try { await e.getPopular(1); return '오류가 안 남'; } catch (x) { return x.message === '사이트 요청에 실패했습니다 (HTTP 502).' ? '' : x.message; }
  }],
];
(async () => {
  let pass = 0;
  for (const [name, fn] of T) { let why; try { why = await fn(); } catch (x) { why = 'ERR ' + x; } if (!why) pass++; console.log((why ? 'FAIL' : 'PASS') + '  ' + name + (why ? '  ' + why : '')); }
  console.log(`결과: ${pass}/${T.length}`);
})();
