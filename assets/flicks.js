/* T-Ads Mobile Media x Flicks: shared engine.
   Each app page defines window.APP = { key, title, sub, intro, screen (HTML), FORMATS, boot() } and then loads this file.
   Flick embed, AV1 guard, ready/error bridge and lazy mounting come from the Flam publisher demo engine (france.tv build). */
"use strict";

/* ---------------------------------------------------------------------------
   FLICK CATALOGUE: production tags only. v = product page per variant (diff index).
   --------------------------------------------------------------------------- */
const DV3P = `window.clickTag="";window.AD_CONFIG=window.AD_CONFIG||{};window.AD_CONFIG.dsp="dv360_3p";window.AD_CONFIG.macros={};window.AD_CONFIG.clickTracker={"mode":"clicktag","template":""};`;
const URLTAG = `var ExitApi=window.ExitApi||{exit:function(){}};var clickTag=(function(){try{var s=(location.search||"")+"&"+((location.hash||"").replace(/^#/,""));var m=/[?&]clickTag=([^&]*)/.exec(s);return m?decodeURIComponent(m[1]):"";}catch(e){return "";}})();`;
const HOUSE = `var ExitApi=window.ExitApi||{exit:function(){}},clickTag="";window.AD_CONFIG=window.AD_CONFIG||{};window.AD_CONFIG.dsp="house";window.AD_CONFIG.clickTracker={"mode":"exit","template":""};`;
const STUDIO = `window.AD_CONFIG=window.AD_CONFIG||{};window.AD_CONFIG.dsp="dv360_studio";window.AD_CONFIG.publisherInfo={};window.AD_CONFIG.clickTracker={"mode":"exit","template":""};`;
const FL = {
  bk:      { name:"Burger King", pre:HOUSE, src:"https://flicks.flamapp.live/dzvxyq/ad.js", w:540, h:540,
             site:"https://www.bk.com/menu", v:{} },
  zara:    { name:"Zara", pre:DV3P, src:"https://flicks.flamapp.live/typxqe/ad.js", w:540, h:960,
             site:"https://www.zara.com/us/en/polka-dot-bomber-jacket-p08372236.html?v1=594401057&v2=2417772",
             v:{0:"https://www.zara.com/us/en/polka-dot-bomber-jacket-p08372236.html?v1=594401057&v2=2417772",
                1:"https://www.zara.com/us/en/checked-bomber-jacket-p06318268.html?v1=590685516",
                2:"https://www.zara.com/us/en/houndstooth-print-jacket-p05854708.html"} },
  zaramulti:{ name:"Zara", kind:"url", url:"https://serve-dev.ads.flamapp.ai/embed?ad=flCQX4ThyZ2B4cQlMAQD2pu5", w:360, h:640,
             site:"https://www.zara.com/us/en/woman-new-in-l1180.html", v:{} },
  aveeno:  { name:"Aveeno", pre:DV3P, src:"https://flicks.flamapp.live/um792g/ad.js", w:540, h:540,
             site:"https://aveeno.com/products/daily-moisturizing",
             v:{0:"https://aveeno.com/products/daily-moisturizing",
                1:"https://neutrogena.com/products/neutrogena-hydro-boost-hyaluronic-acid-serum/6811356",
                2:"https://www.mauimoisture.com/products/lightweight-hydration-hibiscus-water-shampoo"} },
  samsung: { name:"Samsung", pre:DV3P, src:"https://flicks.flamapp.live/yux3w1/ad.js", w:540, h:540,
             site:"https://www.samsung.com/us/smartphones/galaxy-s26/buy/galaxy-s26-512gb-unlocked-sku-sm-s942uzdfxaa/",
             v:{0:"https://www.samsung.com/us/smartphones/galaxy-s26/buy/galaxy-s26-512gb-unlocked-sku-sm-s942uzdfxaa/",
                1:"https://www.samsung.com/us/smartphones/galaxy-s26/buy/galaxy-s26-512gb-unlocked-sku-sm-s942uzvfxaa/",
                2:"https://www.samsung.com/us/smartphones/galaxy-s26/buy/galaxy-s26-512gb-unlocked-sku-sm-s942uzkfxaa/"} },
  gucci:   { name:"Gucci", pre:DV3P, src:"https://flicks.flamapp.live/sfb39l/ad.js", w:540, h:960,
             site:"https://www.net-a-porter.com/en-us/shop/product/gucci/clothing/midi-dresses/belted-satin-jacquard-midi-shirt-dress/46376663162893685",
             v:{0:"https://www.net-a-porter.com/en-us/shop/product/gucci/clothing/midi-dresses/belted-satin-jacquard-midi-shirt-dress/46376663162893685",
                1:"https://www.net-a-porter.com/en-us/shop/product/gucci/clothing/midi-dresses/flora-place-printed-silk-twill-midi-dress/46376663163189901",
                2:"https://www.net-a-porter.com/en-us/shop/designer/gucci/clothing/blazers"} },
  cayman:  { name:"Cayman Islands", pre:URLTAG, src:"https://native-ads.appless.workers.dev/6aa776159846b99b24d49ce4_m1ugyq/ad.js", w:540, h:540,
             site:"https://www.visitcaymanislands.com/en-us/things-to-do/beaches",
             v:{0:"https://www.visitcaymanislands.com/en-us/things-to-do/beaches",
                1:"https://www.visitcaymanislands.com/en-us/things-to-do/diving",
                2:"https://www.visitcaymanislands.com/en-us/things-to-do/cayman-islands-nightlife"} },
  coach:   { name:"Coach", pre:DV3P, src:"https://flicks.flamapp.live/d81eio/ad.js", w:540, h:540,
             site:"https://www.coach.com/products/tabby-shoulder-bag-26/CCX04-B4POP.html",
             v:{0:"https://www.coach.com/products/tabby-shoulder-bag-26/CCX04-B4POP.html",
                1:"https://www.coach.com/products/belted-ergo-shoulder-bag-26-in-signature-jacquard/CEN87-B4Z38.html",
                2:"https://www.coach.com/products/rogue-bag-31/CCX24-B4Z5D.html"} },
  gm:      { name:"General Mills", pre:DV3P, src:"https://flicks.flamapp.live/ccheju/ad.js", w:540, h:540,
             site:"https://www.generalmills.com/our-food/brands/lucky-charms",
             v:{0:"https://www.generalmills.com/our-food/brands/lucky-charms",
                1:"https://www.generalmills.com/our-food/brands/cheerios",
                2:"https://www.generalmills.com/food-we-make/brands/cinnamon-toast-crunch"} },
  ram:     { name:"Ram", pre:DV3P, src:"https://flicks.flamapp.live/cx5dwz/ad.js", w:540, h:960,
             site:"https://www.ramtrucks.com/ram-1500/features.html",
             v:{0:"https://www.ramtrucks.com/ram-1500/features.html",
                1:"https://www.ramtrucks.com/ram-1500/trx/design.html",
                2:"https://www.ramtrucks.com/ram-1500/design.html"} },
  ua:      { name:"Under Armour", pre:DV3P, src:"https://flicks.flamapp.live/vq0vp6/ad.js", w:540, h:540,
             site:"https://www.underarmour.com/en-us/p/heatgear_elite_womens_crop_mock_short_sleeve/6014710.html?dwvar_6014710_color=008",
             v:{0:"https://www.underarmour.com/en-us/p/heatgear_elite_womens_crop_mock_short_sleeve/6014710.html?dwvar_6014710_color=008",
                1:"https://www.underarmour.com/en-us/p/heatgear_elite_womens_crop_mock_short_sleeve/6014710.html?dwvar_6014710_color=600",
                2:"https://www.underarmour.com/en-us/p/heatgear_elite_womens_crop_mock_short_sleeve/6014710.html"} },
  redbull: { name:"Red Bull", pre:URLTAG+STUDIO, src:"https://flicks.flamapp.live/lp9g6v/ad.js", w:540, h:540,
             site:"https://www.redbull.com/us-en/energydrink/red-bull-energy-drink", v:{} },
  nike:    { name:"Nike", pre:`var ExitApi=window.ExitApi||{exit:function(){}},clickTag="";`, src:"https://native-ads-dev.appless.workers.dev/6a97885c9e74536944d35d53_dsefds/ad.js", w:540, h:540,
             site:"https://www.nike.com/w/womens-training-gym-clothing-58jtoz5e1x6z6ymx6", v:{} },
  mercedes:{ name:"Mercedes-Benz", pre:`var ExitApi=window.ExitApi||{exit:function(){}},clickTag="";`, src:"https://native-ads.appless.workers.dev/6a9bc07393e71f3ec9b12c81_i3pdeq/ad.js", w:540, h:540,
             site:"https://www.mbusa.com/en/vehicles/class/s-class/sedan", v:{} },
  cadillac:{ name:"Cadillac", pre:URLTAG+STUDIO, src:"https://flicks.flamapp.live/z70k1k/ad.js", w:540, h:540,
             site:"https://www.cadillac.com/electric/optiq", v:{} },
  ulta:    { name:"Ulta Beauty", pre:DV3P, src:"https://flicks.flamapp.live/tzed9x/ad.js", w:540, h:540,
             site:"https://www.ulta.com/p/macximal-silky-matte-lipstick-pimprod2043558?sku=2644466",
             v:{0:"https://www.ulta.com/p/macximal-silky-matte-lipstick-pimprod2043558?sku=2644466",
                1:"https://www.ulta.com/p/almost-lipstick-in-black-honey-xlsImpprod10792007",
                2:"https://www.ulta.com/p/matte-revolution-lipstick-pimprod2043355"} }
};
Object.assign(FL, (window.APP && APP.FLICKS_EXTRA) || {});
const LOGO = { bk:"burgerking.svg", redbull:"redbull.svg", cadillac:"cadillac.svg", nike:"nike.svg", mercedes:"mercedes.svg", zara:"zara.webp", zaramulti:"zara.webp",
  gucci:"gucci.webp", samsung:"samsung.webp", coach:"coach.webp", cayman:"cayman.webp", aveeno:"aveeno.webp", gm:"generalmills.webp", ram:"ramtrucks.webp",
  ulta:"ultabeauty.webp", ua:"underarmour.webp" };
