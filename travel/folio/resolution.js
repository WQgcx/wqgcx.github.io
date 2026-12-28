/* Ask for original pixels near the reader. A small preview can stay in a
   small cell, but should never be stretched into an essay spread. */
(() => {
  'use strict';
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
  }, {rootMargin:'500px 180px'}) : null;
  const sizes = 'ResizeObserver' in window ? new ResizeObserver(entries => {
    for (const entry of entries) refresh(entry.target);
  }) : null;
  for (const img of document.querySelectorAll('a[data-photo] img, img[data-hd]')) {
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
