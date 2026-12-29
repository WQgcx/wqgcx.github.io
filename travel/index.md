---
layout: default
title: Travel and Transport
# Add each new year once, with its published reports in reading order.
annuals:
  - year: "2026"
    reports:
      - title: Travel Year in Review
        url: /travel/annual/2026-travel.html
      - title: Air & Rail Year in Review
        url: /travel/annual/2026-air-rail.html
# Optional captions for the cover photographs, independent of trip order.
latest_updated: "2026-12-27"
essay_photos:
  "20261126JP":
    place: "Kirishima, Japan"
    taken: "2026-12-01"
    cover: "/travel_static/20261126JP_photos/JP_050.avif"
    alt: "A volcanic peak framed by red maples in the Kirishima Highlands"
  "20261114CN":
    place: "Panzhihua, China"
    taken: "2026-11-16"
    alt: "Blue water winding between steep slopes near Panzhihua"
  "20261018CN":
    place: "Zepu, China"
    taken: "2026-10-19"
    alt: "Golden poplars reflected in a quiet channel in Zepu"
---

<style>
/* Keep the theme's banner dimensions and typography. */
.page-header { background-image:url("/travel/horizon.svg"),linear-gradient(120deg,#155799,#159957); background-size:100% 100%; background-repeat:no-repeat; }
.page-header .project-name { text-shadow:0 2px 14px #062d4633; }
body { background:#fbfcfa; }
body::before { content:""; position:fixed; z-index:-1; inset:0; pointer-events:none; background:url("/travel/relief.svg") left top/100% 100% no-repeat; }
@media (max-width:22rem) {
  .page-header .project-name { font-size:clamp(1.45rem,8vw,1.75rem); }
}
.main-content { max-width:68rem; padding-inline:clamp(1rem,6vw,4rem); margin-inline:auto; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:baseline; }
.travel-index { --book: Georgia,"Times New Roman","Songti SC",serif; width:100%; min-width:0; margin:.75rem auto 1.25rem; padding-bottom:2.1rem; border-bottom:1px solid #dbe7e6; color: #173c55; }
.travel-index details { --accent: #155799; --base: #eaf4fc; --rule: #d3e4ef; border: 1px solid var(--rule); border-radius: .85rem; overflow: hidden; background:#fff; }
.travel-index #trips { --accent: #0e715d; --base: #e9f6f1; --rule: #cfe7de; margin-top: 1.15rem; }
.travel-index summary { display: flex; position: relative; align-items: center; justify-content: space-between; padding: 0 clamp(1.25rem,4vw,2.1rem); height: clamp(5rem,10vw,6.875rem); background: var(--base); color: var(--accent); list-style: none; cursor: pointer; overflow: hidden; }
.travel-index summary::-webkit-details-marker { display:none; }
.travel-index summary strong { font-size: clamp(1.125rem,1rem + .65vw,1.4375rem); line-height: 1.2; letter-spacing: .055em; }
.travel-index .section-name { display:grid; gap:.3rem; max-width:48%; }
.travel-index .section-name small { font-size:.91rem; line-height:1.45; color:#45627a; }
#trips .section-name small { color:#3e665e; }
.travel-index .dot { padding-inline:.28rem; }
.travel-index summary svg { position:absolute; width: min(44%,24rem); height:100%; bottom:0; right:9%; pointer-events:none; }
.travel-index summary::after { content: ''; width: .58rem; height:.58rem; border: solid currentColor; border-width: 0 .125rem .125rem 0; transform: translateY(-20%) rotate(45deg); }
.travel-index details[open] summary::after { transform: translateY(20%) rotate(225deg); }
.travel-index summary:hover { background: color-mix(in srgb,var(--base) 94%,var(--accent)); }
.travel-index :focus-visible { outline: 3px solid #16689c; outline-offset: -4px; }
.travel-index .entries { padding: .3rem clamp(1rem,3.8vw,2rem); }
.travel-index .entries h2 { display:flex; align-items:center; gap:1.2rem; color:var(--accent); margin:1.15rem 0 .35rem; scroll-margin:20px; letter-spacing:.01em; font:400 clamp(1.375rem,2.4vw,1.5625rem)/1.15 var(--book); font-variant-numeric:lining-nums; }
.travel-index .entries h2:not(:first-of-type) { margin-top:2.1rem; }
.travel-index .entries h2::after { content:''; flex:1; height:1px; background:var(--rule); }
.travel-index .entries a { display:grid; grid-template-columns: 9rem minmax(0,1fr) 1rem; align-items:baseline; gap: .9rem; padding: 1rem 0; line-height:1.55; font-size:1rem; color:#183e54; }
.travel-index .entries a+a { border-top: 1px solid #e8efef; }
.travel-index .entries a::after { content: '→'; color: var(--accent); align-self:center; justify-self:end; }
.travel-index .entries a:hover { text-decoration:none; }
.travel-index .entries a:hover b, .travel-index .entries a:focus-visible b { text-decoration:underline; text-underline-offset:.2em; color:var(--accent); }
.travel-index .dates { color:#536b7b; font-size:.88rem; font-variant-numeric:tabular-nums; white-space:nowrap; }
#annuals .entries>a { grid-template-columns:minmax(0,1fr) 1rem; }
#annuals .entries>a b { font:400 1.25rem/1.26 var(--book); }
.travel-index .places { display:block; font-size:.92rem; color:#516b73; text-wrap:pretty; }
.travel-home { font-size:.92rem; }
.travel-home a { color:#175e85; }
.main-content .site-footer { margin:0; padding:0; border:0; }
.site-footer .site-footer-credits { color:#627986; font-size:.8rem; }
.site-footer .site-footer-credits a { color:inherit; }
@media (max-width:42rem) {
  #annuals .entries>a { gap:.8rem; padding:.88rem 0; }
  #annuals .entries>a b { font-size:1.1rem; }
}
@media (max-width:38rem) {
  .travel-index summary { height:clamp(4.5rem,20vw,5.25rem); }
}
@media (max-width:23rem) {
  .travel-index summary { padding-inline:1rem; }
  .travel-index summary strong { letter-spacing:.04em; }
  #annuals .entries>a { gap:.45rem; }
  #annuals .entries>a b { font-size:1rem; }
}
.travel-index .essay-toggle:not([hidden]){display:flex;align-items:center;gap:1.55rem;padding:.65rem 0 0;margin-bottom:1.65rem;border-bottom:1px solid var(--rule)}
.essay-toggle button{font-family:inherit;font-size:.95rem;line-height:1.5;background:none;cursor:pointer;border:none;color:#526b76;border-bottom:2px solid transparent;padding:.65rem 0 .65rem}
.essay-toggle button[aria-pressed=true]{color:#08634e;border-color:currentColor;font-weight:600}
.essay-toggle small{font-weight:400;margin-left:.24rem}
.travel-index .entries a[hidden]{display:none}
.travel-index .entries a.essay{scroll-margin:20vh}
.essaytag{font-size:.64rem;letter-spacing:.085em;text-transform:uppercase;white-space:nowrap;margin-left:.36rem;color:#176b5d;font-weight:600;vertical-align:.12em}
.essaytag:before{content:"";display:inline-block;width:.98rem;height:.68rem;vertical-align:-.04rem;background:currentColor;margin-right:.27rem;clip-path:polygon(0 100%,32% 30%,48% 55%,71% 0,100% 100%)}
.travel-index #trips .entries:has(.essay-toggle button:last-child[aria-pressed=true]) .essaytag{display:none}
@media(max-width:380px){.travel-index .essay-toggle:not([hidden]){gap:1rem}.essay-toggle button{font-size:.86rem}.essaytag{font-size:.58rem}}

#trips .entries>a{scroll-margin-block:22vh;padding:1.04rem 0}
#trips .entries>a[hidden]{display:none}
#trips .entries>a b{font:400 1.25rem/1.23 var(--book);color:#293e43;text-wrap:pretty}
#trips .places{margin-top:.22rem;line-height:1.52;color:#52686e;font-size:.92rem}
#trips .dates{font-size:1rem;line-height:1.4;font-weight:400}
#trips .dates time:first-child:not(:only-child){margin-right:.08em}
#trips .dates time+time{margin-left:.08em}
#trips .entries h2 a{display:inline-flex;font:500 .78rem/1.3 "Open Sans",Arial,sans-serif;color:var(--accent);padding:.5rem 0;white-space:nowrap;gap:.2rem;align-self:center;order:2;align-items:center}
#trips .entries h2 a:after{content:"↑";margin-left:.1em}
#trips .entries h2 a:hover{text-decoration:underline}
#trips .trip-tools{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:0 .9rem;border-bottom:1px solid var(--rule);padding-top:.6rem;scroll-margin-top:.6rem}
#trips .essay-toggle:not([hidden]){margin:0;padding:0;border-bottom:0;gap:1.25rem}
#trips .essay-toggle button{padding:.68rem 0}
.travel-index .year-links{display:flex;flex-wrap:wrap;gap:0 1.25rem}
.travel-index .entries .year-links a{font:400 1.05rem/1.2 var(--book);padding:.82rem 0 .76rem;display:block;color:var(--accent);border-top:0;font-variant-numeric:lining-nums}
.travel-index .year-links a:hover{text-decoration:underline;text-underline-offset:.2em}
.travel-index .year-links a:after{content:none}
#annuals .year-links{justify-content:flex-end;border-bottom:1px solid var(--rule);padding-top:.6rem}
#trips .entries>a:target b,#trips .entries>a:hover b{color:var(--accent)}
#trips .essaytag{display:inline-block;font-size:.6rem;vertical-align:.22em;margin-left:.48rem}
@media (max-width:42rem){
 #trips .entries>a{grid-template-columns:minmax(0,1fr) 1rem;gap:.15rem .5rem;padding:.96rem 0}
 #trips .entries>a:after{grid-area:1/2/3/3}
 #trips .places{font-size:.87rem}
 #trips .dates{font-size:.92rem}
 .travel-index .entries h2{margin-top:1rem}
 .travel-index .year-links{gap:0 1.7rem}
 .travel-index .entries .year-links a{padding:.57rem 0 .68rem}
}
@media(max-width:415px){
 #trips .essay-toggle:not([hidden]){gap:1rem}
 #trips .essay-toggle button{font-size:.85rem}
 #trips .essay-toggle small{margin-left:0}
 #trips .essaytag{font-size:.56rem;letter-spacing:.065em;margin-left:.18rem}
}
@media(max-width:355px){#trips .essay-toggle:not([hidden]){gap:.7rem}#trips .essay-toggle button{font-size:.8rem}}

.latest { margin-top:2.1rem; }
#trips[open] ~ .latest { display:none; }
.latest .dateline { display:flex; align-items:center; gap:1rem; margin-bottom:1.05rem; }
.latest .dateline h2 { display:flex; align-items:center; gap:1.1rem; flex:1; margin:0; font:400 1.55rem/1.26 var(--book); color:#233f48; }
.latest .dateline h2::after { content:""; height:1px; background:#cddfdb; flex:1; }
.latest .dateline time { font-size:.84rem; color:#52686e; font-variant-numeric:lining-nums; }
.story-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:1.15rem; }
.story-grid a { display:flex; flex-direction:column; color:#233f48; }
.story-grid .caption { display:flex; flex-direction:column; flex:1; justify-content:space-between; }
.story-grid a:hover { text-decoration:none; }
.story-grid a:is(:hover,:focus-visible) .story-title { color:#0e715d; text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:.2em; }
.story-grid .picture { display:block; overflow:hidden; border-radius:.42rem; }
.story-grid img { display:block; width:100%; aspect-ratio:1.59; object-fit:cover; }
.story-grid .story-title { font:400 clamp(1.11rem,1.8vw,1.28rem)/1.22 var(--book); margin:.7rem 0 .24rem; text-wrap:balance; }
.story-grid .place { color:#52686e; font-size:.87rem; line-height:1.5; text-wrap:balance; }
.story-grid .place time { white-space:nowrap; }
.story-grid a:focus-visible { outline-offset:4px; }
@media(prefers-reduced-motion:no-preference) and (hover:hover) {
  .story-grid img { transition:transform .35s ease; }
  .story-grid a:hover img { transform:scale(1.035); }
}
@media (max-width:60rem) {
  .main-content { padding-inline:clamp(1rem,4vw,2.4rem); }
  .story-grid { gap:.95rem; }
  .story-grid .place { font-size:.8rem; }
  .story-grid img { aspect-ratio:1.4; }
}
@media(max-width:44rem) {
  .travel-index { padding-bottom:1.6rem; margin-bottom:1rem; }
  .travel-index .section-name small { display:none; }
  .travel-index .section-name { max-width:none; }
  .travel-index summary svg { right:12%; width:46%; }
  .latest { margin-top:1.6rem; }
  .latest .dateline { margin-bottom:.84rem; gap:.65rem; }
  .latest .dateline h2 { font-size:1.36rem; gap:.65rem; }
  .latest .dateline time { font-size:.78rem; }
  .story-grid { grid-template-columns:minmax(0,1fr); gap:.95rem; }
  .story-grid a { display:grid; grid-template-columns:34% minmax(0,1fr); align-items:center; gap:clamp(.85rem,3.8vw,1.35rem); }
  .story-grid .story-title { font-size:1.12rem; margin:0 0 .25rem; }
  .story-grid img { aspect-ratio:1.38; min-height:5rem; }
  .main-content .site-footer { margin-right:auto; }
  .travel-home { width:100%; margin-bottom:.5rem; }
}
@media(max-width:25rem) {
  .latest .dateline time span { display:none; }
}
@media(max-width:23rem) {
  .latest .dateline h2 { font-size:1.22rem; }
  .story-grid .story-title { font-size:1.02rem; }
  .story-grid .place { font-size:.76rem; }
}
@media(max-width:19rem) {
  .travel-index summary svg, .latest .dateline time { display:none; }
}
</style>

<div class="travel-index" id="travel-and-transport">
  <details id="annuals">
    <summary>
      <span class="section-name"><strong>ANNUALS</strong><small>Travel <span class="dot">·</span> Air &amp; Rail</small></span>
      <svg viewBox="0 0 360 124" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        <ellipse cx="181" cy="111" rx="149" ry="5" fill="#cbdfee"/>
        <circle cx="92" cy="43" r="23" fill="#ffc056"/>
        <path fill="#fff" d="M25 51q1-8 12-8 8-19 25-4 14-1 18 12zm237-17q3-7 12-6 7-14 19-4 11-1 16 10z"/>
        <path fill="#a8d1ea" d="M12 106Q48 56 94 61L140 77 219 68 257 30 277 52 288 46 341 108Z"/>
        <path fill="#fff" d="m229 58 28-28 20 22 11-6 19 22-18-10-10 5-15-13-5 5-6-10-10 12 1-6z"/>
        <path fill="#77b4d7" d="M13 106q63-49 116-21l73 8 35-20 23 10 39-16 45 41z"/>
        <path fill="#4789b7" d="M21 109q36-29 92-17l100 12q45-30 105-9l25 15z"/>
        <g fill="#e9919b"><circle cx="79" cy="75" r="21"/><circle cx="61" cy="77" r="13"/><circle cx="98" cy="70" r="13"/></g>
        <g fill="#ffb5ab"><circle cx="65" cy="66" r="13"/><circle cx="81" cy="59" r="15"/><circle cx="96" cy="65" r="10"/><circle cx="53" cy="77" r="9"/></g>
        <g fill="#ffe2c9"><circle cx="77" cy="54" r="3"/><circle cx="91" cy="68" r="2"/><circle cx="57" cy="75" r="2.5"/><circle cx="50" cy="60" r="2"/></g>
        <path d="M80 109V71m0 15L65 72m15 17 13-13" fill="none" stroke="#375d80" stroke-width="3" stroke-linecap="round"/>
        <path fill="#f3a347" d="M245 87c0-15 13-35 22-35s21 21 21 35q0 17-21 17t-22-17"/>
        <path fill="#ffd271" d="M267 52v51q-22 0-22-16c0-15 13-35 22-35"/>
        <path d="M267 110V72m0 15-10-9m10 15 11-11" stroke="#966234" fill="none" stroke-width="3" stroke-linecap="round"/>
        <path d="M286 110l12-21-7 2 11-20-6 2 12-26 13 26-6-2 11 20-7-2 12 21z" fill="#205788"/>
        <path d="M296 73l12-26 13 26-9-6-4 5-4-5z" fill="white"/>
        <path fill="#195081" d="M18 110q5-10 16-10 2-17 18-14 12 0 16 12 10-3 15 5 19-15 39 7zm213 0q1-12 14-13 12-1 17 10 17-24 34 3z"/>
        <path fill="#1c679e" d="M129 23h106q5 0 6 6l12 75q1 6-5 6H114z"/>
        <path fill="#aacbe4" d="M124 29h111v77q0 6-6 6H116q-6 0-6-6z"/>
        <path fill="#fff" d="M124 30h111v57l-22 21H116q-6 0-6-6l7-57Z"/>
        <path fill="#286cac" d="M117 44l1-15q0-7 7-7h105q6 0 6 6v16Z"/>
        <path stroke="#133f71" stroke-width="7" stroke-linecap="round" d="M139 15v15m25-15v15m25-15v15m25-15v15"/>
        <path stroke="#d8efff" stroke-width="2" stroke-linecap="round" d="M138 16v9m25-9v9m25-9v9m25-9v9"/>
        <path stroke="#b3d2e8" stroke-linecap="round" stroke-width="6" stroke-dasharray="3 12" d="M130 57h96M129 70h96M128 83h96M127 96h81"/>
        <path stroke="#438dc5" stroke-linecap="round" stroke-width="6" stroke-dasharray="3 12" d="M145 57h24m-40 13h7m22 13h19m11-13h26m-57 26h9"/>
        <path d="M213 108V93q0-6 6-6h16z" fill="#79afd5"/>
        <circle cx="175" cy="70" r="10" fill="#ef8552"/>
        <path d="m170 70 3.5 3.5 6-7" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </svg>
    </summary>
    <div class="entries">
      {% if page.annuals.size > 1 %}
      <nav class="year-links" aria-label="Jump to annual year">
        {% for edition in page.annuals %}<a href="#annual-{{ edition.year }}">{{ edition.year }}</a>{% endfor %}
      </nav>
      {% endif %}
      {% for edition in page.annuals %}
      <h2 id="annual-{{ edition.year }}">{{ edition.year }}</h2>
      {% for report in edition.reports %}
      <a href="{{ report.url | escape }}" aria-label="{{ edition.year }} {{ report.title | escape }}"><b>{{ report.title | escape }}</b></a>
      {% endfor %}
      {% endfor %}
    </div>
  </details>
  <details id="trips">
    <summary>
      <span class="section-name"><strong>TRIPS</strong><small><span id="trip-count">80</span> trips <span class="dot">·</span> <span id="essay-count">32</span> photo essays</small></span>
      <svg viewBox="0 0 360 124" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        <ellipse cx="179" cy="111" rx="151" ry="5" fill="#c1dfd5"/>
        <path fill="#fff" d="M37 39q4-9 13-7 9-20 24-5 15-1 18 12zm233 4q4-9 14-8 9-17 23-5 16 0 18 13z"/>
        <path fill="#a0d8c9" d="M15 108 69 55l11 8 39-41 56 48 52-14 40 19 24-16 54 50z"/>
        <path fill="#fff" d="m97 45 22-23 27 23-19-9-5 5-7-6z"/>
        <path fill="#66b6a2" d="M16 109q14-34 74-43l92 25 43-16 36 10 54-13 30 37z"/>
        <path fill="#228474" d="M14 110q43-43 97-15l139 5q48-36 93 10z"/>
        <path fill="#0b6157" d="M21 110l13-21-7 2 11-19-6 2 13-26 13 26-6-2 11 19-7-2 14 21zm271 0 9-17-5 1 11-20-5 2 12-24 12 24-5-2 10 20-5-1 10 17z"/>
        <g transform="rotate(10 238 64)">
          <rect x="187" y="12" width="103" height="96" rx="3" fill="#fff"/>
          <path d="M194 19h89v72h-89z" fill="#91d2e7"/>
          <circle cx="258" cy="39" r="13" fill="#ffbd50"/>
          <path d="m194 61 33-29 31 26 11-8 14 10v17h-89z" fill="#438e99"/>
          <path d="m207 50 20-18 17 14-11-3-4 4-6-5z" fill="#fff"/>
          <path d="M194 72q42-23 64-9l25-6v15z" fill="#317b69"/>
          <path d="M194 71h89v20h-89z" fill="#5aafb7"/>
          <path d="M260 76h21m-10 5h8" stroke="#f5fded" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        <path fill="#fff8d8" d="M76 39l43-10 47 12 43-12 11 71-52 13-54-12-55 12z"/>
        <path fill="#c9e6af" d="m80 43 39-9-5 62-49 11zm86 3 39-11 9 61-46 12z"/>
        <path fill="#a0d3a5" d="m119 34 47 12 2 62-54-12z"/>
        <path fill="#87cfdc" d="M101 38q-21 25 22 32t24 34l11 2q20-36-31-42-39-5-15-29z"/>
        <path d="m77 59 38 32 41-24 55-10m-91-22 13 20 24 11 22 39M69 94l47-30 42-11" fill="none" stroke="#fff9df" stroke-width="4"/>
        <path d="m119 34-5 62m52-50 2 62" fill="none" stroke="#296654" stroke-opacity=".23" stroke-width="2"/>
        <path d="M86 89q6-19 20-14c18 5 11 20 34 14s-4-24 26-31" fill="none" stroke="#125953" stroke-width="3.3" stroke-linecap="round" stroke-dasharray="4 7"/>
        <circle cx="86" cy="89" r="5.6" fill="#fbfcdb" stroke="#0f6458" stroke-width="3.5"/>
        <path d="M166 64c-4-5-21-22-21-34a21 21 0 1 1 42 0c0 12-17 29-21 34z" fill="#e56142"/>
        <circle cx="166" cy="30" r="9" fill="#fff9e6"/>
        <path fill="#0e534e" d="M207 68V57h17v11zm28 0 5-14h26l5 14z"/>
        <rect x="199" y="64" width="93" height="49" rx="6" fill="#104e51"/>
        <path fill="#29877c" d="M199 73h93v29h-93z"/>
        <rect x="207" y="69" width="13" height="6" rx="2" fill="#ffcb64"/>
        <circle cx="252" cy="87" r="26" fill="#103f46"/>
        <circle cx="252" cy="87" r="21" fill="#fffbea"/>
        <circle cx="252" cy="87" r="17" fill="#164b55"/>
        <circle cx="252" cy="87" r="11" fill="#21737b"/>
        <circle cx="248" cy="83" r="4" fill="#98deda"/>
      </svg>
    </summary>
    <div class="entries">
      <div class="trip-tools" id="trip-filters"><div class="essay-toggle" aria-label="Filter trips" role="group" hidden><button type="button" aria-pressed="true">All trips <small>80</small></button><button type="button" aria-pressed="false">Photo essays <small>32</small></button></div><nav class="year-links" aria-label="Jump to year"><a href="#year-2024">2024</a><a href="#year-2025">2025</a><a href="#year-2026">2026</a></nav></div>
      {% capture trip_rows %}
      <h2 id="year-2024">2024</h2>
      <a href="./20240114JP/" class="essay" id="trip-20240114JP"><span class="dates"><time datetime="2024-01-14">14 Jan</time> – <time datetime="2024-01-22">22 Jan</time></span><span><b>Japan</b> <span class="essaytag">Photo essay</span> <span class="places">Kyoto, Nara, Shiga, Osaka, Wakayama, Tokyo, Shizuoka, Kanagawa and Hyogo</span></span></a>
      <a href="./20240123CN/" class="essay" id="trip-20240123CN"><span class="dates"><time datetime="2024-01-23">23 Jan</time> – <time datetime="2024-01-29">29 Jan</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Quanzhou, Zhangzhou, Longyan and Ganzhou</span></span></a>
      <a href="./20240217CN/" id="trip-20240217CN"><span class="dates"><time datetime="2024-02-17">17 Feb</time> – <time datetime="2024-02-21">21 Feb</time></span><span><b>China</b> <span class="places">Shanghai</span></span></a>
      <a href="./20240303CN/" id="trip-20240303CN"><span class="dates"><time datetime="2024-03-03">03 Mar</time> – <time datetime="2024-03-04">04 Mar</time></span><span><b>China</b> <span class="places">Xinzhou, Shuozhou, Ying County and Hunyuan</span></span></a>
      <a href="./20240404CN/" class="essay" id="trip-20240404CN"><span class="dates"><time datetime="2024-04-04">04 Apr</time> – <time datetime="2024-04-08">08 Apr</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Qingdao, Yantai and Weihai</span></span></a>
      <a href="./20240426UK/" class="essay" id="trip-20240426UK"><span class="dates"><time datetime="2024-04-26">26 Apr</time> – <time datetime="2024-05-03">03 May</time></span><span><b>United Kingdom</b> <span class="essaytag">Photo essay</span> <span class="places">London, Reading, Salisbury, Windsor, Swindon, Gloucester, Birmingham, Manchester, Salford, Nottingham, Sheffield, Leeds, Bradford, Glasgow, Edinburgh, York, Peterborough, Cambridge and Oxford</span></span></a>
      <a href="./20240511CN/" class="essay" id="trip-20240511CN"><span class="dates"><time datetime="2024-05-11">11 May</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Zhangjiakou · Aurora</span></span></a>
      <a href="./20240519CN/" class="essay" id="trip-20240519CN"><span class="dates"><time datetime="2024-05-19">19 May</time> – <time datetime="2024-05-22">22 May</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Kashgar, Kizilsu and Aksu</span></span></a>
      <a href="./20240621JP/" id="trip-20240621JP"><span class="dates"><time datetime="2024-06-21">21 Jun</time> – <time datetime="2024-06-24">24 Jun</time></span><span><b>Japan</b> <span class="places">Aichi, Mie, Gifu, Ishikawa, Toyama and Nagano</span></span></a>
      <a href="./20240712CN/" class="essay" id="trip-20240712CN"><span class="dates"><time datetime="2024-07-12">12 Jul</time> – <time datetime="2024-07-14">14 Jul</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Dali, Tiger Leaping Gorge, Shangri-La and Deqin</span></span></a>
      <a href="./20240828KR/" id="trip-20240828KR"><span class="dates"><time datetime="2024-08-28">28 Aug</time> – <time datetime="2024-08-31">31 Aug</time></span><span><b>Republic of Korea</b> <span class="places">Mainland · Suwon, Seoul, Gwangju, Iksan, Gokseong, Jeonju, Gyeongju, Busan, Yangsan and Daegu</span></span></a>
      <a href="./20240927MYS/" id="trip-20240927MYS"><span class="dates"><time datetime="2024-09-27">27 Sep</time> – <time datetime="2024-09-29">29 Sep</time></span><span><b>Malaysia</b> <span class="places">Penang, Ipoh and Kuala Lumpur</span></span></a>
      <a href="./20240930EU/" class="essay" id="trip-20240930EU"><span class="dates"><time datetime="2024-09-30">30 Sep</time> – <time datetime="2024-10-08">08 Oct</time></span><span><b>Schengen Area</b> <span class="essaytag">Photo essay</span> <span class="places">France (Paris, Vincennes and Versailles) · Switzerland (Geneva, Lausanne, Bern, Zurich, Lucerne, Thun, Schaffhausen and Basel) · Belgium (Brussels, Antwerp and Ghent) · Denmark (Copenhagen)</span></span></a>
      <a href="./20241125JP/" id="trip-20241125JP"><span class="dates"><time datetime="2024-11-25">25 Nov</time> – <time datetime="2024-11-27">27 Nov</time></span><span><b>Japan</b> <span class="places">Hiroshima, Okayama and Fukuoka</span></span></a>
      <a href="./20241202KR/" id="trip-20241202KR"><span class="dates"><time datetime="2024-12-02">02 Dec</time> – <time datetime="2024-12-05">05 Dec</time></span><span><b>Republic of Korea</b> <span class="places">Jeju Island · Seogwipo and Jeju City</span></span></a>
      <h2 id="year-2025">2025<a href="#trip-filters" aria-label="Back to trip filters">Filters</a></h2>
      <a href="./20250101JP/" class="essay" id="trip-20250101JP"><span class="dates"><time datetime="2025-01-01">01 Jan</time> – <time datetime="2025-01-08">08 Jan</time></span><span><b>Japan</b> <span class="essaytag">Photo essay</span> <span class="places">Tokyo and Hokkaido</span></span></a>
      <a href="./20250114ASIA/" class="essay" id="trip-20250114ASIA"><span class="dates"><time datetime="2025-01-14">14 Jan</time> – <time datetime="2025-01-26">26 Jan</time></span><span><b>Republic of Korea, China, Laos and Thailand</b> <span class="essaytag">Photo essay</span> <span class="places">Seoul, Xishuangbanna, Luang Prabang, Vientiane, Bangkok, Chiang Mai and Nanchang</span></span></a>
      <a href="./20250227CN/" id="trip-20250227CN"><span class="dates"><time datetime="2025-02-27">27 Feb</time> – <time datetime="2025-03-02">02 Mar</time></span><span><b>China</b> <span class="places">Wenzhou and Taizhou</span></span></a>
      <a href="./20250308CN/" id="trip-20250308CN"><span class="dates"><time datetime="2025-03-08">08 Mar</time> – <time datetime="2025-03-10">10 Mar</time></span><span><b>China</b> <span class="places">Dalian, Lüshun and Dandong</span></span></a>
      <a href="./20250320JP/" id="trip-20250320JP"><span class="dates"><time datetime="2025-03-20">20 Mar</time> – <time datetime="2025-03-24">24 Mar</time></span><span><b>Japan</b> <span class="places">Tottori, Shimane and Saitama</span></span></a>
      <a href="./20250405CN/" id="trip-20250405CN"><span class="dates"><time datetime="2025-04-05">05 Apr</time> – <time datetime="2025-04-07">07 Apr</time></span><span><b>China</b> <span class="places">Linfen and Yuncheng</span></span></a>
      <a href="./20250418CN/" id="trip-20250418CN"><span class="dates"><time datetime="2025-04-18">18 Apr</time> – <time datetime="2025-04-22">22 Apr</time></span><span><b>China</b> <span class="places">Tianjin, Lianyungang and Suqian</span></span></a>
      <a href="./20250503CN/" class="essay" id="trip-20250503CN"><span class="dates"><time datetime="2025-05-03">03 May</time> – <time datetime="2025-05-07">07 May</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Jiayuguan, Jiuquan, Zhangye and Dunhuang</span></span></a>
      <a href="./20250513CN/" id="trip-20250513CN"><span class="dates"><time datetime="2025-05-13">13 May</time> – <time datetime="2025-05-17">17 May</time></span><span><b>China</b> <span class="places">Urumqi, Ili and Kumul</span></span></a>
      <a href="./20250614CN/" id="trip-20250614CN"><span class="dates"><time datetime="2025-06-14">14 Jun</time> – <time datetime="2025-07-13">13 Jul</time></span><span><b>China</b> <span class="places">Shanghai · Summer walks</span></span></a>
      <a href="./20250629CN/" id="trip-20250629CN"><span class="dates"><time datetime="2025-06-29">29 Jun</time></span><span><b>China</b> <span class="places">Jiaxing</span></span></a>
      <a href="./20250705CN/" class="essay" id="trip-20250705CN"><span class="dates"><time datetime="2025-07-05">05 Jul</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Wuzhen</span></span></a>
      <a href="./20250719CN/" id="trip-20250719CN"><span class="dates"><time datetime="2025-07-19">19 Jul</time> – <time datetime="2025-07-20">20 Jul</time></span><span><b>China</b> <span class="places">Hefei, Tongcheng and Xuancheng</span></span></a>
      <a href="./20250726CN/" id="trip-20250726CN"><span class="dates"><time datetime="2025-07-26">26 Jul</time> – <time datetime="2025-07-27">27 Jul</time></span><span><b>China</b> <span class="places">Tiantai and Ningbo</span></span></a>
      <a href="./20250802CN/" id="trip-20250802CN"><span class="dates"><time datetime="2025-08-02">02 Aug</time> – <time datetime="2025-08-03">03 Aug</time></span><span><b>China</b> <span class="places">Yichang and Jingzhou</span></span></a>
      <a href="./20250809VN/" id="trip-20250809VN"><span class="dates"><time datetime="2025-08-09">09 Aug</time> – <time datetime="2025-08-11">11 Aug</time></span><span><b>Vietnam</b> <span class="places">Ha Long and Hanoi</span></span></a>
      <a href="./20250816CN/" id="trip-20250816CN"><span class="dates"><time datetime="2025-08-16">16 Aug</time> – <time datetime="2025-08-17">17 Aug</time></span><span><b>China</b> <span class="places">Handan and Xingtai</span></span></a>
      <a href="./20250825ME/" class="essay" id="trip-20250825ME"><span class="dates"><time datetime="2025-08-25">25 Aug</time> – <time datetime="2025-09-07">07 Sep</time></span><span><b>UAE, Egypt and Türkiye</b> <span class="essaytag">Photo essay</span> <span class="places">Dubai, Giza, Cairo, Alexandria, Aswan, Abu Simbel, Luxor, Hurghada and Istanbul</span></span></a>
      <a href="./20250913CN/" id="trip-20250913CN"><span class="dates"><time datetime="2025-09-13">13 Sep</time> – <time datetime="2025-09-15">15 Sep</time></span><span><b>China</b> <span class="places">Kunming and Honghe</span></span></a>
      <a href="./20250921CN/" id="trip-20250921CN"><span class="dates"><time datetime="2025-09-21">21 Sep</time> – <time datetime="2025-09-23">23 Sep</time></span><span><b>China</b> <span class="places">Hengdaohezi, Suifenhe, Ning’an and Mishan</span></span></a>
      <a href="./20250928CN/" class="essay" id="trip-20250928CN"><span class="dates"><time datetime="2025-09-28">28 Sep</time> – <time datetime="2025-10-01">01 Oct</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Fuzhou, Fuqing, Putian and Pingtan</span></span></a>
      <a href="./20251009JP/" class="essay" id="trip-20251009JP"><span class="dates"><time datetime="2025-10-09">09 Oct</time> – <time datetime="2025-10-13">13 Oct</time></span><span><b>Japan</b> <span class="essaytag">Photo essay</span> <span class="places">Okinawa</span></span></a>
      <a href="./20251024CN/" id="trip-20251024CN"><span class="dates"><time datetime="2025-10-24">24 Oct</time> – <time datetime="2025-10-27">27 Oct</time></span><span><b>China</b> <span class="places">Bijie, Guiyang and Qiandongnan</span></span></a>
      <a href="./20251101CN/" class="essay" id="trip-20251101CN"><span class="dates" id="sichuan-2025"><time datetime="2025-11-01">01 Nov</time> – <time datetime="2025-11-04">04 Nov</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Chengdu, Jiuzhaigou, Huanglong, Neijiang and Zigong</span></span></a>
      <a href="./20251114CN/" id="trip-20251114CN"><span class="dates"><time datetime="2025-11-14">14 Nov</time> – <time datetime="2025-11-19">19 Nov</time></span><span><b>China</b> <span class="places">Tiemenguan, Bayingolin, Hotan and Kashgar</span></span></a>
      <a href="./20251127JP/" class="essay" id="trip-20251127JP"><span class="dates"><time datetime="2025-11-27">27 Nov</time> – <time datetime="2025-12-02">02 Dec</time></span><span><b>Japan</b> <span class="essaytag">Photo essay</span> <span class="places">Tochigi, Kyoto and Fukui</span></span></a>
      <a href="./20251219CN/" class="essay" id="trip-20251219CN"><span class="dates"><time datetime="2025-12-19">19 Dec</time> – <time datetime="2025-12-22">22 Dec</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Hohhot and Mount Hua</span></span></a>
      <h2 id="year-2026">2026<a href="#trip-filters" aria-label="Back to trip filters">Filters</a></h2>
      <a href="./20260104CN/" id="trip-20260104CN"><span class="dates"><time datetime="2026-01-04">04 Jan</time> – <time datetime="2026-01-20">20 Jan</time></span><span><b>China</b> <span class="places">Dali, Baoshan, Dehong, Ili, Bole, Korla, Tongchuan, Dazhou, Guang’an and Chongqing</span></span></a>
      <a href="./20260121KREU/" class="essay" id="trip-20260121KREU"><span class="dates"><time datetime="2026-01-21">21 Jan</time> – <time datetime="2026-01-30">30 Jan</time></span><span><b>Republic of Korea, Italy, Czechia and Vatican City</b> <span class="essaytag">Photo essay</span> <span class="places">Seoul, Milan, Venice, Prague, Pisa, Vernazza, Manarola, Florence, Vatican City and Rome</span></span></a>
      <a href="./20260201CN/" id="trip-20260201CN"><span class="dates"><time datetime="2026-02-01">01 Feb</time> – <time datetime="2026-02-02">02 Feb</time></span><span><b>China</b> <span class="places">Nanchang, Jinxian, Yingtan and Leping</span></span></a>
      <a href="./20260210CN/" id="trip-20260210CN"><span class="dates"><time datetime="2026-02-10">10 Feb</time> – <time datetime="2026-02-12">12 Feb</time></span><span><b>China</b> <span class="places">Quzhou, Kaihua, Changshan and Longyou</span></span></a>
      <a href="./20260224CN/" id="trip-20260224CN"><span class="dates"><time datetime="2026-02-24">24 Feb</time> – <time datetime="2026-03-02">02 Mar</time></span><span><b>China</b> <span class="places">Changzhi, She County, Wu’an and Handan</span></span></a>
      <a href="./20260305CN/" id="trip-20260305CN"><span class="dates"><time datetime="2026-03-05">05 Mar</time> – <time datetime="2026-03-08">08 Mar</time></span><span><b>China</b> <span class="places">Xingcheng, Jinzhou, Yi County and Beizhen</span></span></a>
      <a href="./20260313CN/" id="trip-20260313CN"><span class="dates"><time datetime="2026-03-13">13 Mar</time> – <time datetime="2026-03-18">18 Mar</time></span><span><b>China</b> <span class="places">Anshun, Xingyi, Tongren and Qujing</span></span></a>
      <a href="./20260326CN/" id="trip-20260326CN"><span class="dates"><time datetime="2026-03-26">26 Mar</time> – <time datetime="2026-03-30">30 Mar</time></span><span><b>China</b> <span class="places">Beihai, Hepu, Qinzhou, Fangchenggang and Dongxing</span></span></a>
      <a href="./20260401KH/" class="essay" id="trip-20260401KH"><span class="dates"><time datetime="2026-04-01">01 Apr</time> – <time datetime="2026-04-07">07 Apr</time></span><span><b>Cambodia</b> <span class="essaytag">Photo essay</span> <span class="places">Phnom Penh and Siem Reap</span></span></a>
      <a href="./20260412CN/" class="essay" id="trip-20260412CN"><span class="dates"><time datetime="2026-04-12">12 Apr</time> – <time datetime="2026-04-15">15 Apr</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Yushu, Shiqu and Golog</span></span></a>
      <a href="./20260501MYSG/" id="trip-20260501MYSG"><span class="dates"><time datetime="2026-05-01">01 May</time> – <time datetime="2026-05-05">05 May</time></span><span><b>Malaysia and Singapore</b> <span class="places">Melaka, Singapore, Johor Bahru and Kuala Lumpur</span></span></a>
      <a href="./20260507CN/" id="trip-20260507CN"><span class="dates"><time datetime="2026-05-07">07 May</time> – <time datetime="2026-05-11">11 May</time></span><span><b>China</b> <span class="places">Liaocheng, Guangzhou, Dongguan, Deqing and Wuzhou</span></span></a>
      <a href="./20260520CN/" id="trip-20260520CN"><span class="dates"><time datetime="2026-05-20">20 May</time></span><span><b>China</b> <span class="places">Beijing</span></span></a>
      <a href="./20260522VN/" class="essay" id="trip-20260522VN"><span class="dates"><time datetime="2026-05-22">22 May</time> – <time datetime="2026-05-26">26 May</time></span><span><b>Vietnam</b> <span class="essaytag">Photo essay</span> <span class="places">Huế, Da Nang, Hội An, Mỹ Sơn and Ho Chi Minh City</span></span></a>
      <a href="./20260531CN/" id="trip-20260531CN"><span class="dates"><time datetime="2026-05-31">31 May</time> – <time datetime="2026-06-01">01 Jun</time></span><span><b>China</b> <span class="places">Yu County, Laiyuan, Yi County and Laishui</span></span></a>
      <a href="./20260604JP/" class="essay" id="trip-20260604JP"><span class="dates"><time datetime="2026-06-04">04 Jun</time> – <time datetime="2026-06-09">09 Jun</time></span><span><b>Japan</b> <span class="essaytag">Photo essay</span> <span class="places">Fukuoka, Oita, Yamaguchi, Nagasaki, Saga and Kumamoto</span></span></a>
      <a href="./20260616CN/" class="essay" id="trip-20260616CN"><span class="dates"><time datetime="2026-06-16">16 Jun</time> – <time datetime="2026-06-20">20 Jun</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Hulunbuir, Ergun, Genhe, Manzhouli and Zhalainuoer</span></span></a>
      <a href="./20260621CN/" id="trip-20260621CN"><span class="dates"><time datetime="2026-06-21">21 Jun</time> – <time datetime="2026-06-22">22 Jun</time></span><span><b>China</b> <span class="places">Chizhou and Mount Jiuhua</span></span></a>
      <a href="./20260627CN/" id="trip-20260627CN"><span class="dates"><time datetime="2026-06-27">27 Jun</time> – <time datetime="2026-06-28">28 Jun</time></span><span><b>China</b> <span class="places">Yiwu, Dongyang, Jinhua and Yongkang</span></span></a>
      <a href="./20260703CN/" id="trip-20260703CN"><span class="dates"><time datetime="2026-07-03">03 Jul</time> – <time datetime="2026-07-06">06 Jul</time></span><span><b>China</b> <span class="places">Mount Wudang and Xiangyang</span></span></a>
      <a href="./20260711CN/" id="trip-20260711CN"><span class="dates"><time datetime="2026-07-11">11 Jul</time> – <time datetime="2026-07-12">12 Jul</time></span><span><b>China</b> <span class="places">Suzhou and Shanghai</span></span></a>
      <a href="./20260718CN/" id="trip-20260718CN"><span class="dates"><time datetime="2026-07-18">18 Jul</time> – <time datetime="2026-07-19">19 Jul</time></span><span><b>China</b> <span class="places">Huzhou, Ma’anshan, Dangtu and Danyang</span></span></a>
      <a href="./20260724CN/" id="trip-20260724CN"><span class="dates"><time datetime="2026-07-24">24 Jul</time> – <time datetime="2026-07-27">27 Jul</time></span><span><b>China</b> <span class="places">Jiangmen, Kaiping, Leizhou and Zhanjiang</span></span></a>
      <a href="./20260731CN/" class="essay" id="trip-20260731CN"><span class="dates"><time datetime="2026-07-31">31 Jul</time> – <time datetime="2026-08-02">02 Aug</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Songyang, Jingning, Longquan and Qingyuan</span></span></a>
      <a href="./20260808CN/" id="trip-20260808CN"><span class="dates"><time datetime="2026-08-08">08 Aug</time></span><span><b>China</b> <span class="places">Suzhou and Luzhi</span></span></a>
      <a href="./20260815KR/" id="trip-20260815KR"><span class="dates"><time datetime="2026-08-15">15 Aug</time> – <time datetime="2026-08-16">16 Aug</time></span><span><b>Republic of Korea</b> <span class="places">Cheongju, Hapcheon, Goryeong and Daegu</span></span></a>
      <a href="./20260821CN/" id="trip-20260821CN"><span class="dates"><time datetime="2026-08-21">21 Aug</time> – <time datetime="2026-08-24">24 Aug</time></span><span><b>China</b> <span class="places">Gongyi, Luoyang, Jiyuan, Qinyang and Wuzhi</span></span></a>
      <a href="./20260901AU/" class="essay" id="trip-20260901AU"><span class="dates"><time datetime="2026-09-01">01 Sep</time> – <time datetime="2026-09-11">11 Sep</time></span><span><b>Australia</b> <span class="essaytag">Photo essay</span> <span class="places">Sydney, Gold Coast, Brisbane, Airlie Beach, the Whitsundays and Katoomba</span></span></a>
      <a href="./20260918CN/" class="essay" id="trip-20260918CN"><span class="dates"><time datetime="2026-09-18">18 Sep</time> – <time datetime="2026-09-22">22 Sep</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Changji, Urumqi, Altay, Burqin, Habahe, Jimsar and Qitai</span></span></a>
      <a href="./20260927CN/" id="trip-20260927CN"><span class="dates"><time datetime="2026-09-27">27 Sep</time> – <time datetime="2026-10-02">02 Oct</time></span><span><b>China</b> <span class="places">Fushun, Jilin City, Mount Changbai, Yanji, Longjing, Tumen and Hunchun</span></span></a>
      <a href="./20261003UZ/" class="essay" id="trip-20261003UZ"><span class="dates"><time datetime="2026-10-03">03 Oct</time> – <time datetime="2026-10-09">09 Oct</time></span><span><b>Uzbekistan</b> <span class="essaytag">Photo essay</span> <span class="places">Tashkent, Samarkand, Bukhara, Khiva and the fortresses of Khorezm</span></span></a>
      <a href="./20261010CN/" class="essay" id="trip-20261010CN"><span class="dates"><time datetime="2026-10-10">10 Oct</time> – <time datetime="2026-10-13">13 Oct</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Baishan and Mount Changbai</span></span></a>
      <a href="./20261018CN/" class="essay" id="trip-20261018CN"><span class="dates"><time datetime="2026-10-18">18 Oct</time> – <time datetime="2026-10-22">22 Oct</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Hotan, Zepu, Baicheng, Kuqa, Luntai and Urumqi</span></span></a>
      <a href="./20261024CN/" id="trip-20261024CN"><span class="dates"><time datetime="2026-10-24">24 Oct</time> – <time datetime="2026-10-29">29 Oct</time></span><span><b>China</b> <span class="places">Dazu, Li County, Mount Siguniang, Chishui, Luzhou and Zhengding</span></span></a>
      <a href="./20261107CN/" id="trip-20261107CN"><span class="dates"><time datetime="2026-11-07">07 Nov</time> – <time datetime="2026-11-12">12 Nov</time></span><span><b>China</b> <span class="places">Tianshui, Longxi, Pingliang, Jingchuan, Guyuan and Zhongwei</span></span></a>
      <a href="./20261114CN/" class="essay" id="trip-20261114CN"><span class="dates"><time datetime="2026-11-14">14 Nov</time> – <time datetime="2026-11-18">18 Nov</time></span><span><b>China</b> <span class="essaytag">Photo essay</span> <span class="places">Kunming, Yuanmou, Panzhihua, Guancunba and Chengdu</span></span></a>
      <a href="./20261126JP/" class="essay" id="trip-20261126JP"><span class="dates"><time datetime="2026-11-26">26 Nov</time> – <time datetime="2026-12-02">02 Dec</time></span><span><b>Japan</b> <span class="essaytag">Photo essay</span> <span class="places">Tokyo, Miyazaki and Kagoshima</span></span></a>
      <a href="./20261219CN/" id="trip-20261219CN"><span class="dates"><time datetime="2026-12-19">19 Dec</time> – <time datetime="2026-12-24">24 Dec</time></span><span><b>China</b> <span class="places">Guangzhou, Shaoguan, Qingyuan and Zhongshan</span></span></a>
      {% endcapture %}
      {{ trip_rows }}
    </div>
  </details>
  {% comment %}
    Use the same essay links as the filter. Sort by each trip's first ISO date
    so filling a gap in an earlier year never displaces a newer journey.
  {% endcomment %}
  {% assign rows = trip_rows | split: '<a ' %}
  {% assign dated_essays = '' %}
  {% for row in rows %}
    {% unless row contains 'class="essay"' %}{% continue %}{% endunless %}
    {% assign trip = row | split: 'id="trip-' | last | split: '"' | first %}
    {% assign dates = row | split: '<time datetime="' %}
    {% assign departure = dates[1] | slice: 0, 10 %}
    {% assign dated_essays = dated_essays | append: departure | append: ':' | append: trip | append: ',' %}
  {% endfor %}
  {% assign newest = dated_essays | split: ',' | sort | reverse %}
  <section class="latest" aria-labelledby="latest-heading">
    <div class="dateline">
      <h2 id="latest-heading">Latest photo essays</h2>
      <time datetime="{{ page.latest_updated }}"><span>Updated </span>{{ page.latest_updated | date: "%d %b %Y" }}</time>
    </div>
    <div class="story-grid">
      {% for entry in newest limit:3 %}
        {% assign trip = entry | split: ':' | last %}
        {% assign departure = entry | split: ':' | first %}
        {% assign photo = page.essay_photos[trip] %}
        {% assign journal = site.pages | where: "album", trip | first %}
        {% unless journal %}{% assign journal = site.pages | where: "idcode", trip | first %}{% endunless %}
        {% assign cover = photo.cover | default: journal.cover | default: journal.first | replace: '../../travel_static/', '/travel_static/' %}
        {% assign taken = photo.taken | default: departure %}
        <a href="./{{ trip }}/" data-departure="{{ departure }}">
          <span class="picture"><img src="{{ cover | escape }}" alt="{{ photo.alt | escape }}" decoding="async"></span>
          <span class="caption">
            <span class="story-title">{{ journal.title | split: " · " | first | escape }}</span>
            <span class="place">{% if photo.place %}{{ photo.place | escape }} · {% endif %}<time datetime="{{ taken }}">{{ taken | date: "%b %Y" }}</time></span>
          </span>
        </a>
      {% endfor %}
    </div>
  </section>
</div>
<div class="travel-home"><a class="home-link" href="..">← Back to homepage</a></div>

<script>
(()=>{
 const trips=document.querySelector('#trips'),tabs=trips.querySelector('.essay-toggle'),buttons=[...tabs.querySelectorAll('button')];
 const links=[...trips.querySelectorAll('.entries > a')];
 const essays=links.filter(link=>link.classList.contains('essay'));
 document.getElementById('trip-count').textContent=buttons[0].querySelector('small').textContent=links.length;
 document.getElementById('essay-count').textContent=buttons[1].querySelector('small').textContent=essays.length;
 tabs.hidden=false;
 buttons.forEach((b,i)=>b.onclick=()=>{
   buttons.forEach((el,j)=>el.setAttribute('aria-pressed',String(j===i)));
   links.forEach(l=>{l.hidden=i===1&&!l.classList.contains('essay')});
   history.replaceState({...history.state,essaysOnly:i===1},'');
 });
 if(history.state?.essaysOnly)buttons[1].click();
 function reveal(){
  const dest=document.getElementById(location.hash.slice(1));
  const annuals=document.getElementById('annuals');
  if(dest&&annuals.contains(dest)){
   annuals.open=true;
   if(dest!==annuals)requestAnimationFrame(()=>dest.scrollIntoView({block:'start'}));
   return;
  }
  if(dest&&trips.contains(dest)){
   trips.open=true;
   if(dest.closest('a[hidden]'))buttons[0].click();
   requestAnimationFrame(()=>dest.scrollIntoView({block:dest.closest('.entries > a')?'center':'start'}));
  }
 }
 window.addEventListener('hashchange',reveal);reveal();
})();

</script>
