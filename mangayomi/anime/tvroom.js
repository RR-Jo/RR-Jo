const mangayomiSources=[{id:1612480357,name:"\ud2f0\ube44\ub8f8",lang:"ko",baseUrl:"https://tvroom53.org",version:"1.0.23",isNsfw:!1,hasCloudflare:!0,itemType:1,isManga:!1}],CloudflarePage={challenge:e=>/cf-chl-|cf-turnstile|<title>\s*Just a moment|id="challenge-(?:running|form|error-text)"/i.test(String(e||"")),only(e){if(void 0===e._webview)try{e._webview="1"===(new SharedPreferences).getString("webview","")}catch(t){e._webview=!1}return e._webview},remember(e){e._webview=!0;try{(new SharedPreferences).setString("webview","1")}catch(e){}},async read(e,t,r,s){if(!this.only(e))try{const i=await e.client.get(t,r),n=String(i.body||"");if(!this.challenge(n)&&403!==i.statusCode&&503!==i.statusCode){if(i.statusCode<200||i.statusCode>=300)throw new Error(`${s} \uc694\uccad\uc5d0 \uc2e4\ud328\ud588\uc2b5\ub2c8\ub2e4 (HTTP ${i.statusCode}).`);return n}this.remember(e)}catch(t){if(!/cloudflare/i.test(String(t?.message||t)))throw t;this.remember(e)}return this.webview(t)},async webview(e){let t="";try{t=String(await sendMessage("evaluateJavascriptViaWebview",JSON.stringify([e,{},['(function () { if (!/just a moment/i.test(document.title) && !document.querySelector("#challenge-running, #cf-chl-widget, .cf-turnstile, #challenge-form, #challenge-error-text")) window.flutter_inappwebview.callHandler("setResponse", document.documentElement.outerHTML); })()'],60]))||"")}catch(e){t=""}if(!t||this.challenge(t))throw new Error("Cloudflare \ud655\uc778\uc744 \uc790\ub3d9\uc73c\ub85c \ud1b5\uacfc\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. \uc6f9\ubdf0 \ubc84\ud2bc\uc73c\ub85c \uc0ac\uc774\ud2b8\ub97c \uc5f4\uc5b4 \ud655\uc778\uc744 \ud55c \ubc88 \ud1b5\uacfc\ud55c \ub4a4 \ub2e4\uc2dc \uc2dc\ub3c4\ud574 \uc8fc\uc138\uc694.");return t}},USER_AGENT="Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36",CATEGORIES=[["\ub4dc\ub77c\ub9c8","\ub4dc\ub77c\ub9c8"],["\uc601\ud654","\uc601\ud654"],["TV\uc608\ub2a5","TV\uc608\ub2a5"],["\uc74c\uc545\ud504\ub85c","\uc74c\uc545\ud504\ub85c"],["\uc560\ub2c8","\uc560\ub2c8"],["\uc2dc\uc0ac\ub2e4\ud050","\uc2dc\uc0ac/\ub2e4\ud050"]],text=(e,t)=>String((t?e.selectFirst(t):e)?.text||"").replace(/\s+/g," ").trim(),attr=(e,t)=>String(e?.attr(t)||"").trim();class DefaultExtension extends MProvider{get supportsLatest(){return!0}pref(e){try{return String((new SharedPreferences).get(e)||"")}catch(e){return""}}get configuredBaseUrl(){const e=this.pref("base_url").trim().replace(/\/+$/,"");if(!e)return this.source.baseUrl;if(!/^https?:\/\/[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::[0-9]{1,5})?$/i.test(e))throw new Error("http:// \ub610\ub294 https://\ub85c \uc2dc\uc791\ud558\ub294 \uc0ac\uc774\ud2b8 \uc8fc\uc18c\ub97c \uc785\ub825\ud574 \uc8fc\uc138\uc694.");return e}get baseUrl(){const e=this.configuredBaseUrl;return this._redirectSite?.from===e?this._redirectSite.to:e}get client(){return this._client||(this._client=new Client({timeout:20,connectTimeout:8}))}getHeaders(e){const t=/^https?:\/\/[^/?#]+/i.exec(String(e||""))?.[0]||this.baseUrl;return{"User-Agent":USER_AGENT,Referer:t+"/"}}getSourcePreferences(){return[{key:"base_url",editTextPreference:{title:"\uc0ac\uc774\ud2b8 \uc8fc\uc18c",summary:"\uc8fc\uc18c\uac00 \ubc14\ub00c\uba74 \uc0c8 \uc8fc\uc18c\ub97c \ub123\uc5b4 \uc8fc\uc138\uc694. \ube44\uc6cc \ub450\uba74 \uae30\ubcf8 \uc8fc\uc18c\ub97c \uc501\ub2c8\ub2e4.",value:"",dialogTitle:"\uc0ac\uc774\ud2b8 \uc8fc\uc18c",dialogMessage:"\uc608: https://tvroom53.org/"}}]}path(e,t=!1){let r=String(e).trim().replace(/^https?:\/\/[^/]+(?=\/)/i,"").replace(/&amp;/g,"&").split(/[?#]/)[0];try{r=decodeURIComponent(r)}catch(e){}const s=/^\/video\/([^/]+?)(?:\/([^/]+?))?\/?$/.exec(r);if(!s||t&&!s[2])throw new Error(t?"\uc62c\ubc14\ub978 \ud68c\ucc28 \uc8fc\uc18c\uac00 \uc544\ub2d9\ub2c8\ub2e4.":`\uc798\ubabb\ub41c \uc791\ud488 \uc8fc\uc18c\uc785\ub2c8\ub2e4: ${e}`);return{slug:s[1],episode:s[2]||"",series:`/video/${s[1]}`}}encode(e){return String(e).replace(/[^\x00-\x7f]+/g,e=>encodeURIComponent(e))}async html(e){if(CloudflarePage.only(this))return CloudflarePage.webview(this.baseUrl+this.encode(e));const t=this._pageClient||(this._pageClient=new Client({timeout:20,connectTimeout:8,followRedirects:!1,useDartHttpClient:!0}));let r;for(let s=0;s<6;s++){try{r=await t.get(this.baseUrl+this.encode(e),{Referer:this.baseUrl+"/"})}catch(t){if(!/cloudflare/i.test(String(t?.message||t)))throw t;return CloudflarePage.remember(this),CloudflarePage.webview(this.baseUrl+this.encode(e))}if(![301,302,303,307,308].includes(r.statusCode))break;let s=String(Object.entries(r.headers||{}).find(([e])=>"location"===e.toLowerCase())?.[1]||"");if(/^[\x00-\xff]*$/.test(s))try{s=decodeURIComponent([...s].map(e=>"%"+e.charCodeAt(0).toString(16).padStart(2,"0")).join(""))}catch(e){}const i=/^https:\/\/(tvroom\d+\.org)(\/.*)?$/i.exec(s);if(i&&/^https:\/\/tvroom\d+\.org$/i.test(this.baseUrl)?(this._redirectSite={from:this.configuredBaseUrl,to:"https://"+i[1].toLowerCase()},e=i[2]||"/"):e=s.startsWith(this.baseUrl+"/")?s.slice(this.baseUrl.length):s,!/^\/(?!\/)/.test(e))throw new Error("\uc0ac\uc774\ud2b8 \uc774\ub3d9 \uc8fc\uc18c\uac00 \uc62c\ubc14\ub974\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4.")}if([403,503].includes(r.statusCode)||CloudflarePage.challenge(r.body))return CloudflarePage.remember(this),CloudflarePage.webview(this.baseUrl+this.encode(e));if(200!==r.statusCode)throw new Error(`\uc0ac\uc774\ud2b8 \uc694\uccad\uc5d0 \uc2e4\ud328\ud588\uc2b5\ub2c8\ub2e4 (HTTP ${r.statusCode}).`);return r.body}async document(e){return new Document((await this.html(e)).replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,"")).body}cards(e){const t=new Map;for(const r of[...e.select(".v-item"),...e.select(".search-result-item")]){const e=r.selectFirst("a[href]");let s;try{s=this.path(attr(e,"href")).series}catch(e){continue}const i=r.selectFirst("img"),n=attr(e,"aria-label")||text(r,".v-item-title")||text(r,".title")||attr(i,"alt");if(!n||t.has(s))continue;const a=attr(i,"data-src")||attr(i,"src");t.set(s,{name:n,link:s,imageUrl:/^https?:\/\//i.test(a)?a:""})}return[...t.values()]}async listing(e,t){if(!Number.isSafeInteger(t)||t<1)throw new Error("\uc62c\ubc14\ub978 \ubaa9\ub85d \ud398\uc774\uc9c0\uac00 \uc544\ub2d9\ub2c8\ub2e4.");const r=await this.document(`${e}?page=${t}`),s=this.cards(r),i=Math.max(0,...r.select("a.page-link[href]").map(e=>Number(/[?&]page=(\d+)/.exec(attr(e,"href"))?.[1]||0)));return{list:s,hasNextPage:s.length>0&&i>t}}getPopular(e){return this.listing("/video/\ub4dc\ub77c\ub9c8",e)}async getLatestUpdates(e){return 1!==e?{list:[],hasNextPage:!1}:{list:this.cards(await this.document("/")),hasNextPage:!1}}search(e,t,r){const s=String(e||"").trim();if(s)return this.listing(`/search/${encodeURIComponent(s)}`,t);const i=(r||[]).find(e=>"category"===e.type);return this.listing(`/video/${i?.values?.[i.state]?.value||"\ub4dc\ub77c\ub9c8"}`,t)}getFilterList(){return[{type_name:"HeaderFilter",name:"\uac80\uc0c9\uc5b4\uac00 \uc788\uc73c\uba74 \ubd84\ub958\ub294 \ubb34\uc2dc\ub429\ub2c8\ub2e4"},{type_name:"SelectFilter",type:"category",name:"\ubd84\ub958",state:0,values:CATEGORIES.map(([e,t])=>({type_name:"SelectOption",name:t,value:e}))}]}async getDetail(e){const{series:t}=this.path(e),r=await this.document(t),s=text(r,".episode-list a.episode-item-active"),i=text(r,"h1"),n=text(r,".play-box-side .detail-title strong")||(s&&i.endsWith(` - ${s}`)?i.slice(0,-s.length-3):i).trim();if(!n)throw new Error("\uc791\ud488 \uc815\ubcf4\ub97c \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. WebView\uc5d0\uc11c \uc811\uc18d\uc744 \ud655\uc778\ud558\uc138\uc694.");const a=[],o=new Set;for(const e of r.select(".episode-list a.episode-item")){let t;try{const r=this.path(attr(e,"href"),!0);t=`${r.series}/${r.episode}`}catch(e){continue}const r=text(e);if(!r||o.has(t))continue;o.add(t);const s=/(\d{2})(\d{2})(\d{2})$/.exec(r),i=s&&s[2]>=1&&s[2]<=12&&s[3]>=1&&s[3]<=31;a.push({name:r,url:t,dateUpload:i?String(Date.UTC(2e3+Number(s[1]),s[2]-1,Number(s[3]))):null})}if(!a.length)throw new Error("\ud68c\ucc28 \ubaa9\ub85d\uc744 \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");const l={};for(const e of r.select(".detail-info-row"))l[text(e,".detail-info-row-side").replace(/:$/,"")]=e.select("a").map(e=>text(e)).filter(Boolean);const c=r.selectFirst(".detail-pic img"),h=attr(c,"data-src")||attr(c,"src"),u=(l["\ucd9c\uc5f0"]||[]).join(", ");return{name:n,link:t,imageUrl:/^https?:\/\//.test(h)?h:"",description:text(r,".detail-desc")+(u?`\n\ucd9c\uc5f0: ${u}`:""),author:(l["\uac10\ub3c5"]||[]).join(", "),genre:[...l["\uc7a5\ub974"]||[],...l["\uad6d\uac00"]||[]],status:5,chapters:a}}async getVideoList(e){const{series:t,episode:r}=this.path(e,!0),s=await this.document(`${t}/${r}`),i=attr(s.selectFirst("iframe#view_iframe"),"src");if(!/^https:\/\//.test(i))throw new Error("\uc7ac\uc0dd \uc815\ubcf4\ub97c \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. WebView\uc5d0\uc11c \ud68c\ucc28 \ud398\uc774\uc9c0\ub97c \ud655\uc778\ud558\uc138\uc694.");const n=i.replace(/^(https?:\/\/[^/]+).*/,"$1"),a={"User-Agent":USER_AGENT,Referer:n+"/",Origin:n,Accept:"*/*"},o=await this.client.get(i,{"User-Agent":USER_AGENT,Referer:this.baseUrl+"/"});if(200!==o.statusCode)throw new Error(`\ud50c\ub808\uc774\uc5b4 \ud398\uc774\uc9c0 \uc694\uccad\uc5d0 \uc2e4\ud328\ud588\uc2b5\ub2c8\ub2e4 (HTTP ${o.statusCode}).`);const l=/https?:\/\/[^"'\s<>\\]+\/stream\/m3u8\/[^"'\s<>\\]+/.exec(String(o.body).replace(/\\\//g,"/"))?.[0];if(!l)throw new Error("\uc601\uc0c1 \uc8fc\uc18c(m3u8)\ub97c \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");const c=await this.client.get(l,a);if(200!==c.statusCode||!/^#EXTM3U/.test(String(c.body).trim()))throw new Error("\uc7ac\uc0dd \ubaa9\ub85d\uc744 \ubc1b\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. \ud68c\ucc28\ub97c \ub2e4\uc2dc \uc5f4\uc5b4 \uc8fc\uc138\uc694.");const h={...a},u=/#EXT-X-KEY:[^\n]*URI="(https?:\/\/[^"]+)"/.exec(c.body)?.[1];if(u){const e=await this.client.get(u,a);if(200!==e.statusCode)throw new Error(`\uc7ac\uc0dd \ud0a4\ub97c \ubc1b\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4 (HTTP ${e.statusCode}).`);h["X-Hls-Key"]=this.unscramble(e.body)}if("function"!=typeof createHlsProxyUrl)throw new Error("\ud2f0\ube44\ub8f8 \uc7ac\uc0dd\uc5d0\ub294 HLS \ud504\ub85d\uc2dc\ub97c \uc9c0\uc6d0\ud558\ub294 \ucd5c\uc2e0 Mangayomi\uac00 \ud544\uc694\ud569\ub2c8\ub2e4. \uc571\uc744 \uc5c5\ub370\uc774\ud2b8\ud574 \uc8fc\uc138\uc694.");const d=await createHlsProxyUrl(l,h);if("string"!=typeof d||!/^http:\/\/127\.0\.0\.1:\d+\//.test(d))throw new Error("HLS \ud504\ub85d\uc2dc\ub97c \uc2dc\uc791\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. Mangayomi\ub97c \uc5c5\ub370\uc774\ud2b8\ud574 \uc8fc\uc138\uc694.");return[{url:d,originalUrl:l,quality:"\uc790\ub3d9 (HLS)",headers:a}]}unscramble(e){const t=String(e||"");if(16===t.length&&!/^[A-Za-z0-9+/=\s]+$/.test(t))return hex(bytesOf(t));let r;try{r=JSON.parse(String.fromCharCode(...base64Bytes(t)))}catch(e){r=null}const s=r?.rule,i=s?.segment_sizes,n=s?.permutation,a=Number(s?.noise_length||0);if(!Array.isArray(i)||!Array.isArray(n)||n.length!==i.length||[...n].sort((e,t)=>e-t).some((e,t)=>e!==t))throw new Error("\uc9c0\uc6d0\ud558\uc9c0 \uc54a\ub294 \uc7ac\uc0dd \ud0a4 \ud615\uc2dd\uc785\ub2c8\ub2e4.");const o=base64Bytes(String(r.encrypted_key||"")),l=new Array(n.length);let c=0;i.forEach((e,t)=>{l[n[t]]=o.slice(c,c+e),c+=e+a});const h=l.flat();if(h.length!==(Number(s.key_length)||16)||c>o.length)throw new Error("\uc7ac\uc0dd \ud0a4\ub97c \ubcf5\uc6d0\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");return hex(h)}}function bytesOf(e){const t=[];for(let r=0;r<e.length;r++)t.push(255&e.charCodeAt(r));return t}function hex(e){return e.map(e=>e.toString(16).padStart(2,"0")).join("")}function base64Bytes(e){const t=String(e).replace(/-/g,"+").replace(/_/g,"/").replace(/[^A-Za-z0-9+/]/g,""),r=[];let s=0,i=0;for(const e of t)i=i<<6|"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".indexOf(e),s+=6,s>=8&&(s-=8,r.push(i>>s&255),i&=(1<<s)-1);return r}


/* RR-Jo 신호등 엔진(1.0.13: Cloudflare를 안 쓰는 소스(티비착 등)는 진짜 확인창을 봤을 때만 Cloudflare 안내를 띄움. 그 밖의 오류(HTTP 403 등)는 원래 오류 문구 그대로. 1.0.12: 설정 화면에 덧붙이던 "지금 쓰는 주소"·"점검 끄기" 줄을 뺌. 망가요미 0.9.615에서 이 줄 때문에 소스를 누르거나 설정을 열면 앱이 튕겼음. 1.0.11: 요청이 끝난 뒤에도 7초 타이머가 남아 있다가, 앱이 소스를 닫은 뒤 터지며 앱이 통째로 튕기는 폰이 있음 → 요청이 끝나면 타이머를 바로 지우고, 지울 수 없는 앱에선 타이머를 아예 안 씀. 설정에 "자동 주소 점검 끄기" 추가. 1.0.10: 소스를 누르면 목록·최신 요청이 동시에 들어와 각자 숨은 웹뷰+주소 100개 탐색을 따로 돌려 폰에 따라 앱이 튕기던 문제 → 점검은 한 번에 하나만(다른 요청은 기다렸다 결과 공유), 숨은 웹뷰는 동시에 하나만, 번호 탐색은 30분에 한 번·동시 4개로 줄임. 1.0.9: Cloudflare 확인이 필요한 사이트는 몇 분씩 기다리지 않고 약 7초 안에 안내 문구를 바로 띄움. 1.0.8: Cloudflare 확인을 웹뷰에서 통과하면 앱 요청도 그 통과 기록(쿠키+웹뷰 브라우저 이름)을 쓰도록, 먼저 브라우저 이름(User-Agent)을 빼고 요청하고 막힐 때만 고정 이름으로 다시 요청. 1.0.7: 앱이 리다이렉트를 몰래 따라가 새 주소 화면을 받은 경우도 새 주소로 바꿈, 오류 나면 다음 재시도 때 바로 재점검. 1.0.6: 설정 맨 위에 "지금 쓰는 주소" 표시 + Cloudflare 확인창 안내 문구. 1.0.5: 안내 페이지 여러 형태 인식): 현재 주소가 앱 요청으로 안 열리면 숨은 WebView로 한 번 더 확인하고,
   그래도 안 열릴 때만 번호 +1~+100을 50개씩 동시에 확인해서 정상/지연 주소로만 자동 변경한다.
   인증(Cloudflare) 필요 주소로는 바꾸지 않는다. */
const RRJO = (() => {
  const UA = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36";
  const MAP_KEY = "rrjo_signal_map2", OK_KEY = "rrjo_signal_ok2", TITLE_KEY = "rrjo_signal_title", LOG_KEY = "rrjo_signal_log", SCAN_KEY = "rrjo_signal_scan", WEB_KEY = "rrjo_signal_web", RECHECK_MS = 10 * 60 * 1000;
  // 1.0.10: 앱 과부하(튕김) 방지 값. 점검 중 표시는 90초, 숨은 웹뷰 잠금은 25초, 번호 탐색은 같은 주소 30분에 한 번
  const BUSY_MS = 90 * 1000, WEB_LOCK_MS = 25 * 1000, SCAN_GAP_MS = 30 * 60 * 1000;
  const running = {};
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
  const blocked = (r) => { const c = Number(r && r.statusCode) || 0; return c === 403 || c === 429 || c === 503 || isChallenge(r && r.body); };
  const isParked = (body) => /sedoparking|parkingcrew|dan\.com|domain\s+(?:is\s+)?for\s+sale|godaddy|도메인.{0,10}판매/i.test(body || "");
  // 앱 요청으로 상태 확인: ok(정상) / slow(지연) / auth(인증 필요) / down(안 열림)
  const titleOf = (body) => String((/<title[^>]*>([\s\S]*?)<\/title>/i.exec(body || "") || [])[1] || "").replace(/\s+/g, " ").trim();
  const words = (t) => String(t).split(/[^0-9A-Za-z가-힣]+/).filter((w) => w.length >= 2 && !/^\d+$/.test(w));
  // 시간 제한: 앱 Client가 제한을 무시해도 7초면 끊는다
  // 숫자만 뺀 주소 이름 (toki39.com → toki.com): 번호만 바뀐 같은 사이트인지 볼 때 씀
  const stem = (h) => String(h || "").toLowerCase().replace(/^www\./, "").replace(/\d+/g, "");
  const numOf = (h) => Number((/(\d+)\D*$/.exec(String(h || "")) || [])[1] || -1);
  const originOf = (u, base) => { const m = /^(https?:\/\/[^\/?#]+)/i.exec(String(u || "").trim()); if (m) return m[1].toLowerCase(); return /^\/\//.test(String(u || "").trim()) ? ("https:" + String(u).trim()).replace(/^(https:\/\/[^\/?#]+).*$/i, "$1").toLowerCase() : ""; };
  // 앱 요청이 다른 주소로 넘어갔는지 찾기: 리다이렉트(Location), 앱이 따라간 최종 주소, 본문의 대표 주소(canonical/og:url)
  const movedTarget = (r, url, code, body) => {
    const host = hostOf(url).toLowerCase(), cands = [];
    const hs = r.headers || {};
    for (const k of Object.keys(hs)) if (k.toLowerCase() === "location") cands.push(hs[k]);
    for (const v of [r.request && r.request.url, r.url, r.finalUrl, r.realUrl]) if (v) cands.push(v);
    for (const c of cands) { const o = originOf(c); if (o && hostOf(o) !== host && !/b-cdn\.net$/i.test(hostOf(o))) return { to: o, how: "redirect" }; }
    if (code >= 200 && code < 300) {
      const m = /<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)|<meta[^>]+property=["']og:url["'][^>]*content=["']([^"']+)/i.exec(body || "");
      const o = m ? originOf(m[1] || m[2]) : "";
      if (o && hostOf(o) !== host && stem(hostOf(o)) === stem(host) && numOf(hostOf(o)) > numOf(host)) return { to: o, how: "canonical" };
      // 앱이 리다이렉트를 몰래 따라가서 새 주소 화면을 받은 경우(예: blacktoon570 → blacktoon571):
      // 본문 속 주소가 지금 주소는 한 번도 안 나오고, 번호만 더 큰 같은 사이트 주소만 나오면 그쪽으로 옮겨 간 것으로 본다
      const hs2 = (String(body || "").match(/https?:\/\/[a-z0-9][a-z0-9.-]*[a-z0-9]/gi) || []).map((u) => hostOf(u).toLowerCase().replace(/^www\./, ""));
      const me = host.replace(/^www\./, "");
      if (parse("https://" + me) && !hs2.includes(me)) {
        const cnt = {};
        for (const h of hs2) if (h !== me && stem(h) === stem(me) && numOf(h) > numOf(me)) cnt[h] = (cnt[h] || 0) + 1;
        const best = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a] || numOf(b) - numOf(a))[0];
        if (best) return { to: "https://" + best, how: "selfref" };
      }
    }
    return null;
  };
  // ── 주소 안내 페이지 인식 ──
  // 안내 문구 (한국어/영어)
  const NOTICE_RE = /주소\s*안내|새로운?\s*(?:주소|도메인)|최신\s*(?:주소|도메인)|(?:주소|도메인).{0,8}(?:변경|이전|이동|업데이트|바뀌)|접속\s*(?:주소|경로)|이사\s*했|이전\s*했|이동\s*했|바로\s*가기|접속\s*하기|new\s+(?:address|domain|url)|(?:has|have)\s+moved|moved\s+to/i;
  // 사이트 주소로 보지 않을 곳 (메신저·SNS·검색·라이브러리 CDN 등)
  const SKIP_HOST = /(?:^|\.)(?:t\.me|telegram\.(?:me|org)|twitter\.com|x\.com|facebook\.com|instagram\.com|youtube\.com|youtu\.be|google\.[a-z.]+|googleapis\.com|gstatic\.com|googletagmanager\.com|google-analytics\.com|doubleclick\.net|cloudflare\.com|cloudflareinsights\.com|jsdelivr\.net|unpkg\.com|cdnjs\.com|jquery\.com|bootstrapcdn\.com|fontawesome\.com|w3\.org|schema\.org|ogp\.me|kakao\.com|naver\.com|daum\.net|github\.com|githubusercontent\.com|discord\.(?:gg|com)|wikipedia\.org|apple\.com|microsoft\.com|mozilla\.org|b-cdn\.net|1\.1\.1\.1|one\.one\.one\.one|warp\.plus|histats\.com|disqus\.com|gravatar\.com|wp\.com|wordpress\.org|bit\.ly|linktr\.ee)$/i;
  const TLD = "(?:com|net|org|tv|me|io|co|kr|xyz|top|site|link|app|cc|to|in|info|club|online|shop|live|pro|vip|one|biz|ws|la|bz|fun|life|world|zone|space|today|ink|asia|moe|cloud|wiki|art|lol|best|icu|cyou|sbs|day|pw|tw|jp|ru|vn|ph|io)";
  // 주소를 일부러 끊어 쓴 것 되돌리기: wfwf556[.]com, wfwf556 (점) com, wfwf556 . com, wfwf556 닷 com
  const unObf = (t) => String(t || "").replace(/\s*(?:\[\s*[.점]\s*\]|\(\s*[.점]\s*\)|\{\s*[.점]\s*\}|\s(?:점|닷|dot)\s)\s*/gi, ".").replace(/([a-z0-9])\s+\.\s*(?=[a-z])|([a-z0-9])\s*\.\s+(?=[a-z])/gi, (m, a, b) => (a || b) + ".");
  const textOf = (body) => String(body || "").replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/&#46;|&period;/g, ".").replace(/\s+/g, " ");
  // 페이지가 실제 사이트 화면처럼 같은 주소 안 링크가 많은지 (목록/작품 링크 수)
  const innerLinks = (body, host) => {
    const h = String(host || "").toLowerCase().replace(/^www\./, ""), seen = new Set();
    for (const m of String(body || "").matchAll(/href\s*=\s*["']([^"'#]+)["']/gi)) {
      const v = m[1].trim(); if (/^(?:javascript|mailto|tel|data):/i.test(v)) continue;
      if (/^\/(?!\/)/.test(v) || (!/^(?:https?:)?\/\//i.test(v) && !/^[a-z]+:/i.test(v)) || hostOf(originOf(v)).replace(/^www\./, "") === h) seen.add(v.replace(/^https?:\/\/[^\/]+/i, ""));
    }
    return seen.size;
  };
  // 안내 페이지에서 새 주소 후보 찾기. 순서: ① 자동 이동(meta refresh, JS location) ② 번호만 더 높은 같은 이름 ③ 이름이 다른 주소(안내 페이지일 때만)
  const noticeTargets = (body, host) => {
    const b = String(body || ""), me = String(host || "").toLowerCase().replace(/^www\./, "");
    const ok = (h) => h && h.replace(/^www\./, "") !== me && !SKIP_HOST.test(h) && !/^\d+\.\d+\.\d+\.\d+$/.test(h) && h.includes(".");
    const auto = [], same = [], other = [];
    const add = (arr, raw) => { let v = String(raw || "").trim().replace(/^["'\s]+|["'\s;]+$/g, ""); if (/^\/\//.test(v)) v = "https:" + v; if (!/^https?:\/\//i.test(v)) { if (new RegExp("^(?:[a-z0-9-]+\\.)+" + TLD + "\\b", "i").test(v)) v = "https://" + v; else return; } const o = originOf(v), h = hostOf(o).toLowerCase(); if (ok(h) && !arr.includes(o)) arr.push(o); };
    for (const m of b.matchAll(/<meta[^>]+http-equiv\s*=\s*["']?refresh["']?[^>]*content\s*=\s*["']?\s*\d*\s*;?\s*url\s*=\s*['"]?([^"'>\s]+)/gi)) add(auto, m[1]);
    for (const m of b.matchAll(/<meta[^>]+content\s*=\s*["']?\s*\d*\s*;\s*url\s*=\s*['"]?([^"'>\s]+)[^>]*http-equiv\s*=\s*["']?refresh/gi)) add(auto, m[1]);
    for (const m of b.matchAll(/(?:location(?:\.href)?|window\.location|document\.location|top\.location)\s*=\s*["'`]([^"'`]+)["'`]|location\.(?:replace|assign)\s*\(\s*["'`]([^"'`]+)["'`]|window\.open\s*\(\s*["'`]([^"'`]+)["'`]/gi)) add(auto, m[1] || m[2] || m[3]);
    const pool = [];
    for (const m of b.matchAll(/(?:href|data-href|data-url|data-link)\s*=\s*["']([^"']+)["']/gi)) pool.push(m[1]);
    for (const m of b.matchAll(/https?:\/\/[a-z0-9.-]+/gi)) pool.push(m[0]);
    for (const m of unObf(textOf(b)).matchAll(new RegExp("(?:https?:\\/\\/)?((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+" + TLD + ")(?![a-z0-9-])", "gi"))) pool.push(m[1]);
    const tmp = []; for (const v of pool) add(tmp, v);
    for (const o of tmp) { const h = hostOf(o).toLowerCase(); if (stem(h) === stem(me)) { if (numOf(h) > numOf(me)) same.push(o); } else other.push(o); }
    same.sort((x, y) => numOf(hostOf(y)) - numOf(hostOf(x)));
    return { auto, same, other };
  };
  // 안내 페이지 판정: 후보 주소 목록과, 그 페이지가 실제 사이트 화면인지(rich) 돌려준다. 안내 페이지가 아니면 null
  const noticeOf = (body, host) => {
    const t = noticeTargets(body, host), rich = innerLinks(body, host) >= 12, words = NOTICE_RE.test(textOf(body)) || NOTICE_RE.test(String(body || ""));
    let list = [];
    // 실제 사이트 화면에 있는 JS 이동(광고 등)은 같은 이름 주소만 본다
    const auto = rich ? t.auto.filter((o) => stem(hostOf(o)) === stem(host)) : t.auto;
    if (auto.length) list = list.concat(auto);
    if (t.same.length && (words || !rich || list.length)) list = list.concat(t.same);
    // 이름이 다른 주소는 글이 거의 없는 안내 페이지일 때만 (정상 화면의 광고/제휴 링크는 무시)
    if (t.other.length && !rich && (words || auto.length)) list = list.concat(t.other.slice(0, 4));
    if (!list.length && t.same.length && words) list = t.same;
    list = list.filter((v, i) => list.indexOf(v) === i).slice(0, 5);
    return list.length ? { tos: list, rich } : null;
  };
  // 1.0.11: 요청이 먼저 끝나면 타이머를 바로 지운다. 타이머가 남아 있으면 앱이 소스를 닫은 뒤에 터져서 앱이 통째로 죽는 폰이 있음.
  // clearTimeout이 없는 앱에서는 타이머를 아예 쓰지 않고 앱 요청 자체의 시간 제한만 쓴다.
  const limit = (p, ms) => {
    if (typeof setTimeout !== "function" || typeof clearTimeout !== "function") return p;
    let id = null;
    const timer = new Promise((res) => { id = setTimeout(() => res(null), ms); });
    return Promise.race([p, timer]).then((v) => { try { clearTimeout(id); } catch (e) {} return v; }, (e) => { try { clearTimeout(id); } catch (x) {} throw e; });
  };
  // 앱 요청으로 상태 확인: ok(정상) / slow(지연) / auth(인증 필요) / down(안 열림)
  const probe = async (url, timeout = 6) => {
    const t0 = Date.now();
    let r = null;
    // 1.0.8: 먼저 User-Agent 없이 요청 → 앱이 웹뷰에서 Cloudflare를 통과할 때 저장한 쿠키와 웹뷰 User-Agent를 그대로 붙여 준다.
    // (고정 User-Agent를 보내면 앱이 저장된 값을 덮어쓰지 못해 Cloudflare 통과 쿠키가 무효가 됨) 막혔을 때만 고정 User-Agent로 한 번 더.
    // 1.0.9: 시간 초과(null)와 접속 실패("ERR")를 구분. Cloudflare 사이트는 앱이 숨은 확인을 돌리느라 응답이 늦어 시간 초과가 남
    const get = (h) => limit(new Client({ timeout, connectTimeout: 4 }).get(clean(url) + "/", h).catch(() => "ERR"), (timeout + 1) * 1000);
    r = await get({});
    if (r === null) return { state: "timeout", ms: Date.now() - t0 };
    if (r === "ERR") r = null;
    // Cloudflare 확인창이면 User-Agent를 바꿔도 소용없으니 다시 요청하지 않는다(시간만 듦). 그 밖의 403 등만 고정 User-Agent로 한 번 더
    if (r && blocked(r) && !isChallenge(r.body)) { const r2 = await get({ "User-Agent": UA }); if (r2 && r2 !== "ERR" && !blocked(r2)) r = r2; }
    if (!r) return { state: "down", ms: Date.now() - t0 };
    const ms = Date.now() - t0, code = Number(r.statusCode) || 0, body = String(r.body || "");
    const mv = movedTarget(r, url, code, body);
    if (mv) return { state: code >= 200 && code < 300 && body.length > 3000 ? "ok" : "down", ms, code, title: titleOf(body), body, to: mv.to, how: mv.how };
    if (isChallenge(body) && (code === 403 || code === 503 || code === 429 || code === 200)) return { state: "auth", ms, code };
    // 주소 안내 페이지: 정상 응답이라도 새 주소 후보를 같이 돌려준다. 실제 사이트 화면(rich)이 아니면 "안 열림"으로 본다
    if (code >= 200 && code < 400 && !isParked(body)) {
      const nt = noticeOf(body, hostOf(url));
      if (nt) return { state: nt.rich && body.length > 3000 ? (ms > 4000 ? "slow" : "ok") : "down", ms, code, title: titleOf(body), body, to: nt.tos[0], tos: nt.tos, how: "notice", rich: nt.rich };
    }
    if (code >= 200 && code < 400 && body.length > 3000 && !isParked(body)) return { state: ms > 4000 ? "slow" : "ok", ms, code, title: titleOf(body), body };
    return { state: "down", ms, code };
  };
  // 새 번호 후보가 같은 사이트인지: 예전 제목 단어가 겹치거나, 주소 이름(예: newtoki)이 본문에 여러 번 나와야 인정
  const sameSite = (cand, baseHost, oldTitle) => {
    const t = cand.title || "";
    if (oldTitle) { const ow = words(oldTitle); if (ow.some((w) => t.includes(w))) return true; }
    const name = (/^(?:www\.)?([a-z]+)/i.exec(baseHost) || [])[1] || "";
    if (name.length < 3) return false;
    return (String(cand.body || "").match(new RegExp(name, "gi")) || []).length >= 5;
  };
  const rememberTitle = (url, title) => { if (!title) return; const m = readJson(TITLE_KEY); const n = (/^(?:www\.)?([a-z]+)/i.exec(hostOf(url)) || [])[1] || hostOf(url); if (m[n] !== title) { m[n] = title; writeJson(TITLE_KEY, m); } };
  // 숨은 WebView로 열어보기 (Cloudflare 확인을 WebView가 넘기면 살아있는 주소로 본다)
  const webAlive = async (url, timeout = 12) => {
    const host = hostOf(url).replace(/^www\./i, "");
    const js = "(function(){var n=0,t=setInterval(function(){n++;try{var h=location.hostname.replace(/^www\\./i,'');" +
      "if(document.readyState!=='loading'&&!/just a moment/i.test(document.title)" +
      "&&!document.querySelector('#challenge-running,#cf-chl-widget,.cf-turnstile,#challenge-form,#challenge-error-text')" +
      "&&document.body&&document.body.innerText.length>200){clearInterval(t);window.flutter_inappwebview.callHandler('setResponse',h===" + JSON.stringify(host) + "?'ok':'moved:'+location.protocol+'//'+location.host);}}catch(e){}},500);})()";
    // 결과: { ok: true } 같은 주소로 열림 / { to: "https://새주소" } WebView가 다른 주소로 넘어가서 열림 / null 안 열림
    // 1.0.10: 숨은 웹뷰는 앱 전체에서 동시에 하나만 (여러 개가 한꺼번에 뜨면 폰에 따라 앱이 죽음)
    const wl = readJson(WEB_KEY);
    if (Date.now() - Number(wl.t || 0) < WEB_LOCK_MS) return null;
    writeJson(WEB_KEY, { t: Date.now() });
    try {
      const v = String(await sendMessage("evaluateJavascriptViaWebview", JSON.stringify([clean(url) + "/", {}, [js], timeout])) || "");
      if (v === "ok") return { ok: true };
      if (v.startsWith("moved:")) { const o = originOf(v.slice(6)); if (o && hostOf(o) !== hostOf(url).toLowerCase()) { writeJson(WEB_KEY, {}); return { to: o }; } }
    } catch (e) {}
    writeJson(WEB_KEY, {});
    return null;
  };
  // +1~+range 를 size개씩 확인(한 번에 workers개만 동시에), 같은 사이트로 확인된 정상/지연 주소 중 가장 낮은 번호 반환
  const scan = async (url, range = 100, size = 50, workers = 4) => {
    const p = parse(url);
    if (!p) return null;
    // 1.0.10: 같은 주소 번호 탐색은 30분에 한 번만 (막힌 폰에서 누를 때마다 주소 100개를 다시 두드리면 앱이 버티지 못함)
    const sm = readJson(SCAN_KEY), sk = clean(url);
    if (Date.now() - Number(sm[sk] || 0) < SCAN_GAP_MS) return null;
    sm[sk] = Date.now(); writeJson(SCAN_KEY, sm);
    const host = hostOf(url), name = (/^(?:www\.)?([a-z]+)/i.exec(host) || [])[1] || host;
    const oldTitle = readJson(TITLE_KEY)[name] || "";
    for (let s = 1; s <= range; s += size) {
      const nums = [];
      for (let k = s; k < s + size && k <= range; k++) nums.push(p.num + k);
      const res = [];
      let i = 0;
      await Promise.all(Array.from({ length: Math.min(workers, nums.length) }, async () => {
        while (i < nums.length) { const n = nums[i++]; res.push({ n, url: p.make(n), ...(await probe(p.make(n))) }); }
      }));
      const good = res.filter((x) => (x.state === "ok" || x.state === "slow") && sameSite(x, host, oldTitle)).sort((a, b) => a.n - b.n);
      if (good.length) { const g = good[0]; delete g.body; return g; }
    }
    return null;
  };
  // 신호등 판정 한 번: 현재 주소 → (안 열리면) WebView → (그래도 안 열리면) 번호 탐색
  // 넘어간 주소를 믿어도 되는지: 번호만 바뀐 같은 이름이면 열리기만 하면(인증 포함) 인정, 이름이 다르면 같은 사이트 검증까지 통과해야 인정
  // strict(안내 페이지 링크): 열리기만 해선 안 되고 같은 사이트 검증까지 통과해야 인정 (소개 페이지 등으로 잘못 가는 것 방지)
  const acceptMove = async (from, to, strict = false, depth = 0, seen = null) => {
    const host = hostOf(from), name = (/^(?:www\.)?([a-z]+)/i.exec(host) || [])[1] || host;
    seen = seen || [clean(from)];
    if (seen.includes(clean(to))) return null;
    seen.push(clean(to));
    const t = await probe(to);
    // 안내 페이지가 또 다른 안내 페이지로 넘기는 경우: 최대 3단계까지 따라간다
    if (t.to && depth < 2) for (const nx of (t.tos || [t.to]).slice(0, 3)) { const mv = await acceptMove(from, nx, strict || t.how === "notice", depth + 1, seen); if (mv) return mv; }
    const sameName = !strict && stem(hostOf(to)) === stem(host);
    if (sameName && t.state !== "down") { delete t.body; return { state: "moved", url: clean(to), ms: t.ms, from: clean(from), found: t.state }; }
    if (!sameName && (t.state === "ok" || t.state === "slow") && t.how !== "notice" && sameSite(t, host, readJson(TITLE_KEY)[name] || "")) { delete t.body; return { state: "moved", url: clean(to), ms: t.ms, from: clean(from), found: t.state }; }
    // 앱 요청이 막혀도 WebView로 열리면 인정: 리다이렉트된 같은 이름 주소, 또는 안내 페이지가 가리킨 더 높은 번호가 Cloudflare 확인창인 경우
    if ((sameName && t.state === "down" && !t.to) || (strict && t.state === "auth" && stem(hostOf(to)) === stem(host) && numOf(hostOf(to)) > numOf(host))) { const w = await webAlive(to); if (w && w.ok) return { state: "moved", url: clean(to), ms: t.ms, from: clean(from), found: "web" }; }
    return null;
  };
  const check = async (url, noScan = false, first = null, cf = false) => {
    const r = first || (await probe(url));
    // Cloudflare 사이트가 시간 안에 답이 없으면 확인창 처리 중으로 보고 웹뷰 확인·번호 탐색(수 분 걸림)을 건너뛴다
    if (r.state === "timeout") { if (cf) return { state: "wait", url: clean(url), ms: r.ms }; r.state = "down"; }
    if (r.title && !r.to) rememberTitle(url, r.title);
    delete r.body;
    // 웹은 새 주소로 넘어가는데 앱 요청은 옛 주소에 머무는 경우: 넘어간 주소로 바꾼다
    if (r.to) for (const to of (r.tos || [r.to]).slice(0, 5)) { const mv = await acceptMove(url, to, r.how === "notice"); if (mv) return mv; }
    if (r.state !== "down") { const { to, tos, how, rich, ...rest } = r; return { ...rest, url: clean(url) }; }
    // 안내 페이지는 WebView에선 열린 것처럼 보이므로 WebView 확인을 건너뛰고 번호 탐색으로
    const w = r.how === "notice" ? null : await webAlive(url);
    if (w && w.ok) return { state: "web", url: clean(url), ms: r.ms };
    if (w && w.to) { const mv = await acceptMove(url, w.to); if (mv) return mv; }
    const found = noScan ? null : await scan(url);
    if (found) return { state: "moved", url: found.url, ms: found.ms, from: clean(url), found: found.state };
    return { state: "down", url: clean(url), ms: r.ms };
  };
  // 학습된 주소가 지금 주소보다 번호가 낮으면(옛 주소) 무시
  const learned = (orig) => { const m = readJson(MAP_KEY), v = m[clean(orig)]; if (v && stem(hostOf(v)) === stem(hostOf(orig)) && numOf(hostOf(v)) < numOf(hostOf(orig))) return orig; return v || orig; };
  // 설정에 저장된 주소가 새 기본 주소보다 번호가 낮은 같은 사이트면(예전 기본값이 저장된 것) 새 기본 주소를 쓴다
  const current = (ext, origGet) => {
    let o = clean(origGet.call(ext));
    const defs = [ext.source && ext.source.baseUrl];
    try { if (typeof mangayomiSources !== "undefined") { const d = mangayomiSources.find((x) => ext.source && x.id === ext.source.id); if (d) defs.push(d.baseUrl); } } catch (e) {}
    for (const d0 of defs) { const d = clean(d0); if (d && parse(d) && parse(o) && stem(hostOf(d)) === stem(hostOf(o)) && numOf(hostOf(d)) > numOf(hostOf(o))) o = d; }
    return o;
  };
  // 1.0.10: 같은 주소 점검이 이미 돌고 있으면 새로 돌리지 않고 그 결과를 같이 쓴다
  const OFF_KEY = "rrjo_engine_off";
  const engineOff = () => { try { const v = prefs().get(OFF_KEY); return v === true || v === "true"; } catch (e) { return false; } };
  const ensure = async (ext, origGet) => {
    // 1.0.11: 설정에서 자동 주소 점검을 껐으면 아무것도 안 한다(앱이 튕기는 폰을 위한 안전 스위치)
    if (engineOff()) return;
    let key = "";
    try { const o = current(ext, origGet); key = parse(o) ? learned(o) : ""; } catch (e) {}
    if (!key) return;
    if (running[key]) return running[key];
    const ok0 = readJson(OK_KEY);
    // 다른 실행(앱이 소스를 새로 띄운 경우)에서 점검 중이면 기다리지 않고 지난 결과 없이 바로 진행
    if (ok0.url === key && ok0.state === "checking" && Date.now() - Number(ok0.t || 0) < BUSY_MS) return;
    const job = ensureRun(ext, origGet);
    running[key] = job;
    try { return await job; } finally { delete running[key]; }
  };
  const ensureRun = async (ext, origGet) => {
    try {
      const orig = current(ext, origGet);
      if (!parse(orig)) return;
      const cur = learned(orig), ok = readJson(OK_KEY);
      // Cloudflare 막힘(auth/wait)은 기억해 두지 않고 매번 다시 본다: 사용자가 웹뷰에서 통과했으면 바로 정상으로 바뀌어야 하니까
      if (ok.url === cur && !["down", "auth", "wait", "checking"].includes(ok.state) && Date.now() - Number(ok.t || 0) < RECHECK_MS) return;
      writeJson(OK_KEY, { url: cur, t: Date.now(), state: "checking", prev: ok.url === cur ? ok.state : "" });
      let r;
      try { r = await check(cur, false, null, isCf(ext)); } catch (e) { r = { state: "down", url: cur }; }
      if (r.state === "moved") {
        const m = readJson(MAP_KEY); m[orig] = r.url; writeJson(MAP_KEY, m);
        // 언제 어디서 어디로 바뀌었는지 기록 (설정 화면 "지금 쓰는 주소"에 보여줌)
        const lg = readJson(LOG_KEY); lg[orig] = { from: cur, to: r.url, t: Date.now() }; writeJson(LOG_KEY, lg);
        writeJson(OK_KEY, { url: r.url, t: Date.now(), state: r.found || "ok" });
      } else writeJson(OK_KEY, { url: cur, t: Date.now(), state: r.state });
      return r.state;
    } catch (e) {}
  };
  const isCf = (ext) => { try { if (ext.source && ext.source.hasCloudflare) return true; const d = typeof mangayomiSources !== "undefined" && mangayomiSources.find((x) => ext.source && x.id === ext.source.id); return !!(d && d.hasCloudflare); } catch (e) { return false; } };
  // ── 설정 화면 맨 위 "지금 쓰는 주소" 줄 ──
  const fmt = (t) => { const d = new Date(Number(t)); if (!Number(t) || isNaN(d.getTime())) return ""; const p = (n) => String(n).padStart(2, "0"); return (d.getMonth() + 1) + "/" + d.getDate() + " " + p(d.getHours()) + ":" + p(d.getMinutes()); };
  const STATE_KO = { ok: "정상", slow: "열리지만 느림", auth: "Cloudflare 확인 필요", wait: "응답 없음(Cloudflare 확인 필요할 수 있음)", web: "웹뷰로만 열림(Cloudflare 확인 필요할 수 있음)", down: "안 열림", checking: "확인 중" };
  const hash = (t) => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; return h.toString(36); };
  const addrInfo = (ext, origGet) => {
    const raw = clean(origGet.call(ext)), orig = current(ext, origGet);
    if (!orig) return null;
    const now = parse(orig) ? learned(orig) : orig, log = readJson(LOG_KEY)[orig], ok = readJson(OK_KEY), lines = [];
    if (now !== orig) lines.push("자동으로 바뀐 주소예요: " + hostOf(log && log.to === now ? log.from : orig) + " → " + hostOf(now) + (log && log.to === now && fmt(log.t) ? " (" + fmt(log.t) + ")" : ""));
    else if (raw && orig !== raw) lines.push("설정에 남아 있던 옛 주소 " + hostOf(raw) + " 대신 새 기본 주소를 쓰고 있어요");
    else lines.push(parse(orig) ? "기본 주소(또는 직접 넣은 주소) 그대로 쓰는 중" : "자동 주소 검사를 안 하는 주소예요(고정 주소 또는 CDN)");
    if (ok.url === now && fmt(ok.t)) lines.push("마지막 확인 " + fmt(ok.t) + ": " + (STATE_KO[ok.state] || "정상"));
    const title = "지금 쓰는 주소: " + now, summary = lines.join("\n");
    // 앱이 설정 줄을 키로 저장해 두는 경우에도 최신 내용이 보이도록, 내용이 바뀌면 키도 바뀐다
    return { key: "rrjo_addr_" + hash(title + summary), editTextPreference: { title, summary, value: now, dialogTitle: "지금 쓰는 주소 (보기 전용)", dialogMessage: "여기서 고쳐도 적용되지 않아요. 주소를 직접 바꾸려면 아래 사이트 주소 칸을 고치세요." } };
  };
  // ── Cloudflare 확인창 안내 ──
  const CF_RE = /cloudflare|cf-chl|cf-turnstile|just a moment|HTTP\s*\(?\s*(?:403|503)\b/i;
  const authNow = (ext, origGet) => { try { const o = current(ext, origGet), now = parse(o) ? learned(o) : o, ok = readJson(OK_KEY); return ok.url === now && (ok.state === "auth" || ok.state === "web" || ok.state === "wait") && Date.now() - Number(ok.t || 0) < RECHECK_MS; } catch (e) { return false; } };
  // 1.0.13: Cloudflare를 안 쓰는 소스는 방금 점검에서 확인창을 직접 봤거나(auth) 오류에 Cloudflare 흔적이 있을 때만 Cloudflare 안내
  const CF_STRICT_RE = /cloudflare|cf-chl|cf-turnstile|just a moment/i;
  const authSeen = (ext, origGet) => { try { const o = current(ext, origGet), now = parse(o) ? learned(o) : o, ok = readJson(OK_KEY); return ok.url === now && ok.state === "auth" && Date.now() - Number(ok.t || 0) < RECHECK_MS; } catch (e) { return false; } };
  const cfLike = (ext, origGet, msg) => isCf(ext) ? (CF_RE.test(msg) || authNow(ext, origGet)) : (CF_STRICT_RE.test(msg) || authSeen(ext, origGet));
  const cfError = (ext, origGet, e) => {
    let host = ""; try { const o = current(ext, origGet); host = hostOf(parse(o) ? learned(o) : o); } catch (x) {}
    const why = e ? String((e && e.message) || e).slice(0, 160) : "";
    const err = new Error("Cloudflare 확인 화면 때문에 막혔어요" + (host ? " (" + host + ")" : "") + ". 이 소스 화면 오른쪽 위 지구본(웹뷰) 버튼으로 사이트를 한 번 열고, '사람입니다' 확인이 끝나 사이트 화면이 보이면 뒤로 나와서 다시 시도해 주세요." + (why ? "\n(원래 오류: " + why + ")" : ""));
    err.rrjoCf = true; return err;
  };
  // 소스 클래스에 설치: baseUrl을 학습된 주소로 바꾸고, 사이트에 접속하는 함수 앞에서 한 번 점검
  const FAST = ["getPopular", "getLatestUpdates", "search", "getDetail"];
  const install = (Cls) => {
    const proto = Cls.prototype;
    const d = Object.getOwnPropertyDescriptor(proto, "baseUrl");
    if (!d || !d.get) return;
    const origGet = d.get;
    Object.defineProperty(proto, "baseUrl", { configurable: true, get() { const o = current(this, origGet); return parse(o) ? learned(o) : o; } });
    if (typeof proto.siteUrl === "function") { const f = proto.siteUrl; proto.siteUrl = function (...a) { const o = f.apply(this, a); return parse(o) ? learned(o) : o; }; }
    for (const name of ["getPopular", "getLatestUpdates", "search", "getDetail", "getPageList", "getVideoList", "getHtmlContent"]) {
      const f = proto[name];
      if (typeof f !== "function") continue;
      proto[name] = async function (...a) {
        const st = await ensure(this, origGet);
        // 1.0.9: 방금 점검에서 Cloudflare 확인창(또는 확인 중 무응답)이면 목록 요청(앱이 숨은 확인을 2번씩 돌려 1분 가까이 걸림)을 하지 않고 바로 안내.
        // 웹뷰로 페이지를 읽는 소스(CloudflarePage, 예: 티비룸)와 그림/본문/영상 읽기는 웹뷰 우회가 있어서 제외
        if ((st === "auth" || st === "wait") && FAST.includes(name) && typeof CloudflarePage === "undefined") throw cfError(this, origGet, null);
        let r;
        try { r = await f.apply(this, a); } catch (e) {
          if (e && e.rrjoCf) throw e;
          if (cfLike(this, origGet, String((e && e.message) || e))) throw cfError(this, origGet, e);
          // 오류가 나면 10분 기다리지 않고 다음 재시도 때 주소를 바로 다시 점검한다
          try { const ok = readJson(OK_KEY); if (ok.t) { ok.t = 0; writeJson(OK_KEY, ok); } } catch (x) {}
          throw e;
        }
        // 목록이 비어 왔는데 방금 확인에서 Cloudflare 확인창이 떴다면, 빈 화면 대신 안내를 띄운다
        if ((name === "getPopular" || name === "getLatestUpdates") && r && Array.isArray(r.list) && !r.list.length && cfLike(this, origGet, "")) throw cfError(this, origGet, null);
        return r;
      };
    }
    // 1.0.12: 설정 화면에 줄(지금 쓰는 주소, 점검 끄기)을 덧붙이던 것을 뺌. 망가요미 0.9.615에서는 이 줄 때문에 소스를 누르거나 설정을 열면 앱이 통째로 튕김(테스트 저장소로 확인)
  };
  return { probe, webAlive, scan, check, install, parse, clean, rememberTitle, addrInfo };
})();
RRJO.install(DefaultExtension);
