---
layout: academic-home
title: Chengxin Gong
description: PhD candidate at the Center for Statistical Science, Peking University. Research interests, lecture notes, travel journals and software.
---

<header class="profile" id="welcome-to-chengxin-gongs-homepage">
  {% include home-curves.svg %}
  <div class="wrap profile-inner">
    <div class="intro">
      <h1>{{ page.title | escape }}</h1>
      <p class="role">PhD Candidate</p>
      <p class="affiliation">
        <a href="https://www.stat-center.pku.edu.cn">Center for Statistical Science</a>
        <span aria-hidden="true">·</span>
        <a href="https://www.pku.edu.cn">Peking University</a>
      </p>
      <p class="advisor">Advised by <a href="https://www.math.pku.edu.cn/teachers/linw/index.html">Wei Lin</a></p>
      <nav class="actions" aria-label="Profile">
        <a class="cv" href="/self/CV.pdf" type="application/pdf" aria-label="View CV (PDF)">View CV
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>
        </a>
        <a href="#contact-me">Contact me
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18m-7-7 7 7 7-7"/></svg>
        </a>
      </nav>
    </div>
    <a href="/travel/folio/full.html?v=dbbd6153#/self/self.jpeg" target="_blank" rel="noopener noreferrer" aria-label="View portrait in a new tab">
      <img class="portrait" src="/self/self.jpeg" width="640" height="480" fetchpriority="high" alt="Chengxin Gong in an aircraft cockpit">
    </a>
  </div>
</header>

<main class="wrap" id="content" tabindex="-1">
  <section class="research" aria-labelledby="research-interests">
    <h2 class="heading" id="research-interests">Research Interests</h2>
    <div class="fields">
      <div class="field">
        {% include home-process.svg %}
        <ul>
          <li>Gaussian Processes</li>
          <li>Time Series</li>
          <li>Data Assimilation</li>
        </ul>
      </div>
      <div class="field">
        {% include home-density.svg %}
        <ul>
          <li>Adversarial Learning</li>
          <li>Generative Models</li>
          <li>Variational Inference</li>
        </ul>
      </div>
    </div>
  </section>
  <nav class="destinations" aria-label="Lecture notes, travel journals and software">
    <a class="destination notes" id="courses" href="/notes/">
      <div>
        <h2>Lecture Notes <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7"/></svg></h2>
        <p>Course and teaching notes for <span>non-commercial</span> use.</p>
      </div>
      {% include home-notes.svg %}
    </a>
    <a class="destination travel" id="travel-and-transport" href="/travel/">
      <div>
        <h2>Travel and Transport <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7"/></svg></h2>
        <p>Travel journals, photo essays and annual reviews.</p>
      </div>
      {% include home-travel.svg %}
    </a>
    <div class="destination software" id="software">
      <div>
        <h2><a class="software-page" href="/software/">Software <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7"/></svg></a></h2>
        {% include rail-download.html %}
      </div>
      {% include home-software.svg %}
    </div>
  </nav>
</main>

<footer class="wrap contact" aria-labelledby="contact-me">
  <h2 class="heading" id="contact-me" tabindex="-1">Contact Me</h2>
  <p>I’d love to hear from you if you’re interested in time series, diffusion models, data assimilation or transport.</p>
  <div class="contacts">
    <a href="mailto:gongchengxin@pku.edu.cn">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></svg>
      gongchengxin@pku.edu.cn
    </a>
    <span>
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></svg>
      Office 112, Building No. 20
    </span>
    <a class="back" href="#top">Back to top
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V3m-7 7 7-7 7 7"/></svg>
    </a>
  </div>
  {% include copyright.html %}
</footer>
