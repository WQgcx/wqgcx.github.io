(() => {
  const bar = document.querySelector('[data-previews]');
  if (!bar) return;
  const buttons = Array.from(bar.querySelectorAll('button'));
  if (!buttons.length) return;

  // One two-column sheet per report, in reading order. Never navigate to build a preview.
  const peek = document.createElement('div');
  peek.className = 'page-peek';
  peek.hidden = true;
  peek.dataset.theme = bar.id;
  peek.setAttribute('aria-hidden', 'true');
  peek.innerHTML = '<div class="page-peek-frame" hidden><img alt=""></div>'
    + '<div class="page-peek-label"><b></b><span></span></div>';
  document.body.append(peek);
  const image = peek.querySelector('img');
  const number = peek.querySelector('b');
  const title = peek.querySelector('span');
  image.onload = () => { image.parentElement.hidden = false; };
  image.fetchPriority = 'low';
  image.src = bar.dataset.previews;

  let timer, hovered = -1, touch, swallowTap = false, tabbing = false;
  function hide() {
    clearTimeout(timer);
    peek.hidden = true;
  }
  function preview(i) {
    clearTimeout(timer);
    const button = buttons[i];
    if (!button || document.querySelector('dialog[open]')) return;
    number.textContent = String(i + 1).padStart(2, '0');
    title.textContent = button.getAttribute('aria-label').replace(/^\d+\.\s*/, '');
    const row = Math.floor(i / 2);
    image.style.transform = 'translate(' + (-50 * (i % 2)) + '%,'
      + (-100 * row / Math.ceil(buttons.length / 2)) + '%)';
    peek.hidden = false;
    const rect = button.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const width = peek.offsetWidth;
    const left = Math.round(Math.max(12, Math.min(center - width / 2, innerWidth - width - 12)));
    peek.style.left = left + 'px';
    peek.style.bottom = Math.round(innerHeight - rect.top - rect.height / 2 + 23) + 'px';
    peek.style.setProperty('--tip', (center - left) + 'px');
  }
  // Include the gaps between marks, even when a finger has captured the first button.
  function indexAt(x) {
    const rect = bar.getBoundingClientRect();
    const i = Math.floor((x - rect.left) * buttons.length / rect.width);
    return Math.max(0, Math.min(buttons.length - 1, i));
  }
  bar.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') {
      if (touch?.id !== e.pointerId) return;
      if (Math.abs(e.clientY - touch.y) > 48) {
        swallowTap = true;
        touch = null;
        hide();
      } else if (swallowTap || Math.abs(e.clientX - touch.x) > 6) {
        swallowTap = true;
        preview(indexAt(e.clientX));
      }
      return;
    }
    if (e.buttons) return;
    const i = indexAt(e.clientX);
    if (hovered === i) return;
    hovered = i;
    clearTimeout(timer);
    if (peek.hidden) timer = setTimeout(() => preview(i), 110);
    else preview(i);
  });
  bar.addEventListener('pointerleave', e => {
    if (e.pointerType !== 'touch') { hovered = -1; hide(); }
  });

  // Short taps still activate the native buttons. Holding or sliding only previews.
  document.addEventListener('pointerdown', e => {
    tabbing = false;
    hide();
    touch = null;
    swallowTap = false;
    if (!e.isPrimary || e.pointerType !== 'touch' || !bar.contains(e.target)) return;
    touch = { id: e.pointerId, x: e.clientX, y: e.clientY };
    timer = setTimeout(() => { swallowTap = true; preview(indexAt(touch.x)); }, 320);
  }, true);
  function release(e) {
    if (touch?.id === e.pointerId) { touch = null; hide(); }
  }
  bar.addEventListener('pointerup', release);
  bar.addEventListener('pointercancel', release);
  bar.addEventListener('contextmenu', e => { if (touch) e.preventDefault(); });
  bar.addEventListener('click', e => {
    hide();
    if (swallowTap && e.detail) {
      swallowTap = false;
      e.preventDefault();
      e.stopPropagation();
    } else if (e.target === bar) {
      buttons[indexAt(e.clientX)].click();
    }
  }, true);

  document.addEventListener('keydown', e => {
    tabbing = e.key === 'Tab';
    hide();
  }, true);
  bar.addEventListener('focusin', e => {
    if (tabbing) preview(buttons.indexOf(e.target));
  });
  bar.addEventListener('focusout', hide);
  const state = new MutationObserver(hide);
  state.observe(bar, { subtree: true, attributeFilter: ['aria-current'] });
  document.querySelectorAll('dialog').forEach(d => state.observe(d, { attributeFilter: ['open'] }));
  window.addEventListener('resize', hide);
  window.addEventListener('blur', hide);
  document.addEventListener('visibilitychange', hide);
})();