/* The advertiser's real logo as a round avatar. */
function logo(key, cls="lg"){ return `<img class="${cls}" src="../assets/logos/${LOGO[key]}" alt="${FL[key].name}">`; }

const FONT_SCAN = `(function(){var seen={},head=document.head||document.documentElement,until=Date.now()+3e4;function add(css){if(seen[css])return;seen[css]=1;var s=document.createElement("style");s.textContent=css;head.appendChild(s)}function scan(){try{var ps=document.getElementsByTagName("vertex-player");for(var i=0;i<ps.length;i++){var r=ps[i].shadowRoot;if(!r)continue;var n=r.querySelectorAll("style,link[rel=stylesheet]");for(var j=0;j<n.length;j++){var el=n[j];if(el.tagName==="LINK"){if(/fonts\\.googleapis\\.com/.test(el.href)&&!seen[el.href]){seen[el.href]=1;var l=document.createElement("link");l.rel="stylesheet";l.href=el.href;head.appendChild(l)}continue}var m=(el.textContent||"").match(/@font-face\\s*\\{[^}]*\\}/g);if(m)add(m.join(""))}}}catch(e){}if(Date.now()<until)setTimeout(scan,250)}scan()})();`;

function tagDoc(slot, f){
  /* The bridge hides AV1 (some phones with hardware AV1 fail to play some Flicks), routes every exit and CTA
     to the page, hides the Flick's own CTA (the app supplies its own), and reports ready, errors and variant switches. */
  const bridge = `(function(){var av=function(s){return /av01|av1/i.test(String(s||''))};try{if(window.VideoDecoder&&VideoDecoder.isConfigSupported){var o=VideoDecoder.isConfigSupported.bind(VideoDecoder);VideoDecoder.isConfigSupported=function(q){return q&&av(q.codec)?Promise.resolve({supported:false,config:q}):o(q)}}}catch(e){}try{var mc=navigator.mediaCapabilities;if(mc&&mc.decodingInfo){var od=mc.decodingInfo.bind(mc);mc.decodingInfo=function(q){return q&&q.video&&av(q.video.contentType)?Promise.resolve({supported:false,smooth:false,powerEfficient:false}):od(q)}}}catch(e){}try{for(var i=sessionStorage.length-1;i>=0;i--){var k=sessionStorage.key(i);if(k&&k.indexOf('vrtx_cap_')===0)sessionStorage.removeItem(k)}}catch(e){}})();(function(){var S=${JSON.stringify(slot)};function t(m){m.flam=1;m.slot=S;try{parent.postMessage(m,"*")}catch(e){}}
window.open=function(u){t({type:"cta",url:String(u||"")});return null};
window.__vxOpen=function(u){t({type:"cta",url:u||""});return true};
document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[target=_blank]");if(a){e.preventDefault();t({type:"cta",url:a.href})}},true);
function hook(v){if(v.__flam)return;v.__flam=1;(function nocta(){var r=v.shadowRoot;if(r&&!r.querySelector("style[data-flam-nocta]")){var st=document.createElement("style");st.setAttribute("data-flam-nocta","");st.textContent="[data-vertex-trigger=cta],button[data-vertex-trigger]:not(.vx-swatch):not([data-vertex-diff]),[data-click-action=link],.vx-cta,a.vx-cta{display:none!important}";r.appendChild(st)}setTimeout(nocta,400)})();
v.addEventListener("vertex-ready",function(){t({type:"ready"})});
v.addEventListener("vertex-error",function(e){var d=e.detail||{};if(d.recovered||d.severity==="warning"){t({type:"warn",msg:(d.code||d.message||"")+""});return}t({type:"error",msg:(d.message||d.code||"render error")+""})});
v.addEventListener("vertex-cta",function(e){var d=e.detail||{};t({type:"cta",url:d.url||""})});
v.addEventListener("vertex-diff-change",function(e){var d=e.detail||{};t({type:"switch",diff:+d.diff||0})});}
new MutationObserver(function(){var v=document.querySelector("vertex-player");if(v)hook(v)}).observe(document.documentElement,{childList:true,subtree:true});
window.addEventListener("error",function(e){var s=e.target;if(s&&s.tagName==="SCRIPT")t({type:"error",msg:"Could not load "+s.src})},true);})();`;
  return `<!doctype html>
<meta charset=utf-8>
<meta name=ad.orientation content=portrait,landscape>
<style>html,body{margin:0;height:100%;background:#111;overflow:hidden}</style>
<script>${f.pre}<\/script>
<script>${bridge}<\/script>
<script>window.ExitApi={exit:function(n,u){parent.postMessage({flam:1,slot:${JSON.stringify(slot)},type:"cta",url:u||""},"*")}};<\/script>
<script>${FONT_SCAN}<\/script>
<script src=${f.src}><\/script>`;
}

