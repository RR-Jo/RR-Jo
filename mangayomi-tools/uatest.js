// 1.0.8 모의 테스트: 웹뷰에서 Cloudflare를 통과했는데 앱 목록이 계속 실패하던 문제 (토끼 계열)
// 사용: node mangayomi-tools/uatest.js <레포 폴더>
// 망가요미 앱 동작을 흉내 냄: 웹뷰에서 통과하면 그 사이트 쿠키(cf_clearance)와 웹뷰 User-Agent를 저장하고,
// 앱 요청에 User-Agent가 없을 때만 저장한 User-Agent+쿠키를 붙인다(소스가 User-Agent를 보내면 소스 값이 이김).
// Cloudflare는 통과 쿠키를 받은 User-Agent가 같을 때만 인정한다.
const fs = require('fs'), vm = require('vm'), path = require('path');
const repo = process.argv[2] || '.';
const WEBVIEW_UA = 'Mozilla/5.0 (Linux; Android 14; SM-S918N Build/UP1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.6778.135 Mobile Safari/537.36';
const real = '<html><head><title>토끼 - 웹툰</title></head><body>' + Array.from({ length: 30 }, (_, i) => `<a href="/webtoon/${i}">작품 ${i} toki</a>`).join('') + '<p>' + 'x'.repeat(4000) + '</p></body></html>';
const cf = '<html><head><title>Just a moment...</title></head><body><div id="cf-chl-widget"></div></body></html>';
const host = (u) => (/^https?:\/\/([^\/:?#]+)/i.exec(u) || [])[1];
function run(file, { passed, cfSites, browserOnly = [], pref = {} }) {
  const store = {}, sent = [];
  const saved = passed ? { cookie: 'cf_clearance=abc', ua: WEBVIEW_UA } : null;
  const answer = (u, h) => {
    const ua = Object.keys(h || {}).find((k) => k.toLowerCase() === 'user-agent');
    let useUa = ua ? h[ua] : null, cookie = '';
    if (!useUa && saved) { useUa = saved.ua; cookie = saved.cookie; } // 앱 쿠키 관리자 흉내
    if (!useUa) useUa = 'Dart/3.5 (dart:io)';
    if (saved && !ua && !(h || {}).Cookie) cookie = saved.cookie;
    sent.push({ host: host(u), ua: useUa });
    const hh = host(u);
    if (cfSites.includes(hh)) return (cookie && useUa === saved.ua) ? { statusCode: 200, body: real, headers: {} } : { statusCode: 403, body: cf, headers: {} };
    if (browserOnly.includes(hh)) return /Mozilla/.test(useUa) ? { statusCode: 200, body: real, headers: {} } : { statusCode: 403, body: 'blocked', headers: {} };
    throw new Error('down');
  };
  const ctx = { console, Date, Math, JSON, Promise, setTimeout, clearTimeout, Set, Map, Object, String, Number, RegExp, Array, Error, Uint8Array, Uint32Array, BigInt,
    SharedPreferences: class { getString(k, d) { return store[k] ?? d } setString(k, v) { store[k] = v } get(k) { return pref[k] } },
    Client: class { async get(u, h) { return answer(u, h); } async post(u, h) { return answer(u, h); } },
    Document: class { constructor() { this.body = { select: () => [], selectFirst: () => null, text: '' }; } },
    MProvider: class {},
    sendMessage: async () => '' };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(repo, file), 'utf8') + '\nthis.E=DefaultExtension;this.S=mangayomiSources;', ctx);
  return { ctx, sent };
}
async function popular(file, srcName, opt) {
  const { ctx, sent } = run(file, opt);
  const src = ctx.S.find((s) => s.name === srcName);
  const e = new ctx.E(); e.source = { ...src };
  try { await e.getPopular(1); return { ok: true, sent }; } catch (x) { return { ok: false, msg: x.message, sent }; }
}
const T = [
  ['A_토끼만화_웹뷰통과후_목록', async () => { const r = await popular('mangayomi/manga/toki.js', 'Toki 만화', { passed: true, cfSites: ['toki42.com'] }); return r.ok ? '' : r.msg; }],
  ['B_토끼웹툰_웹뷰통과후_목록', async () => { const r = await popular('mangayomi/manga/toki.js', 'Toki 웹툰', { passed: true, cfSites: ['toki42.com'] }); return r.ok ? '' : r.msg; }],
  ['C_SBXH_웹뷰통과후_목록', async () => { const r = await popular('mangayomi/manga/toki.js', 'SBXH 만화', { passed: true, cfSites: ['toki42.com'] }); return r.ok ? '' : r.msg; }],
  ['D_토끼소설_웹뷰통과후_목록', async () => { const r = await popular('mangayomi/novel/tokinovel.js', 'Toki 소설', { passed: true, cfSites: ['toki42.com'] }); return r.ok || !/Cloudflare|403|WebView/i.test(r.msg) ? '' : r.msg; }], // 가짜 사이트는 소설 목록 JSON을 안 주므로 Cloudflare만 넘으면 통과
  ['E_앱요청이_웹뷰UA를_씀', async () => { const r = await popular('mangayomi/manga/toki.js', 'Toki 만화', { passed: true, cfSites: ['toki42.com'] }); return r.sent.some((s) => s.ua === WEBVIEW_UA) ? '' : JSON.stringify(r.sent.slice(0, 3)); }],
  ['F_NEG_통과전엔_CF안내', async () => { const r = await popular('mangayomi/manga/toki.js', 'Toki 만화', { passed: false, cfSites: ['toki42.com'] }); return !r.ok && /Cloudflare 확인 화면|WebView/.test(r.msg) ? '' : '안내 없음: ' + r.msg; }],
  ['G_뉴토끼_CF없는곳_고정UA로_됨', async () => { const r = await popular('mangayomi/manga/toki.js', 'Newtoki 웹툰', { passed: false, cfSites: [], browserOnly: ['newtoki1.org'] }); return r.ok ? '' : r.msg; }],
  // 1.0.34: 처음 깔 때 기본값이던 sbxh-cdn이 폰 설정에 남아 있으면 죽은 CDN 주소로 가서 Toki만 안 뜨던 문제
  ['H_옛CDN설정_토끼만화도_직접접속', async () => { const r = await popular('mangayomi/manga/toki.js', 'Toki 만화', { passed: true, cfSites: ['toki42.com'], pref: { site: 'sbxh_cdn' } }); return r.ok && r.sent.every((s) => s.host === 'toki42.com') ? '' : (r.msg || JSON.stringify(r.sent.map((s) => s.host))); }],
  ['I_옛CDN설정_토끼소설도_직접접속', async () => { const r = await popular('mangayomi/novel/tokinovel.js', 'Toki 소설', { passed: true, cfSites: ['toki42.com'], pref: { site: 'sbxh_cdn' } }); return r.sent.length && r.sent.every((s) => s.host === 'toki42.com') ? '' : JSON.stringify(r.sent.map((s) => s.host)); }],
];
(async () => {
  let pass = 0;
  for (const [n, f] of T) { let m; try { m = await f(); } catch (x) { m = 'EXC ' + x.message; } console.log((m ? 'FAIL ' : 'ok   ') + n + (m ? ' :: ' + String(m).slice(0, 200) : '')); if (!m) pass++; }
  console.log(`${pass}/${T.length}`); process.exit(pass === T.length ? 0 : 1);
})();
