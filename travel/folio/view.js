(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const viewer = $('#photo-view');
  const stage = viewer.querySelector('.v-stage');
  const status = $('#v-state');
  const open = $('#v-open');
  const prev = $('#v-prev'), next = $('#v-next');
  const title = $('#v-label');
  const root = document.documentElement;
  let frames = [], index = 0, ticket = 0, returnTo;
  let lastTurn = -Infinity;
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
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
  function sources(a) {
    const tile = a.querySelector('img');
    const small = tile ? tile.dataset.preview || tile.currentSrc || tile.src : new URL(a.dataset.small,document.baseURI).href;
    return {small, full:a.dataset.full || a.href};
  }
  function paint(where, direction = where < index ? -1 : 1) {
    index = (where + frames.length) % frames.length;
    if (history.state?.tripIndex && history.state.photo !== index) {
      history.replaceState({tripIndex:true,photo:index},'');
    }
    const here = ++ticket, a = frames[index];
    const tile = a.querySelector('img');
    const {small, full:url} = sources(a);
    const alt = tile ? tile.alt : a.dataset.alt;
    title.textContent = a.dataset.label;
    title.scrollTop = 0;
    $('#v-info').textContent = a.dataset.info;
    $('#v-index').textContent = (index+1) + ' / ' + frames.length;
    prev.hidden = next.hidden = frames.length === 1;
    open.href = '/travel/folio/full.html?v=dbbd6153#' + encodeURIComponent(url);
    open.textContent = '';
    open.append(document.createTextNode('Full size '), fullIcon.cloneNode(true));
    status.textContent = '';
    // Swap only when the replacement is ready; avoid a blank frame on cache hits.
    const old = stage.querySelector('img');
    if (old) {
      old.alt = '';
      setTimeout(() => old.remove(), 100);
    }
    let shown = 0, failed = 0;
    const attempt = (src, quality, retry = quality === 2) => load(src,alt,'high').then(im => {
      if (ticket !== here || shown >= quality || !viewer.open) return;
      shown = quality;
      stage.querySelector('img')?.remove();
      im.style.objectFit = 'scale-down';
      stage.prepend(im);
      status.textContent = '';
    }, () => {
      if (ticket !== here || !viewer.open) return;
      if (retry) {
        setTimeout(() => {
          if (ticket === here && viewer.open) attempt(src,quality,false);
        }, 900);
        return;
      }
      failed++;
      if (quality === 2 && small !== url) {
        open.href = '/travel/folio/full.html?v=dbbd6153#' + encodeURIComponent(small);
        open.firstChild.textContent = 'Open preview ';
      }
      if (!shown && failed === (small === url ? 1 : 2)) status.textContent = 'Unable to load photograph';
    });
    if (small !== url) attempt(small,1);
    // Let rapid key repeats settle before requesting another multi-MB file.
    const now = performance.now();
    if (small !== url && now - lastTurn < 180) {
      setTimeout(() => {
        if (ticket === here && viewer.open) attempt(url,2);
      }, 100);
    } else attempt(url,2);
    lastTurn = now;
    if (frames.length > 1) {
      const neighbor = d => sources(frames[(index + d + frames.length) % frames.length]);
      window.travelPhotos?.around(neighbor(direction), neighbor(-direction));
    }
    window.setTimeout(() => {
      if (ticket === here && viewer.open && !shown && !status.textContent) status.textContent = 'Loading…';
    }, 350);
  }
  const fullIcon = open.querySelector('svg').cloneNode(true);

  function setupChapters() {
    const rail = $('.contents .days');
    if (!rail) return;
    const links = Array.from(rail.querySelectorAll('a'));
    const sections = links.map(a => document.getElementById(a.hash.slice(1)));
    let active = -1, pending = false;
    function update() {
      pending = false;
      const line = Math.max(rail.offsetHeight + 30, Math.min(190, innerHeight * .32));
      let next = 0;
      for (let i=1; i<sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= line) next = i;
        else break;
      }
      // Short final chapters can reach the end of the page before the bar.
      if (scrollY + innerHeight >= root.scrollHeight - 2) next = sections.length - 1;
      if (next === active) return;
      active = next;
      const current = links[active];
      rail.querySelector('[aria-current]')?.removeAttribute('aria-current');
      current.setAttribute('aria-current', 'location');
      if (rail.scrollWidth > rail.clientWidth) {
        rail.scrollTo({left:current.offsetLeft - (rail.clientWidth-current.offsetWidth)/2,
          behavior:reduced() ? 'instant' : 'smooth'});
      }
    }
    window.addEventListener('scroll', () => {
      if (!pending) {pending = true; requestAnimationFrame(update)}
    }, {passive:true});
    window.addEventListener('resize', () => {active = -1; update()});
    update();
  }
  setupChapters();
