// ==UserScript==
// @name         Skimmer Guard
// @description  Watches payment pages as they load, locks card fields until scripts are checked, and blocks known card skimmers.
// @version      1.1.1
// @match        *://*/*
// @run-at       document-start
// @inject-into  content
// @grant        GM.xmlHttpRequest
// @grant        GM.getValue
// @grant        GM.setValue
// @updateURL    https://raw.githubusercontent.com/Shmood00/CardSkimmerChecks/main/skimmer-guard.meta.js
// @downloadURL  https://raw.githubusercontent.com/Shmood00/CardSkimmerChecks/main/skimmer-guard.user.js
// ==/UserScript==
// Created with Claude, an AI assistant made by Anthropic. Directed, tested and maintained by Shmood00. Not an Anthropic product.

// Everything runs on this device. It never reads, stores or sends what you type.
const AUTO = true, VERSION = "1.1.1";
const get = async k => { try { return await GM.getValue(k); } catch (e) { return undefined; } };
const put = async (k, v) => { try { await GM.setValue(k, v); } catch (e) {} };
const ask = (url, ms) => new Promise((ok, no) => {
  const t = setTimeout(() => no(new Error("timeout")), ms), end = f => x => { clearTimeout(t); f(x); };
  Promise.resolve(GM.xmlHttpRequest({ method: "GET", url, timeout: ms, onload: end(ok), onerror: end(() => no(new Error("network"))), ontimeout: end(() => no(new Error("timeout"))) })).catch(end(no));
});

// Small stand-in for Scriptable's Request, so both tools share the same rules. 
class Request {
  constructor(url) { this.url = url; this.timeoutInterval = 8; }
  async loadString() {
    const list = this.url.startsWith(LIST_URL), key = list ? "list" : /\/domain\/(.+)$/.test(this.url) ? "d:" + RegExp.$1 : null;
    const old = key && await get(key), age = old ? Date.now() - old.at : Infinity;
    if (age < (list ? 6e5 : 2592e6)) return old.text;
    try {
      const r = await ask(this.url, this.timeoutInterval * 1000); this.response = { statusCode: r.status };
      let text = r.responseText || "";
      if (key && r.status === 200) { if (!list) text = JSON.stringify({ events: (JSON.parse(text).events || []).filter(e => e.eventAction === "registration") }); put(key, { at: Date.now(), text }); }
      return text;
    } catch (e) { if (list && old) return old.text; throw e; }
  }
}
// The online list, loaded on every check.
const LIST_URL = "https://raw.githubusercontent.com/Shmood00/CardSkimmerChecks/main/skimmer-list.txt";
const BUILT = "2026-12-24";
const DOMAINS = new Set(`1x0.is 6bn.my 808pay88.top account-confirm.top additionalver.com admincart.top allyouwant.online americantourister-static.s3.amazonaws.com amoneg.com analysiscache.com analyticsgtm.com anl.is anthorpic.workers.dev antiddos-protection.net arrosna-static.s3.amazonaws.com ashenravenfort.top aspserv.top assets-bundle.com balrim.com batppp26.top batppp556.top bigbullmarketing.com biliing.top billing-confirm.top bloodboundcitadel.top bloodthornkeep.top blz.is bofagu.com bootstrap-widget.com brokenvelvetdream.top bu008feng.my bubuneeko.workers.dev bundle-feedback.com bundle-referrer.com c85grt98sd.com cache-secure.com cachereferrer.com cachesecure.com cart-finalize.top cartassure.top cartguard.top casadelaudio-static.s3.amazonaws.com cc2.bonto.page cdn-cookie.com cdnjs.bonto.page cepeje.com checkcart.top checkout-assure.top checkout-auth.top checkout-confirm.top checkout-guard.top checkout-protected.top checkout-secure.top checkout-verify.top checkoutassure.top checkoutauth.top checkoutguard.top cloudservice.tw crypto-insider.top cuxjib.com dadeno.com dangelokirlin800931-e84.workers.dev darkflamewatch.top debubo.com deepveindrilling.com detuwi.com donorprefect.net doubleclickcache.com dovuwu.com dowoji.com dysimasyd.shop eqp.is experienceresponsive.com explorer-browser.com f5ucdj.pages.dev fasthook.app feedback-bundle.com feedbackbundle.com feheto.com fizqor.com fogeri.com fozite.com frozennebularhy.top frozenwildheart.top fupitu.com fuporo.com fwrd-static.s3.amazonaws.com gagacapp.workers.dev gamnas.com gazucu.com gehedo.com gfhiko.xyz gilisu.com gizade.com goingfatter.com googleinput.com gop4y.xyz gougoujiatu-404.workers.dev grimwardens.com gtm-timestamp.com gufitu.com hdfdsi84j3h.top hekogu.com heliumcomedy.site hgnklghtu.top hidoslsk.shop hivuwnd.shop hiwifu.com hoguvi.com hotjarcdn.com huhava.com indaspands.shop invoice-confirm.top ironphantomcore.top jadoje.com jakeve.com jcloudcdn.com jehowo.com jesumu.com jevafe.com jexqiv.com jifupe.com jihiha.com jipavu.com jkusfg.top jqek9c.bond jqxvaz.com jqzwex.com jvzxoq.com jwtrouter.net jzvqex.com kihdsmas.shop kimsjafw.shop kk.land kof.one kumrek.com lahgev.com lanhd6549tdhse.top lascanas-static.s3.amazonaws.com lasorie.com latket.com libgyjka.top liveghotbfg.top longpih.shop loveuina.shop magento-analytics.com mankev.com medianinfer.com megudu.com meroovano.workers.dev minkadsus.shop miorl.net morningflexpleasure.com multisafesolutions.com nakuwu.com naroofexo.workers.dev newpay115.top nightstalkerwatch.top ninzov.com nipuli.com nmn.is nodecart.top nonoviraa.workers.dev northbridgeads.com numumo.com nuvuki.com omegaxl-static.s3.amazonaws.com onepay114.top onepay178.top onepay234.top onepay58.top order-confirm.top paysafeprocess.com paytrend.top peluunari.workers.dev penkoc.com penns-static.s3.amazonaws.com piwimi.com pl7kqp.pages.dev puhomu.com purchase-confirm.top qevzum.com qirxul.com qjvuxi.com qvzxen.com qwxjol.com qxwvri.com qzmxui.com qzxjiv.com qzxvra.com rafuhu.com ratyat.com ravenstonekeep.top redsysgate.com reusable-flex.com rimefo.com riribeeaar.workers.dev riripuufff.workers.dev rn6lfa.pages.dev rojuso.com rudeve.com rugeja.com safeprocessor.com samsonite-static.s3.amazonaws.com sdrgfd.com secure-cart.top secure-connects.com selusogrowh.com sentry-34c.workers.dev settlehub.top shadowrunevail.top shannon-swift.workers.dev shopcheck.top shopfily.shop shy.is silubo.com sisipe.com siteverification.online snf.is sohetw.com solution-jquery.com ssiserv.top static-libires.top statistics-for-you.com statistics-renew.com stockbarcode.com stylehailens.com stylemercedes.top styleoutspin.com stylerightnoww.com styleteleport.com styletimeset.com styleussles.com sugage.com sutevu.com taruke.com tasebe.com tasore.com topadi.com transport.bonto.page tray.is trendpay.top tupegu.com userway-static.s3.amazonaws.com vafehi.com varece.com viwefu.com vjxqor.com voidravencitadel.com voidravenstorm.top voidwalkerforge.top vonuti.com vue.bonto.page vugoju.com vuhiwu.com vuvemo.com vuzqak.com vzqxim.com warmcoffeetime.top webcachecache.com website-webcache.com wellfacing.com wexzup.com widget-assets.com wivevi.com woriha.com woshib.com wqxzom.com wusefa.com wvxqaz.com wxqzav.com wzqvix.com xjvqur.com xjzqev.com xojqer.com xqjvuz.com xqzmir.com xsox.diy xvqnuz.com xvqzui.com xwv.is xzwqen.com xzx1.com y5d4.my yegeca.com yomvul.com yovqem.com yoyonarii.workers.dev yuklac.com yumigdjsna.shop zafqom.com zjxqav.com zjxwqa.com zqjxun.com zqvjom.com zqwvex.com zvxqur.com`.split(" "));
const IPS = new Set(`104.168.146.66 104.234.172.128 107.149.55.159 107.149.55.160 128.241.233.95 166.0.25.163 168.100.10.222 172.245.89.137 187.52.42.16 187.52.42.20 187.52.42.25 187.52.42.26 187.52.42.27 202.181.177.177 202.95.9.33 202.95.9.35 204.194.50.215 204.194.51.216 207.57.171.90 23.137.249.67 31.192.232.28 31.222.250.138 39.109.59.58 43.255.159.68 45.197.2.162 45.197.2.217 45.207.226.201 50.115.46.54 80.96.109.154 80.97.160.51 89.116.171.109 89.116.246.100 89.116.246.131 89.116.246.178 89.116.246.4 89.116.44.81 89.117.134.66 89.117.172.119 89.117.172.130 89.31.120.224`.split(" "));
const ACCOUNTS = `cdn.jsdelivr.net/gh/caq586cxk2/ cdn.jsdelivr.net/gh/falcon8639/ cdn.jsdelivr.net/gh/fs82g9omml/ cdn.jsdelivr.net/gh/h6xqyziicy/ cdn.jsdelivr.net/gh/kfooorvwsx/ cdn.jsdelivr.net/gh/l2913ppvb1/ cdn.jsdelivr.net/gh/mblzjjmvil/ cdn.jsdelivr.net/gh/ninimar123/ cdn.jsdelivr.net/gh/quiet-ledger28/ cdn.jsdelivr.net/gh/qvwx/ cdn.jsdelivr.net/gh/wyuvlpnffm/ cdn.jsdelivr.net/gh/yjctdg5vy0/ cdn.jsdelivr.net/gh/ynup6u7z/`.split(" ");
const PARTY = ["ChatSDK", "hello2:", "a=ice-lite"];
const QUICK = ["window.quickfetch", "KghRtc", "CcrtcClient", "__EXFIL_SEND_STATE__", "/_cf/ice", "/_cf/rel"];

