// Keep native navigation, history and the browser's normal cache lifetime.
(() => {
  const net = navigator.connection;
  if (!navigator.onLine || net?.saveData || ['slow-2g', '2g'].includes(net?.effectiveType)) return;

  const path = location.pathname.replace(/index\.html$/, '');
  const home = path === '/';
  const travel = path === '/travel/';

  function warmImage(src, preview) {
    const image = new Image();
    image.fetchPriority = 'low';
    if (preview) {
      image.sizes = preview.sizes;
      image.srcset = preview.srcset;
    }
    image.src = src;
  }

  function start() {
    // Warm the small index pages. Never follow PDF or journal links.
    for (const url of ['/', '/notes/', '/travel/', '/software/']) {
      if (url === path) continue;
      fetch(url, { mode: 'same-origin', priority: 'low' })
        .then(response => {
          if (home && url === '/travel/' && response.ok) return response.text();
        })
        .then(html => { if (html) preparePreviews(html); })
        .catch(() => {}); // A visit still works if a speculative request fails.
    }
    if (!home) warmImage('/self/self.jpeg');
    if (!travel) warmImage('/travel/horizon.svg?v=66206378');
    if (!home && !travel) warmImage('/travel/relief.svg');
  }

  function preparePreviews(html) {
    const link = document.getElementById('travel-and-transport');
    if (!link || document.hidden) return;
    // Use the travel page's responsive candidates, never full-size photos.
    const template = document.createElement('template');
    template.innerHTML = html;
    const previews = template.content.querySelectorAll('.story-grid img[srcset]');
    function warm() {
      if (document.hidden) return;
      for (const img of previews) warmImage(img.getAttribute('src'), img);
    }
    if (net?.effectiveType === '3g') {
      const intent = new AbortController();
      const onIntent = () => { intent.abort(); warm(); };
      for (const event of ['pointerenter', 'focus', 'pointerdown']) {
        link.addEventListener(event, onIntent, {signal:intent.signal});
      }
    } else if (window.requestIdleCallback) {
      requestIdleCallback(warm, {timeout: 750});
    } else {
      setTimeout(warm, 0);
    }
  }

  if (document.hidden) document.addEventListener('visibilitychange', start, {once:true});
  else start();
})();
