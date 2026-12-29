(() => {
  const box = document.querySelector('.search');
  const input = box.querySelector('input');
  const clear = box.querySelector('button');
  const status = document.querySelector('.status');
  const groups = [...document.querySelectorAll('.catalog section')].map(section => ({
    section,
    link: document.querySelector('nav a[href="#' + section.id + '"]'),
    rows: [...section.querySelectorAll('li')].map(row => ({
      row,
      text: (section.querySelector('h2').textContent + ' ' + row.textContent).toLowerCase(),
      files: [...row.querySelectorAll('a[type="application/pdf"]')]
    }))
  }));
  const courses = document.getElementById('courses');
  const courseLink = document.querySelector('nav a[href="#courses"]');
  const teachingLink = document.querySelector('nav a[href="#teaching"]');

  function highlight() {
    const bottom = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let active;
    for (const {section, link} of groups) {
      if (section.hidden) continue;
      const top = section.getBoundingClientRect().top;
      if (!active || bottom || top <= 56) active = link;
      if (bottom && link.hash === location.hash && top >= 0) break;
    }
    for (const {link} of groups) {
      if (link === active && !link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
      else if (link !== active) link.removeAttribute('aria-current');
    }
  }

  function filter() {
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const version = words.find(word => /^v\d+$/.test(word));
    let taught = 0, attended = 0;
    for (const {section, link, rows} of groups) {
      let count = 0;
      for (const {row, text, files} of rows) {
        const matches = words.every(word => text.includes(word));
        let visible = 0;
        for (const file of files) {
          file.hidden = !matches || !!version && file.querySelector('span').textContent.trim() !== version;
          if (!file.hidden) visible++;
        }
        row.hidden = !visible;
        count += visible;
      }
      section.hidden = link.hidden = !count;
      if (link === teachingLink) taught = count;
      else attended += count;
    }
    courses.hidden = courseLink.hidden = !attended;
    courseLink.querySelector('span').textContent = attended;
    teachingLink.querySelector('span').textContent = taught;
    clear.hidden = !input.value;
    const total = attended + taught;
    status.textContent = !words.length ? '' : total ? total + (total === 1 ? ' PDF' : ' PDFs') : 'No notes found. Try a course title, semester or surname.';
    highlight();
  }

  box.hidden = false;
  clear.addEventListener('click', () => {
    input.value = '';
    input.focus();
    filter();
  });
  input.addEventListener('input', filter);
  window.addEventListener('pageshow', filter);
  window.addEventListener('hashchange', highlight);
  window.addEventListener('scroll', highlight, {passive:true});
  window.addEventListener('resize', highlight);
  filter();
})();