const split = raw => { const m = /^https?:\/\/(?:[^\/?#@]*@)?([^\/:?#]+)(?::\d+)?([^?#]*)/i.exec(raw); return m ? { host: m[1].toLowerCase(), path: m[2] } : null; };
const short = raw => { const p = split(raw); return p ? p.host + p.path : raw; };

function checkAddress(raw) {
  const p = split(raw); if (!p) return null;
  if (IPS.has(p.host)) return "Attacker address: " + p.host;
  const parts = p.host.split(".");
  for (let i = 0; i < parts.length - 1; i++) { const d = parts.slice(i).join("."); if (DOMAINS.has(d)) return "Attacker server: " + d; }
  const full = (p.host + p.path).toLowerCase();
  return ACCOUNTS.some(a => full.startsWith(a)) ? "Attacker account: " + full : null;
}
function checkCode(text) {
  for (const t of [text].concat(reveal(text))) { const hit = codeHit(t) || hostHit(t); if (hit) return hit; }
  return null;
}
// Skimmers hide text as base64, character codes or \x escapes. Decode those pieces (as text only) and check them too.
const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function fromB64(t) { let out = "", bits = 0, n = 0; for (const c of t) { const v = B64.indexOf(c); if (v < 0) break; bits = (bits << 6 | v) & 0xffffff; n += 6; if (n >= 8) { n -= 8; out += String.fromCharCode(bits >> n & 255); } } return out; }
function reveal(text) {
  const out = []; let m, left = 60;
  const b64 = /["'`]([A-Za-z0-9+\/]{16,200000}={0,2})["'`]/g; while (left && (m = b64.exec(text))) { const t = fromB64(m[1]); if (/^[\x09\x0a\x0d\x20-\x7e]{12}/.test(t)) { out.push(t); left--; } }
  const codes = /(?:\d{2,3}\s*,\s*){11,}\d{2,3}/g; left = 40; while (left && (m = codes.exec(text))) { const t = String.fromCharCode(...m[0].split(",").slice(0, 20000).map(Number)); if (/^[\x09\x0a\x0d\x20-\x7e]{12}/.test(t)) { out.push(t, t.split("").reverse().join("")); left--; } }
  if (/(?:\\x[0-9a-f]{2}){6}/i.test(text)) out.push(text.replace(/\\x([0-9a-f]{2})/gi, (x, h) => String.fromCharCode(parseInt(h, 16))));
  return out;
}
// A script that names a listed attacker address is caught before it connects.
function hostHit(text) {
  const seen = new Set(), re = /(?:[a-z0-9_-]{1,63}\.){1,6}[a-z][a-z0-9-]{1,20}|\b\d{1,3}(?:\.\d{1,3}){3}\b/gi; let m;
  while ((m = re.exec(text))) {
    const h = m[0].toLowerCase(); if (seen.has(h)) continue; seen.add(h);
    if (IPS.has(h)) return "Script naming attacker address " + h;
    const p = h.split("."); for (let i = 0; i < p.length - 1; i++) { const d = p.slice(i).join("."); if (DOMAINS.has(d)) return "Script naming attacker server " + d; }
  }
  return null;
}
function codeHit(text) {
  const rule = RULES.find(r => r.parts.every(k => text.includes(k)));
  if (rule) return rule.name + " skimmer code";
  if (!text.includes("RTCPeerConnection")) return null;
  if (PARTY.every(k => text.includes(k))) return "PartyLine skimmer code";
  if (QUICK.filter(k => text.includes(k)).length > 1) return "QuickFetch skimmer code";
  return null;
}
// The online list only ever adds plain text to match. It is never run as code and cannot remove built-in entries.
const RULES = [], WATCHED = new Set();
function checkWatched(raw) { const p = split(raw); if (!p) return null; const a = p.host.split("."); for (let i = 0; i < a.length - 1; i++) { const d = a.slice(i).join("."); if (WATCHED.has(d)) return "Address on the community watch list: " + d; } return null; }
const TOO_BROAD = /^(?:(?:s3\.)?amazonaws\.com|workers\.dev|pages\.dev|github\.io|githubusercontent\.com|github\.com|netlify\.app|vercel\.app|web\.app|co\.uk|com\.au)$/;
let NEWEST = ""; // newest version of the live script, as noted in the list
async function loadList() {
  if (!LIST_URL) return "List: built in, " + BUILT;
  const failed = "List: couldn't load your online list, so this used the built-in one from " + BUILT;
  try {
    const r = new Request(LIST_URL + (LIST_URL.includes("?") ? "&" : "?") + "t=" + Math.floor(Date.now() / 3e5)); r.timeoutInterval = 8;
    const text = await r.loadString(); if (r.response && r.response.statusCode >= 400) return failed;
    let date = "no date", good = 0, bad = 0;
    for (const raw of text.split(/\r?\n/)) {
      const line = raw.trim(), nv = /^# newest script: (\d+\.\d+\.\d+)$/.exec(line); if (nv) NEWEST = nv[1]; if (!line || line[0] === "#") continue;
      const m = /^(\w+)\s+(.+)$/.exec(line), kind = m && m[1].toLowerCase(), v = m && m[2].trim(), low = v && v.toLowerCase();
      if (kind === "updated" && /^\d{4}-\d\d-\d\d$/.test(v)) { date = v; continue; }
      if (kind === "domain" && /^(?:[a-z0-9_-]+\.)+[a-z][a-z0-9-]+$/.test(low) && !SKIP.has(low) && !TOO_BROAD.test(low)) DOMAINS.add(low);
      else if (kind === "ip" && /^\d{1,3}(?:\.\d{1,3}){3}$/.test(v)) IPS.add(v);
      else if (kind === "path" && /^(?:[a-z0-9_-]+\.)+[a-z][a-z0-9-]+\/.*[^\/]{3}/.test(low)) { if (!ACCOUNTS.includes(low)) ACCOUNTS.push(low); }
      else if (kind === "code" && /^[^:|]+:.+\|/.test(v)) {
        const i = v.indexOf(":"), parts = v.slice(i + 1).split("|").map(x => x.trim());
        if (parts.some(x => x.length < 4)) { bad++; continue; } if (!RULES.some(x => x.key === v)) RULES.push({ key: v, name: v.slice(0, i).trim(), parts });
      } else if (kind === "watch" && /^(?:[a-z0-9_-]+\.)+[a-z0-9-]+$/.test(low) && !SKIP.has(low) && !TOO_BROAD.test(low)) WATCHED.add(low);  else { bad++; continue; }
      good++;
    }
    return good ? "List: online, " + date + ", " + good + " entries" + (bad ? " (" + bad + " lines skipped)" : "") : failed;
  } catch (e) { return failed; }
}
// Behaviour checks. These need no list: they look at what the code does.
const LIBRARY = /(?:^|\/)(?:jquery|bootstrap|vue|react|react-dom|lodash|moment|popper|swiper)(?:[.-][\w.-]*)?\.js$/i;
function checkBehaviour(text, name) {
  const talks = text.includes("RTCPeerConnection") && text.includes("setRemoteDescription");
  const runs = /\(0,\s*eval\)|\beval\(|new Function\(|\bFunction\(\s*["'`]/.test(text);
  if (talks && runs) return "Opens a hidden connection and runs code it receives";
  if (talks && text.length < 60000 && /a=(?:ice-pwd|fingerprint):/.test(text) && /webrtc-datachannel/.test(text) && !/getUserMedia|addTrack|addTransceiver/.test(text)) return "Opens a hidden connection with built-in server details";
  if (/RSA-OAEP/.test(text) && /MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8A/.test(text) && /cc-number|card-?_?num|\bcvv2?\b|\bcvc\b/i.test(text) && /sendBeacon|\bfetch\(|XMLHttpRequest/.test(text) && text.length < 90000) return "Small script that collects card details and locks them with its own key";
  if (/\bsk_(?:live|test)_[0-9A-Za-z]{16,}/.test(text)) return "Contains a secret payment key that should never be in a web page";
  if (/gtm\.start/.test(text) && /atob\(\s*["'`][A-Za-z0-9+\/=]{200,}/.test(text) && !/googletagmanager\.com\/gtm\.js/.test(text)) return "Imitates Google Tag Manager and hides code";
  if (LIBRARY.test(name) && (talks || text.includes("new WebSocket("))) return "Library file with a hidden connection added";
  const card = /cc-number|card-?_?number|\bcvv2?\b|\bcvc\b/i.test(text), sends = /sendBeacon|new WebSocket\(|new Image\b|RTCPeerConnection/.test(text), hides = /\batob\(|fromCharCode|_0x[0-9a-f]{4,}/.test(text);
  if (card && sends && hides && text.length < 60000) return "Small script that handles card fields, hides text and sends data out";
  return null;
}
// Domain age: attackers register new domains just before an attack. Only domain names are sent to the public registry.
// Made-to-order skimmers: a file named after this store, loaded from someone else's address, such as other-site/js/mystore_com/v002/mystore_com.js
function checkNamed(raw, pageUrl) {
  const u = split(raw), p = split(pageUrl); if (!u || !p || baseDomain(raw) === baseDomain(pageUrl)) return null;
  const path = String(raw).replace(/^\w+:\/\/[^\/]+/, "").replace(/[?#].*$/, "").toLowerCase(), m = /^\/(?:js|a|h)\/(?:([\w-]+)\/(?:v\d{3}\/)?)?([\w-]+?)(?:_v\d{3})?\.js$/.exec(path); if (!m) return null;
  const flat = x => x.replace(/[^a-z0-9]/g, ""), base = baseDomain(pageUrl) || "", names = [flat(base), flat(base.split(".")[0])].filter(x => x.length > 3), file = flat(m[2]);
  return names.includes(file) && (!m[1] || flat(m[1]) === file) ? "Script named after this store but loaded from another site: " + u.host : null;
}
const NEW_DAYS = 90;
const SKIP = new Set("google.com googleapis.com gstatic.com googletagmanager.com google-analytics.com doubleclick.net facebook.com facebook.net stripe.com stripe.network paypal.com paypalobjects.com shopify.com shopifycdn.com shopifysvc.com cloudflare.com jsdelivr.net unpkg.com amazonaws.com cloudfront.net akamaihd.net apple.com microsoft.com bing.com clarity.ms adobedtm.com githubusercontent.com verisign.com rdap.org braintreegateway.com adyen.com klarna.com tiktok.com pinterest.com wikipedia.org wikimedia.org".split(" "));
function baseDomain(raw) {
  const p = split(raw); if (!p || /^[\d.]+$/.test(p.host) || !p.host.includes(".")) return null;
  const a = p.host.split("."), n = a.length > 2 && a[a.length - 1].length === 2 && /^(?:co|com|net|org|gov|edu|ac|on|qc|bc|ab)$/.test(a[a.length - 2]) ? 3 : 2;
  return a.slice(-n).join(".");
}
async function domainAge(domain) {
  try {
    const r = new Request(/\.com$/.test(domain) ? "https://rdap.verisign.com/com/v1/domain/" + domain : "https://rdap.org/domain/" + domain);
    r.timeoutInterval = 8; const j = JSON.parse(await r.loadString());
    const e = (j.events || []).find(e => e.eventAction === "registration"), days = e ? Math.floor((Date.now() - new Date(e.eventDate)) / 864e5) : NaN;
    return Number.isFinite(days) ? days : null;
  } catch (e) { return null; }
}

const TOP = window === window.top, TEST = TOP && /[?&]skimmer-live-test\b/.test(location.search);
const CARD = ['[autocomplete~="cc-number"]', '[autocomplete~="cc-csc"]', '[name*="cardnum" i]', '[name*="card_num" i]', '[name*="card-num" i]', '[id*="cardnum" i]', '[id*="card_num" i]', '[id*="card-num" i]', '[name*="ccnum" i]', '[name*="cc_num" i]', '[id*="ccnum" i]', '[name="cvv" i]', '[id="cvv" i]', '[name="cvc" i]', '[id="cvc" i]', '[name="cvv2" i]', '[id*="securitycode" i]', '[name*="[cc_cid]" i]', '[placeholder*="card number" i]', '[aria-label*="card number" i]', '[placeholder*="numéro de carte" i]', '[aria-label*="numéro de carte" i]'].map(x => "input" + x + ':not([type="hidden"])').join(",");
const NUMBER = ['[autocomplete~="cc-number"]', '[name*="cardnum" i]', '[id*="cardnum" i]', '[name*="ccnum" i]', '[placeholder*="card number" i]', '[aria-label*="card number" i]'].map(x => "input" + x).join(",");
const PAY = /(^|\.)(js\.stripe\.com|checkoutshopper[\w-]*\.adyen\.com|braintreegateway\.com|checkout\.shopifycs\.com|squarecdn\.com|payway\.com|moneris\.com|bambora\.com|globalpay\.com|paysafe\.com|checkout\.com|spreedly\.com)$/i;
const URLISH = /(?:check-?out|\/cart\b|\/basket\b|\/payments?\b|\/billing\b|\/pay\b|\/paiement|\/panier|\/caisse|\/commande)/i;
const HOLD_MS = 8000;

// Runs inside the page itself. Refuses connections to listed attackers, and hidden data-only connections on payment pages.
function pageHook(cfg) {
  const hosts = new Set(cfg.hosts), ips = new Set(cfg.ips), paths = new Set(cfg.paths), fire = document.dispatchEvent.bind(document), Ev = CustomEvent, toText = JSON.stringify;
  const tell = d => fire(new Ev(cfg.id + "hit", { detail: toText(d) }));
  const listed = raw => {
    let u; try { u = new URL(String(raw), document.baseURI); } catch (e) { return null; }
    if (ips.has(u.hostname)) return u.hostname;
    const p = u.hostname.split("."); for (let i = 0; i < p.length - 1; i++) { const d = p.slice(i).join("."); if (hosts.has(d)) return d; }
    const full = (u.hostname + u.pathname).toLowerCase(); for (const x of paths) if (full.startsWith(x)) return x; return null;
  };
  const bad = raw => { const h = listed(raw); if (h) tell({ level: 2, what: "Blocked a connection to an attacker: " + h }); return !!h; };
  const paying = () => cfg.test || cfg.on || new RegExp(cfg.urlish, "i").test(location.pathname) || !!document.querySelector(cfg.card);
  document.addEventListener(cfg.id + "add", e => { try { const d = JSON.parse(e.detail); if (d.on) cfg.on = true; (d.hosts || []).forEach(x => hosts.add(x)); (d.ips || []).forEach(x => ips.add(x)); (d.paths || []).forEach(x => paths.add(x)); } catch (x) {} });
  const no = (w, name) => new w.DOMException("Blocked by Skimmer Guard", name || "NotAllowedError"), done = new WeakSet();
  // Skimmers read code from a blockchain test network. A shop has no reason to.
  const chain = (u, body) => typeof body === "string" && /"eth_(?:call|getStorageAt)"/.test(body) && /sepolia|holesky|goerli|testnet|0xrpc\.io\/sep|11155111|0xaa36a7/i.test(String(u) + body) && paying() && (tell({ level: 1, what: "Blocked a script fetching hidden code from a blockchain test network" }), true);
  // Card thieves send encrypted card data as a small JSON package to /x or /cart on another site.
  const loot = (u, body) => { if (typeof body !== "string" || !/^\s*\{\s*"[de]"\s*:\s*\[?\s*"[A-Za-z0-9+\/=]{200,}/.test(body)) return false; let x; try { x = new URL(String(u), document.baseURI); } catch (e) { return false; } if (x.origin === location.origin || !/^\/(?:x|cart)\/?$/.test(x.pathname) || !paying()) return false; tell({ level: 1, what: "Blocked encrypted data being sent to " + x.hostname + " in the way a known skimmer sends cards" }); return true; };
  function guardWindow(w) {
    if (!w || done.has(w)) return; done.add(w);
    const Real = w.RTCPeerConnection;
    if (Real) {
      const hostsOf = c => ((c && c.iceServers) || []).flatMap(s => [].concat(s.urls || s.url || [])).map(u => String(u).replace(/^(stuns?|turns?):/i, "").replace(/[:?].*$/, "")), P = Real.prototype;
      const wrapped = new Proxy(Real, { construct(t, a, n) { if (hostsOf(a[0]).some(h => bad("https://" + h + "/"))) throw no(w); return Reflect.construct(t, a, n); } });
      w.RTCPeerConnection = wrapped; if (w.webkitRTCPeerConnection) w.webkitRTCPeerConnection = wrapped; try { P.constructor = wrapped; } catch (e) {}
      const set = P.setRemoteDescription, add = P.addIceCandidate, conf = P.setConfiguration, refuse = () => w.Promise.reject(no(w));
      const known = text => { const ip = (text.match(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g) || []).find(x => ips.has(x)); if (ip) tell({ level: 2, what: "Blocked a hidden connection to an attacker: " + ip }); return !!ip; };
      P.setRemoteDescription = function (d, ...r) {
        const sdp = String((d && d.sdp) || ""); if (known(sdp)) return refuse();
        if (/m=application/.test(sdp) && !/m=(audio|video)/.test(sdp)) { const stop = paying(); tell({ level: 1, rtc: true, what: stop ? "Blocked a hidden data connection on a payment page" : "A script opened a hidden data connection" }); if (stop) return refuse(); }
        return set.call(this, d, ...r);
      };
      P.addIceCandidate = function (c, ...r) { return c && c.candidate && known(String(c.candidate)) ? refuse() : add.call(this, c, ...r); };
      if (conf) P.setConfiguration = function (c) { if (hostsOf(c).some(h => bad("https://" + h + "/"))) throw no(w); return conf.call(this, c); };
    }
    if (w.RTCDataChannel) { const D = w.RTCDataChannel.prototype, send = D.send; D.send = function (...a) { if (paying()) { tell({ level: 1, what: "Blocked data leaving through a hidden connection on a payment page" }); throw no(w, "NetworkError"); } return send.apply(this, a); }; }
    const web = u => String(u).replace(/^ws/i, "http");
    if (w.WebSocket) {
      const WS = w.WebSocket, send = WS.prototype.send; WS.prototype.send = function (...a) { if (bad(web(this.url)) || chain(this.url, a[0])) return; return send.apply(this, a); };
      const wrapped = new Proxy(WS, { construct(t, a, n) { if (bad(web(a[0]))) throw no(w, "SecurityError"); return Reflect.construct(t, a, n); } }); w.WebSocket = wrapped; try { WS.prototype.constructor = wrapped; } catch (e) {}
    }
    for (const k of ["EventSource", "WebTransport"]) if (w[k]) w[k] = new Proxy(w[k], { construct(t, a, n) { if (bad(a[0])) throw no(w, "SecurityError"); return Reflect.construct(t, a, n); } });
    const f = w.fetch; if (f) w.fetch = function (i, ...r) { const u = (i && i.url) || i; return bad(u) || chain(u, r[0] && r[0].body) || loot(u, r[0] && r[0].body) ? w.Promise.reject(new w.TypeError("Blocked by Skimmer Guard")) : f.call(this, i, ...r); };
    const X = w.XMLHttpRequest && w.XMLHttpRequest.prototype; if (X) { const open = X.open, send = X.send, at = new WeakMap(); X.open = function (m, u, ...r) { if (bad(u)) throw no(w, "NetworkError"); at.set(this, u); return open.call(this, m, u, ...r); }; X.send = function (b) { if (chain(at.get(this), b) || loot(at.get(this), b)) throw no(w, "NetworkError"); return send.call(this, b); }; }
    const N = w.Navigator && w.Navigator.prototype; if (N && N.sendBeacon) { const sb = N.sendBeacon; N.sendBeacon = function (u, ...r) { return bad(u) || loot(u, r[0]) ? false : sb.call(this, u, ...r); }; }
    for (const [name, key] of [["HTMLScriptElement", "src"], ["HTMLIFrameElement", "src"], ["HTMLImageElement", "src"], ["HTMLLinkElement", "href"]]) {
      const C = w[name]; if (!C) continue; const d = Object.getOwnPropertyDescriptor(C.prototype, key); if (!d || !d.set) continue;
      Object.defineProperty(C.prototype, key, { ...d, set(v) { if (!bad(v)) d.set.call(this, v); } });
      const sa = C.prototype.setAttribute; C.prototype.setAttribute = function (k, v) { if (String(k).toLowerCase() === key && bad(v)) return; return sa.call(this, k, v); };
    }
    const F = w.HTMLFormElement && w.HTMLFormElement.prototype; if (F) { const go = F.submit; F.submit = function () { if (bad(this.getAttribute("action") || "")) return; return go.call(this); }; }
    // A fresh frame has unprotected copies of everything above, so protect it when a script reaches for it.
    const I = w.HTMLIFrameElement && w.HTMLIFrameElement.prototype;
    if (I) for (const key of ["contentWindow", "contentDocument"]) { const d = Object.getOwnPropertyDescriptor(I, key); if (d && d.get) Object.defineProperty(I, key, { ...d, get() { const v = d.get.call(this); try { const x = key === "contentWindow" ? v : v && v.defaultView; if (x && x.document) guardWindow(x); } catch (e) {} return v; } }); }
  }
  guardWindow(window);
  document.addEventListener("submit", e => { const f = e.target, b = e.submitter; if (bad((b && b.getAttribute && b.getAttribute("formaction")) || (f.getAttribute && f.getAttribute("action")) || "")) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  fire(new Ev(cfg.id + "ready"));
}

const ID = "g" + [...crypto.getRandomValues(new Uint8Array(12))].map(x => x.toString(36)).join("");
let waiting = false, offered = false, hooked = false, limited = false, forced = false, active = false, first = true, pending = 0, settled = false, cleared = 0, attrs = false, holdUntil = 0, failed = 0, read = 0, rtcSeen = null, lists = null, ui = null;
const finds = new Map(), seenFiles = new Set(), seenInline = new WeakSet(), seenDomains = new Set(), seenUrls = new Set(), netUrls = new Set(), locked = new Set();
const level = () => Math.max(0, ...finds.values());
document.addEventListener(ID + "ready", () => { hooked = true; });
document.addEventListener(ID + "hit", e => { try { const d = JSON.parse(e.detail); if (d.rtc && !active) { rtcSeen = String(d.what); return; } report(String(d.what).slice(0, 200), d.level === 2 ? 2 : 1); } catch (x) {} });
if (TOP) window.addEventListener("message", e => { const d = e.data; if (d && d.skimmerGuard === 1 && typeof d.what === "string" && e.source !== window) report("Inside a frame: " + d.what.slice(0, 200), d.level === 2 ? 2 : 1); });

const later = fn => document.documentElement ? fn() : new MutationObserver((m, o) => { if (document.documentElement) { o.disconnect(); fn(); } }).observe(document, { childList: true });
const runInPage = code => { const s = document.createElement("script"); s.textContent = code; document.documentElement.append(s); s.remove(); };
const soft = w => w.startsWith("Very new domain") || w.startsWith("Address on the community");
const fields = () => [...document.querySelectorAll(CARD)];
const lock = () => { for (const f of fields()) if (!f.readOnly) { f.readOnly = true; locked.add(f); } };
const unlock = () => { for (const f of locked) f.readOnly = false; locked.clear(); };
// "Unlock" only covers what was shown. A more serious finding locks the page again.
const serious = () => Math.max(0, ...[...finds].map(([w, l]) => l === 2 ? 2 : soft(w) ? 0 : 1));
const holding = () => serious() > cleared || (!serious() && !settled && Date.now() < holdUntil);

function view() {
  if (ui) return ui;
  const host = document.createElement("div"); host.style.cssText = "all:initial!important;position:fixed!important;z-index:2147483647!important;left:0!important;right:0!important;bottom:0!important;display:block!important";
  const r = host.attachShadow({ mode: "closed" }); (document.body || document.documentElement).append(host);
  return ui = { host, r };
}
const el = (tag, text, css) => { const e = document.createElement(tag); if (text) e.textContent = text; e.style.cssText = css || ""; return e; };
const FONT = "font:17px/1.45 -apple-system,system-ui,sans-serif;";
function pill(text, color, ms) {
  if (!TOP || (ui && ui.full)) return; const { r } = view(); r.replaceChildren(el("div", text, FONT + "font-size:15px;margin:0 12px 84px;padding:10px 14px;border-radius:12px;color:#fff;background:" + color)); r.firstChild.setAttribute("role", "status");
  waiting = false; clearTimeout(view.t); if (ms) view.t = setTimeout(() => { if (!ui.full) r.replaceChildren(); }, ms);
}
function overlay(title, lines, color, button, onClose) {
  const v = view(); clearTimeout(view.t); v.full = true; v.host.style.setProperty("top", "0", "important");
  const box = el("div", "", FONT + "box-sizing:border-box;height:100%;overflow:auto;padding:max(56px,env(safe-area-inset-top)) 24px 32px;color:#fff;background:" + color); box.setAttribute("role", "alertdialog"); box.setAttribute("aria-label", title);
  box.append(el("h1", title, "font-size:28px;line-height:1.2;margin:0 0 16px"), ...lines.map(l => el("p", l, "margin:0 0 12px;overflow-wrap:anywhere")));
  const css = "display:block;width:100%;min-height:48px;margin-top:12px;border-radius:12px;font:inherit;";
  if (!onClose.only) { const leave = el("button", "Leave this page", css + "border:0;background:#fff;color:#111;font-weight:600"); leave.onclick = () => { if (history.length > 1) history.back(); setTimeout(() => location.replace("about:blank"), 600); }; box.append(leave); }
  const go = el("button", button, css + "border:1px solid #fff;background:transparent;color:#fff"); go.onclick = () => { v.full = false; v.host.style.setProperty("top", "auto", "important"); v.r.replaceChildren(); onClose(); }; box.append(go);
  v.r.replaceChildren(box);
}
function show() {
  if (TEST) return; const l = level(); if (!l) return;
  const what = [...finds.keys()], quiet = !serious();
  if (quiet) return pill("Caution: " + what[0] + ". Consider Apple Pay or PayPal.", "#7a4a00", 12000);
  if (serious() <= cleared) return;
  lock();
  const close = () => { cleared = Math.max(cleared, l); unlock(); };
  if (l === 2) overlay("STOP: don't enter your card", ["This page shows known signs of a card skimmer. Card fields are locked.", ...what, "If you already typed your card here, call your bank."], "#a80043", "Unlock anyway (not safe)", close);
  else overlay("CAUTION: something looks unusual", ["A script here behaves like a card skimmer. This is a warning sign, not proof. Card fields are locked.", ...what, "Safer: use Apple Pay or PayPal, or shop elsewhere."], "#7a4a00", "Unlock and continue", close);
}
function report(what, lvl) {
  if (finds.has(what) || finds.size > 24) return; finds.set(what, lvl); if (holding()) lock();
  if (!TOP) { try { window.top.postMessage({ skimmerGuard: 1, what, level: lvl }, "*"); } catch (e) {} }
  if (TOP || fields().length) later(show);
}
const fresh = [];
async function file(u) {
  const early = first;
  try { const r = await ask(u, 10000); if (r.status >= 400) throw 0; const t = r.responseText || ""; read++; judge(t, u); } catch (e) { failed++; if (!early) { fresh.push(short(u)); } }
}
function judge(t, u) {
  const where = u ? ": " + short(u) : ": written into the page itself", hit = checkCode(t), act = checkBehaviour(t, u ? short(u) : "");
  if (hit) report(hit + where, 2); else if (act) report(act + where, 1);
  if (!hit && u) { const w = checkWatched(u); if (w) report(w, 1); }
}
const track = p => { pending++; settled = false; p.finally(() => { pending--; if (!pending) setTimeout(() => { if (!pending) settle(); }, 150); }); };
function settle() {
  if (settled || !active) return; settled = true;
  if (!holding()) unlock();
  if (!level()) {
    if (fresh.length) pill("New script appeared that couldn't be read: " + fresh.splice(0).join(", ").slice(0, 160) + ". Run the check again before paying.", "#7a4a00", 15000);
    else if (first && AUTO && failed) pill("Skimmer Guard is on, but couldn't read " + failed + " of " + (failed + read) + " scripts, so this check is incomplete.", "#7a4a00", 9000);
    else if (first && AUTO) pill(limited ? "Skimmer Guard is on, but this site limits what it can block. No known signs so far." : "Skimmer Guard is on. No known signs so far.", "#333", 5000);
    else if (first) pill(limited ? "Live check is on, but this site limits what it can block. Wait for the pop-up result." : "Live check is on. Wait for the pop-up result before you type your card.", "#333", 9000);
    else if (waiting) pill(failed ? "Check finished, but " + failed + " scripts couldn't be read. No known signs so far." : "Check finished. No known signs so far.", failed ? "#7a4a00" : "#333", 5000);
  }
  first = false; if (AUTO && TOP && !TEST) offerUpdate();
}
// Tells the person when a newer script is out. The link is fixed here, so the online list can't point it anywhere else.
const newer = (a, b) => { const x = a.split(".").map(Number), y = b.split(".").map(Number); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; };
async function offerUpdate() {
  if (offered || !NEWEST || !newer(NEWEST, VERSION)) return; offered = true;
  const last = await get("nag"); if (last && Date.now() - last < 864e5) return;
  setTimeout(() => { if (level() || !settled || (ui && ui.full)) { offered = false; return; }
    put("nag", Date.now()); pill("Skimmer Guard " + NEWEST + " is out. You have " + VERSION + ". ", "#1f4d3a", 20000);
    const a = el("a", "How to update", "color:#fff;font-weight:600;text-decoration:underline;display:inline-block;padding:6px 0"); a.href = "https://github.com/Shmood00/CardSkimmerChecks#updating"; a.target = "_blank"; a.rel = "noopener"; ui.r.firstChild.append(a);
  }, 5500);
}
async function age(d) { const n = await domainAge(d); if (n !== null && n < NEW_DAYS) report([...document.scripts].some(s => s.src && baseDomain(s.src) === d && d !== baseDomain(location.href)) ? "Script from a very new domain, registered " + n + " days ago: " + d : "Very new domain, registered " + n + " days ago: " + d, 1); }
// Signs in the page itself: a fake card form, or code hidden in an image tag.
const shown = e => { const b = e.getBoundingClientRect(); return b.right > 0 && b.width > 40 && b.height > 8 && getComputedStyle(e).visibility !== "hidden"; };
function lookAtPage() {
  if (!attrs) for (const e of document.querySelectorAll("svg[onload],img[onload],img[onerror],style[onload],body[onload],div[onclick]")) for (const k of ["onload", "onerror", "onclick"]) { const v = e.getAttribute(k) || ""; if (/atob\(|fromCharCode|\beval\(/.test(v)) { attrs = true; const hit = checkCode(v); report(hit ? hit + ": hidden in a page tag" : "Hidden code inside an image or page tag", hit ? 2 : 1); } }
  const mine = [...document.querySelectorAll(NUMBER)].some(shown);
  const real = [...document.querySelectorAll('iframe[src*="js.stripe.com"]')].filter(f => /elements-inner-(?:card|payment|accessory-target)/.test(f.src));
  if (mine && real.length && !real.some(shown)) report("The store's real card form is hidden and a different one is showing", 1);
  for (const f of document.querySelectorAll("iframe")) { if (/^https?:/i.test(f.src)) continue; let d; try { d = f.contentDocument; } catch (e) {} if (d && d.querySelector(NUMBER) && shown(f)) report("Card form inside a frame with no web address", 1); }
  try { for (const k of ["pj_ck", "pj_sent", "pj_idx"]) if (sessionStorage.getItem(k) !== null || localStorage.getItem(k) !== null) report("Traces left in this browser by a known skimmer (" + k + ")", 2); } catch (e) {}
  for (const e of document.querySelectorAll("script[src]")) { const n = checkNamed(e.src, location.href); if (n) report(n, 1); }
  try { for (const k of ["_mgx_cv", "_d_data_customer_", "136c1e07507f4a97", "136c1e07507f4a98"]) if (localStorage.getItem(k) !== null) report("Traces left in this browser by a known skimmer (" + k + ")", 2); } catch (e) {}
}
try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (netUrls.size < 3000) netUrls.add(e.name); }).observe({ type: "resource", buffered: true }); } catch (e) {}
function scan() {
  if (!document.documentElement) return;
  if (ui && ui.full && !ui.host.isConnected) document.documentElement.append(ui.host); // put the warning back if the page removes it
  const urls = [...document.querySelectorAll("script[src],iframe[src]")].map(e => e.src).concat(performance.getEntriesByType("resource").map(e => e.name), [...netUrls]);
  for (const f of document.querySelectorAll("form[action]")) urls.push(new URL(f.getAttribute("action") || "", document.baseURI).href);
  for (const u of urls) { if (seenUrls.has(u)) continue; seenUrls.add(u); const hit = checkAddress(u); if (hit) report(hit, 2); }
  const card = fields().length > 0;
  if (!active && (!AUTO || forced || TEST || card || (TOP && URLISH.test(location.pathname)) || [...document.querySelectorAll("iframe[src]")].some(f => { try { return PAY.test(new URL(f.src).hostname); } catch (e) { return false; } }))) {
    active = true; holdUntil = Date.now() + HOLD_MS; if (rtcSeen) report(rtcSeen, 1);
    document.dispatchEvent(new CustomEvent(ID + "add", { detail: '{"on":true}' }));
    setTimeout(() => { if (!settled && !serious()) { unlock(); pill("Live check is taking too long and isn't finished.", "#7a4a00", 8000); } }, HOLD_MS);
    track(loadList().then(share));
  }
  if (!active) return;
  lookAtPage();
  for (const s of document.scripts) {
    if (s.src) { if (/^https?:/i.test(s.src) && !seenFiles.has(s.src) && seenFiles.size < 400 && !checkAddress(s.src)) { seenFiles.add(s.src); track(file(s.src)); } }
    else if (!seenInline.has(s) && (!s.type || /javascript|module/i.test(s.type))) { seenInline.add(s); if (s.textContent.length < 5e5) judge(s.textContent, ""); }
  }
  if (TOP) for (const d of new Set([location.href].concat(urls).map(baseDomain))) if (d && !SKIP.has(d) && !seenDomains.has(d) && seenDomains.size < 25) { seenDomains.add(d); age(d); }
  if (holding()) { lock(); if (!settled && !level() && card) { pill("Checking this page before you type your card\u2026", "#333", 12000); waiting = true; } }
}
const share = () => { lists = { hosts: [...DOMAINS], ips: [...IPS], paths: ACCOUNTS }; document.dispatchEvent(new CustomEvent(ID + "add", { detail: JSON.stringify(lists) })); seenUrls.clear(); if (active) for (const u of new Set([location.href].concat([...document.scripts].map(x => x.src), [...netUrls]))) { const w = u && checkWatched(u); if (w) report(w, 1); } scan(); };
// Card boxes that a page hides from normal searches (shadow DOM) still count when you tap them.
document.addEventListener("focusin", e => { const t = e.composedPath()[0]; if (!active && t && t.matches && t.matches(CARD)) { forced = true; scan(); } }, true);
for (const type of ["beforeinput", "paste", "keydown"]) document.addEventListener(type, e => { const t = e.composedPath()[0]; if (e.key !== "Tab" && t && t.matches && t.matches(CARD) && holding()) { e.preventDefault(); e.stopImmediatePropagation(); if (serious()) show(); } }, true);

later(() => {
  document.documentElement.setAttribute("data-skimmer-live", "1"); // lets the two versions avoid running twice
  document.addEventListener("skg-on", () => { forced = true; scan(); });
  if (AUTO) get("list").then(o => { if (o) loadList().then(share); });
  const cfg = { hosts: [...DOMAINS], ips: [...IPS], paths: ACCOUNTS, card: CARD, urlish: URLISH.source, test: TEST, id: ID };
  runInPage("(" + pageHook + ")(" + JSON.stringify(cfg) + ")");
  if (!hooked) { limited = true; try { pageHook(cfg); } catch (e) {} } // the site refused the added script, so try directly
  let timer; const soon = () => { if (!timer) timer = setTimeout(() => { timer = null; scan(); }, 120); };
  scan(); new MutationObserver(soon).observe(document, { childList: true, subtree: true }); document.addEventListener("DOMContentLoaded", scan); window.addEventListener("load", scan); setInterval(scan, 3000);
  if (TEST) selfTest();
});
// Safe test: add ?skimmer-live-test to any address. Two seconds after you start, harmless pretend attacks appear and should be caught.
async function selfTest() {
  let tried = "no answer"; document.addEventListener("skg-test", e => { tried = e.detail; });
  await new Promise(r => setTimeout(r, 2000));
  const box = document.createElement("input"); box.setAttribute("autocomplete", "cc-number"); document.body.append(box);
  const fake = document.createElement("script"); fake.textContent = "/* harmless test text: RTCPeerConnection ChatSDK hello2: a=ice-lite */"; document.head.append(fake);
  const sdp = "v=0\r\no=- 1 1 IN IP4 0.0.0.0\r\ns=-\r\nt=0 0\r\na=ice-lite\r\nm=application 9 UDP/DTLS/SCTP webrtc-datachannel\r\nc=IN IP4 0.0.0.0\r\na=candidate:1 1 udp 1 192.0.2.1 9 typ host\r\n";
  runInPage("new RTCPeerConnection().setRemoteDescription({type:'offer',sdp:" + JSON.stringify(sdp) + "}).then(()=>'open',e=>/Skimmer Guard/.test(e.message)?'blocked':'error').then(d=>document.dispatchEvent(new CustomEvent('skg-test',{detail:d})))");
  await new Promise(r => setTimeout(r, 1500));
  const seen = [...finds.keys()].some(w => w.startsWith("PartyLine")), held = box.readOnly, info = await loadList(), ok = b => b ? "PASSED" : "FAILED", end = () => { finds.clear(); }; end.only = true; box.remove(); fake.remove();
  overlay("TEST: live check is running", ["New skimmer code spotted as it appeared: " + ok(seen), "Hidden connection blocked: " + (tried === "blocked" ? "PASSED" : limited ? "not available on this site" : "FAILED"), "Card field locked: " + ok(held), info, "This page is not infected."], "#1f4d3a", "Close", end);
}