/* ---------------------------------------------------------------------------
   SLOTS: mounted only while on screen; scaled from the Flick's design size to the slot.
   --------------------------------------------------------------------------- */
const SLOTS = {};
let slotN = 0;
function slot(key, w, h, cls="", style=""){
  const id = "s"+(++slotN);
  SLOTS[id] = { key, mounted:false, ready:false, error:false, timer:null, diff:0, lastCta:0 };
  const size = w === "100%" ? `width:100%;height:${h}${typeof h==="number"?"px":""}` : `width:${w}px;height:${h}px`;
  return `<div class="fhost ${cls}" data-slot="${id}" data-key="${key}" style="${size};${style}"><div class="fstate load"></div></div>`;
}
function mount(host){
  const id = host.dataset.slot, s = SLOTS[id]; if(!s || s.mounted) return;
  const f = FL[s.key];
  s.mounted = true; s.ready = false; s.error = false; s.diff = 0;
  const fr = document.createElement("iframe");
  fr.title = `${f.name} Flick`;
  fr.setAttribute("allow","autoplay; fullscreen; encrypted-media"); fr.setAttribute("scrolling","no");
  fr.style.width = f.w+"px"; fr.style.height = f.h+"px";
  if(f.kind === "url"){ fr.src = f.url; fr.addEventListener("load", () => setTimeout(() => setReady(id), 600), { once:true }); }
  else fr.srcdoc = tagDoc(id, f);
  const fit = () => { const w = host.clientWidth, h = host.clientHeight; if(!w || !h) return;
    const sc = Math.min(w/f.w, h/f.h); fr.style.transform = `translate(${(w-f.w*sc)/2}px,${(h-f.h*sc)/2}px) scale(${sc})`; };
  fit(); s.ro = new ResizeObserver(fit); s.ro.observe(host);
  host.prepend(fr);
  s.timer = setTimeout(() => {
    if(s.ready || s.error || !s.mounted) return;
    host.querySelector(".fstate")?.classList.add("hide");
    if(!host.querySelector(".fwarn")) host.insertAdjacentHTML("beforeend", `<span class="fwarn">This Flick is slow to load on this connection</span>`);
    console.warn("[flicks] no ready signal in 10 s from", s.key, f.src);
  }, 10000);
}
function unmount(host){
  const id = host.dataset.slot, s = SLOTS[id]; if(!s || !s.mounted) return;
  clearTimeout(s.timer); s.mounted = false; s.ready = false; s.ro?.disconnect();
  host.querySelector("iframe")?.remove(); host.querySelector(".fwarn")?.remove();
  const st = host.querySelector(".fstate"); if(st) st.className = "fstate load";
}
function setReady(id){
  const s = SLOTS[id]; if(!s) return; s.ready = true; clearTimeout(s.timer);
  const host = document.querySelector(`.fhost[data-slot="${id}"]`);
  host?.querySelector(".fstate")?.classList.add("hide"); host?.querySelector(".fwarn")?.remove();
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if(e.isIntersecting) mount(e.target); else unmount(e.target);
}), { rootMargin:"160px 160px", threshold:0.01 });
function observeAll(root=document){ root.querySelectorAll(".fhost:not([data-obs])").forEach(h => { h.dataset.obs = 1; io.observe(h); }); }

