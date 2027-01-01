const mangayomiSources=[{id:1287404151,name:"SBXH \ub9cc\ud654",lang:"ko",baseUrl:"https://toki48.com",version:"1.0.42",isNsfw:!1,hasCloudflare:!0,additionalParams:"{\"section\":\"manhwa\",\"site\":\"sbxh\"}"},{id:1287404152,name:"SBXH \uc6f9\ud230",lang:"ko",baseUrl:"https://toki48.com",version:"1.0.42",isNsfw:!1,hasCloudflare:!0,additionalParams:"{\"section\":\"webtoon\",\"site\":\"sbxh\"}"},{id:1287404161,name:"Newtoki \ub9cc\ud654",lang:"ko",baseUrl:"https://newtoki1.org",version:"1.0.42",isNsfw:!1,hasCloudflare:!0,additionalParams:"{\"section\":\"manhwa\",\"site\":\"newtoki\"}"},{id:1287404162,name:"Newtoki \uc6f9\ud230",lang:"ko",baseUrl:"https://newtoki1.org",version:"1.0.42",isNsfw:!1,hasCloudflare:!0,additionalParams:"{\"section\":\"webtoon\",\"site\":\"newtoki\"}"},{id:68925355,name:"Toki \ub9cc\ud654",lang:"ko",baseUrl:"https://toki48.com",version:"1.0.42",isNsfw:!1,hasCloudflare:!0,additionalParams:'{"section":"manhwa"}'},{id:1153259314,name:"Toki \uc6f9\ud230",lang:"ko",baseUrl:"https://toki48.com",version:"1.0.42",isNsfw:!1,hasCloudflare:!0,additionalParams:'{"section":"webtoon"}'}],params=t=>JSON.parse((mangayomiSources.find(e=>e.id===t.id)||t).additionalParams||"{}"),USER_AGENT="Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36",noUA=t=>{const e={};for(const n of Object.keys(t||{}))"user-agent"!==n.toLowerCase()&&(e[n]=t[n]);return e},cfBlocked=t=>{const e=Number(t&&t.statusCode)||0;return 403===e||429===e||503===e||/cf-chl-|cf-turnstile|<title>\s*Just a moment/i.test(String(t&&t.body||""))},siteGet=async(t,e,n)=>{let s=null,r=null;try{s=await t.get(e,noUA(n))}catch(t){r=t}if(s&&!cfBlocked(s))return s;if(s&&/cf-chl-|cf-turnstile|<title>\s*Just a moment/i.test(String(s.body||"")))return s;try{const r=await t.get(e,n);if(!cfBlocked(r)||!s)return r}catch(t){if(!s)throw r||t}return s},SITES={toki:["toki_url","https://toki48.com","domain_number","https://toki<n>.com"],sbxh:["sbxh_url","https://toki48.com","sbxh_domain_number","https://sbxh<n>.com"],newtoki:["newtoki_url","https://newtoki1.org","newtoki_domain_number","https://newtoki<n>.org"]},SITE_LABELS={toki:"Toki",sbxh:"SBXH",newtoki:"Newtoki"},siteAddress=t=>{const e=String(t).trim().replace(/\/+$/,"");if(!/^https?:\/\/[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::[0-9]{1,5})?$/i.test(e))throw new Error("http:// \ub610\ub294 https://\ub85c \uc2dc\uc791\ud558\ub294 \uc0ac\uc774\ud2b8 \uc8fc\uc18c\ub97c \uc785\ub825\ud574 \uc8fc\uc138\uc694.");const n=/:(\d+)$/.exec(e)?.[1];if(n&&(Number(n)<1||Number(n)>65535))throw new Error("\uc62c\ubc14\ub978 \ud3ec\ud2b8 \ubc88\ud638\ub97c \uc785\ub825\ud574 \uc8fc\uc138\uc694.");return e},siteUrl=t=>{const[e,n,s,r]=SITES[t],i=new SharedPreferences;let a=String(i.get(e)||"").trim();if(!a){const t=String(i.get(s)||"").trim();a=/^\d+$/.test(t)?r.replace("<n>",t):n}const o=siteAddress(a);return"toki"===t&&["https://toki35.com","https://toki36.com","https://toki37.com","https://toki39.com","https://toki41.com","https://toki42.com"].includes(o)?n:o},sitePreferences=()=>Object.entries(SITES).map(([t,[e,n]])=>({key:e,editTextPreference:{title:`${SITE_LABELS[t]} \uc0ac\uc774\ud2b8 \uc8fc\uc18c`,summary:`\uc804\uccb4 \uc0ac\uc774\ud2b8 \uc8fc\uc18c\ub97c \uc785\ub825\ud569\ub2c8\ub2e4. \ube44\uc6b0\uba74 \uae30\ubcf8 \uc8fc\uc18c(${n})\ub85c \ub3cc\uc544\uac11\ub2c8\ub2e4.`,value:n,dialogTitle:"\uc0ac\uc774\ud2b8 \uc8fc\uc18c",dialogMessage:`\uc608: ${n}/`}})),GENRES="\uc21c\uc815 \ud310\ud0c0\uc9c0 \ub7ec\ube0c\ucf54\ubbf8\ub514 \ub4dc\ub77c\ub9c8 17 \ud559\uc6d0 \ub77c\ub178\ubca8 \uac1c\uadf8 \uc561\uc158 \ubc31\ud569 \uc77c\uc0c1 SF \uc774\uc138\uacc4 \uc2a4\ub9b4\ub7ec \uc560\ub2c8\ud654 \uc804\uc0dd \uc2a4\ud3ec\uce20 TS \uc18c\ub144 \uba39\ubc29 \ubd95\ud0c1 \uac8c\uc784 \ud638\ub7ec \uc2dc\ub300 \ub85c\ub9e8\uc2a4 \ucd94\ub9ac \uc74c\uc545 \ubb34\ud611 BL".split(" "),SORTS=[["new","\ucd5c\uc2e0\uc21c"],["fresh","\uc2e0\uc791\uc21c"],["hot","\uc778\uae30\uc21c"],["views","\uc870\ud68c\uc21c"],["rating","\ud3c9\uc810\uc21c"],["episodes","\ud68c\ucc28\uc21c"]],OLD_SORTS=[["as_update","\uc5c5\ub370\uc774\ud2b8\uc21c"],["as_new","\uc2e0\uaddc\uc21c"],["as_bookmark","\ubd81\ub9c8\ud06c\uc21c"],["as_view","\uc870\ud68c\uc21c"],["as_rating","\ud3c9\uc810\uc21c"],["as_episode","\ud68c\ucc28\uc21c"]],CATEGORIES=[["normal","\uc77c\ubc18"],["bl","BL"],["adult","\uc131\uc778"]],pairs=t=>t.map(t=>[t,t]),numbered=t=>t.map((t,e)=>[String(e+1),t]),text=(t,e)=>String((e?t.selectFirst(e):t)?.text||"").trim(),attr=(t,e)=>String(t?.attr(e)||"").trim(),unique=t=>[...new Set(t)],utf8=t=>{const e=[];for(const n of String(t)){const t=n.codePointAt(0);t<128?e.push(t):t<2048?e.push(192|t>>6,128|63&t):t<65536?e.push(224|t>>12,128|t>>6&63,128|63&t):e.push(240|t>>18,128|t>>12&63,128|t>>6&63,128|63&t)}return Uint8Array.from(e)},concat=(...t)=>{const e=new Uint8Array(t.reduce((t,e)=>t+e.length,0));let n=0;for(const s of t)e.set(s,n),n+=s.length;return e},B64="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",b64url=t=>{let e="";for(let n=0;n<t.length;n+=3){const s=t[n]<<16|(t[n+1]||0)<<8|(t[n+2]||0);e+=B64[s>>18&63]+B64[s>>12&63]+(n+1<t.length?B64[s>>6&63]:"")+(n+2<t.length?B64[63&s]:"")}return e},unb64url=t=>{const e=[];let n=0,s=0;for(const r of String(t).replace(/=+$/,"")){const t=B64.indexOf("+"===r?"-":"/"===r?"_":r);if(t<0)throw new Error("base64");s=65535&(s<<6|t),n+=6,n>=8&&(n-=8,e.push(s>>n&255))}return Uint8Array.from(e)},hexOf=t=>Array.from(t,t=>t.toString(16).padStart(2,"0")).join(""),SHA_K=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],sha256=t=>{const e=t.length,n=new Uint32Array(16*(e+9+63>>6));for(let s=0;s<e;s++)n[s>>2]|=t[s]<<24-8*(3&s);n[e>>2]|=128<<24-8*(3&e),n[n.length-2]=Math.floor(e/536870912),n[n.length-1]=e<<3;const s=Uint32Array.of(1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225),r=new Uint32Array(64);for(let t=0;t<n.length;t+=16){for(let e=0;e<16;e++)r[e]=n[t+e];for(let t=16;t<64;t++){const e=r[t-15],n=r[t-2];r[t]=r[t-16]+((e>>>7|e<<25)^(e>>>18|e<<14)^e>>>3)+r[t-7]+((n>>>17|n<<15)^(n>>>19|n<<13)^n>>>10)}let e=s[0],i=s[1],a=s[2],o=s[3],c=s[4],l=s[5],d=s[6],h=s[7];for(let t=0;t<64;t++){const n=h+((c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7))+(c&l^~c&d)+SHA_K[t]+r[t]|0,s=((e>>>2|e<<30)^(e>>>13|e<<19)^(e>>>22|e<<10))+(e&i^e&a^i&a)|0;h=d,d=l,l=c,c=o+n|0,o=a,a=i,i=e,e=n+s|0}s[0]+=e,s[1]+=i,s[2]+=a,s[3]+=o,s[4]+=c,s[5]+=l,s[6]+=d,s[7]+=h}const i=new Uint8Array(32);for(let t=0;t<32;t++)i[t]=s[t>>2]>>>24-8*(3&t)&255;return i},hmacSha256=(t,e)=>{t.length>64&&(t=sha256(t));const n=new Uint8Array(64+e.length),s=new Uint8Array(96);for(let e=0;e<64;e++)n[e]=54^(t[e]||0),s[e]=92^(t[e]||0);return n.set(e,64),s.set(sha256(n),64),sha256(s)};let entropyCounter=0;const randomBytes=t=>{const e=new Uint8Array(t);for(let n=0;n<t;n+=32){const s=[Date.now(),++entropyCounter];for(let t=0;t<8;t++)s.push(Math.random());e.set(sha256(utf8(s.join("|"))).subarray(0,Math.min(32,t-n)),n)}return e},P256={p:0xffffffff00000001000000000000000000000000ffffffffffffffffffffffffn,n:0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551n,gx:0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296n,gy:0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5n},mod=(t,e)=>{const n=t%e;return n<0n?n+e:n},modPow=(t,e,n)=>{let s=1n;for(t=mod(t,n);e>0n;)1n&e&&(s=s*t%n),t=t*t%n,e>>=1n;return s},modInv=(t,e)=>modPow(t,e-2n,e),toBig=t=>{let e=0n;for(const n of t)e=e<<8n|BigInt(n);return e},bytes32=t=>{const e=new Uint8Array(32);for(let n=31;n>=0;n--)e[n]=Number(255n&t),t>>=8n;return e},INFINITY=[0n,1n,0n],pointDouble=([t,e,n])=>{if(0n===n)return INFINITY;const s=P256.p,r=n*n%s,i=e*e%s,a=t*i%s,o=3n*(t-r)*(t+r)%s,c=mod(o*o-8n*a,s),l=mod((e+n)*(e+n)-i-r,s);return[c,mod(o*(4n*a-c)-8n*i*i,s),l]},pointAdd=(t,e)=>{const[n,s,r]=t,[i,a,o]=e;if(0n===r)return e;if(0n===o)return t;const c=P256.p,l=r*r%c,d=o*o%c,h=n*d%c,u=s*o%c*d%c,p=a*r%c*l%c,f=mod(i*l%c-h,c),g=mod(p-u,c);if(0n===f)return 0n===g?pointDouble(t):INFINITY;const m=f*f%c,w=m*f%c,y=h*m%c,b=mod(g*g-w-2n*y,c);return[b,mod(g*(y-b)-u*w,c),r*o%c*f%c]},pointMultiply=(t,e)=>{let n=INFINITY,s=t;for(;e>0n;)1n&e&&(n=pointAdd(n,s)),s=pointDouble(s),e>>=1n;return n},toAffine=([t,e,n])=>{const s=P256.p,r=modInv(n,s),i=r*r%s;return[t*i%s,e*i%s*r%s]},p256PublicKey=t=>{const[e,n]=toAffine(pointMultiply([P256.gx,P256.gy,1n],toBig(t)));return{x:b64url(bytes32(e)),y:b64url(bytes32(n))}},deterministicNonce=(t,e)=>{const n=P256.n,s=bytes32(mod(toBig(e),n));let r=new Uint8Array(32).fill(1),i=new Uint8Array(32);for(i=hmacSha256(i,concat(r,Uint8Array.of(0),t,s)),r=hmacSha256(i,r),i=hmacSha256(i,concat(r,Uint8Array.of(1),t,s)),r=hmacSha256(i,r);;){r=hmacSha256(i,r);const t=toBig(r);if(t>=1n&&t<n)return t;i=hmacSha256(i,concat(r,Uint8Array.of(0))),r=hmacSha256(i,r)}},p256Sign=(t,e)=>{const n=P256.n,s=sha256(e),r=mod(toBig(s),n),i=toBig(t),a=deterministicNonce(t,s),o=mod(toAffine(pointMultiply([P256.gx,P256.gy,1n],a))[0],n),c=mod(modInv(a,n)*(r+o*i),n);if(0n===o||0n===c)throw new Error("signature");return concat(bytes32(o),bytes32(c))},viewerConfig=(t,e)=>{let n=0;const s=/<script\b[^>]*\bid=["']theme-viewer-data["'][^>]*>([\s\S]*?)<\/script\s*>/i.exec(t);if(s)try{const t=JSON.parse(s[1].trim());if(Array.isArray(t.imageMetas)&&(n=Math.max(n,t.imageMetas.length)),t.token)return{...t,expected:n}}catch(t){}const r=[];for(const e of t.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)){const t=/(?:self|window)\.__next_f\.push\((\[[\s\S]*\])\)/.exec(e[1]);if(t)try{r.push(JSON.parse(t[1]))}catch(t){}}let i=r.map(t=>"string"==typeof t[1]?t[1]:"").join("");const a=/"imageMetas":(\[[^\]]*\])/.exec(i);if(a)try{n=Math.max(n,JSON.parse(a[1]).length)}catch(t){}i=i.replace(/"imageMetas":\[[^\]]*\]/g,"");const o=/"imagesToken":"([^"]+)"/.exec(i);if(!o)return null;const c=i.slice(Math.max(0,o.index-4e3),o.index),l=t=>{const e=[...c.matchAll(new RegExp('"'+t+'":("[^"]*"|[0-9]+)',"g"))];return e.length?JSON.parse(e[e.length-1][1]):null},d=l("sourceWorkId"),h=l("episodeId"),u=e.split("/")[1];return null!=d&&null!=h&&["webtoon","manhwa","manga"].includes(u)?{sourceWorkId:d,episodeId:h,token:o[1],scopePath:`/${u}/${d}/${h}`,imageApiPath:`/api/${u}-images`,expected:n}:null};class BrowserKey{constructor(t,e,n){this.prefs=t,this.key=`dc_toki_browser_key:${e}`,this.post=n,this.stored=null;try{this.stored=JSON.parse(t.getString(this.key,"")||"null")}catch(t){}}generate(){const t=bytes32(mod(toBig(randomBytes(32)),P256.n-1n)+1n),e=p256PublicKey(t),n=b64url(sha256(utf8("ntk-browser-request-key-v1:"+JSON.stringify({crv:"P-256",kty:"EC",x:e.x,y:e.y}))));this.stored={d:b64url(t),x:e.x,y:e.y,keyId:n,offset:0,registered:!1}}async register(t=!1){this.stored?.d&&!t||this.generate();const{x:e,y:n,keyId:s}=this.stored,r=Date.now(),i=await this.post("/api/client-key/register",{publicKey:{crv:"P-256",ext:!0,key_ops:["verify"],kty:"EC",x:e,y:n},credentialMode:"certificate-v1"});return 409!==i.status||t?!(200!==i.status||!i.data.ok||i.data.keyId!==s)&&(this.stored={...this.stored,certificate:i.data.certificate||null,certificateExpiresAt:Number(i.data.certificateExpiresAt)||0,offset:(Number(i.data.serverNow)||Date.now())-(r+Date.now())/2,registered:!0},this.prefs.setString(this.key,JSON.stringify(this.stored)),!0):this.register(!0)}async prepare(){return!(!this.stored?.registered||!this.stored.d)||this.register()}sign(t,e,n){const{d:s,keyId:r,certificate:i,certificateExpiresAt:a,offset:o}=this.stored,c=String(Math.round(Date.now()+(o||0))),l=b64url(randomBytes(24)),d=["ntk-brsig-v1","POST",t,e,r,c,l,b64url(sha256(utf8(n)))].join("\n"),h={"x-ntk-key-id":r,"x-ntk-ts":c,"x-ntk-nonce":l,"x-ntk-sig":b64url(p256Sign(unb64url(s),utf8(d)))};return i&&a>Number(c)+3e5&&(h["x-ntk-key-cert"]=i),h}}class DefaultExtension extends MProvider{get supportsLatest(){return!0}get section(){return params(this.source).section}get cdn(){return!1}get site(){const t=params(this.source).site||(new SharedPreferences).get("site");return Object.keys(SITES).includes(t)?t:"sbxh"}get legacy(){return"newtoki"===this.site}get baseUrl(){return this.cdn?"https://sbxh9.b-cdn.net":siteUrl(this.site)}getHeaders(t){const e=(t||this.baseUrl).replace(/\/+$/,""),n=t?/^https:\/\/newtoki\d+\.org$/i.test(e):this.legacy;return{"User-Agent":USER_AGENT,Referer:e+(n?"/"+this.section:"/")}}path(t){const e=String(t).trim().replace(/^https?:\/\/[^/]+/i,"").split("#")[0];if(!e.startsWith("/")||e.startsWith("//")||/[\\\r\n]/.test(e))throw new Error("\uc62c\ubc14\ub978 \uc791\ud488 \uc8fc\uc18c\uac00 \uc544\ub2d9\ub2c8\ub2e4.");return e}address(t,e={}){const n=Object.entries(e).filter(([,t])=>""!==t&&null!=t).map(([t,e])=>encodeURIComponent(t)+"="+encodeURIComponent(e)).join("&");return this.baseUrl+t+(n?"?"+n:"")}async document(t){const e=await siteGet(new Client({timeout:25}),t,this.getHeaders());if(e.statusCode<200||e.statusCode>=300)throw new Error(`\uc0ac\uc774\ud2b8 \uc694\uccad\uc5d0 \uc2e4\ud328\ud588\uc2b5\ub2c8\ub2e4 (HTTP ${e.statusCode}). WebView\uc5d0\uc11c \uc0ac\uc774\ud2b8\ub97c \ud655\uc778\ud574 \uc8fc\uc138\uc694.`);if(/cf-chl-|cf-turnstile|<title>Just a moment/i.test(e.body))throw new Error("WebView\uc5d0\uc11c \uc0ac\uc774\ud2b8 \uc778\uc99d\uc744 \uc644\ub8cc\ud55c \ud6c4 \ub2e4\uc2dc \uc2dc\ub3c4\ud574 \uc8fc\uc138\uc694.");return new Document(e.body.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,"")).body}imageAddress(t){return t.startsWith("//")&&(t="https:"+t),t.startsWith("/")&&(t=this.baseUrl+t),/^https?:\/\//i.test(t)?t:""}thumbnail(t){return this.imageAddress(attr(t,"data-src")||attr(t,"src")).replace(/:\/\/(?:booktoki[89]\.org|aws-cdn\d+\.site)\//i,"://mana.apihost93.com/")}value(t,e,n=""){const s=t.find(t=>t.type===e);return s?s.values?s.values[s.state]?.value??n:s.state:n}group(t,e,n){return(this.value(t,e,[])||[]).filter(t=>t.state===n).map(t=>t.value)}listingUrl(t,e="",n=[],s="search"){const r=(t,e)=>this.value(n,t,e),i={page:t},a="webtoon"===this.section;let o="/"+this.section;if(e=e.trim(),this.legacy){if(!a&&("latest"===s||!e&&"updates"===r("mode","manga")))return this.address("/manhwa/updates",i);Object.assign(i,{kind:this.section,pub:a?"ongoing":r("status","ongoing"),sod:"desc",sst:"popular"===s?"as_rating":"latest"===s?"as_update":r("sort","as_update"),jaum:r("initial")}),a?(r("section")&&(delete i.kind,delete i.pub,i.toon=r("section")),Object.assign(i,{yoil:r("day"),plat:r("platform"),tag:r("genre")})):"__adult_exclude__"!==r("genre")&&(i.tag=r("genre")),e&&(i[r("target")===(a?"author":"artist")?r("target"):"stx"]=e)}else if(e)o="/search",Object.assign(i,{q:e,kind:a&&"sbxh"===this.site?"":this.section,field:r("field",a&&"toki"===this.site?"title":""),match:r("match",a&&"toki"===this.site?"contains":"")});else if(a){const t="ongoing"===r("status","ongoing");if(o=t?"/ing":"/end",t&&n.some(t=>"cat"===t.type)){const t=this.group(n,"cat",1);i.cat=1===t.length?"normal"===t[0]?"":t[0]:"all",t.length||(i.xcat=this.group(n,"cat",2).join(",")),t.length>1&&(i.xcat=CATEGORIES.map(t=>t[0]).filter(e=>!t.includes(e)).join(","))}for(const e of t?["day","tag","plat"]:["tag","plat"])i[e]=this.group(n,e,1).join(","),i["x"+e]=this.group(n,e,2).join(",");i.sort="popular"===s?"views":"latest"===s?"new":r("sort","sbxh"===this.site?"views":"new")}else{const t="latest"===s?"updates":r("mode","manga");if("updates"===t&&"ranking"===r("view","list"))return this.address("/rank",{kind:"manhwa"});if(o="updates"===t?"/manhwa/updates":"completed"===t?"/manhwa-end":"/manhwa","updates"!==t){let t=this.group(n,"genre",1).concat(this.group(n,"genre",2).map(t=>"-"+t));r("adult",!1)&&(t=t.concat("\uc21c\uc815 \ub7ec\ube0c\ucf54\ubbf8\ub514 17 \ubc31\ud569 TS \ubd95\ud0c1 \ub85c\ub9e8\uc2a4 BL".split(" ").map(t=>"-"+t))),i.g=unique(t).join(","),i.sort="popular"===s?"views":r("sort","views")}}return this.address(o,i)}async listing(t,e,n,s){const r=this.listingUrl(t,e,n,s),i=await this.document(r),a=this.legacy,o=`/${this.section}/`,c=new Map,l=a&&r.includes("/manhwa/updates"),d=a?l?".theme-update-webzine .post-list, .media.post-list":"#webtoon-list-all > li":`a[href^='${o}']`;for(const t of i.select(d)){if(a&&!l&&"__adult_exclude__"===this.value(n,"genre")&&attr(t,"data-genre").split(",").some(t=>["17","BL","\ub7ec\ube0c\ucf54\ubbf8\ub514","\ubc31\ud569","\ubcf4\ucd94"].includes(t.trim())))continue;const e=a?t.selectFirst(`a[href^='${o}']`):t,s=attr(e,"href");if(!s.startsWith(o))continue;const r=s.split(/[?#]/)[0].split("/").filter(Boolean);if(!a&&2!==r.length&&!attr(e,"class").split(/\s+/).includes("upd-card-main"))continue;const i=a?this.path(s):o+r[1],d=text(t,".subject, span.title, .upd-title, .rank-v2-row-title strong, .rank-v2-runner-body strong, .theme-update-subject-title")||attr(t.select("img[alt]").find(t=>attr(t,"alt")),"alt")||text(t,"h2, h3, strong");if(!d||c.has(i))continue;const h=t.select("img[data-card-thumb]")[0]||t.select(".upd-thumb img, .thumb img, .rank-v2-cover img, img.theme-thumb-img").find(t=>!attr(t,"class").split(/\s+/).includes("platform-icon"))||t.select("img[alt]").find(t=>attr(t,"alt")===d),u=l?t.select(".theme-update-tag-text").map(t=>text(t)):[];c.set(i,{name:d,link:i,imageUrl:this.thumbnail(h),author:u[0]||"",genre:u[1]?[u[1]]:[]})}const h=[...c.values()];return{list:h,hasNextPage:a?i.select("a.pg_next, .pagination li.active + li a").length>0:h.length>0&&!("manhwa"===this.section&&/\/(rank|search)\?/.test(r))}}getPopular(t){return this.listing(t,"",[],"popular")}getLatestUpdates(t){return this.listing(t,"",[],"latest")}search(t,e,n){return this.listing(e,t||"",n||[],"search")}date(t){const e=/^(\d{4}|\d{2})\.(\d{2})\.(\d{2})/.exec(t);if(!e)return null;const n=Date.parse(`${2===e[1].length?"20":""}${e[1]}-${e[2]}-${e[3]}T00:00:00+09:00`);return Number.isFinite(n)?String(n):null}chapterRows(t,e){return t.select(e?"div.serial-list ul.list-body > li.list-item":`a.ep-row-v2-link[href^='/${this.section}/']`).map(t=>{const n=e?t.selectFirst("a.item-subject"):t,s=attr(n,"href");if(!s)return null;const r=this.path(s).split("?")[0];if(!r.startsWith(`/${this.section}/`)||!e&&3!==r.split("/").filter(Boolean).length)return null;let i=e&&n.innerHtml||"";if(e)for(const t of n.children)i=i.replace(t.outerHtml," ");let a=e?text(new Document(i).body)||text(n):text(n,".ep-row-v2-title strong")||text(n);const o=n.select(".ep-price-badge")[0];if(o){const t=/(\d+)\s*P/i.exec(attr(o,"title")+" "+text(o));a=`\ud83d\udd12 [${t?t[1]+"P":"\uc720\ub8cc"}] ${a}`}const c=e?"":text(t,".ep-row-v2-no");return{name:a,url:r,number:/^\d+$/.test(c)?c:null,dateUpload:this.date(text(t,e?"div.wr-date":".ep-row-v2-date"))}}).filter(Boolean)}async chapters(t,e){const n=this.legacy&&!this.chapterRows(t,!1).length,s=new Map,r=[{doc:t,path:e}],i=new Set([e]),a=n&&"manhwa"===this.section?"page":"epage",o=this.legacy?200:500;for(let t=0;t<r.length;t++){r[t].doc||await Promise.all(r.slice(t,t+4).map(async t=>{t.doc=t.doc||await this.document(this.baseUrl+t.path)}));const c=r[t].doc,l=this.chapterRows(c,n);if(t&&!l.length)throw new Error("\ud68c\ucc28 \ubaa9\ub85d \uc77c\ubd80\ub97c \ubd88\ub7ec\uc624\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. \ub2e4\uc2dc \uc2dc\ub3c4\ud574 \uc8fc\uc138\uc694.");for(const t of l)s.has(t.url)||s.set(t.url,t);const d=c.select(`a[href*='${a}=']`).map(t=>{const n=attr(t,"href"),s=n.startsWith("?")?e+n:this.path(n);return s.split("?")[0]===e?Number(new RegExp(`[?&]${a}=(\\d+)`).exec(s)?.[1]||0):0});!n&&0===t&&l.length&&d.push(Math.ceil(Number(text(c,".ep-section-count").replace(/\D/g,""))/l.length));const h=Math.max(1,...d);if(h>o)throw new Error(`\ud68c\ucc28 \ubaa9\ub85d\uc774 ${o}\ud398\uc774\uc9c0\ub97c \ucd08\uacfc\ud558\uc5ec \uc804\uccb4\ub97c \ubd88\ub7ec\uc62c \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.`);for(let t=2;t<=h;t++){const n=`${e}?${a}=${t}`;i.has(n)||(i.add(n),r.push({path:n}))}}const c=[...s.values()];if(n)for(const t of c.slice(0,8)){if(!t.url.split("/").pop().startsWith("kp-"))break;const e=await this.document(this.baseUrl+t.url);if(e.select(".theme-paid-gate, #theme-paid-title").length){const n=/(\d+)\s*P/.exec(text(e,".theme-paid-meta .is-cost, .is-cost"));t.name=`\ud83d\udd12 [${n?n[1]+"P":"\uc720\ub8cc"}] ${t.name}`}}const l=c.map((t,e)=>Number(t.number??c.length-e)),d=l.some((t,e)=>e>0&&t>=l[e-1]);return c.map(({number:t,...e},n)=>({...e,name:`${d?c.length-n:t??c.length-n} - ${e.name}`}))}coverByAlt(t,e){try{const n=t.selectFirst(`img[alt="${e.replace(/[\\"]/g,"\\$&")}"]`);if(n&&attr(n,"alt")===e)return n}catch(t){}return t.select("img[alt]").find(t=>attr(t,"alt")===e)}async getDetail(t){const e=this.path(t).split("?")[0],n=await this.document(this.baseUrl+e),s=n.select(".theme-detail-info-row").map(t=>text(t,".theme-detail-info-value")),r=text(n,this.legacy?".theme-detail-title-line":"h1");if(!r)throw new Error("\uc791\ud488 \uc815\ubcf4\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4. WebView\uc5d0\uc11c \uc8fc\uc18c\ub97c \ud655\uc778\ud574 \uc8fc\uc138\uc694.");const i=this.legacy?s[2]||"":text(n,".pill-status")||text(n,".hero-v2, main");return{name:r,link:e,imageUrl:this.thumbnail(this.legacy?n.selectFirst(".col-sm-4 img"):this.coverByAlt(n,r)),author:this.legacy?s[0]||"":n.select("a[href*='field=author']").map(t=>text(t)).join(", "),genre:this.legacy?(s[1]||"").replace(/#/g,"").split(/[\s,]+/).filter(Boolean):n.select("a[href*='field=genre']").map(t=>text(t).replace(/^#\s*/,"")),description:text(n,this.legacy?".theme-detail-description":".hero-v2-description, .description, h1 ~ p"),status:i.includes("\uc644\uacb0")?1:i.includes("\uc5f0\uc7ac")?0:5,chapters:await this.chapters(n,e)}}async directImages(t){const e=this.path(t);if(!["webtoon","manhwa","manga"].includes(e.split("/")[1]))return null;const n=new Client({timeout:25}),s=await siteGet(n,t,this.getHeaders());if(s.statusCode<200||s.statusCode>=300||/cf-chl-|cf-turnstile|<title>Just a moment/i.test(s.body||""))return null;const r=viewerConfig(String(s.body||""),e);if(!r||!/^\/api\/(webtoon|manhwa|manga)-images$/.test(r.imageApiPath))return null;const i=new SharedPreferences,a=this.cdn?"https://toki48.com":this.baseUrl,o=t=>{const e=`dc_toki_${t}:${a}`;let n=String(i.getString(e,"")||"");return/^[0-9a-f]{32}$/.test(n)||(n=hexOf(randomBytes(16)),i.setString(e,n)),n},c={"User-Agent":USER_AGENT,Accept:"application/json","Content-Type":"application/json",Origin:a,Referer:a+e,Cookie:`ntk_fp=${o("fp")}; ntk_pid=${o("pid")}`},l=async(t,e,s=c)=>{const r=await n.post(this.baseUrl+t,s,e);let i=null;try{i=JSON.parse(r.body)}catch(t){}return{status:r.statusCode,data:i&&"object"==typeof i?i:{}}},d=await l("/api/nv-issue",{});if(200!==d.status||!d.data.session)return null;const h=String(d.data.session),u=new BrowserKey(i,a,l),p=r.scopePath||e;if(!await u.prepare())return null;let f=!1,g=!1;for(let t=0;t<3;t++){const t=b64url(randomBytes(24)),e={workId:r.sourceWorkId,episodeId:r.episodeId,token:r.token,nonce:t,proof:b64url(hmacSha256(utf8(h),utf8(r.token+"."+t)))},n={...c,"X-Images-Client":"viewer-v1","X-NV-Session":h,...u.sign(r.imageApiPath,p,JSON.stringify(e))},s=await l(r.imageApiPath,e,n);if(s.status>=200&&s.status<300)return{...s.data,expected:Math.max(r.expected||0,Number(s.data.expected)||0)};if(![403,428].includes(s.status))return null;const i=s.data.error;if(["ad_ack_required","fingerprint_required"].includes(i)&&!f){f=!0;const t=await l("/api/ad/challenge",{path:p});if(!t.data.ackValid||t.data.scope!==p)return null}else{if("browser_key_required"!==i||g)return null;if(g=!0,!await u.register())return null}}return null}async getPageList(t){const e=this.baseUrl+this.path(t);let n=await this.directImages(e).catch(()=>null);n||(n=await this.webviewImages(e));const s=n?.images;if(!Array.isArray(s)||!s.length)throw new Error("\uc774\ubbf8\uc9c0\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");if(n.expected>s.length)throw new Error(`\uc774\ubbf8\uc9c0 \uc77c\ubd80\ub9cc \ubd88\ub7ec\uc654\uc2b5\ub2c8\ub2e4 (${s.length}/${n.expected}). \ub2e4\uc2dc \uc2dc\ub3c4\ud574 \uc8fc\uc138\uc694.`);const r=new Array(s.length),i=this.legacy?this.getHeaders():{"User-Agent":USER_AGENT},a=new Client({timeout:10,connectTimeout:5}),o=await Promise.all(s.slice(0,2).map((t,e)=>this.resolveImage(t,e,a,i)));o.forEach((t,e)=>{r[e]={url:t.url,headers:t.headers}});const c=this.imagePattern(s,o);let l=o.length;return await Promise.all(Array.from({length:Math.min(6,Math.max(0,s.length-l))},async()=>{for(;l<s.length;){const t=l++,e=c?this.patternUrl(s[t],c):null;if(e){r[t]={url:e,headers:i};continue}const n=await this.resolveImage(s[t],t,a,i);r[t]={url:n.url,headers:n.headers}}})),r}async webviewImages(t){let e;const n=this.cdn?new Client({timeout:25}):null,s={...this.getHeaders("https://toki48.com"),Origin:"https://toki48.com","Content-Type":"application/json",Accept:"application/json"},r=async(t,e,r=s)=>{const i=await n.post(this.baseUrl+t,r,e);if(i.statusCode<200||i.statusCode>=300)throw new Error(`CDN \uc774\ubbf8\uc9c0 \uc778\uc99d \uc2e4\ud328 (HTTP ${i.statusCode}).`);return JSON.parse(i.body)},i=this.cdn?(await r("/api/nv-issue",{})).session:null;if(this.cdn&&!i)throw new Error("\uc774\ubbf8\uc9c0 \uc138\uc158\uc744 \ubc1c\uae09\ubc1b\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");for(let n=0;n<2;n++){const n=await sendMessage("evaluateJavascriptViaWebview",JSON.stringify([t,noUA(this.getHeaders()),[`(${tokiViewer.toString()})(${JSON.stringify(i)})`],60]));if(!n)throw new Error("\uc774\ubbf8\uc9c0 \uc778\uc99d \uc2dc\uac04\uc774 \ucd08\uacfc\ub418\uc5c8\uc2b5\ub2c8\ub2e4. WebView\uc5d0\uc11c \uc0ac\uc774\ud2b8\ub97c \uc5f0 \ud6c4 \ub2e4\uc2dc \uc2dc\ub3c4\ud574 \uc8fc\uc138\uc694.");try{e=JSON.parse(n)}catch(t){throw new Error("WebView\uc5d0\uc11c \uc62c\ubc14\ub978 \uc774\ubbf8\uc9c0 \uc751\ub2f5\uc744 \ubc1b\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.")}if(!e?.retry)break}if(e?.error)throw new Error(e.error);if(this.cdn){const t=e?.nativeRequest;if(!t||!/^\/api\/(manhwa|webtoon)-images$/.test(t.path))throw new Error("CDN \uc774\ubbf8\uc9c0 \uc778\uc99d \uc815\ubcf4\ub97c \ubc1b\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");s.Cookie=t.cookie;const n=await r("/api/client-key/register",{publicKey:t.publicKey,credentialMode:"certificate-v1"});if(!n.ok||n.keyId!==t.headers["x-ntk-key-id"])throw new Error("\ube0c\ub77c\uc6b0\uc800 \ud0a4 \uc778\uc99d\uc5d0 \uc2e4\ud328\ud588\uc2b5\ub2c8\ub2e4.");const i={...s,...t.headers};n.certificate&&(i["x-ntk-key-cert"]=n.certificate);const a=await r(t.path,t.body,i);e={...a,expected:Math.max(e.expected||0,Number(a.expected)||0)}}return e}imagePattern(t,e){if(e.length<2||!e.every(t=>t.verified))return null;const n=e.map((e,n)=>this.candidateEntries(t[n]).find(t=>t.url===e.url));return n.some(t=>!t)||n[0].kind!==n[1].kind||n[0].host!==n[1].host?null:{kind:n[0].kind,host:n[0].host}}patternUrl(t,e){const n=this.candidateEntries(t).find(t=>t.kind===e.kind);return n&&n.host===e.host?n.url:null}candidateEntries(t){const e="string"==typeof t?[t]:[t?.src].concat(Array.isArray(t?.srcCandidates)?t.srcCandidates:[]),n=[];for(const t of e){if("string"!=typeof t)continue;const e=this.imageAddress(t.trim());e&&(n.push({kind:"mirror",url:e.replace(/:\/\/(?:booktoki[89]\.org|aws-cdn\d+\.site)\//i,"://mana.apihost93.com/")},{kind:"origin",url:e}),/:\/\/booktoki[89]\.org\//i.test(e)&&n.push({kind:"aws",url:e.replace(/:\/\/booktoki[89]\.org\//i,"://aws-cdn1.site/")}))}const s=/^(https?:\/\/[^?#]+)\.(?:css|js|json|woff2?)([?#].*)?$/i,r=new Set,i=[];for(const t of n.map(t=>({kind:"alias:"+t.kind,url:t.url.replace(s,"$1.webp$2")})).concat(n))r.has(t.url)||(r.add(t.url),i.push({...t,host:/^https?:\/\/([^/]+)/i.exec(t.url)?.[1]||""}));return i}candidates(t){return this.candidateEntries(t).map(t=>t.url)}async resolveImage(t,e,n=new Client({timeout:10,connectTimeout:5}),s=(this.legacy?this.getHeaders():{"User-Agent":USER_AGENT})){const r=this.candidates(t),i=()=>({url:`${this.source.apiUrl}/missing-page.png?page=${e+1}`,headers:{},verified:!1});if(!r.length)return i();let a;for(const t of r)try{let e=await n.head(t,s);if(404===e.statusCode||410===e.statusCode)continue;const r=Object.entries(e.headers||{}).find(([t])=>"content-type"===t.toLowerCase())?.[1]||"";if(e.statusCode>=200&&e.statusCode<300&&/^image\//i.test(r))return{url:t,headers:s,verified:!0};if(e=await n.get(t,{...s,Range:"bytes=0-31"}),404===e.statusCode||410===e.statusCode)continue;a=a||t;const i=e.body||"",o=Object.entries(e.headers||{}).find(([t])=>"content-type"===t.toLowerCase())?.[1]||"";if(e.statusCode>=200&&e.statusCode<300&&(/^image\//i.test(o)||"RIFF"===i.slice(0,4)&&"WEBP"===i.slice(8,12)||/^\x89PNG|^\xff\xd8\xff|^GIF8/.test(i)))return{url:t,headers:s,verified:!0}}catch(e){a=a||t}return a?{url:a,headers:s,verified:!1}:i()}getFilterList(){const t=(t,e,n)=>({type_name:"SelectFilter",type:t,name:e,state:0,values:n.map(([t,e])=>({type_name:"SelectOption",name:e,value:t}))}),e=(t,e,n,s)=>({type_name:"GroupFilter",type:t,name:e,state:n.map(([t,e])=>({type_name:"TriState",value:t,name:e,state:t===s?1:0}))}),n=[["","\uc804\uccb4"]],s="webtoon"===this.section;if(this.legacy){const e=t("target","\uac80\uc0c9 \ub300\uc0c1",[["title","\uc81c\ubaa9"],[s?"author":"artist","\uc791\uac00"]]),r=[t("sort","\uc815\ub82c",OLD_SORTS),t("initial","\ucd08\uc131",n.concat(pairs([..."\u3131\u3134\u3137\u3139\u3141\u3142\u3145\u3147\u3148\u314a\u314b\u314c\u314d\u314e","a-z","0-9"])))];return s?[e,t("section","\uad6c\ubd84",[["","\uc5f0\uc7ac \uc6f9\ud230"],["\uc131\uc778\uc6f9\ud230","\uc131\uc778\uc6f9\ud230"],["BL/GL","BL/GL"],["\uc644\uacb0\uc6f9\ud230","\uc644\uacb0\uc6f9\ud230"]]),...r,t("day","\uc694\uc77c",n.concat(pairs([..."\uc6d4\ud654\uc218\ubaa9\uae08\ud1a0\uc77c","\uc5f4\ud758"]))),t("platform","\ud50c\ub7ab\ud3fc",n.concat([["1","\ub124\uc774\ubc84"],["3","\uce74\uce74\uc624"],["4","\ub808\uc9c4"],["5","\ud22c\ubbf9\uc2a4"],["6","\ud0d1\ud230"],["7","\ucf54\ubbf8\uce74"],["8","\ubc30\ud2c0\ucf54\ubbf9\uc2a4"],["10","\ucf00\uc774\ud230"],["13","\ud53c\ub108\ud230"],["14","\ubd04\ud230"],["15","\ubbf8\uc2a4\ud130\ube14\ub8e8"],["18","\ub9ac\ub514\ubd81\uc2a4"],["99","\uae30\ud0c0"]])),t("genre","\uc7a5\ub974",n.concat(pairs("\ud310\ud0c0\uc9c0 \uc561\uc158 \uac1c\uadf8 \ubbf8\uc2a4\ud130\ub9ac \ub85c\ub9e8\uc2a4 \ub4dc\ub77c\ub9c8 \ubb34\ud611 \uc2a4\ud3ec\uce20 \uc77c\uc0c1 \uc2a4\ub9b4\ub7ec \ud559\uc6d0 \uc131\uc778 \uc911\uad6d".split(" "))))]:[e,t("mode","\ubaa9\ub85d",[["manga","\ub9cc\ud654"],["updates","\uc5c5\ub370\uc774\ud2b8"]]),t("status","\uc0c1\ud0dc",[["ongoing","\uc5f0\uc7ac"],["completed","\uc644\uacb0"],["all","\uc804\uccb4"]]),...r,t("genre","\uc7a5\ub974",n.concat([["__adult_exclude__","\uc131\uc778 \uc81c\uc678"]],pairs([...GENRES].sort())))]}const r=s&&"sbxh"!==this.site?[]:n,i=[{type_name:"HeaderFilter",name:"\uac80\uc0c9\uc5b4\uac00 \uc788\uc73c\uba74 \uac80\uc0c9 \ub300\uc0c1/\uc77c\uce58\ub9cc \uc801\uc6a9\ub429\ub2c8\ub2e4"},t("field","\uac80\uc0c9 \ub300\uc0c1",r.concat([["title","\uc81c\ubaa9"],["author","\uc791\uac00"],["genre","\uc7a5\ub974"]])),t("match","\uc77c\uce58",r.concat([["contains","\ud3ec\ud568"],["exact","\uc77c\uce58"]]))];return s?i.push(t("status","\uc0c1\ud0dc",[["ongoing","\uc5f0\uc7ac\uc911"],["completed","\uc644\uacb0"]]),e("cat","\ubd84\ub958",CATEGORIES,"normal"),e("day","\uc694\uc77c",pairs([..."\uc6d4\ud654\uc218\ubaa9\uae08\ud1a0\uc77c"])),e("tag","\uc7a5\ub974/\ud0dc\uadf8",numbered(["\ud559\uc6d0","\uc561\uc158","SF","\uc2a4\ud1a0\ub9ac","\ud310\ud0c0\uc9c0","BL/\ubc31\ud569","\uac1c\uadf8/\ucf54\ubbf8\ub514","\uc5f0\uc560/\uc21c\uc815","\ub4dc\ub77c\ub9c8","\ub85c\ub9e8\uc2a4","\uc2dc\ub300","\uc2a4\ud3ec\uce20","\uc77c\uc0c1"]).concat([["517","\uc808\ub95c\uacf5"],["248","\uc18c\uc124\uc6d0\uc791"]])),e("plat","\ud50c\ub7ab\ud3fc",numbered("\ub124\uc774\ubc84 \ub2e4\uc74c \uce74\uce74\uc624 \ub808\uc9c4 \ud22c\ubbf9\uc2a4 \ud0d1\ud230 \ucf54\ubbf8\uce74 \ubc30\ud2c0\ucf54\ubbf9\uc2a4 \ucf54\ubbf9GT \ucf00\uc774\ud230 \uc560\ub2c8\ud230 \ud3ed\uc2a4\ud230 \ud53c\ub108\ud230".split(" ")).concat([["18","\ub9ac\ub514\ubd81\uc2a4"]]))):i.push(t("mode","\ubaa9\ub85d",[["manga","\uc791\ud488 \ubaa9\ub85d"],["updates","\uc5c5\ub370\uc774\ud2b8"],["completed","\uc644\uacb0"]]),t("view","\uc5c5\ub370\uc774\ud2b8 \ubcf4\uae30",[["list","\ubaa9\ub85d"],["ranking","\ub7ad\ud0b9"]]),{type_name:"CheckBox",type:"adult",name:"\uc131\uc778 \uc7a5\ub974 \uc81c\uc678",value:"",state:!1},e("genre","\uc7a5\ub974",pairs(GENRES))),i.concat([t("sort","\uc815\ub82c",SORTS)])}getSourcePreferences(){return[{key:"site",listPreference:{title:"\uc0ac\uc774\ud2b8",summary:"\uc791\ud488\uc744 \uac00\uc838\uc62c \uc0ac\uc774\ud2b8",valueIndex:0,entries:["sbxh","newtoki","toki","sbxh-cdn (\uc885\ub8cc\ub428, sbxh\ub85c \uc811\uc18d)"],entryValues:["sbxh","newtoki","toki","sbxh_cdn"]}}].concat(sitePreferences())}}function tokiViewer(t){if(window.__dcTokiViewer)return;window.__dcTokiViewer=!0;let e=!1,n=0,s=0,r=!1,i="";const a=window.fetch.bind(window);function o(t){e||(e=!0,window.flutter_inappwebview.callHandler("setResponse",JSON.stringify(t)))}function c(){const t=(window.__next_f||[]).slice();for(const e of document.scripts){const n=e.textContent.match(/(?:self|window)\.__next_f\.push\((\[[\s\S]*\])\)/);if(n)try{t.push(JSON.parse(n[1]))}catch(t){}}let e=t.map(t=>"string"==typeof t[1]?t[1]:"").join("");const n=/"imageMetas":(\[[^\]]*\])/.exec(e);if(n)try{s=Math.max(s,JSON.parse(n[1]).length)}catch(t){}const r=document.getElementById("theme-viewer-data");if(r)try{const t=JSON.parse(r.textContent);if(Array.isArray(t.imageMetas)&&(s=Math.max(s,t.imageMetas.length)),t.token)return t}catch(t){}e=e.replace(/"imageMetas":\[[^\]]*\]/g,"");const i=/"imagesToken":"([^"]+)"/.exec(e);if(!i)return null;const a=e.slice(Math.max(0,i.index-4e3),i.index),o=t=>{const e=[...a.matchAll(new RegExp('"'+t+'":("[^"]*"|[0-9]+)',"g"))];return e.length?JSON.parse(e[e.length-1][1]):null},c=o("sourceWorkId"),l=o("episodeId"),d=location.pathname.split("/")[1];return null!=c&&null!=l&&["webtoon","manhwa","manga"].includes(d)?{sourceWorkId:c,episodeId:l,token:i[1],scopePath:`/${d}/${c}/${l}`,imageApiPath:`/api/${d}-images`}:null}function l(e){if(t)return;c();const n=e?.images||e?.data?.images;if(!Array.isArray(n)||!n.length)return;const r=Math.max(s,Number(e.expected)||0);n.length<r?i=`\uc774\ubbf8\uc9c0 \uc77c\ubd80\ub9cc \ubd88\ub7ec\uc654\uc2b5\ub2c8\ub2e4 (${n.length}/${r}).`:o({images:n,expected:r})}window.fetch=function(...t){const e=a(...t);return/\/api\/(webtoon|manhwa|manga)-images(?:\?|$)/.test(String(t[0]?.url||t[0]))&&e.then(t=>t.clone().json()).then(l).catch(()=>{}),e};const d=setInterval(()=>{if(e)return void clearInterval(d);n++;const h=c();if(document.querySelector(".theme-paid-gate, #theme-paid-title"))return void o({error:"\uc720\ub8cc \ud68c\ucc28\uc785\ub2c8\ub2e4. \uc0ac\uc774\ud2b8\uc5d0\uc11c \uc774\uc6a9 \uad8c\ud55c\uc744 \ud655\uc778\ud574 \uc8fc\uc138\uc694."});h&&!r&&n>=(t?1:4)&&(r=!0,async function(n){if(!/^\/api\/(webtoon|manhwa|manga)-images$/.test(n.imageApiPath))return;const r=crypto.subtle,i=t=>(new TextEncoder).encode(t),c=t=>btoa(String.fromCharCode(...new Uint8Array(t))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),d=t=>crypto.getRandomValues(new Uint8Array(t)),h=async t=>c(await r.digest("SHA-256",i(t)));for(const e of t?[]:["ntk_fp","ntk_pid"])document.cookie.split(/;\s*/).some(t=>t.startsWith(e+"="))||(document.cookie=`${e}=${Array.from(d(16),t=>t.toString(16).padStart(2,"0")).join("")}; Path=/; Max-Age=31536000; Secure; SameSite=Lax`);const u=async(t,e,n={})=>{const s=await a(t,{method:"POST",credentials:"include",headers:{"Content-Type":"application/json",Accept:"application/json",...n},body:JSON.stringify(e)});return{status:s.status,data:await s.json()}},p=t?{status:200,data:{session:t}}:await u("/api/nv-issue",{});if(200!==p.status||!p.data.session)throw new Error("\uc774\ubbf8\uc9c0 \uc138\uc158\uc744 \ubc1c\uae09\ubc1b\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");const f=p.data.session,g=await r.importKey("raw",i(f),{name:"HMAC",hash:"SHA-256"},!1,["sign"]),m="dc_toki_browser_key_v1";let w,y,b;try{t||(w=JSON.parse(localStorage.getItem(m)))}catch(t){}async function k(e=!1){if(!w?.privateKey||e){const t=await r.generateKey({name:"ECDSA",namedCurve:"P-256"},!0,["sign","verify"]);w={privateKey:await r.exportKey("jwk",t.privateKey),publicKey:await r.exportKey("jwk",t.publicKey)}}y=await r.importKey("jwk",w.privateKey,{name:"ECDSA",namedCurve:"P-256"},!1,["sign"]);const n=w.publicKey,s=await h("ntk-browser-request-key-v1:"+JSON.stringify({crv:"P-256",kty:"EC",x:n.x,y:n.y}));if(t)return void(b={keyId:s,offset:0});const i=Date.now(),a=await u("/api/client-key/register",{publicKey:n,credentialMode:"certificate-v1"});if(409===a.status&&!e)return k(!0);if(200!==a.status||!a.data.ok||a.data.keyId!==s)throw new Error("\ube0c\ub77c\uc6b0\uc800 \ud0a4 \uc778\uc99d\uc5d0 \uc2e4\ud328\ud588\uc2b5\ub2c8\ub2e4.");b={...a.data,offset:(a.data.serverNow||Date.now())-(i+Date.now())/2};try{localStorage.setItem(m,JSON.stringify(w))}catch(t){}}await k();let x=!1,S=!1;const v=n.scopePath||location.pathname;for(let a=0;a<3&&!e;a++){const e=c(d(24)),a={workId:n.sourceWorkId,episodeId:n.episodeId,token:n.token,nonce:e,proof:c(await r.sign("HMAC",g,i(n.token+"."+e)))},p=String(Math.round(Date.now()+b.offset)),m=c(d(24)),A=["ntk-brsig-v1","POST",n.imageApiPath,v,b.keyId,p,m,await h(JSON.stringify(a))].join("\n"),_={"X-Images-Client":"viewer-v1","X-NV-Session":f,"x-ntk-key-id":b.keyId,"x-ntk-ts":p,"x-ntk-nonce":m,"x-ntk-sig":c(await r.sign({name:"ECDSA",hash:"SHA-256"},y,i(A)))};if(b.certificate&&b.certificateExpiresAt>Number(p)+3e5&&(_["x-ntk-key-cert"]=b.certificate),t){const t=()=>Array.from(d(16),t=>t.toString(16).padStart(2,"0")).join("");return void o({expected:s,nativeRequest:{path:n.imageApiPath,publicKey:w.publicKey,body:a,headers:_,cookie:`ntk_fp=${t()}; ntk_pid=${t()}`}})}const E=await u(n.imageApiPath,a,_);if(E.status>=200&&E.status<300)return void l(E.data);const $=E.data.error;if(![403,428].includes(E.status))throw new Error(`\uc774\ubbf8\uc9c0 \uc694\uccad\uc5d0 \uc2e4\ud328\ud588\uc2b5\ub2c8\ub2e4 (HTTP ${E.status}).`);if(["ad_ack_required","fingerprint_required"].includes($)&&!x){x=!0;const t=await u("/api/ad/challenge",{path:v});if(!t.data.ackValid||t.data.scope!==v)throw new Error("WebView\uc5d0\uc11c \uc0ac\uc774\ud2b8 \uc778\uc99d\uc744 \uc644\ub8cc\ud574 \uc8fc\uc138\uc694.")}else{if("browser_key_required"!==$||S)throw new Error("\uc774\ubbf8\uc9c0 \uc778\uc99d\uc5d0 \uc2e4\ud328\ud588\uc2b5\ub2c8\ub2e4. WebView\uc5d0\uc11c \uc0ac\uc774\ud2b8\ub97c \ud655\uc778\ud574 \uc8fc\uc138\uc694.");S=!0,await k()}}}(h).catch(t=>{i=t.message}));const u=[...document.querySelectorAll('img.viewer-ratio-img,.vw-imgs img,.vw-spread img,img[alt^="page "],[data-theme-viewer-images] img,.theme-viewer-images img')].map(t=>({src:t.currentSrc||t.getAttribute("data-src")||t.getAttribute("src")}));if(!t&&u.length&&u.every(t=>/^https?:\/\//.test(t.src))&&s>0&&u.length>=s)l({images:u});else if(n>=200){if(!t&&!s&&u.length&&u.every(t=>/^https?:\/\//.test(t.src)))return void l({images:u});o({error:i||`\uc774\ubbf8\uc9c0\ub97c \ubaa8\ub450 \ubd88\ub7ec\uc624\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4 (${u.filter(t=>t.src).length}/${s||"?"}). \ub2e4\uc2dc \uc2dc\ub3c4\ud574 \uc8fc\uc138\uc694.`,retry:!0})}},250)}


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
