// ==UserScript==
// @name         Skimmer Guard
// @description  Watches payment pages as they load, locks card fields until scripts are checked, and blocks known card skimmers.
// @version      1.0.0
// @match        *://*/*
// @run-at       document-start
// @inject-into  content
// @grant        GM.xmlHttpRequest
// @grant        GM.getValue
// @grant        GM.setValue
// @updateURL    https://raw.githubusercontent.com/Shmood00/CardSkimmerChecks/main/skimmer-guard.meta.js
// @downloadURL  https://raw.githubusercontent.com/Shmood00/CardSkimmerChecks/main/skimmer-guard.user.js
// ==/UserScript==

// Everything runs on this device. It never reads, stores or sends what you type.
const AUTO = true;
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
const DOMAINS = new Set(`americantourister-static.s3.amazonaws.com amoneg.com anthorpic.workers.dev arrosna-static.s3.amazonaws.com balrim.com bigbullmarketing.com bofagu.com bubuneeko.workers.dev casadelaudio-static.s3.amazonaws.com cc2.bonto.page cdnjs.bonto.page cepeje.com cuxjib.com dadeno.com dangelokirlin800931-e84.workers.dev debubo.com detuwi.com donorprefect.net dovuwu.com dowoji.com f5ucdj.pages.dev feheto.com fizqor.com fogeri.com fozite.com fupitu.com fuporo.com fwrd-static.s3.amazonaws.com gagacapp.workers.dev gamnas.com gazucu.com gehedo.com gfhiko.xyz gilisu.com gizade.com gop4y.xyz gougoujiatu-404.workers.dev gufitu.com hekogu.com heliumcomedy.site hgnklghtu.top hiwifu.com hoguvi.com huhava.com jadoje.com jakeve.com jehowo.com jesumu.com jevafe.com jexqiv.com jifupe.com jihiha.com jipavu.com jqxvaz.com jqzwex.com jvzxoq.com jzvqex.com kumrek.com lahgev.com lascanas-static.s3.amazonaws.com latket.com libgyjka.top liveghotbfg.top mankev.com megudu.com meroovano.workers.dev nakuwu.com naroofexo.workers.dev ninzov.com nipuli.com nonoviraa.workers.dev northbridgeads.com numumo.com nuvuki.com omegaxl-static.s3.amazonaws.com peluunari.workers.dev penkoc.com penns-static.s3.amazonaws.com piwimi.com pl7kqp.pages.dev puhomu.com qevzum.com qirxul.com qjvuxi.com qvzxen.com qwxjol.com qxwvri.com qzmxui.com qzxjiv.com qzxvra.com rafuhu.com ratyat.com rimefo.com riribeeaar.workers.dev riripuufff.workers.dev rn6lfa.pages.dev rojuso.com rudeve.com rugeja.com samsonite-static.s3.amazonaws.com selusogrowh.com sentry-34c.workers.dev shannon-swift.workers.dev silubo.com sisipe.com sohetw.com sugage.com sutevu.com taruke.com tasebe.com tasore.com topadi.com transport.bonto.page tupegu.com userway-static.s3.amazonaws.com vafehi.com varece.com viwefu.com vjxqor.com vonuti.com vue.bonto.page vugoju.com vuhiwu.com vuvemo.com vuzqak.com vzqxim.com wexzup.com wivevi.com woriha.com woshib.com wqxzom.com wusefa.com wvxqaz.com wxqzav.com wzqvix.com xjvqur.com xjzqev.com xojqer.com xqjvuz.com xqzmir.com xvqnuz.com xvqzui.com xzwqen.com yegeca.com yomvul.com yovqem.com yoyonarii.workers.dev yuklac.com zafqom.com zjxqav.com zjxwqa.com zqjxun.com zqvjom.com zqwvex.com zvxqur.com`.split(" "));
const IPS = new Set(`104.234.172.128 107.149.55.159 107.149.55.160 166.0.25.163 187.52.42.16 187.52.42.20 187.52.42.25 187.52.42.26 187.52.42.27 204.194.50.215 204.194.51.216 31.222.250.138 39.109.59.58 43.255.159.68 50.115.46.54 89.116.171.109 89.116.246.100 89.116.246.131 89.116.246.178 89.116.246.4 89.116.44.81 89.117.134.66 89.117.172.119 89.117.172.130`.split(" "));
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
  const rule = RULES.find(r => r.parts.every(k => text.includes(k)));
  if (rule) return rule.name + " skimmer code";
  if (!text.includes("RTCPeerConnection")) return null;
  if (PARTY.every(k => text.includes(k))) return "PartyLine skimmer code";
  if (QUICK.filter(k => text.includes(k)).length > 1) return "QuickFetch skimmer code";
  return null;
}
// The online list only ever adds plain text to match. It is never run as code and cannot remove built-in entries.
const RULES = [];
const TOO_BROAD = /^(?:(?:s3\.)?amazonaws\.com|workers\.dev|pages\.dev|github\.io|githubusercontent\.com|github\.com|netlify\.app|vercel\.app|web\.app|co\.uk|com\.au)$/;
async function loadList() {
  if (!LIST_URL) return "List: built in, " + BUILT;
  const failed = "List: couldn't load your online list, so this used the built-in one from " + BUILT;
  try {
    const r = new Request(LIST_URL + (LIST_URL.includes("?") ? "&" : "?") + "t=" + Math.floor(Date.now() / 3e5)); r.timeoutInterval = 8;
    const text = await r.loadString(); if (r.response && r.response.statusCode >= 400) return failed;
    let date = "no date", good = 0, bad = 0;
    for (const raw of text.split(/\r?\n/)) {
      const line = raw.trim(); if (!line || line[0] === "#") continue;
      const m = /^(\w+)\s+(.+)$/.exec(line), kind = m && m[1].toLowerCase(), v = m && m[2].trim(), low = v && v.toLowerCase();
      if (kind === "updated" && /^\d{4}-\d\d-\d\d$/.test(v)) { date = v; continue; }
      if (kind === "domain" && /^(?:[a-z0-9_-]+\.)+[a-z][a-z0-9-]+$/.test(low) && !SKIP.has(low) && !TOO_BROAD.test(low)) DOMAINS.add(low);
      else if (kind === "ip" && /^\d{1,3}(?:\.\d{1,3}){3}$/.test(v)) IPS.add(v);
      else if (kind === "path" && /^(?:[a-z0-9_-]+\.)+[a-z][a-z0-9-]+\/.*[^\/]{3}/.test(low)) { if (!ACCOUNTS.includes(low)) ACCOUNTS.push(low); }
      else if (kind === "code" && /^[^:|]+:.+\|/.test(v)) {
        const i = v.indexOf(":"), parts = v.slice(i + 1).split("|").map(x => x.trim());
        if (parts.some(x => x.length < 4)) { bad++; continue; } RULES.push({ name: v.slice(0, i).trim(), parts });
      } else { bad++; continue; }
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
  if (LIBRARY.test(name) && (talks || text.includes("new WebSocket("))) return "Library file with a hidden connection added";
  const card = /cc-number|card-?_?number|\bcvv2?\b|\bcvc\b/i.test(text), sends = /sendBeacon|new WebSocket\(|new Image\b|RTCPeerConnection/.test(text), hides = /\batob\(|fromCharCode|_0x[0-9a-f]{4,}/.test(text);
  if (card && sends && hides && text.length < 60000) return "Small script that handles card fields, hides text and sends data out";
  return null;
}
// Domain age: attackers register new domains just before an attack. Only domain names are sent to the public registry.
const NEW_DAYS = 90;
const SKIP = new Set("google.com googleapis.com gstatic.com googletagmanager.com google-analytics.com doubleclick.net facebook.com facebook.net stripe.com stripe.network paypal.com paypalobjects.com shopify.com shopifycdn.com shopifysvc.com cloudflare.com jsdelivr.net unpkg.com amazonaws.com cloudfront.net akamaihd.net apple.com microsoft.com bing.com clarity.ms adobedtm.com braintreegateway.com adyen.com klarna.com tiktok.com pinterest.com wikipedia.org wikimedia.org".split(" "));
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
const CARD = 'input[autocomplete~="cc-number"],input[autocomplete~="cc-csc"],input[name*="cardnumber" i],input[name*="card_number" i],input[name*="card-number" i],input[id*="cardnumber" i],input[id*="card_number" i],input[id*="card-number" i],input[name="cvv" i],input[id="cvv" i],input[name="cvc" i],input[id="cvc" i],input[id*="securitycode" i]';
const PAY = /(^|\.)(js\.stripe\.com|checkoutshopper[\w-]*\.adyen\.com|braintreegateway\.com|checkout\.shopifycs\.com|squarecdn\.com|payway\.com)$/i;
const URLISH = /(?:check-?out|\/cart\b|\/basket\b|\/payments?\b|\/billing\b|\/pay\b)/i;
const HOLD_MS = 8000;

// Runs inside the page itself. Refuses connections to listed attackers, and hidden one-way data connections on payment pages.
function pageHook(cfg) {
  const hosts = new Set(cfg.hosts), ips = new Set(cfg.ips), paths = cfg.paths.slice(), tell = d => document.dispatchEvent(new CustomEvent("skg-hit", { detail: JSON.stringify(d) }));
  const listed = raw => {
    let u; try { u = new URL(String(raw), document.baseURI); } catch (e) { return null; }
    if (ips.has(u.hostname)) return u.hostname;
    const p = u.hostname.split("."); for (let i = 0; i < p.length - 1; i++) { const d = p.slice(i).join("."); if (hosts.has(d)) return d; }
    const full = (u.hostname + u.pathname).toLowerCase(); return paths.find(x => full.startsWith(x)) || null;
  };
  const bad = raw => { const h = listed(raw); if (h) tell({ level: 2, what: "Blocked a connection to an attacker: " + h }); return !!h; };
  const paying = () => cfg.test || new RegExp(cfg.urlish, "i").test(location.pathname) || !!document.querySelector(cfg.card);
  document.addEventListener("skg-add", e => { try { const d = JSON.parse(e.detail); d.hosts.forEach(x => hosts.add(x)); d.ips.forEach(x => ips.add(x)); d.paths.forEach(x => paths.push(x)); } catch (x) {} });
  const Real = window.RTCPeerConnection;
  if (Real) {
    const hostsOf = c => ((c && c.iceServers) || []).flatMap(s => [].concat(s.urls || s.url || [])).map(u => String(u).replace(/^(stuns?|turns?):/i, "").replace(/[:?].*$/, ""));
    window.RTCPeerConnection = new Proxy(Real, { construct(t, a, n) { if (hostsOf(a[0]).some(h => bad("https://" + h + "/"))) throw new DOMException("Blocked by Skimmer Guard", "NotAllowedError"); return Reflect.construct(t, a, n); } });
    if (window.webkitRTCPeerConnection) window.webkitRTCPeerConnection = window.RTCPeerConnection;
    const set = Real.prototype.setRemoteDescription, add = Real.prototype.addIceCandidate, refuse = () => Promise.reject(new DOMException("Blocked by Skimmer Guard", "NotAllowedError"));
    const known = text => { const ip = [...ips].find(x => (" " + text + " ").includes(" " + x + " ")); if (ip) tell({ level: 2, what: "Blocked a hidden connection to an attacker: " + ip }); return !!ip; };
    Real.prototype.setRemoteDescription = function (d, ...r) {
      const sdp = String((d && d.sdp) || ""); if (known(sdp)) return refuse();
      if (/a=ice-lite/.test(sdp) && /m=application/.test(sdp) && !/m=(audio|video)/.test(sdp)) { const stop = paying(); tell({ level: 1, rtc: true, what: stop ? "Blocked a hidden data connection on a payment page" : "A script opened a hidden data connection" }); if (stop) return refuse(); }
      return set.call(this, d, ...r);
    };
    Real.prototype.addIceCandidate = function (c, ...r) { return c && c.candidate && known(String(c.candidate)) ? refuse() : add.call(this, c, ...r); };
  }
  if (window.RTCDataChannel) { const send = RTCDataChannel.prototype.send; RTCDataChannel.prototype.send = function (...a) { if (paying()) { tell({ level: 1, what: "Blocked data leaving through a hidden connection on a payment page" }); throw new DOMException("Blocked by Skimmer Guard", "NetworkError"); } return send.apply(this, a); }; }
  if (window.WebSocket) { const send = WebSocket.prototype.send; WebSocket.prototype.send = function (...a) { if (bad(this.url.replace(/^ws/i, "http"))) return; return send.apply(this, a); }; }
  const f = window.fetch; if (f) window.fetch = function (i, ...r) { return bad((i && i.url) || i) ? Promise.reject(new TypeError("Blocked by Skimmer Guard")) : f.call(this, i, ...r); };
  const open = XMLHttpRequest.prototype.open; XMLHttpRequest.prototype.open = function (m, u, ...r) { if (bad(u)) throw new DOMException("Blocked by Skimmer Guard", "NetworkError"); return open.call(this, m, u, ...r); };
  const sb = navigator.sendBeacon; if (sb) Navigator.prototype.sendBeacon = function (u, ...r) { return bad(u) ? false : sb.call(this, u, ...r); };
  const WS = window.WebSocket; if (WS) window.WebSocket = new Proxy(WS, { construct(t, a, n) { if (bad(String(a[0]).replace(/^ws/i, "http"))) throw new DOMException("Blocked by Skimmer Guard", "SecurityError"); return Reflect.construct(t, a, n); } });
  for (const C of [HTMLScriptElement, HTMLIFrameElement, HTMLImageElement]) {
    const d = Object.getOwnPropertyDescriptor(C.prototype, "src"); if (!d || !d.set) continue;
    Object.defineProperty(C.prototype, "src", { ...d, set(v) { if (!bad(v)) d.set.call(this, v); } });
    const sa = C.prototype.setAttribute; C.prototype.setAttribute = function (k, v) { if (String(k).toLowerCase() === "src" && bad(v)) return; return sa.call(this, k, v); };
  }
  document.dispatchEvent(new CustomEvent("skg-ready"));
}

let hooked = false, limited = false, forced = false, active = false, first = true, pending = 0, settled = false, dismissed = false, holdUntil = 0, failed = 0, read = 0, rtcSeen = null, lists = null, ui = null;
const finds = new Map(), seenFiles = new Set(), seenInline = new WeakSet(), seenDomains = new Set(), locked = new Set();
const level = () => Math.max(0, ...finds.values());
document.addEventListener("skg-ready", () => { hooked = true; });
document.addEventListener("skg-hit", e => { try { const d = JSON.parse(e.detail); if (d.rtc && !active) { rtcSeen = String(d.what); return; } report(String(d.what).slice(0, 200), d.level === 2 ? 2 : 1); } catch (x) {} });
if (TOP) window.addEventListener("message", e => { const d = e.data; if (d && d.skimmerGuard === 1 && typeof d.what === "string" && e.source !== window) report("Inside a frame: " + d.what.slice(0, 200), d.level === 2 ? 2 : 1); });

const later = fn => document.documentElement ? fn() : new MutationObserver((m, o) => { if (document.documentElement) { o.disconnect(); fn(); } }).observe(document, { childList: true });
const runInPage = code => { const s = document.createElement("script"); s.textContent = code; document.documentElement.append(s); s.remove(); };
const fields = () => [...document.querySelectorAll(CARD)];
const lock = () => { for (const f of fields()) if (!f.readOnly) { f.readOnly = true; locked.add(f); } };
const unlock = () => { for (const f of locked) f.readOnly = false; locked.clear(); };
const holding = () => !dismissed && (level() > 0 && [...finds].some(([w, l]) => l === 2 || !w.startsWith("Very new domain")) || (!settled && Date.now() < holdUntil));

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
  clearTimeout(view.t); if (ms) view.t = setTimeout(() => { if (!ui.full) r.replaceChildren(); }, ms);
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
  if (dismissed || TEST) return; const l = level(); if (!l) return;
  const what = [...finds.keys()], quiet = what.every(w => w.startsWith("Very new domain"));
  if (quiet) return pill("Caution: " + what[0] + ". Consider Apple Pay or PayPal.", "#7a4a00", 12000);
  lock();
  const close = () => { dismissed = true; unlock(); };
  if (l === 2) overlay("STOP: don't enter your card", ["This page shows known signs of a card skimmer. Card fields are locked.", ...what, "If you already typed your card here, call your bank."], "#a80043", "Unlock anyway (not safe)", close);
  else overlay("CAUTION: something looks unusual", ["A script here behaves like a card skimmer. This is a warning sign, not proof. Card fields are locked.", ...what, "Safer: use Apple Pay or PayPal, or shop elsewhere."], "#7a4a00", "Unlock and continue", close);
}
function report(what, lvl) {
  if (finds.has(what)) return; finds.set(what, lvl); lock();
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
}
const track = p => { pending++; settled = false; p.finally(() => { pending--; if (!pending) setTimeout(() => { if (!pending) settle(); }, 150); }); };
function settle() {
  if (settled || !active) return; settled = true;
  if (!holding()) unlock();
  if (!level()) {
    if (fresh.length) pill("New script appeared that couldn't be read: " + fresh.splice(0).join(", ").slice(0, 160) + ". Run the check again before paying.", "#7a4a00", 15000);
    else if (first && AUTO) pill(limited ? "Skimmer Guard is on, but this site limits what it can block. No known signs so far." : "Skimmer Guard is on. No known signs so far.", "#333", 5000);
    else if (first) pill(limited ? "Live check is on, but this site limits what it can block. Wait for the pop-up result." : "Live check is on. Wait for the pop-up result before you type your card.", "#333", 9000);
  }
  first = false;
}
async function age(d) { const n = await domainAge(d); if (n !== null && n < NEW_DAYS) report("Very new domain, registered " + n + " days ago: " + d, 1); }
function scan() {
  if (!document.documentElement) return;
  const urls = [...document.querySelectorAll("script[src],iframe[src]")].map(e => e.src).concat(performance.getEntriesByType("resource").map(e => e.name));
  for (const u of urls) { const hit = checkAddress(u); if (hit) report(hit, 2); }
  const card = fields().length > 0;
  if (!active && (!AUTO || forced || TEST || card || (TOP && URLISH.test(location.pathname)) || (TOP && URLISH.test(location.pathname)) || [...document.querySelectorAll("iframe[src]")].some(f => { try { return PAY.test(new URL(f.src).hostname); } catch (e) { return false; } }))) {
    active = true; holdUntil = Date.now() + HOLD_MS; if (rtcSeen) report(rtcSeen, 1);
    setTimeout(() => { if (!settled && !level()) { unlock(); pill("Live check is taking too long and isn't finished.", "#7a4a00", 8000); } }, HOLD_MS);
    track(loadList().then(share));
  }
  if (!active) return;
  for (const s of document.scripts) {
    if (s.src) { if (/^https?:/i.test(s.src) && !seenFiles.has(s.src) && seenFiles.size < 150 && !checkAddress(s.src)) { seenFiles.add(s.src); track(file(s.src)); } }
    else if (!seenInline.has(s) && (!s.type || /javascript|module/i.test(s.type))) { seenInline.add(s); if (s.textContent.length < 5e5) judge(s.textContent, ""); }
  }
  if (TOP) for (const d of new Set([location.href].concat(urls).map(baseDomain))) if (d && !SKIP.has(d) && !seenDomains.has(d) && seenDomains.size < 25) { seenDomains.add(d); age(d); }
  if (holding()) { lock(); if (!settled && !level() && card) pill("Checking this page before you type your card\u2026", "#333"); }
}
const share = () => { lists = { hosts: [...DOMAINS], ips: [...IPS], paths: ACCOUNTS }; document.dispatchEvent(new CustomEvent("skg-add", { detail: JSON.stringify(lists) })); scan(); };
for (const type of ["beforeinput", "paste", "keydown"]) document.addEventListener(type, e => { const t = e.composedPath()[0]; if (e.key !== "Tab" && t && t.matches && t.matches(CARD) && holding()) { e.preventDefault(); e.stopImmediatePropagation(); if (level()) show(); } }, true);

later(() => {
  document.documentElement.setAttribute("data-skimmer-live", "1"); // lets the two versions avoid running twice
  document.addEventListener("skg-on", () => { forced = true; scan(); });
  if (AUTO) get("list").then(o => { if (o) loadList().then(share); });
  const cfg = { hosts: [...DOMAINS], ips: [...IPS], paths: ACCOUNTS, card: CARD, urlish: URLISH.source, test: TEST };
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