window.addEventListener("message", e => {
  const m = e.data; if(!m || m.flam !== 1) return;
  const s = SLOTS[m.slot]; if(!s) return;
  const host = document.querySelector(`.fhost[data-slot="${m.slot}"]`);
  if(!host || e.source !== host.querySelector("iframe")?.contentWindow) return;
  if(m.type === "ready") setReady(m.slot);
  else if(m.type === "switch"){ s.diff = m.diff; document.dispatchEvent(new CustomEvent("flick-switch", { detail:{ slot:m.slot, key:s.key, diff:m.diff } })); }
  else if(m.type === "warn") console.info("[flicks] recovered warning", s.key, m.msg);
  else if(m.type === "error"){
    s.error = true; clearTimeout(s.timer); console.error("[flicks] render error", s.key, m.msg);
    const st = host.querySelector(".fstate"); st.className = "fstate err";
    st.innerHTML = `<div><b>This Flick did not load</b><br>${esc(m.msg)}</div>`;
  }
  else if(m.type === "cta"){
    const now = Date.now(); if(now - s.lastCta < 900) return; s.lastCta = now;
    openUrl(variantUrl(s));
  }
});

/* The product page for the variant on screen. */
function variantUrl(s){ const f = FL[s.key]; return (f.v && f.v[s.diff]) || f.site; }
function slotOf(key, scope=document){ const h = [...scope.querySelectorAll(`.fhost[data-key="${key}"]`)].find(x => SLOTS[x.dataset.slot]?.mounted) || scope.querySelector(`.fhost[data-key="${key}"]`); return h ? SLOTS[h.dataset.slot] : null; }
function ctaFor(key, scope){ const s = slotOf(key, scope); openUrl(s ? variantUrl(s) : FL[key].site); }

