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
  ['A_주소_자동변경_표시', async () => {
    const e = make({ pages: { 'wfwf556.com': '<html><title>늑대닷컴</title><body><a href="https://wfwf557.com">새로운 주소로 이동</a></body></html>', 'wfwf557.com': real }, popular: ok });
    const r = await e.getPopular(1); const p = e.getSourcePreferences()[0];
    return r.list[0].link === 'https://wfwf557.com' && p.editTextPreference.title === '지금 쓰는 주소: https://wfwf557.com' && /wfwf556\.com → wfwf557\.com/.test(p.editTextPreference.summary) && /마지막 확인 .*정상/.test(p.editTextPreference.summary) ? '' : JSON.stringify(p);
  }],
  ['B_옛_설정주소_대신_새기본', async () => {
    const e = make({ pages: { 'wfwf556.com': real }, setting: 'https://wfwf553.com', popular: ok });
    await e.getPopular(1); const p = e.getSourcePreferences();
    return p.length === 3 && p[1].key === 'rrjo_engine_off' && p[2].key === 'site_url' && /옛 주소 wfwf553\.com 대신/.test(p[0].editTextPreference.summary) && p[0].editTextPreference.title.endsWith('wfwf556.com') ? '' : JSON.stringify(p[0]);
  }],
  ['C_그대로일때', async () => {
    const e = make({ pages: { 'wfwf556.com': real }, popular: ok });
    await e.getPopular(1); const s = e.getSourcePreferences()[0].editTextPreference.summary;
    return /그대로/.test(s) ? '' : s;
  }],
  ['D_내용바뀌면_키도바뀜', async () => {
    const e = make({ pages: { 'wfwf556.com': real }, popular: ok });
    const k1 = e.getSourcePreferences()[0].key; await e.getPopular(1); const k2 = e.getSourcePreferences()[0].key;
    return k1 !== k2 && k1.startsWith('rrjo_addr_') ? '' : k1 + ' ' + k2;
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
  ['H_CF_설정줄_상태표시', async () => {
    const e = make({ pages: { 'wfwf556.com': cf }, popular: ok });
    try { await e.getPopular(1); } catch (x) {} const s = e.getSourcePreferences()[0].editTextPreference.summary;
    return /Cloudflare 확인 필요/.test(s) ? '' : s;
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
];
(async () => {
  let pass = 0;
  for (const [name, fn] of T) { let why; try { why = await fn(); } catch (x) { why = 'ERR ' + x; } if (!why) pass++; console.log((why ? 'FAIL' : 'PASS') + '  ' + name + (why ? '  ' + why : '')); }
  console.log(`결과: ${pass}/${T.length}`);
})();
