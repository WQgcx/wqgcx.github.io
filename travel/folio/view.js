(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const viewer = $('#photo-view');
  const stage = viewer.querySelector('.v-stage');
  const status = $('#v-state');
  const open = $('#v-open');
  const prev = $('#v-prev'), next = $('#v-next');
  const title = $('#v-label');
  const details = $('#journal');
  const root = document.documentElement;
  let frames = [], index = 0, ticket = 0, returnTo;
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function reveal(hash) {
    if (!details || !hash) return;
    const dest = document.getElementById(hash.substring(1));
    if (dest && details.contains(dest)) {
      details.open = true;
      requestAnimationFrame(() => dest.scrollIntoView({block:'start'}));
    }
  }
  window.addEventListener('hashchange', () => reveal(location.hash));
  reveal(location.hash);
  for (const link of document.querySelectorAll('a[href="#journal"]')) {
    link.addEventListener('click', () => {
      if (details) details.open = true;
      if (location.hash === '#journal') reveal('#journal');
    });
  }
  function load(url, alt, priority) {
    const im = new Image();
    im.decoding = 'async';
    im.fetchPriority = priority;
    im.alt = alt;
    im.draggable = false;
    return new Promise((ok,fail) => {
      im.onload = () => im.decode ? im.decode().catch(() => {}).then(() => ok(im)) : ok(im);
      im.onerror = fail;
      im.src = url;
    });
  }
  function paint(where) {
    index = (where + frames.length) % frames.length;
    const here = ++ticket, a = frames[index];
    const tile = a.querySelector('img');
    const small = tile ? tile.currentSrc || tile.src : new URL(a.dataset.small,document.baseURI).href;
    const alt = tile ? tile.alt : a.dataset.alt;
    const url = a.href;
    title.textContent = a.dataset.label;
    title.scrollTop = 0;
    $('#v-info').textContent = a.dataset.info;
    $('#v-index').textContent = (index+1) + ' / ' + frames.length;
    prev.hidden = next.hidden = frames.length === 1;
    open.href = url;
    open.textContent = '';
    open.append(document.createTextNode('Full size '), fullIcon.cloneNode(true));
    status.textContent = '';
    stage.querySelector('img')?.remove();
    let shown = 0, failed = 0;
    const attempt = (src, quality) => load(src,alt,'high').then(im => {
      if (ticket !== here || shown >= quality || !viewer.open) return;
      shown = quality;
      stage.querySelector('img')?.remove();
      stage.prepend(im);
      status.textContent = '';
    }, () => {
      if (ticket !== here || !viewer.open) return;
      failed++;
      if (quality === 2 && small !== url) {
        open.href = small;
        open.firstChild.textContent = 'Open preview ';
      }
      if (!shown && failed === (small === url ? 1 : 2)) status.textContent = 'Unable to load photograph';
    });
    if (small !== url) attempt(small,1);
    attempt(url,2);
    window.setTimeout(() => {
      if (ticket === here && viewer.open && !shown && !status.textContent) status.textContent = 'Loading…';
    }, 350);
  }
  const fullIcon = open.querySelector('svg').cloneNode(true);
  if (typeof viewer.showModal === 'function') {
    document.addEventListener('click', e => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button !== 0) return;
      const a = e.target.closest('a[data-photo]');
      if (!a) return;
      const set = a.closest('[data-set]');
      if (!set) return;
      e.preventDefault();
      frames = Array.from(set.querySelectorAll('a[data-photo]'));
      returnTo = a;
      root.classList.add('in-viewer');
      viewer.showModal();
      paint(frames.indexOf(a));
    });
    $('#v-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('close', () => {
      ++ticket;
      root.classList.remove('in-viewer');
      stage.querySelector('img')?.remove();
      frames = [];
      returnTo?.focus({preventScroll:true});
    });
    prev.addEventListener('click', () => paint(index-1));
    next.addEventListener('click', () => paint(index+1));
    viewer.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        paint(index + (e.key === 'ArrowLeft' ? -1 : 1));
      }
    });
    let point;
    stage.addEventListener('pointerdown', e => {
      point = e.isPrimary && e.button === 0 ? [e.clientX,e.clientY] : undefined;
    });
    stage.addEventListener('pointercancel', () => {point = undefined});
    stage.addEventListener('pointerup', e => {
      if (!point || !e.isPrimary || (window.visualViewport?.scale || 1) > 1.01) return;
      const dx = e.clientX-point[0], dy = e.clientY-point[1];
      point = undefined;
      if (Math.abs(dx) >= 38 && Math.abs(dx) > Math.abs(dy)*1.25) paint(index + (dx > 0 ? -1 : 1));
      else if (Math.abs(dx)+Math.abs(dy)<8 && frames.length > 1) paint(index+(e.clientX < innerWidth/2 ? -1 : 1));
    });
  }
  for (const strip of document.querySelectorAll('.reel')) {
    let drag, moved = false;
    strip.addEventListener('dragstart', e => e.preventDefault());
    strip.addEventListener('pointerdown', e => {
      if (!e.isPrimary) return;
      moved = false;
      // Mouse scrolling stays free after release. Touch uses native snapping.
      strip.classList.toggle('mouse', e.pointerType === 'mouse');
      if (e.pointerType !== 'mouse' || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      (e.target.closest('a') || strip).setPointerCapture(e.pointerId);
      drag = {id:e.pointerId, x:e.clientX, left:strip.scrollLeft};
    });
    strip.addEventListener('pointermove', e => {
      if (!drag || drag.id !== e.pointerId) return;
      if (!(e.buttons & 1)) return stop(e);
      const dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) < 5) return;
      if (!moved) {
        strip.classList.add('dragged');
        moved = true;
      }
      strip.scrollLeft = drag.left - dx;
    });
    function stop(e) {
      if (!drag || (e.pointerId !== undefined && e.pointerId !== drag.id)) return;
      drag = null;
      strip.classList.remove('dragged');
    }
    strip.addEventListener('pointerup',stop);
    strip.addEventListener('pointercancel',stop);
    strip.addEventListener('lostpointercapture',stop);
    window.addEventListener('blur',stop);
    strip.addEventListener('click', e => {
      if (!moved || !e.detail) return;
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    },true);
    strip.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      const direction = e.key === 'ArrowLeft' ? -1 : 1;
      if (e.target.closest('a')) {
        const a = e.target.closest('a');
        const b = direction===1 ? a.nextElementSibling : a.previousElementSibling;
        b?.focus();
      } else {
        strip.scrollBy({left:direction*strip.clientWidth*.66,behavior:reduced()?'auto':'smooth'});
      }
    });
  }
  for (const sequence of document.querySelectorAll('.sequence')) {
    const controls = sequence.querySelector('.hours');
    const keys = [...controls.querySelectorAll('button')];
    const moments = [...sequence.querySelectorAll('.moment')];
    function choose(n) {
      keys.forEach((key,i) => {
        key.setAttribute('aria-pressed',String(i===n));
        moments[i].hidden = i!==n;
      });
    }
    keys.forEach((key,i) => {
      key.onclick = () => choose(i);
      key.onkeydown = e => {
        if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
        const n = (i + (e.key==='ArrowRight' ? 1 : -1) + keys.length) % keys.length;
        e.preventDefault();
        choose(n);
        keys[n].focus();
      };
    });
    controls.hidden = false;
    sequence.classList.add('interactive');
    choose(0);
  }
  const upgrade = im => {
    const url = im.closest('a').href;
    if (url === im.src) return;
    load(url,im.alt,'low').then(() => {
      if (!im.isConnected) return;
      const before = im.src;
      im.addEventListener('error', () => {im.src=before}, {once:true});
      im.src = url;
    }, () => {});
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(items => {
      items.filter(t => t.isIntersecting).forEach(({target}) => {
        io.unobserve(target);
        upgrade(target);
      });
    },{rootMargin:'350px 170px'});
    document.querySelectorAll('img[data-large]').forEach(im => io.observe(im));
  }
})();