/* Open the advertiser page in a new tab; if the browser blocks it, offer one tap to open it. */
function openUrl(u){
  let w = null; try { w = window.open(u, "_blank"); if(w) w.opener = null; } catch(e){}
  if(!w){ $("exitUrl").textContent = host(u); $("exitGo").href = u; $("exitSheet").classList.add("on"); }
}

/* ---------------------------------------------------------------------------
   HELPERS
   --------------------------------------------------------------------------- */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const U = (id,w=800,h) => `https://images.unsplash.com/${id}?w=${w}${h?`&h=${h}`:""}&q=72&auto=format&fit=crop`;
function host(u){ try{ return new URL(u).host.replace(/^www\./,""); }catch(e){ return u; } }
let toastT; function toast(t){ const el = $("toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 2200); }

/* ---------------------------------------------------------------------------
   LAYERS + BACK: every layer (interstitial, player, article) is a history entry.
   --------------------------------------------------------------------------- */
const STACK = [];
function openLayer(id, opts={}){
  const el = $(id); if(!el || STACK.includes(id)) return;
  STACK.push(id); el.style.zIndex = 100 + STACK.length; el.classList.add("on"); observeAll(el);
  history.pushState({ tf:1, n:STACK.length }, "");
  opts.onOpen && opts.onOpen(el);
  markFmt();
}
function closeTop(){ const id = STACK.pop(); if(id){ $(id).classList.remove("on"); (APP.onClose||(()=>{}))(id); } markFmt(); }
function back(){ if(STACK.length || $("sheetFmt").classList.contains("on")) history.back(); }
function closeAll(){ while(STACK.length) closeTop(); }
let runAfterPop = null;
addEventListener("popstate", () => {
  if(runAfterPop !== null){ const i = runAfterPop; runAfterPop = null; APP.FORMATS[i].run(); markFmt(i); return; }
  if($("sheetFmt").classList.contains("on")){ $("sheetFmt").classList.remove("on"); if(pendingRun !== null){ const i = pendingRun; pendingRun = null; runNow(i); } return; }
  closeTop();
});
addEventListener("keydown", e => { if(e.key === "Escape") back(); });

/* ---------------------------------------------------------------------------
   EXPLORE FLICKS: side list on a laptop, pill + sheet on a phone
   --------------------------------------------------------------------------- */
let pendingRun = null;
function fmtList(){
  return APP.FORMATS.map((f,i) => `<button class="fitem" data-f="${i}" onclick="runFmt(${i})"><i>${i+1}</i><div><b>${f.n}</b><span>${f.d}</span><small>${f.spec}</small></div></button>`).join("");
}
function runFmt(i){
  if($("sheetFmt").classList.contains("on")){ pendingRun = i; history.back(); return; }
  runNow(i);
}
/* Close any open layers first, rewinding exactly their history entries, then run the placement. Never leaves the page. */
function runNow(i){
  const n = STACK.length;
  if(n){ closeAll(); runAfterPop = i; history.go(-n); return; }
  APP.FORMATS[i].run(); markFmt(i);
}
let lastFmt = 0;
function markFmt(i){
  if(typeof i === "number") lastFmt = i;
  const st = { stack:STACK.slice(), top:STACK[STACK.length-1] || "" };
  let on = APP.FORMATS.findIndex(f => f.on && f.on(st)); if(on < 0) on = -1;
  document.querySelectorAll(".fitem").forEach(b => b.classList.toggle("on", +b.dataset.f === on));
}
function openFmt(){ $("sheetFmt").classList.add("on"); history.pushState({ tf:1, sheet:1 }, ""); }
function highlight(el){ if(!el) return; el.classList.remove("pulse"); void el.offsetWidth; el.classList.add("pulse"); }

/* ---------------------------------------------------------------------------
   SHELL + LAYOUT
   --------------------------------------------------------------------------- */
const SBAR = `<div class="sbar"><span>9:30</span><span class="ic"><svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 2.2c2.4 0 4.6.9 6.3 2.5l1.2-1.3A10.6 10.6 0 0 0 8 .4 10.6 10.6 0 0 0 .5 3.4l1.2 1.3A8.8 8.8 0 0 1 8 2.2zm0 3.6c1.4 0 2.7.5 3.8 1.4l1.2-1.3A7.3 7.3 0 0 0 8 4a7.3 7.3 0 0 0-5 1.9l1.2 1.3A5.5 5.5 0 0 1 8 5.8zM8 9.4l2.4-2.2a3.6 3.6 0 0 0-4.8 0z"/></svg><svg width="15" height="12" viewBox="0 0 15 12"><path d="M15 0v12H0z"/></svg><svg width="24" height="12" viewBox="0 0 24 12"><rect x=".5" y=".5" width="20" height="11" rx="2.5" fill="none" stroke="currentColor"/><rect x="2" y="2" width="15" height="8" rx="1.2"/><rect x="21.5" y="4" width="1.6" height="4" rx=".6"/></svg></span></div>`;
const APPS = [["mplay/","M-Play Lock screen"],["tplay/","T-Play"],["metrozone/","MetroZone"]];
function shell(){
  document.body.insertAdjacentHTML("afterbegin", `
  <div id="stage">
    <aside id="side">
      <div class="brandline"><i></i>T-Ads Mobile Media × Flicks</div>
      <h1>${APP.title}</h1>
      <p>${APP.intro}</p>
      <div class="flist" id="flist">${fmtList()}</div>
      <div class="apps">${APPS.map(([p,n]) => `<a href="../${p}" class="${p.startsWith(APP.key)?"on":""}">${n}</a>`).join("")}<a href="../">All apps</a></div>
      <div class="concept"><b>Concept by Flam.</b> Flicks are zero latency interactive videos. Advertisers shown are real; every other account, story and count is invented. Not affiliated with or endorsed by T-Mobile or the advertisers.</div>
    </aside>
    <div id="deviceWrap"><div id="device"><div id="screen">
      ${SBAR}
      ${typeof APP.screen === "function" ? APP.screen() : APP.screen}
      <div id="exitSheet" onclick="if(event.target===this)this.classList.remove('on')"><div class="in"><b>Continue to the advertiser</b><span id="exitUrl"></span><a id="exitGo" href="#" target="_blank" rel="noopener" onclick="$('exitSheet').classList.remove('on')">Open</a></div></div>
      <div class="toast" id="toast"></div>
    </div></div></div>
  </div>
  <button id="fmtBtn" onclick="openFmt()">Explore Flicks <em>${APP.FORMATS.length}</em></button>
  <div id="sheetFmt" onclick="if(event.target===this)back()"><div class="in"><div class="grab"></div><h3>Flicks in ${APP.sub}</h3><div class="sub">Concept by Flam · tap a placement to jump to it</div><div class="flist">${fmtList()}</div></div></div>`);
}
function layout(){
  const mobile = innerWidth < 760 || (Math.min(innerWidth, innerHeight) < 600 && matchMedia("(pointer:coarse)").matches);
  document.body.classList.toggle("mobile", mobile);
  const dev = $("device"), wrap = $("deviceWrap");
  if(mobile){ dev.style.transform = ""; return; }
  const sideW = 340 + 56, availW = innerWidth - sideW - 48, availH = innerHeight - 48;
  let s = Math.min(1, availH/868, availW/412); s = Math.max(.5, s);
  dev.style.transform = `scale(${s.toFixed(3)})`;
  wrap.style.width = (412*s)+"px"; wrap.style.height = (868*s)+"px";
}
addEventListener("resize", layout);

/* boot */
shell(); layout();
history.replaceState({ tf:1, root:1 }, "");
APP.boot && APP.boot();
observeAll();
const qf = +new URLSearchParams(location.search).get("f");
if(qf >= 1 && qf <= APP.FORMATS.length) setTimeout(() => runNow(qf-1), 300); else markFmt();
