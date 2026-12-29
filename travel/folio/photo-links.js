/* Native links for new tabs. The existing dialogs still handle ordinary clicks. */
(() => {
  'use strict';
  const page = '/travel/folio/full.html?v=dbbd6153#';
  const tab = src => page + encodeURIComponent(new URL(src, document.baseURI).href);

  // The essay and resolution scripts have already indexed preview URLs. Keep the
  // image URL separate so neither preloading nor a dialog ever requests HTML.
  for (const link of document.querySelectorAll('a[data-photo], a[data-n]')) {
    const original = link.dataset.full || link.dataset.fullSrc || link.querySelector('img')?.dataset.hd || link.href;
    link.dataset.full = original;
    link.href = tab(original);
  }

  // Covers, annuals and already open photographs use buttons or plain images.
  // Leave their normal click, touch gestures and the browser's context menu alone.
  function destination(target) {
    if (target.closest('a')) return;
    const card = target.closest('#pcImage, .photoViewer .fullPhoto, #picks [data-card]');
    if (card) return page + 'postcard=' + card.dataset.card;
    if (target.matches('.v-stage img')) return document.getElementById('v-open').href;
    const item = target.closest('button[data-n], button.pic[data-full], button.vintage, .viewer .view, img#full, .compare img[data-hd]');
    if (!item) return;
    const img = item.matches('img') ? item : item.querySelector('img');
    const src = item.dataset.full || img?.dataset.hd || img?.src;
    if (src) return tab(src);
  }
  function openPhoto(event) {
    if (event.defaultPrevented || event.altKey) return;
    if (event.type === 'click' ? !event.ctrlKey && !event.metaKey && !event.shiftKey : event.button !== 1) return;
    const url = destination(event.target);
    if (!url) return;
    event.preventDefault();
    event.stopPropagation();
    window.open(url, '_blank', 'noopener,noreferrer');
  }
  document.addEventListener('click', openPhoto, true);
  document.addEventListener('auxclick', openPhoto, true);
  document.addEventListener('mousedown', event => {
    if (event.button === 1 && destination(event.target)) event.preventDefault();
  });
})();
