---
layout: default
title: Travel and Transport
---

<style>
.travel-index { margin: .75rem auto 0; color: #173c55; }
.travel-index details { --accent: #155799; --base: #eaf4fc; --rule: #d3e4ef; border: 1px solid var(--rule); border-radius: .85rem; overflow: hidden; }
.travel-index #trips { --accent: #0e715d; --base: #e9f6f1; --rule: #cfe7de; margin-top: 1.15rem; }
.travel-index summary { display: flex; position: relative; align-items: center; justify-content: space-between; padding: 0 clamp(1.25rem,4vw,2.1rem); height: clamp(6.6rem,12vw,8.35rem); background: var(--base); color: var(--accent); list-style: none; cursor: pointer; overflow: hidden; }
.travel-index summary::-webkit-details-marker { display:none; }
.travel-index summary strong { font-size: clamp(1.6rem,4vw,2rem); line-height: 1.2; letter-spacing: .025em; }
.travel-index summary svg { position:absolute; width: min(52%,24rem); height:100%; bottom:0; right: 12%; pointer-events:none; }
.travel-index summary::after { content: ''; width: .68rem; height:.68rem; border: solid currentColor; border-width: 0 .15rem .15rem 0; transform: translateY(-20%) rotate(45deg); }
.travel-index details[open] summary::after { transform: translateY(20%) rotate(225deg); }
.travel-index summary:hover { background: color-mix(in srgb,var(--base) 94%,var(--accent)); }
.travel-index :focus-visible { outline: 3px solid #16689c; outline-offset: -4px; }
.travel-index .entries { padding: .3rem clamp(1rem,3.8vw,2rem); }
.travel-index .entries h2 { display:flex; align-items:center; gap:1.2rem; font-size:1.14rem; font-weight:700; color:var(--accent); margin:1.15rem 0 .35rem; }
.travel-index .entries h2::after { content:''; flex:1; height:1px; background:var(--rule); }
.travel-index .entries a { display:grid; grid-template-columns: 9.5rem minmax(0,1fr) 1rem; align-items:baseline; gap: .9rem; padding: 1rem 0; line-height:1.55; font-size:1rem; color:#183e54; }
.travel-index .entries a+a { border-top: 1px solid #e8efef; }
.travel-index .entries a::after { content: '→'; color: var(--accent); align-self:center; justify-self:end; }
.travel-index .entries a:hover { text-decoration:none; }
.travel-index .entries a:hover b, .travel-index .entries a:focus-visible b { text-decoration:underline; text-underline-offset:.2em; color:var(--accent); }
.travel-index .dates { color:#536b7b; font-size:.88rem; font-variant-numeric:tabular-nums; white-space:nowrap; }
.travel-index #annuals .dates { font-size:1.1rem; font-weight:700; color:var(--accent); }
.travel-index .places { display:block; font-size:.92rem; color:#516b73; text-wrap:pretty; }
.travel-index .home-link { display:inline-block; margin-top:1.7rem; font-size:.98rem; }
@media (max-width:38rem) {
  .travel-index summary { height:5.8rem; }
  .travel-index summary strong { font-size:clamp(1.25rem,6.1vw,1.6rem); }
  .travel-index summary svg { width:46%; right:13%; }
  .travel-index .entries a { grid-template-columns:minmax(0,1fr) 1.25rem; gap:.15rem .5rem; padding:.88rem 0; }
  .travel-index .entries a::after { grid-area:1/2/3/3; }
  .travel-index .entries h2 { margin-top:.85rem; }
  .travel-index .dates { font-size:.84rem; }
}
</style>

<div class="travel-index" id="travel-and-transport">
  <details id="annuals">
    <summary>
      <strong>ANNUALS</strong>
      <svg viewBox="0 0 360 124" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
        <g transform="translate(207 122) rotate(-23)">
          <circle r="100" fill="#cfe5f6"/>
          <g stroke="#90bad8" fill="none" stroke-width="1.25">
            <circle r="100"/><ellipse rx="48" ry="100"/>
            <path d="M0-100V100M-100 0H100M-87-50Q0-31 87-50M-87 50Q0 31 87 50"/>
          </g>
          <path d="M-91-25l12-24 14-9 13-21 17-6 7 11 15-2 8 10-13 12 3 10-17 2-1 16-14 3-11 20-10-10-11 2zm98-53 17 2 15-9 15 7-5 12 21 3 15 16-5 8 13 10-17 3-4 18-21-5-7 11-2 16-13-9-5-21-9 3-9-10-17 5-11-11 5-10 15-6 1-13 12-6zM-22-9l26-6 13 13 10 1-8 17-5 20-13 7-6-12-2-14-19-7-6-9z" fill="#91c1e0"/>
        </g>
        <path d="M26 104Q73 56 135 77T265 46" stroke="#1b669c" stroke-width="2.4" stroke-dasharray="4 7" stroke-linecap="round" fill="none"/>
        <circle cx="26" cy="104" r="6" fill="#165988"/><circle cx="26" cy="104" r="2.6" fill="white"/>
        <g transform="translate(294 32) rotate(-33)"><path d="M-29-3l-9-11h7l12 9 14-1-12-28h8L9-6h20q11 1 11 6t-11 6H9L-9 34h-8L-5 6l-14-1-12 9h-7l9-11z" fill="#155799"/></g>
        <g fill="#fff"><path d="M55 48q1-7 11-7 6-16 21-4 12-1 15 11zM301 90q3-10 12-8 6-16 20-4 16 0 18 12z"/></g>
      </svg>
    </summary>
    <div class="entries">
      <a href="/travel/annual/2026.html"><span class="dates">2026</span><span><b>Air &amp; Rail Year in Review</b></span></a>
    </div>
  </details>
  <details id="trips">
    <summary>
      <strong>TRIPS</strong>
      <svg viewBox="0 0 360 124" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
        <circle cx="225" cy="46" r="27" fill="#efb857"/>
        <path fill="#fff" d="M238 45q3-7 12-6 8-15 20-4 13-1 16 10zM66 41q3-6 9-6 6-12 15-3 10 0 12 9z"/>
        <path d="M29 91L140 19l46 34 31-13 64 42 21-13 47 37H29Z" fill="#abdace"/>
        <path d="M98 46l42-27 30 22-18-6-5 8-12-8-12 11 1-8z" fill="#fff"/>
        <path d="M0 124l67-54 42 9 38-23 51 24 50-17 26 6 21-12 65 67z" fill="#62b49e"/>
        <path d="M42 96h276v28h-13a22 22 0 0 0-44 0h-11a22 22 0 0 0-44 0h-11a22 22 0 0 0-44 0h-11a22 22 0 0 0-44 0H85a20 20 0 0 0-40 0h-3z" fill="#337f77"/>
        <path d="M56 96V77h193q15 0 30 8l17 9q3 2-2 2z" fill="#fffcf0"/>
        <path d="M56 84h183" fill="none" stroke="#14545c" stroke-width="6" stroke-dasharray="10 4"/>
        <path d="M242 80h15q9 0 24 8h-25zM35 96h295v3H35z" fill="#154e54"/>
        <path d="M56 92h235" stroke="#d25831" stroke-width="3"/>
        <path d="M114 77v19m64-19v19" stroke="#437578" stroke-width="2"/>
        <g fill="#12635a"><path d="M4 124l19-32-8 1 16-25-6 2 12-23 13 23-6-2 15 25-8-1 19 32zm63 0 16-25-7 1 10-19-4 1 10-20 11 20-5-1 11 19-6-1 14 25zm212 0 14-26-6 3 13-26-6 2 13-27 14 27-6-2 13 26-7-3 15 26zm38 0 12-18-5 1 9-19-4 2 9-19 10 19-4-2 9 19-5-1 12 18z"/></g>
      </svg>
    </summary>
    <div class="entries">
      <h2>2024</h2>
      <a href="./20240426UK"><span class="dates"><time datetime="2024-04-26">26 Apr</time> – <time datetime="2024-05-03">03 May</time></span><span><b>United Kingdom</b> <span class="places">London, Reading, Salisbury, Windsor, Swindon, Gloucester, Birmingham, Manchester, Salford, Nottingham, Sheffield, Leeds, Bradford, Glasgow, Edinburgh, York, Peterborough, Cambridge and Oxford</span></span></a>
      <a href="./20240519CN"><span class="dates"><time datetime="2024-05-19">19 May</time> – <time datetime="2024-05-22">22 May</time></span><span><b>China</b> <span class="places">Kashgar and Kizilsu Kyrgyz</span></span></a>
      <a href="./20240621JP"><span class="dates"><time datetime="2024-06-21">21 Jun</time> – <time datetime="2024-06-24">24 Jun</time></span><span><b>Japan</b> <span class="places">Aichi, Gifu, Kanazawa, Takayama and Nagano</span></span></a>
      <a href="./20240828KR"><span class="dates"><time datetime="2024-08-28">28 Aug</time> – <time datetime="2024-08-31">31 Aug</time></span><span><b>Republic of Korea</b> <span class="places">Mainland · Suwon, Seoul, Gwangju, Iksan, Gokseong, Jeonju, Gyeongju, Busan, Yangsan and Daegu</span></span></a>
      <a href="./20240927MYS"><span class="dates"><time datetime="2024-09-27">27 Sep</time> – <time datetime="2024-09-29">29 Sep</time></span><span><b>Malaysia</b> <span class="places">Penang, Ipoh and Kuala Lumpur</span></span></a>
      <a href="./20240930EU"><span class="dates"><time datetime="2024-09-30">30 Sep</time> – <time datetime="2024-10-08">08 Oct</time></span><span><b>Schengen Area</b> <span class="places">France (Paris, Vincennes and Versailles) · Switzerland (Geneva, Lausanne, Bern, Zurich, Lucerne, Thun, Schaffhausen and Basel) · Belgium (Brussels, Antwerp and Ghent) · Denmark (Copenhagen)</span></span></a>
      <a href="./20241125JP"><span class="dates"><time datetime="2024-11-25">25 Nov</time> – <time datetime="2024-11-27">27 Nov</time></span><span><b>Japan</b> <span class="places">Hiroshima, Okayama and Fukuoka</span></span></a>
      <a href="./20241202KR"><span class="dates"><time datetime="2024-12-02">02 Dec</time> – <time datetime="2024-12-05">05 Dec</time></span><span><b>Republic of Korea</b> <span class="places">Jeju Island · Seogwipo and Jeju City</span></span></a>
      <h2>2025</h2>
      <a href="./20250101JP"><span class="dates"><time datetime="2025-01-01">01 Jan</time> – <time datetime="2025-01-08">08 Jan</time></span><span><b>Japan</b> <span class="places">Tokyo and Hokkaido</span></span></a>
      <a href="./20250114ASIA"><span class="dates"><time datetime="2025-01-14">14 Jan</time> – <time datetime="2025-01-26">26 Jan</time></span><span><b>Republic of Korea, China, Laos and Thailand</b> <span class="places">Seoul, Xishuangbanna, Luang Prabang, Vientiane, Bangkok, Chiang Mai and Nanchang</span></span></a>
      <a href="./20250227CN"><span class="dates"><time datetime="2025-02-27">27 Feb</time> – <time datetime="2025-03-02">02 Mar</time></span><span><b>China</b> <span class="places">Wenzhou and Taizhou</span></span></a>
      <a href="./20250320JP"><span class="dates"><time datetime="2025-03-20">20 Mar</time> – <time datetime="2025-03-24">24 Mar</time></span><span><b>Japan</b> <span class="places">Tottori, Shimane and Saitama</span></span></a>
      <a href="./20250405CN"><span class="dates"><time datetime="2025-04-05">05 Apr</time> – <time datetime="2025-04-07">07 Apr</time></span><span><b>China</b> <span class="places">Linfen and Yuncheng</span></span></a>
      <a href="./20250418CN"><span class="dates"><time datetime="2025-04-18">18 Apr</time> – <time datetime="2025-04-22">22 Apr</time></span><span><b>China</b> <span class="places">Tianjin, Lianyungang and Suqian</span></span></a>
      <a href="./20250503CN"><span class="dates"><time datetime="2025-05-03">03 May</time> – <time datetime="2025-05-07">07 May</time></span><span><b>China</b> <span class="places">Jiayuguan, Jiuquan and Zhangye</span></span></a>
      <a href="./20250513CN"><span class="dates"><time datetime="2025-05-13">13 May</time> – <time datetime="2025-05-17">17 May</time></span><span><b>China</b> <span class="places">Urumqi, Ili and Kumul</span></span></a>
      <a href="./20250809VN"><span class="dates"><time datetime="2025-08-09">09 Aug</time> – <time datetime="2025-08-10">10 Aug</time></span><span><b>Vietnam</b> <span class="places">Hanoi</span></span></a>
      <a href="./20250825ME"><span class="dates"><time datetime="2025-08-25">25 Aug</time> – <time datetime="2025-09-07">07 Sep</time></span><span><b>UAE, Egypt and Türkiye</b> <span class="places">Dubai, Giza, Cairo, Alexandria, Aswan, Abu Simbel, Luxor, Hurghada and Istanbul</span></span></a>
      <a href="./20250913CN"><span class="dates"><time datetime="2025-09-13">13 Sep</time> – <time datetime="2025-09-15">15 Sep</time></span><span><b>China</b> <span class="places">Kunming and Honghe</span></span></a>
      <a href="./20251024CN"><span class="dates"><time datetime="2025-10-24">24 Oct</time> – <time datetime="2025-10-27">27 Oct</time></span><span><b>China</b> <span class="places">Bijie, Guiyang and Qiandongnan</span></span></a>
      <a href="./20251114CN"><span class="dates"><time datetime="2025-11-14">14 Nov</time> – <time datetime="2025-11-19">19 Nov</time></span><span><b>China</b> <span class="places">Tiemenguan, Bayingolin, Hotan and Kashgar</span></span></a>
      <h2>2026</h2>
      <a href="./20260401KH"><span class="dates"><time datetime="2026-04-01">01 Apr</time> – <time datetime="2026-04-07">07 Apr</time></span><span><b>Cambodia</b> <span class="places">Phnom Penh and Siem Reap</span></span></a>
    </div>
  </details>
  <a class="home-link" href="..">← Back to homepage</a>
</div>
