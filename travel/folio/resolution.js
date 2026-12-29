/* Keep a small window around the open photograph. Normal image requests let
   the viewer reuse the browser cache without fetching cross-origin blobs. */
(() => {
  'use strict';
  const cached = new Map();
  const economical = () => navigator.connection?.saveData ||
    ['slow-2g', '2g'].includes(navigator.connection?.effectiveType);
  function prime(src, preview = false) {
    if (!src || economical()) return;
    const url = new URL(src, document.baseURI).href;
    if (cached.has(url)) return;
    const img = new Image();
    img.fetchPriority = 'low';
    img.referrerPolicy = 'no-referrer';
    img.decoding = 'async';
    img.onerror = () => cached.delete(url);
    if (preview) img.onload = () => img.decode?.().catch(() => {});
    img.src = url;
    cached.set(url, img);
    if (cached.size > 5) cached.delete(cached.keys().next().value);
  }
  let detailTimer, hoverTimer;
  const stop = () => { clearTimeout(detailTimer); clearTimeout(hoverTimer); };
  window.travelPhotos = {
    around(next, previous) {
      stop();
      if (!next || economical()) return;
      for (const item of [next, previous]) {
        if (item && item.small !== item.full) prime(item.small, true);
      }
      // Changing direction or flicking through several frames cancels this hint.
      detailTimer = setTimeout(() => prime(next.full), 280);
    },
    stop
  };
  // Only a deliberate pause over a photograph should start a large download.
  const selector = 'a[data-photo], a[data-n], button[data-n], button.pic[data-full]';
  function intent(event) {
    if (event.type === 'pointerover' && event.pointerType !== 'mouse') return;
    const link = event.target.closest(selector);
    if (!link || link.contains(event.relatedTarget) || economical()) return;
    const img = link.querySelector('img');
    const url = link.dataset.full || img?.dataset.hd || link.dataset.fullSrc || (link.hasAttribute('data-photo') && link.href);
    if (!url || img?.currentSrc === new URL(url, document.baseURI).href) return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => prime(url), 240);
  }
  for (const name of ['pointerover','focusin']) document.addEventListener(name, intent);
  for (const name of ['pointerout','focusout','pointerdown','scroll']) {
    document.addEventListener(name, () => clearTimeout(hoverTimer), {capture:true, passive:true});
  }
  document.addEventListener('close', stop, true);
})();

/* Ask for original pixels near the reader. A small preview can stay in a
   small cell, but should never be stretched into an essay spread. */
(() => {
  'use strict';
  const photos = document.querySelectorAll('a[data-photo] img, img[data-hd]');
  if (!photos.length) return;
  // Give small previews a longer runway than full-size upgrades. Observe a
  // scrolling gallery relative to its own viewport, even inside a dialog.
  const ahead = Math.min(3600, Math.max(1800, innerHeight * 3.5));
  const observers = new Map();
  function anticipate(img) {
    if (!window.IntersectionObserver || navigator.connection?.saveData || img.loading !== 'lazy') return;
    const root = img.closest('.gallery-scroll, #gallery') || null;
    if (!observers.has(root)) {
      const observer = new IntersectionObserver(entries => {
        for (const {target, isIntersecting} of entries) {
          if (!isIntersecting || target.closest('[hidden], .scene:not(.current)')) continue;
          observer.unobserve(target);
          if (target.complete || navigator.connection?.saveData) continue;
          target.loading = 'eager';
        }
      }, {root, rootMargin: Math.round(ahead) + 'px 480px'});
      observers.set(root, observer);
    }
    observers.get(root).observe(img);
  }
  const nearby = new Set();
  const records = new WeakMap();
  const visible = img => !img.closest('.scene:not(.current),[hidden]') && img.getClientRects().length;
  function refresh(img) {
    const item = records.get(img);
    if (!item || item.busy || !nearby.has(img) || !visible(img)) return;
    if (item.retryAfter && (navigator.onLine === false || Date.now() < item.retryAfter)) return;
    const rect = img.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const scale = (devicePixelRatio || 1) * (window.visualViewport?.scale || 1);
    const large = item.spread || Math.max(rect.width, rect.height) >= (item.editorial ? 480 : 720);
    if (!large && !img.complete) return; // Wait for the actual preview dimensions in grids.
    if (!large && img.naturalWidth &&
        Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight) * scale < .9) return;
    if (navigator.connection?.saveData && img.naturalWidth && !large) return;

    item.busy = true;
    const candidate = new Image();
    candidate.fetchPriority = img.closest('.scene') ? 'high' : large ? 'auto' : 'low';
    candidate.referrerPolicy = 'no-referrer';
    candidate.decoding = 'async';
    const fail = () => {
      item.busy = false;
      const first = !item.retryAfter;
      item.retryAfter = Date.now() + (first ? 1200 : 30000);
      if (first) setTimeout(() => refresh(img), 1500);
    };
    candidate.onerror = fail;
    candidate.onload = async () => {
      try { await candidate.decode(); } catch { if (!candidate.naturalWidth) return fail(); }
      if (!img.isConnected) return;
      if (candidate.naturalWidth >= img.naturalWidth || !img.naturalWidth) {
        // Decode before swapping so a slow server or a broken link cannot blank a panel.
        img.dataset.preview = item.preview;
        img.addEventListener('error', () => { img.src = item.preview; }, {once: true});
        img.src = candidate.src;
      }
      io?.unobserve(img);
      sizes?.unobserve(img);
      nearby.delete(img);
      records.delete(img);
    };
    candidate.src = item.full;
  }
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (isIntersecting) {
        nearby.add(target);
        refresh(target);
      } else nearby.delete(target);
    }
  }, {rootMargin:Math.round(Math.min(1350, Math.max(650, innerHeight * 1.35))) + 'px 260px'}) : null;
  const sizes = 'ResizeObserver' in window ? new ResizeObserver(entries => {
    for (const entry of entries) refresh(entry.target);
  }) : null;
  // The album viewer moves its index into a dialog in the next deferred script.
  document.addEventListener('DOMContentLoaded', () => photos.forEach(anticipate), {once:true});
  for (const img of photos) {
    const full = img.dataset.hd || img.closest('a[data-photo]')?.href;
    if (!full || new URL(full, document.baseURI).href === img.src) continue;
    const editorial = !img.closest('#gallery, #journal, .sheet') && !!img.closest('.edit, .cover, main .pic, .compare');
    const spread = !!img.closest('.scene, .bleed, .compare, .plate.landscape, .arrange.wide') || img.hasAttribute('data-large');
    records.set(img, {preview:img.src, full, editorial, spread});
    img.addEventListener('load', () => refresh(img), {once:true});
    img.addEventListener('error', () => refresh(img), {once:true});
    if (io) io.observe(img);
    else {
      nearby.add(img);
      if (img.complete) refresh(img);
    }
    sizes?.observe(img);
  }
  const recheck = () => nearby.forEach(refresh);
  const changes = new MutationObserver(recheck);
  for (const el of document.querySelectorAll('.scene, .sequencepics .pic, .sequence .moment')) {
    changes.observe(el, {attributes:true, attributeFilter:['class','hidden']});
  }
  window.addEventListener('resize', recheck);
  window.visualViewport?.addEventListener('resize', recheck);
  window.addEventListener('online', () => {
    for (const img of nearby) records.get(img).retryAfter = 0;
    recheck();
  });
})();