// Enhance the existing journal in place. Without dialog support the
  // original <details>, date links and full-size anchors still work.
  function setupIndex() {
    const journal = $('details#journal'), dialog = $('#gallery');
    if (!journal || !dialog || typeof dialog.showModal !== 'function') return;
    const book = journal.querySelector('.book'), scroll = dialog.querySelector('.gallery-scroll');
    const launch = document.createElement('button');
    launch.type = 'button';
    launch.className = 'index-launch';
    launch.append(...journal.querySelector('summary').childNodes);
    launch.querySelector('.fold-icon use').setAttribute('href','#fm-list');
    const wrap = document.createElement('div');
    wrap.className = 'index-entry';
    wrap.append(launch);
    journal.replaceWith(wrap);
    scroll.append(book);
    book.id = 'journal';
    const pictures = Array.from(book.querySelectorAll('a[data-photo]'));
    let resumeAt = 0;
    viewer.addEventListener('close', () => {
      // A browser can reapply #day-… while popping the viewer entry.
      if (dialog.open) scroll.scrollTop = resumeAt;
    });
    $('#galleryTitle sup').textContent = pictures.length;
    const indexLinks = document.querySelectorAll('a[href="#journal"]');
    const target = () => {
      const t = document.getElementById(location.hash.slice(1));
      return t === dialog || book.contains(t) ? t : null;
    };
    function position(t, smooth = false) {
      const top = !t || t === book || t === dialog ? 0 :
        scroll.scrollTop + t.getBoundingClientRect().top - scroll.getBoundingClientRect().top - 18;
      scroll.scrollTo({top, behavior:smooth && !reduced() ? 'smooth' : 'instant'});
    }
    function display(t) {
      if (!dialog.open) dialog.showModal();
      position(t);
    }
    for (const entry of [...indexLinks,launch]) {
      entry.setAttribute('aria-haspopup','dialog');
      entry.setAttribute('aria-controls',dialog.id);
      entry.addEventListener('click', e => {
        if (entry !== launch && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) return;
        e.preventDefault();
        history.pushState({tripIndex:true},'');
        display();
      });
    }
    // Date navigation stays within the index and keeps a shareable URL.
    for (const a of book.querySelectorAll('.date-index a')) {
      a.addEventListener('click', e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        history.replaceState(history.state,'',a.hash);
        const day = target();
        if (day) {
          day.tabIndex = -1;
          day.focus({preventScroll:true});
          position(day,true);
        }
      });
    }
    function dismiss() {
      if (history.state?.tripIndex) history.back();
      else {
        if (target()) history.replaceState(history.state,'',location.pathname+location.search);
        dialog.close();
      }
    }
    dialog.querySelector('.close').addEventListener('click', dismiss);
    dialog.addEventListener('cancel', e => {e.preventDefault(); dismiss()});
    // Back closes the photograph first, then the index. Direct links
    // from an annual land inside the index without an extra history entry.
    function restore() {
      const state = history.state, t = target();
      const photo = state?.tripIndex && Number.isInteger(state.photo) ? pictures[state.photo] : null;
      const fromPhoto = viewer.open;
      if (fromPhoto && !photo) viewer.close();
      if (!state?.tripIndex && !t) {
        if (dialog.open) dialog.close();
        return;
      }
      if (!dialog.open || (!fromPhoto && !photo)) display(t);
      if (photo && !viewer.open) showFrame(photo);
    }
    window.addEventListener('popstate',restore);
    window.addEventListener('hashchange',() => {
      if (target() && !viewer.open) display(target());
    });
    function openPhoto(a) {
      resumeAt = scroll.scrollTop;
      history.pushState({tripIndex:true,photo:pictures.indexOf(a)},'');
      showFrame(a);
    }
    restore();
    return {dialog, openPhoto};
  }
  function showFrame(a) {
    frames = Array.from(a.closest('[data-set]').querySelectorAll('a[data-photo]'));
    returnTo = a;
    root.classList.add('in-viewer');
    viewer.showModal();
    paint(frames.indexOf(a), 1);
  }
  if (typeof viewer.showModal === 'function') {
    const gallery = setupIndex();
    document.addEventListener('click', e => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button !== 0) return;
      const a = e.target.closest('a[data-photo]');
      if (!a) return;
      if (!a.closest('[data-set]')) return;
      e.preventDefault();
      if (gallery?.dialog.contains(a)) gallery.openPhoto(a);
      else showFrame(a);
    });
    function dismissPhoto() {
      if (gallery?.dialog.open && history.state?.tripIndex) history.back();
      else viewer.close();
    }
    $('#v-close').addEventListener('click', dismissPhoto);
    viewer.addEventListener('cancel',e => {
      if (gallery?.dialog.open) {e.preventDefault(); dismissPhoto()}
    });
    viewer.addEventListener('close', () => {
      ++ticket;
      lastTurn = -Infinity;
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
      point = e.isPrimary && e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey ? [e.clientX,e.clientY] : undefined;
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
})();
