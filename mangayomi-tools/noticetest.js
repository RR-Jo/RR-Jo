// 안내 페이지 모의 테스트 12개: node noticetest.js 엔진파일
const fs = require('fs'), vm = require('vm');
const engine = fs.readFileSync(process.argv[2], 'utf8');
const pad = (n) => '<script>' + 'var a=1;'.repeat(n) + '</script>';
const real = (name) => '<html><head><title>늑대닷컴 - 최신 웹툰</title></head><body><div class=logo>wfwf 늑대닷컴</div>' +
  Array.from({ length: 30 }, (_, i) => `<a href="/list?toon=${i}">웹툰 ${i} wfwf</a>`).join('') + pad(400) + '</body></html>';
const S = {
  a_button_only: { 'wfwf553.com': '<html><title>늑대닷컴</title><body><a class="btn" href="https://wfwf556.com">늑대닷컴 바로가기</a></body></html>', 'wfwf556.com': real() },
  b_text_only: { 'wfwf553.com': '<html><title>늑대닷컴</title><body><p>새 주소는 wfwf556 . com 입니다. 즐겨찾기 해주세요</p></body></html>', 'wfwf556.com': real() },
  c_meta_refresh_new_name: { 'wfwf553.com': '<html><head><meta http-equiv="refresh" content="3;url=https://wolftoon1.com/"><title>늑대닷컴</title></head><body>잠시 후 이동합니다' + pad(500) + '</body></html>', 'wolftoon1.com': real() },
  d_js_protocol_relative: { 'wfwf553.com': '<html><title>늑대닷컴</title><body><script>location.href="//wfwf556.com/"</script></body></html>', 'wfwf556.com': real() },
  e_chain_new_name: { 'wfwf553.com': '<html><title>늑대닷컴 주소 안내</title><body><a href="https://wfwf555.com">새 주소</a></body></html>', 'wfwf555.com': '<html><title>늑대닷컴</title><body>도메인이 변경되었습니다: wolftoon1[.]com</body></html>', 'wolftoon1.com': real() },
  f_big_no_words: { 'wfwf553.com': '<html><title>늑대닷컴</title><body><div><a href="https://wfwf556.com" class="go">접속</a></div>' + pad(600) + '</body></html>', 'wfwf556.com': real() },
  j_real_wfwf553: { 'wfwf553.com': '<html><head><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>늑대닷컴 주소 안내..</title></head><body><h1>늑대닷컴 접속 주소 안내</h1><p>늑대닷컴 접속 경로가 새롭게 업데이트되었습니다.</p><p>https://wfwf556.com 아래 버튼을 눌러 새로운 페이지로 이동하세요.</p><a href="https://wfwf556.com">새로운 주소로 이동</a></body></html>', 'wfwf556.com': real() },
  g_NEG_normal_with_footer: { 'wfwf553.com': real().replace('</body>', '<footer>새 주소 안내: <a href="https://t.me/wfwf_999">텔레그램</a> <a href="https://partner-ad.com">광고</a><script>window.open("https://ad-pop.com")</script></footer></body>'), 'partner-ad.com': real(), 'ad-pop.com': real() },
  h_NEG_unrelated_site: { 'wfwf553.com': '<html><title>안내</title><body>새로운 주소: <a href="https://othersite9.com">이동</a></body></html>', 'othersite9.com': '<html><title>전혀 다른 쇼핑몰</title><body>' + Array.from({ length: 30 }, (_, i) => `<a href="/p${i}">상품</a>`).join('') + pad(400) + '</body></html>' },
  i_NEG_rich_mentions_down_next: { 'wfwf553.com': real().replace('</body>', '<p>다음 주소 안내: wfwf554.com</p></body>') },
  // 앱이 리다이렉트를 몰래 따라가 새 주소 화면을 받은 경우 (블랙툰 570 → 571, 2026-12-11)
  k_silent_redirect: { 'wfwf553.com': real().replace('</body>', '<img src="https://wfwf556.com/style/img/loading9.gif?313"><a href="https://wfwf66.com/cookie.html">쿠키</a></body>'), 'wfwf556.com': real() },
  l_NEG_self_link_and_next: { 'wfwf553.com': real().replace('</body>', '<img src="https://wfwf553.com/logo.png"><a href="https://wfwf556.com">예비</a></body>'), 'wfwf556.com': real() },
};
const want = { j_real_wfwf553: 'https://wfwf556.com', a_button_only: 'https://wfwf556.com', b_text_only: 'https://wfwf556.com', c_meta_refresh_new_name: 'https://wolftoon1.com', d_js_protocol_relative: 'https://wfwf556.com', e_chain_new_name: 'https://wolftoon1.com', f_big_no_words: 'https://wfwf556.com', g_NEG_normal_with_footer: 'https://wfwf553.com', h_NEG_unrelated_site: 'https://wfwf553.com', i_NEG_rich_mentions_down_next: 'https://wfwf553.com', k_silent_redirect: 'https://wfwf556.com', l_NEG_self_link_and_next: 'https://wfwf553.com' };
(async () => {
  let pass = 0;
  for (const [name, pages] of Object.entries(S)) {
    const store = { rrjo_signal_title: JSON.stringify({ wfwf: '늑대닷컴 - 최신 웹툰' }) }; let n = 0;
    const host = (u) => (/^https?:\/\/([^\/:?#]+)/i.exec(u) || [])[1];
    const ctx = { console, Date, Math, JSON, Promise, setTimeout, clearTimeout, Set, Object, String, Number, RegExp, Array,
      SharedPreferences: class { getString(k, d) { return store[k] ?? d } setString(k, v) { store[k] = v } get() {} },
      Client: class { async get(u) { n++; const p = pages[host(u)]; if (p == null) throw new Error('down'); return { statusCode: 200, body: p, headers: {} }; } },
      // WebView 흉내: 페이지가 있으면 열림(자동 이동이 있으면 그쪽으로 이동), 없으면 안 열림
      sendMessage: async (m, a) => { const u = JSON.parse(a)[0], p = pages[host(u)]; if (p == null) return ''; const mm = /url=([^"'>]+)|location\.href="([^"]+)"/.exec(p); if (mm) { let t = mm[1] || mm[2]; if (t.startsWith('//')) t = 'https:' + t; return 'moved:' + t.replace(/\/$/, ''); } return 'ok'; } };
    vm.createContext(ctx);
    vm.runInContext(engine + `
      const mangayomiSources=[{id:1,name:"WFWF",baseUrl:"https://wfwf553.com"}];
      class DefaultExtension { constructor(){this.source=mangayomiSources[0]} get baseUrl(){ return this.source.baseUrl } async getPopular(){ return this.baseUrl } }
      RRJO.install(DefaultExtension); this.E=DefaultExtension;`, ctx);
    const e = new ctx.E(); const got = await e.getPopular(1);
    const ok = got === want[name]; if (ok) pass++;
    console.log((ok ? 'PASS' : 'FAIL') + '  ' + name.padEnd(30) + ' → ' + got + (ok ? '' : '  (기대: ' + want[name] + ')') + '  요청 ' + n + '회');
  }
  console.log(`결과: ${pass}/${Object.keys(S).length}`);
})();
