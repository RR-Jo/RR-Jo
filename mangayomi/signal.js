const mangayomiSources=[{"id": 1287404101, "name": "토끼 신호등 만화", "lang": "ko", "baseUrl": "https://github.com/RR-Jo/RR-Jo", "version": "1.0.1", "isNsfw": false, "hasCloudflare": false, "itemType": 0, "isManga": true, "additionalParams": "{\"tab\": \"manga\"}"}, {"id": 1287404102, "name": "토끼 신호등 애니", "lang": "ko", "baseUrl": "https://github.com/RR-Jo/RR-Jo", "version": "1.0.1", "isNsfw": false, "hasCloudflare": false, "itemType": 1, "isManga": false, "additionalParams": "{\"tab\": \"anime\"}"}, {"id": 1287404103, "name": "토끼 신호등 소설", "lang": "ko", "baseUrl": "https://github.com/RR-Jo/RR-Jo", "version": "1.0.1", "isNsfw": false, "hasCloudflare": false, "itemType": 2, "isManga": false, "additionalParams": "{\"tab\": \"novel\"}"}];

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
const SIGNAL_SITES = {
  manga: [
    ["blacktoon", "Blacktoon", "https://blacktoon570.com"],
    ["goodtoon", "Goodtoon", "https://www.goodtoon014.com"],
    ["wfwf", "WFWF", "https://wfwf553.com"],
    ["xtoon", "xtoon", "https://newxtoon5.com"],
    ["toki", "Toki", "https://toki38.com"],
    ["sbxh", "SBXH", "https://sbxh9.com"],
    ["newtoki", "Newtoki", "https://newtoki1.org"],
    ["toon11", "11toon", "https://www.11toon.com", true],
  ],
  anime: [
    ["anilife", "Anilife", "https://anilife01.tv"],
    ["aniweek", "애니위크", "https://a101.aniweek.com"],
    ["tvchak", "티비착", "https://tvchak208.com"],
    ["tvroom", "티비룸", "https://tvroom51.org"],
    ["tvwiki", "티비위키", "https://tvwiki70.net"],
    ["tvmon", "티비몬", "https://tvmon1.com"],
    ["linkani", "링크애니", "https://linkani.tv", true],
    ["ohli24", "애니24", "https://www.ohli24.net", true],
  ],
  novel: [
    ["bookkor", "BOOKKOR", "https://020.bookkor.com"],
    ["toki", "Toki", "https://toki38.com"],
    ["sbxh", "SBXH", "https://sbxh9.com"],
    ["newtoki", "Newtoki", "https://newtoki1.org"],
  ],
};
const SIGNAL_LABEL = {
  ok: ["🟢", "정상"], slow: ["🟡", "지연"], auth: ["🔐", "인증 필요"], web: ["🔐", "WebView로 열림, 번호 유지"],
  moved: ["🔄", "새 주소 찾음"], down: ["🔴", "안 열림"],
};
const ICON_BASE = "https://raw.githubusercontent.com/RR-Jo/RR-Jo/main/mangayomi/icons/";
class DefaultExtension extends MProvider {
  get tab() { try { return JSON.parse(this.source.additionalParams || "{}").tab || "manga"; } catch (e) { return "manga"; } }
  get prefs() { return new SharedPreferences(); }
  load(k) { try { return JSON.parse(this.prefs.getString(k, "") || "{}") || {}; } catch (e) { return {}; } }
  save(k, v) { try { this.prefs.setString(k, JSON.stringify(v)); } catch (e) {} }
  async run() {
    const sites = SIGNAL_SITES[this.tab] || [];
    const known = this.load("rrjo_signal_sites");
    const urls = sites.map(([key, , def]) => known[key] || def);
    const first = await Promise.all(urls.map((u) => RRJO.probe(u)));
    // 안 열린 것만 WebView 확인 (WebView는 한 번에 하나씩, 12초 제한)
    const web = [];
    for (let i = 0; i < sites.length; i++) web[i] = first[i].state === "down" ? await RRJO.webAlive(urls[i]) : false;
    // 그래도 안 열린 사이트들은 번호 탐색을 동시에
    const results = await Promise.all(sites.map(async ([key, label, def, fixed], i) => {
      let r;
      if (first[i].state !== "down") r = { ...first[i], url: urls[i] };
      else if (web[i]) r = { state: "web", url: urls[i], ms: first[i].ms };
      else {
        const f = fixed ? null : await RRJO.scan(urls[i]);
        r = f ? { state: "moved", url: f.url, ms: f.ms, from: urls[i] } : { state: "down", url: urls[i], ms: first[i].ms };
      }
      if (r.state === "moved") known[key] = r.url;
      return { key, label, def, fixed: !!fixed, ...r };
    }));
    this.save("rrjo_signal_sites", known);
    this.save("rrjo_signal_last", { t: Date.now(), results });
    return results;
  }
  item(r) {
    const [e, word] = SIGNAL_LABEL[r.state] || ["⚪", r.state];
    const host = r.url.replace(/^https?:\/\//, "");
    const sec = r.ms ? ` ${(r.ms / 1000).toFixed(1)}초` : "";
    const extra = r.state === "moved" ? ` (${r.from.replace(/^https?:\/\//, "")} → ${host})` : ` ${host}`;
    return { name: `${e} ${r.label} · ${word}${r.state === "ok" || r.state === "slow" ? sec : ""}${extra}`, link: "/signal/" + r.key, imageUrl: ICON_BASE + this.tab + "signal.png" };
  }
  async getPopular(page) {
    if (page > 1) return { list: [], hasNextPage: false };
    const results = await this.run();
    return { list: results.map((r) => this.item(r)), hasNextPage: false };
  }
  getLatestUpdates(page) { return this.getPopular(page); }
  search(query, page, filters) { return this.getPopular(page); }
  async getDetail(url) {
    const key = String(url).split("/").pop();
    const last = this.load("rrjo_signal_last");
    const r = (last.results || []).find((x) => x.key === key);
    if (!r) return { name: key, description: "목록을 새로고침한 뒤 다시 열어줘.", status: 5, chapters: [] };
    const [e, word] = SIGNAL_LABEL[r.state] || ["⚪", r.state];
    const lines = [
      `${e} ${word}`,
      `지금 주소: ${r.url}`,
      r.state === "moved" ? `이전 주소: ${r.from} (해당 소스도 다음 접속 때 스스로 이 주소로 바꿈)` : "",
      r.fixed ? "주소가 고정된 사이트라 번호 탐색은 안 함" : "안 열리면 +1~+100 번호를 50개씩 동시에 확인, 정상/지연 주소로만 바꿈",
      `확인 시각: ${new Date(last.t).toLocaleString("ko-KR")}`,
    ].filter(Boolean);
    return { name: this.item(r).name, imageUrl: ICON_BASE + this.tab + "signal.png", description: lines.join("\n"), status: 5, genre: [], chapters: [] };
  }
  async getPageList(url) { return []; }
  async getVideoList(url) { return []; }
  async getHtmlContent(name, url) { return ""; }
  getFilterList() { return []; }
  getSourcePreferences() { return []; }
}
