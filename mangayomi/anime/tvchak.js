const mangayomiSources=[{id:1907345158,name:"\ud2f0\ube44\ucc29",lang:"ko",baseUrl:"https://tvchak208.com",version:"1.0.3",isNsfw:!1,itemType:1,isManga:!1}],USER_AGENT="Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36",CATEGORIES=[["2","\ub4dc\ub77c\ub9c8"],["1","\uc601\ud654"],["3","\uc608\ub2a5"],["4","\uc560\ub2c8"],["39","\uc20f\ub4dc"]],SORTS=[["","\uc2dc\uac04\uc21c"],["hits","\uc778\uae30\uc21c"]],MARKER="a[href*='/index.php/vod/']",text=(t,e)=>String((e?t?.selectFirst(e):t)?.text||"").replace(/\s+/g," ").trim(),attr=(t,e)=>String(t?.attr(e)||"").trim(),select=(t,e,r)=>({type_name:"SelectFilter",type:t,name:e,state:0,values:r.map(([t,e])=>({type_name:"SelectOption",name:e,value:t}))}),chosen=(t,e)=>{const r=(t||[]).find(t=>t.type===e);return r?.values?.[r.state]?.value||""};function base64(t){let e=0,r=0,s="";for(const i of String(t).replace(/=+$/,"")){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".indexOf(i);if(t<0)return"";e=e<<6|t,r+=6,r>=8&&(r-=8,s+=String.fromCharCode(e>>r&255))}return s}class DefaultExtension extends MProvider{get supportsLatest(){return!0}get client(){return this._client||(this._client=new Client({timeout:20,connectTimeout:8}))}pref(t){try{return String((new SharedPreferences).get(t)||"").trim()}catch(t){return""}}get baseUrl(){const t=this.pref("base_url").replace(/\/+$/,"");if(!t)return this.source.baseUrl;if(!/^https?:\/\/[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/i.test(t))throw new Error("http:// \ub610\ub294 https://\ub85c \uc2dc\uc791\ud558\ub294 \uc0ac\uc774\ud2b8 \uc8fc\uc18c\ub97c \uc785\ub825\ud574 \uc8fc\uc138\uc694.");return t}getSourcePreferences(){return[{key:"base_url",editTextPreference:{title:"\uc0ac\uc774\ud2b8 \uc8fc\uc18c",summary:`\ube44\uc6cc \ub450\uba74 ${this.source.baseUrl}. \uc8fc\uc18c\uac00 \ubc14\ub00c\uba74 tvchak<\ubc88\ud638>.com \uc744 \uc785\ub825\ud569\ub2c8\ub2e4.`,value:"",dialogTitle:"\uc0ac\uc774\ud2b8 \uc8fc\uc18c",dialogMessage:"\uc608: https://tvchak209.com"}}]}getHeaders(t){const e=/^https?:\/\/[^/?#]+/i.exec(String(t||""))?.[0]||this.baseUrl;return{"User-Agent":USER_AGENT,Referer:e+"/"}}path(t,e=!1){const r=String(t||"").trim().replace(/^https?:\/\/[^/]+/i,"").split(/[?#]/)[0],s=(e?/^\/index\.php\/vod\/play\/id\/\d+\/sid\/\d+\/nid\/\d+\.html$/:/^\/index\.php\/vod\/detail\/id\/\d+\.html$/).exec(r);if(!s)throw new Error(e?"\ud2f0\ube44\ucc29 \ud68c\ucc28 \uc8fc\uc18c\uac00 \uc544\ub2d9\ub2c8\ub2e4.":"\ud2f0\ube44\ucc29 \uc791\ud488 \uc8fc\uc18c\uac00 \uc544\ub2d9\ub2c8\ub2e4.");return s[0]}async webview(t,e="document.documentElement.outerHTML"){const r=`(function () { if (document.querySelector(${JSON.stringify(MARKER)})) window.flutter_inappwebview.callHandler("setResponse", String(${e})); })()`;let s="";try{s=String(await sendMessage("evaluateJavascriptViaWebview",JSON.stringify([this.baseUrl+t,{},[r],45]))||"")}catch(t){s=""}if(!s)throw new Error("\uc0ac\uc774\ud2b8 \ud655\uc778\uc744 \ud1b5\uacfc\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. \uc6f9\ubdf0 \ubc84\ud2bc\uc73c\ub85c \uc0ac\uc774\ud2b8\ub97c \ud55c \ubc88 \uc5f0 \ub4a4 \ub2e4\uc2dc \uc2dc\ub3c4\ud574 \uc8fc\uc138\uc694.");return s}async document(t){return new Document((await this.webview(t)).replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,"")).body}async listing(t,e,r){if(!Number.isSafeInteger(e)||e<1)throw new Error("\uc62c\ubc14\ub978 \ubaa9\ub85d \ud398\uc774\uc9c0\uac00 \uc544\ub2d9\ub2c8\ub2e4.");const s=await this.document(t),i=[],a=new Set;for(const t of s.select(r)){let e;try{e=this.path(attr(t.selectFirst("a"),"href"))}catch(t){continue}const r=t.selectFirst(".movie-title"),s=attr(r,"title")||text(r);if(!s||a.has(e))continue;a.add(e);const n=attr(t.selectFirst(".movie-post-lazyload"),"data-original");i.push({name:s,link:e,imageUrl:/^https?:\/\//.test(n)?n:""})}return{list:i,hasNextPage:s.select("a[href]").some(t=>new RegExp(`/page/${e+1}[/.]`).test(attr(t,"href")))}}category(t,e,r){return this.listing(`/index.php/vod/show/${e?`by/${e}/`:""}id/${t}${r>1?`/page/${r}`:""}.html`,r,".movie-list-item")}getPopular(t){return this.category(CATEGORIES[0][0],"hits",t)}getLatestUpdates(t){return this.category(CATEGORIES[0][0],"",t)}search(t,e,r){const s=String(t||"").trim().slice(0,100);return s?this.listing(`/index.php/vod/search/page/${e}/wd/${encodeURIComponent(s)}.html`,e,".vod-search-list .box"):this.category(chosen(r,"category")||CATEGORIES[0][0],chosen(r,"sort"),e)}getFilterList(){return[{type_name:"HeaderFilter",name:"\uac80\uc0c9\uc5b4\uac00 \uc788\uc73c\uba74 \ud544\ud130\ub294 \ubb34\uc2dc\ub429\ub2c8\ub2e4"},select("category","\ubd84\ub958",CATEGORIES),select("sort","\uc815\ub82c",SORTS)]}async getDetail(t){const e=this.path(t),r=await this.document(e),s=r.selectFirst("h1.movie-title"),i=attr(s,"title")||text(s);if(!i)throw new Error("\uc791\ud488 \uc815\ubcf4\ub97c \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. WebView\uc5d0\uc11c \uc811\uc18d\uc744 \ud655\uc778\ud558\uc138\uc694.");const a=[],n=new Set;for(const t of r.select("a.btn[href]")){let e;try{e=this.path(attr(t,"href"),!0)}catch(t){continue}e.includes("/sid/1/")&&!n.has(e)&&text(t)&&(n.add(e),a.push({name:text(t),url:e,dateUpload:null}))}if(!a.length)throw new Error("\ud68c\ucc28 \ubaa9\ub85d\uc744 \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");const o=attr(r.selectFirst(".poster img"),"src");return{name:i,link:e,imageUrl:/^https?:\/\//.test(o)?o:"",description:text(r,"#sum_tag"),author:r.select(".starLink a").map(t=>text(t)).filter(Boolean).join(", "),genre:r.select(".scroll-content a[href*='/search/class/']").map(t=>text(t)).filter(Boolean),status:5,chapters:a.reverse()}}async getVideoList(t){const e=await this.webview(this.path(t,!0),"JSON.stringify({player: window.player_aaaa || null, parse: ((window.MacPlayerConfig || {}).player_list || {})[(window.player_aaaa || {}).from] || null})");let r;try{r=JSON.parse(e)}catch(t){r={}}const[s,i=""]=String(r.player?.url||"").split("?srt"),a=String(r.parse?.parse||"");if(!/^https?:\/\/\S+$/.test(s)||!/^https?:\/\/\S+$/.test(a))throw new Error("\uc7ac\uc0dd \uc815\ubcf4\ub97c \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. WebView\uc5d0\uc11c \ud68c\ucc28 \ud398\uc774\uc9c0\ub97c \ud655\uc778\ud558\uc138\uc694.");const n=a+String(r.player.url),o=/^https?:\/\/[^/?#]+/.exec(a)[0],l=await this.client.get(n,{"User-Agent":USER_AGENT,Referer:`${this.baseUrl}/`});if(200!==l.statusCode)throw new Error(`\ud50c\ub808\uc774\uc5b4 \ud398\uc774\uc9c0 \uc694\uccad\uc5d0 \uc2e4\ud328\ud588\uc2b5\ub2c8\ub2e4 (HTTP ${l.statusCode}).`);const c=String(l.body||""),h=base64(/\bphpsiteEc\s*=\s*"([^"]+)"/.exec(c)?.[1]||""),p=/\bphpsitekey\s*=\s*"([^"]+)"/.exec(c)?.[1]||"";let d=p?base64(Array.from(h,(t,e)=>String.fromCharCode(t.charCodeAt(0)^p.charCodeAt(e%p.length))).join("")):"";try{d=decodeURIComponent(d.replace(/[%\x80-\xff]/g,t=>"%"+t.charCodeAt(0).toString(16).padStart(2,"0")))}catch(t){}if(d=d.replace(/[^\x00-\x7f]+/g,encodeURIComponent),!/^https?:\/\/[^\s"'<>]+$/.test(d))throw new Error("\uc601\uc0c1 \uc8fc\uc18c\ub97c \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");const u={"User-Agent":USER_AGENT,Referer:`${o}/`,Origin:o,Accept:"*/*"};if("function"!=typeof createHlsProxyUrl)throw new Error("\ud2f0\ube44\ucc29 \uc7ac\uc0dd\uc5d0\ub294 HLS \ud504\ub85d\uc2dc\ub97c \uc9c0\uc6d0\ud558\ub294 \ucd5c\uc2e0 Mangayomi\uac00 \ud544\uc694\ud569\ub2c8\ub2e4. \uc571\uc744 \uc5c5\ub370\uc774\ud2b8\ud574 \uc8fc\uc138\uc694.");const g=await createHlsProxyUrl(d,u);if("string"!=typeof g||!/^http:\/\/127\.0\.0\.1:\d+\//.test(g))throw new Error("HLS \ud504\ub85d\uc2dc\ub97c \uc2dc\uc791\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. Mangayomi\ub97c \uc5c5\ub370\uc774\ud2b8\ud574 \uc8fc\uc138\uc694.");const m=/\.mp4(?:[?#]|$)/i.test(d);return[{url:m?g.replace("/playlist.m3u8?","/video.mp4?"):g,originalUrl:d,quality:m?"MP4":"\uc790\ub3d9 (HLS)",headers:u,subtitles:/^https?:\/\/\S+$/.test(i)?[{file:i,label:"\ud55c\uad6d\uc5b4"}]:[]}]}}

/* RR-Jo 신호등 엔진: 현재 주소가 앱 요청으로 안 열리면 숨은 WebView로 한 번 더 확인하고,
   그래도 안 열릴 때만 번호 +1~+100을 50개씩 동시에 확인해서 정상/지연 주소로만 자동 변경한다.
   인증(Cloudflare) 필요 주소로는 바꾸지 않는다. */
const RRJO = (() => {
  const UA = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36";
  const MAP_KEY = "rrjo_signal_map", OK_KEY = "rrjo_signal_ok", RECHECK_MS = 10 * 60 * 1000;
  const prefs = () => new SharedPreferences();
  const readJson = (k) => { try { return JSON.parse(prefs().getString(k, "") || "{}") || {}; } catch (e) { return {}; } };
  const writeJson = (k, v) => { try { prefs().setString(k, JSON.stringify(v)); } catch (e) {} };
  const clean = (u) => String(u || "").trim().replace(/\/+$/, "");
  const hostOf = (u) => (/^https?:\/\/([^\/:?#]+)/i.exec(clean(u)) || [])[1] || "";
  // 주소에서 번호 자리 찾기: 호스트의 마지막 숫자 묶음 (예: blacktoon570.com, a101.aniweek.com, 020.bookkor.com)
  const parse = (u) => {
    const url = clean(u), host = hostOf(url);
    if (!host || /b-cdn\.net$/i.test(host)) return null;
    const m = /^(.*?)(\d+)(\D*)$/.exec(host);
    if (!m) return null;
    const pad = m[2].length > 1 && m[2][0] === "0" ? m[2].length : 0;
    const scheme = /^https?:\/\//i.exec(url)[0];
    return { num: Number(m[2]), make: (n) => scheme + m[1] + (pad ? String(n).padStart(pad, "0") : String(n)) + m[3] };
  };
  const isChallenge = (body) => /cf-chl-|cf-turnstile|challenge-platform|<title>\s*Just a moment/i.test(body || "");
  const isParked = (body) => /sedoparking|parkingcrew|dan\.com|domain\s+(?:is\s+)?for\s+sale|godaddy|도메인.{0,10}판매/i.test(body || "");
  // 앱 요청으로 상태 확인: ok(정상) / slow(지연) / auth(인증 필요) / down(안 열림)
  const probe = async (url, timeout = 6) => {
    const t0 = Date.now();
    let r;
    try { r = await new Client({ timeout }).get(clean(url) + "/", { "User-Agent": UA }); } catch (e) { return { state: "down", ms: Date.now() - t0 }; }
    const ms = Date.now() - t0, code = Number(r && r.statusCode) || 0, body = String((r && r.body) || "");
    if (isChallenge(body) && (code === 403 || code === 503 || code === 429 || code === 200)) return { state: "auth", ms, code };
    if (code >= 200 && code < 400 && body.length > 800 && !isParked(body)) return { state: ms > 4000 ? "slow" : "ok", ms, code };
    return { state: "down", ms, code };
  };
  // 숨은 WebView로 열어보기 (Cloudflare 확인을 WebView가 넘기면 살아있는 주소로 본다)
  const webAlive = async (url, timeout = 12) => {
    const host = hostOf(url).replace(/^www\./i, "");
    const js = "(function(){var n=0,t=setInterval(function(){n++;try{var h=location.hostname.replace(/^www\\./i,'');" +
      "if(h===" + JSON.stringify(host) + "&&document.readyState!=='loading'&&!/just a moment/i.test(document.title)" +
      "&&!document.querySelector('#challenge-running,#cf-chl-widget,.cf-turnstile,#challenge-form,#challenge-error-text')" +
      "&&document.body&&document.body.innerText.length>200){clearInterval(t);window.flutter_inappwebview.callHandler('setResponse','ok');}}catch(e){}},500);})()";
    try { return String(await sendMessage("evaluateJavascriptViaWebview", JSON.stringify([clean(url) + "/", { "User-Agent": UA }, [js], timeout])) || "") === "ok"; } catch (e) { return false; }
  };
  // +1~+range 를 size개씩 동시에 확인, 정상/지연 중 가장 낮은 번호 반환
  const scan = async (url, range = 100, size = 50) => {
    const p = parse(url);
    if (!p) return null;
    for (let s = 1; s <= range; s += size) {
      const nums = [];
      for (let k = s; k < s + size && k <= range; k++) nums.push(p.num + k);
      const res = await Promise.all(nums.map(async (n) => ({ n, url: p.make(n), ...(await probe(p.make(n))) })));
      const good = res.filter((x) => x.state === "ok" || x.state === "slow").sort((a, b) => a.n - b.n);
      if (good.length) return good[0];
    }
    return null;
  };
  // 신호등 판정 한 번: 현재 주소 → (안 열리면) WebView → (그래도 안 열리면) 번호 탐색
  const check = async (url, noScan = false, first = null) => {
    const r = first || (await probe(url));
    if (r.state !== "down") return { ...r, url: clean(url) };
    if (await webAlive(url)) return { state: "web", url: clean(url), ms: r.ms };
    const found = noScan ? null : await scan(url);
    if (found) return { state: "moved", url: found.url, ms: found.ms, from: clean(url), found: found.state };
    return { state: "down", url: clean(url), ms: r.ms };
  };
  const learned = (orig) => { const m = readJson(MAP_KEY); return m[clean(orig)] || orig; };
  const ensure = async (ext, origGet) => {
    try {
      const orig = clean(origGet.call(ext));
      if (!parse(orig)) return;
      const cur = learned(orig), ok = readJson(OK_KEY);
      if (ok.url === cur && Date.now() - Number(ok.t || 0) < RECHECK_MS) return;
      const r = await check(cur);
      if (r.state === "moved") {
        const m = readJson(MAP_KEY); m[orig] = r.url; writeJson(MAP_KEY, m);
        writeJson(OK_KEY, { url: r.url, t: Date.now() });
      } else if (r.state !== "down") writeJson(OK_KEY, { url: cur, t: Date.now() });
    } catch (e) {}
  };
  // 소스 클래스에 설치: baseUrl을 학습된 주소로 바꾸고, 사이트에 접속하는 함수 앞에서 한 번 점검
  const install = (Cls) => {
    const proto = Cls.prototype;
    const d = Object.getOwnPropertyDescriptor(proto, "baseUrl");
    if (!d || !d.get) return;
    const origGet = d.get;
    Object.defineProperty(proto, "baseUrl", { configurable: true, get() { const o = origGet.call(this); return parse(o) ? learned(o) : o; } });
    if (typeof proto.siteUrl === "function") { const f = proto.siteUrl; proto.siteUrl = function (...a) { const o = f.apply(this, a); return parse(o) ? learned(o) : o; }; }
    for (const name of ["getPopular", "getLatestUpdates", "search", "getDetail", "getPageList", "getVideoList", "getHtmlContent"]) {
      const f = proto[name];
      if (typeof f !== "function") continue;
      proto[name] = async function (...a) { await ensure(this, origGet); return f.apply(this, a); };
    }
  };
  return { probe, webAlive, scan, check, install, parse, clean };
})();
RRJO.install(DefaultExtension);
