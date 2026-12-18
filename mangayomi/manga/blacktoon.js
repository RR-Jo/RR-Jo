const mangayomiSources=[{id:1868562986,name:"Blacktoon \uc6f9\ud230",lang:"ko",baseUrl:"https://blacktoon571.com",version:"1.0.31",isNsfw:!1}],USER_AGENT="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",CACHE_MS=3e5,PAGE_SIZE=24,PLATFORMS={1:"\ub124\uc774\ubc84",2:"\ub2e4\uc74c",3:"\uce74\uce74\uc624",4:"\ub808\uc9c4",5:"\ud22c\ubbf9\uc2a4",6:"\ud0d1\ud230",7:"\ucf54\ubbf8\uce74",8:"\ubc30\ud2c0\ucf54\ubbf9\uc2a4",9:"\ucf54\ubbf9GT",10:"\ucf00\uc774\ud230",11:"\uc560\ub2c8\ud230",12:"\ud3ed\uc2a4\ud230",13:"\ud53c\ub108\ud230",14:"\ubd04\ud230",15:"\ucf54\ubbf8\ucf54",16:"\ubb34\ud230",17:"\uae30\ud0c0"},TAG_NAMES={1:"\ud559\uc6d0",2:"\uc561\uc158",3:"SF",4:"\uc2a4\ud1a0\ub9ac",5:"\ud310\ud0c0\uc9c0",6:"BL/\ubc31\ud569",7:"\uac1c\uadf8/\ucf54\ubbf8\ub514",8:"\uc5f0\uc560/\uc21c\uc815",9:"\ub4dc\ub77c\ub9c8",10:"\ub85c\ub9e8\uc2a4",11:"\uc2dc\ub300\uadf9",12:"\uc2a4\ud3ec\uce20",13:"\uc77c\uc0c1",14:"\ucd94\ub9ac/\ubbf8\uc2a4\ud130\ub9ac",15:"\uacf5\ud3ec/\uc2a4\ub9b4\ub7ec",16:"\uc131\uc778",17:"\uc634\ub2c8\ubc84\uc2a4",18:"\uc5d0\ud53c\uc18c\ub4dc",19:"\ubb34\ud611",20:"\uc18c\ub144",99:"\uae30\ud0c0"},PDAYS={1:"\uc6d4",2:"\ud654",3:"\uc218",4:"\ubaa9",5:"\uae08",6:"\ud1a0",7:"\uc77c",10:"\uc5f4\ud758"},FILTERS=[["cat","\ubd84\ub958",[["\uc804\uccb4","-1"],["\uc5f0\uc7ac","1"],["\uc644\uacb0","0"],["\uc778\uae30","2"]]],["day","\uc694\uc77c (\uc5f0\uc7ac\ub9cc)",[["\uc804\uccb4","0"]].concat(Object.entries(PDAYS).map(([t,e])=>[e,t]))],["plat","\ud50c\ub7ab\ud3fc",[["\uc804\uccb4",""]].concat(Object.entries(PLATFORMS).map(([t,e])=>[e,t]))],["tag","\uc7a5\ub974",[["\uc804\uccb4",""]].concat(Object.entries(TAG_NAMES).map(([t,e])=>[e,t]))],["scope","\ubc94\uc704",[["\uc804\uccb4","0"],["\uc77c\ubc18\ub9cc","1"],["\uc131\uc778","2"],["BL/\ubc31\ud569","3"]]],["order","\uc815\ub82c",[["\ucd5c\uc2e0\uc21c","0"],["\uc778\uae30\uc21c","1"]]],["period","\uc778\uae30 \uae30\uac04 (\uc778\uae30\ub9cc)",[["\uc77c\uac04","d"],["\uc8fc\uac04","w"],["\uc6d4\uac04","m"],["\ub204\uc801","h"]]],["type","\uc778\uae30 \uc885\ub958 (\uc778\uae30\ub9cc)",[["\uc77c\ubc18","comm"],["\uc131\uc778","19"],["BL","bl"]]]],text=(t,e)=>String((e?t.selectFirst(e):t)?.text||"").trim(),attr=(t,e)=>String(t?.attr(e)||"").trim(),str=t=>null==t?"":String(t),num=t=>{const e=Number(t);return Number.isFinite(e)?e:0},withSlash=t=>t.replace(/\/+$/,"")+"/";function lenientParse(t){let e=0;const r=()=>{for(;;){for(;e<t.length&&/\s/.test(t[e]);)e++;if(t.startsWith("//",e))for(;e<t.length&&"\n"!==t[e];)e++;else{if(!t.startsWith("/*",e))return;{const r=t.indexOf("*/",e+2);e=r<0?t.length:r+2}}}},s=()=>{throw new Error("\ub370\uc774\ud130 \ud615\uc2dd\uc774 \uc62c\ubc14\ub974\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4.")},i=r=>{let i="";for(e++;e<t.length&&t[e]!==r;e++)if("\\"===t[e]){const r=t[++e];"u"===r?(i+=String.fromCharCode(parseInt(t.substr(e+1,4),16)),e+=4):i+={n:"\n",r:"\r",t:"\t",b:"\b",f:"\f"}[r]||r}else i+=t[e];return t[e]!==r&&s(),e++,i},n=()=>{r();const a=t[e];if("["===a){const i=[];for(e++;;){if(r(),"]"===t[e])return e++,i;i.push(n()),r(),","===t[e]?e++:"]"!==t[e]&&s()}}if("{"===a){const a={};for(e++;;){if(r(),"}"===t[e])return e++,a;let o;if('"'===t[e]||"'"===t[e])o=i(t[e]);else{const r=/^[A-Za-z_$][\w$]*/.exec(t.slice(e));r||s(),o=r[0],e+=o.length}r(),":"!==t[e]&&s(),e++,a[o]=n(),r(),","===t[e]?e++:"}"!==t[e]&&s()}}if('"'===a||"'"===a)return i(a);const o=/^(?:-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null)/.exec(t.slice(e));return o||s(),e+=o[0].length,"true"===o[0]||"false"!==o[0]&&("null"===o[0]?null:Number(o[0]))},a=n();return r(),e<t.length&&s(),a}class DefaultExtension extends MProvider{get supportsLatest(){return!0}get baseUrl(){let t="";try{t=String((new SharedPreferences).get("base_url")||"")}catch(t){}const e=(t||this.source.baseUrl).trim().replace(/\/+$/,"")||this.source.baseUrl;if(!/^https?:\/\/[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::[0-9]{1,5})?$/i.test(e))throw new Error("http:// \ub610\ub294 https://\ub85c \uc2dc\uc791\ud558\ub294 \uc0ac\uc774\ud2b8 \uc8fc\uc18c\ub97c \uc785\ub825\ud574 \uc8fc\uc138\uc694.");const r=/:(\d+)$/.exec(e)?.[1];if(r&&(Number(r)<1||Number(r)>65535))throw new Error("\uc62c\ubc14\ub978 \ud3ec\ud2b8 \ubc88\ud638\ub97c \uc785\ub825\ud574 \uc8fc\uc138\uc694.");return["https://blacktoon426.com","https://blacktoon427.com","https://blacktoon428.com","https://blacktoon570.com"].includes(e)?this.source.baseUrl:e}get client(){return this._client||(this._client=new Client({timeout:15,connectTimeout:5}))}getHeaders(t){const e=/^https?:\/\/[^\/?#]+/i.exec(String(t||""))?.[0]||this.baseUrl;return{"User-Agent":USER_AGENT,Referer:e+"/",Origin:e,Accept:"*/*"}}getSourcePreferences(){return[{key:"base_url",editTextPreference:{title:"\uc0ac\uc774\ud2b8 \uc8fc\uc18c",summary:"\uc804\uccb4 \uc0ac\uc774\ud2b8 \uc8fc\uc18c\ub97c \uc785\ub825\ud569\ub2c8\ub2e4. \ube44\uc6b0\uba74 \uae30\ubcf8 \uc8fc\uc18c\ub85c \ub3cc\uc544\uac11\ub2c8\ub2e4.",value:this.source.baseUrl,dialogTitle:"\uc0ac\uc774\ud2b8 \uc8fc\uc18c",dialogMessage:"\uc608: https://blacktoon571.com/"}}]}cached(t,e){const r=(this._cache||{})[t];return r&&r.base===e&&Date.now()-r.at<3e5?r.value:void 0}store(t,e,r){return(this._cache||(this._cache={}))[t]={base:e,at:Date.now(),value:r},r}async fetch(...t){const e=t.filter((e,r)=>e&&t.indexOf(e)===r);for(const t of e)try{const e=await this.client.get(t,this.getHeaders());if(e.statusCode>=200&&e.statusCode<300){const t=e.body;if(/[^\x00-\xff]/.test(t))return t;try{return decodeURIComponent(t.replace(/[%\x80-\xff]/g,t=>"%"+t.charCodeAt(0).toString(16)))}catch(e){return t}}}catch(t){}throw new Error(`\ub370\uc774\ud130\ub97c \ubd88\ub7ec\uc624\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4: ${e[e.length-1]}`)}jsArray(t){const e=t.indexOf("["),r=t.lastIndexOf("]");if(e<0||r<e)throw new Error("\ub370\uc774\ud130 \ud615\uc2dd\uc774 \uc62c\ubc14\ub974\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4.");return t.slice(e,r+1)}parseArray(t){const e=this.jsArray(t);let r;try{r=JSON.parse(e)}catch(t){r=lenientParse(e)}if(!Array.isArray(r))throw new Error("\ub370\uc774\ud130 \ud615\uc2dd\uc774 \uc62c\ubc14\ub974\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4.");return r.filter(t=>t&&"object"==typeof t)}async document(t){const e=await this.fetch(this.baseUrl+t);return new Document(e.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,"")).body}async config(){const t=this.baseUrl,e=this.cached("config",t);if(e)return e;const r=(await this.fetch(`${t}/data/config.js`)).replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\/\/[^\r\n]*|\/\*[\s\S]*?\*\//g,(t,e)=>e||" "),s=t=>{const e=[...r.matchAll(new RegExp(`(?:^|[;\\r\\n])\\s*(?:(?:var|let|const)\\s+)?${t}\\s*=\\s*["']([^"']+)["']`,"g"))],s=e.length?e[e.length-1][1].trim():"";return s.startsWith("http")?withSlash(s):null},i=s("img_domain");if(!i)throw new Error("config.js\uc5d0\uc11c img_domain\uc744 \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4");const n=s("inc_url")||t+"/",a=s("inc_url2")||n;return this.store("config",t,{img:i,img8:s("img_domain8")||i,inc:n,inc1:s("inc_url1")||a,inc2:a,mirror:s("inc_url3")})}async series(){const t=this.baseUrl,e=this.cached("series",t);if(e)return e;const r=await this.fetch(t),s={};for(const t of r.matchAll(/['"](\/data\/webtoon\/webtoon_([01])_[^'"?]+\.js)(?:\?[^'"]*)?['"]/g))s[t[2]]=t[1];if(Object.keys(s).length<2)throw new Error("\uc6f9\ud230 \ubaa9\ub85d \uc2a4\ud06c\ub9bd\ud2b8\ub97c \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4");const i=await this.config(),n=[];for(const[e,r]of Object.entries(s)){const s=Date.now(),a=await this.fetch(i.mirror&&`${i.mirror}webtoon_${e}.js?v=${s}`,`${i.inc2}webtoon_${e}.js?v=${s}`,`${i.inc1}webtoon_${e}.js?v=${s}`,i.inc+r.replace(/^\/+/,""),t+r);for(const t of this.parseArray(a)){const r=str(t.x);r&&n.push({id:r,idx:Number(e),title:str(t.t),p:str(t.p),author:str(t.au),g:num(t.g),h:num(t.h),hw:num(t.hw),hd:num(t.hd),tags:str(t.tag).split(",").map(t=>t.trim()),c:str(t.c),pd:str(t.pd),up:str(t.up)})}}return this.store("series",t,n)}async top(){const t=this.baseUrl,e=this.cached("top",t);if(e)return e;const r=Date.now(),s=await this.config();let i="";try{i=await this.fetch(`${s.inc}data/top.js?v=${r}`,`${s.inc1}data/top.js?v=${r}`,`${s.inc2}data/top.js?v=${r}`,`${t}/data/top.js?v=${r}`)}catch(t){}const n={};for(const t of i.matchAll(/tophits\[['"]([dwmh]_(?:comm|19|bl))['"]\]\s*=\s*['"]([^'"]*)['"]/g))n[t[1]]=t[2].split(",").map(t=>t.trim()).filter(Boolean);return this.store("top",t,n)}rankByHits(t,e){const r=t.filter(t=>"19"===e.type?t.tags.includes("16"):"bl"===e.type?t.tags.includes("6"):!t.tags.includes("16")&&!t.tags.includes("6")),s=t=>"d"===e.period?t.hd:"w"===e.period?t.hw:t.h;return r.sort((t,e)=>s(e)-s(t))}thumbnail(t,e){return(e.mirror||("2"===t.up?e.img8:e.img))+t.p.replace(/_x4/g,"").replace(/_x3/g,"").replace(/^\/+/,"")}toItem(t,e){return{name:t.title,link:`/webtoon/${t.id}.html`,imageUrl:this.thumbnail(t,e),author:t.author,genre:[PLATFORMS[t.c],PDAYS[t.pd]].concat(t.tags.map(t=>TAG_NAMES[t])).filter(Boolean),status:0===t.idx?1:0}}rule(t={}){return{cat:1,day:0,plat:"",tag:"",scope:0,order:0,period:"d",type:"comm",...t}}async list(t,e,r=""){if(!Number.isSafeInteger(t)||t<1)throw new Error("\uc62c\ubc14\ub978 \ubaa9\ub85d \ud398\uc774\uc9c0\uac00 \uc544\ub2d9\ub2c8\ub2e4.");const s=await this.config(),i=await this.series();let n;if(2===e.cat){const t=new Map(i.map(t=>[t.id,t])),r=((await this.top())[`${e.period}_${e.type}`]||[]).map(e=>t.get(e)).filter(Boolean);n=r.length?r:this.rankByHits(i,e)}else n=i.filter(t=>(e.cat<0||t.idx===e.cat)&&(1!==e.cat||0===e.day||t.pd===String(e.day)));const a=r.trim().toLowerCase(),o=n.filter(t=>(!e.plat||t.c===e.plat)&&(!e.tag||t.tags.includes(e.tag))&&(1===e.scope?!t.tags.includes("16")&&!t.tags.includes("6"):2===e.scope?t.tags.includes("16"):3!==e.scope||t.tags.includes("6"))&&(!a||t.title.toLowerCase().includes(a)||t.author.toLowerCase().includes(a)));2!==e.cat&&o.sort((t,r)=>1===e.order?r.h-t.h:r.g-t.g);const c=24*(t-1);return{list:o.slice(c,c+24).map(t=>this.toItem(t,s)),hasNextPage:o.length>c+24}}getPopular(t){return this.list(t,this.rule({cat:2}))}getLatestUpdates(t){return this.list(t,this.rule({cat:1}))}search(t,e,r){const s={};for(const[t,,e]of FILTERS){const i=(r||[]).find(e=>e.type===t),n=i&&Number.isInteger(i.state)&&i.state>=0&&i.state<e.length?i.state:0;s[t]=e[n][1]}return this.list(e,{cat:Number(s.cat),day:Number(s.day),plat:s.plat,tag:s.tag,scope:Number(s.scope),order:Number(s.order),period:s.period,type:s.type},String(t||""))}getFilterList(){return[{type_name:"HeaderFilter",name:"\uac80\uc0c9\uc5b4\ub294 \uc81c\ubaa9/\uc791\uac00\uc5d0\uc11c \ucc3e\uc2b5\ub2c8\ub2e4"}].concat(FILTERS.map(([t,e,r])=>({type_name:"SelectFilter",type:t,name:e,state:0,values:r.map(([t,e])=>({type_name:"SelectOption",name:t,value:e}))})))}seriesId(t){const e=String(t).trim().replace(/^https?:\/\/[^/]+/i,"").split(/[?#]/)[0],r=/^\/webtoon\/([A-Za-z0-9_-]+)\.html$/.exec(e)?.[1];if(!r)throw new Error("\uc62c\ubc14\ub978 Blacktoon \uc791\ud488 \uc8fc\uc18c\uac00 \uc544\ub2d9\ub2c8\ub2e4.");return r}chapterPath(t){const e=String(t).trim().replace(/^https?:\/\/[^/]+/i,"").split(/[?#]/)[0];if(!/^\/webtoons\/[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+\.html$/.test(e))throw new Error("\uc62c\ubc14\ub978 Blacktoon \ud68c\ucc28 \uc8fc\uc18c\uac00 \uc544\ub2d9\ub2c8\ub2e4.");return e}async chapters(t){const e=await this.config(),r=`data/toonlist/${t}.js?v=${Math.random()}`,s=await this.fetch(e.mirror&&e.mirror+r,e.inc1+r,e.inc2+r,e.inc+r,`${this.baseUrl}/${r}`),i=new Set;return this.parseArray(s).filter(t=>{const e=str(t.id);return!(!e||i.has(e))&&(i.add(e),!0)}).map((e,r)=>{const s=/^(\d{4})-(\d{2})-(\d{2})/.exec(str(e.d)),i=s?Date.parse(`${s[1]}-${s[2]}-${s[3]}T00:00:00+09:00`):NaN;return{name:`${String(r+1).padStart(4,"0")} - ${str(e.t).replace(/^\d{4,}\s*-\s*/,"")}`,url:`/webtoons/${t}/${e.id}.html`,dateUpload:Number.isFinite(i)?String(i):null}}).reverse()}async getDetail(t){const e=this.seriesId(t),r=`/webtoon/${e}.html`,s=await this.config(),i=await this.document(r);let n=null;try{n=(await this.series()).find(t=>t.id===e)||null}catch(t){}const a=i.select("p.mt-2"),o=n?n.title:text(i,"h1")||text(i,"title");if(!o)throw new Error("\uc791\ud488 \uc815\ubcf4\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4. WebView\uc5d0\uc11c \uc8fc\uc18c\ub97c \ud655\uc778\ud574 \uc8fc\uc138\uc694.");return{name:o,link:r,imageUrl:n?this.thumbnail(n,s):"",author:n?n.author:"",description:a.length?text(a[a.length-1]):"",genre:n?this.toItem(n,s).genre:[],status:n?0===n.idx?1:0:5,chapters:await this.chapters(e)}}async resolveImage(t,e){const r=this.getHeaders();let s;for(let e=0;e<t.length;e++){const i=t[e];if(i&&t.indexOf(i)===e)try{let t=await this.client.head(i,r);if([404,410].includes(t.statusCode))continue;const n=t=>t.statusCode>=200&&t.statusCode<300&&/^image\//i.test(Object.entries(t.headers||{}).find(([t])=>"content-type"===t.toLowerCase())?.[1]||"");if(n(t)||(t=await this.client.get(i,{...r,Range:"bytes=0-31"})),[404,410].includes(t.statusCode))continue;if(s=s||i,n(t))return{url:i,headers:r,server:e,host:/^https?:\/\/([^/]+)/i.exec(i)[1]}}catch(t){s=s||i}}return s?{url:s,headers:r}:{url:`${this.source.apiUrl}/missing-page.png?page=${e+1}`,headers:{}}}async getPageList(t){const e=await this.config(),r=(await this.document(this.chapterPath(t))).select("#toon_content_imgs img[o_src]").map(t=>{const r=attr(t,"o_src").replace(/^\/+/,"").replace(/\[/g,"%5B").replace(/\]/g,"%5D");return[e.mirror&&e.mirror+r,e.img+r,e.img8+r].filter((t,e,r)=>t&&r.indexOf(t)===e)}).filter(t=>t[0]),s=r.length;if(!s)throw new Error("\ud68c\ucc28\uc5d0\uc11c \uc774\ubbf8\uc9c0\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");const i=await Promise.all(r.slice(0,2).map((t,e)=>this.resolveImage(t,e))),n=i[0],a=2===i.length&&null!=n.server&&i.every(t=>t.server===n.server&&t.host===n.host)?n:null;let o=i.length;return await Promise.all(Array.from({length:Math.min(4,s-o)},async()=>{for(;o<s;){const t=o++,e=a&&r[t][a.server];i[t]=e&&/^https?:\/\/([^/]+)/i.exec(e)?.[1]===a.host?{url:e,headers:this.getHeaders()}:await this.resolveImage(r[t],t)}})),i.map(({url:t,headers:e})=>({url:t,headers:e}))}}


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
