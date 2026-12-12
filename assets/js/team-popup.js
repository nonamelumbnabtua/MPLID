/* Pop-up sejarah tim pada halaman direktori. */
(() => {
  const tm = document.getElementById('tm');
  if (!tm) return;
  const box = tm.querySelector('.tm-box');
  const $ = id => document.getElementById(id);
  let lastCard = null;
  let lastKey = null;
  let byKeyboard = false;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  function fill(key, card) {
    const d = TEAM_POPUP_DATA[key];
    const logo = card.querySelector('.team-logo');
    $('tm-title').textContent = d.name;
    $('tm-title2').textContent = d.name;
    $('tm-text').textContent = d.short;
    ['tm-logo', 'tm-logo2'].forEach(id => { $(id).src = logo.currentSrc || logo.src; $(id).alt = 'Logo ' + d.name; });
    tm.style.setProperty('--logo-url', 'url(' + JSON.stringify(logo.currentSrc || logo.src) + ')');   // hiasan latar popup = logo tim

    const body = $('tm-body');
    body.replaceChildren();

    body.append(el('h4', 'tm-sec-title', 'Profil singkat'));
    const facts = el('ul', 'tm-facts');
    d.facts.forEach(([k, v]) => {
      const li = el('li');
      li.append(el('small', null, k), el('b', null, v));
      facts.append(li);
    });
    body.append(facts);

    body.append(el('h4', 'tm-sec-title', 'Perjalanan tim'));
    const tl = el('ol', 'tm-timeline');
    d.timeline.forEach(([when, text]) => {
      const li = el('li');
      li.append(el('b', null, when), document.createTextNode(text));
      tl.append(li);
    });
    body.append(tl);

    if (d.notes && d.notes.length) {
      body.append(el('h4', 'tm-sec-title', 'Catatan'));
      d.notes.forEach(t => body.append(el('p', 'tm-note', t)));
    }

    const src = el('p', 'tm-sources');
    src.append('Sumber: ');
    d.sources.forEach(([label, url], i) => {
      if (i) src.append(' · ');
      const a = el('a', null, label);
      a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      src.append(a);
    });
    body.append(src);
  }

  function showDetail(on) {
    box.classList.toggle('is-detail', on);
    $('tm-body').scrollTop = 0;
    (on ? $('tm-back') : $('tm-more')).focus({ preventScroll: true });
  }

  function openTeam(card, kb) {
    const key = card.dataset.teamId;
    if (!TEAM_POPUP_DATA[key]) return;
    lastCard = card;
    lastKey = key;
    byKeyboard = kb;
    fill(key, card);
    const cs = getComputedStyle(card.closest('li'));
    tm.style.setProperty('--team', cs.getPropertyValue('--team').trim() || '#d62828');
    tm.style.setProperty('--team-ink', cs.getPropertyValue('--team-ink').trim() || '#fff');
    box.classList.remove('is-detail');
    tm.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('tm-open');
    tm.classList.add('open');
    $('tm-more').focus({ preventScroll: true });
  }

  function closeTeam() {
    if (!tm.classList.contains('open')) return;
    tm.classList.remove('open');
    tm.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('tm-open');
    // Pakai mouse: lepas fokus agar panji tidak "menempel". Pakai keyboard: kembalikan fokus ke panji.
    if (byKeyboard && lastCard) lastCard.focus({ preventScroll: true });
    else if (document.activeElement) document.activeElement.blur();
  }

  // Delegasi klik: kartu yang dibuat ulang lewat JS (menu MDL) ikut bekerja.
  // Tim tanpa data sejarah (mis. tim MDL) dibiarkan membuka halamannya lewat link biasa.
  document.addEventListener('click', e => {
    const card = e.target instanceof Element && e.target.closest('.team-card');
    if (!card) return;
    if (!TEAM_POPUP_DATA[card.dataset.teamId]) return;
    e.preventDefault();
    openTeam(card, e.detail === 0);
  });

  $('tm-more').addEventListener('click', () => {
    const page = TEAM_POPUP_DATA[lastKey] && TEAM_POPUP_DATA[lastKey].page;   // ada halaman khusus tim -> buka halamannya
    if (page) location.href = page; else showDetail(true);
  });
  $('tm-back').addEventListener('click', () => showDetail(false));
  $('tm-close').addEventListener('click', closeTeam);
  tm.addEventListener('click', e => { if (e.target === tm) closeTeam(); });

  document.addEventListener('keydown', e => {
    if (!tm.classList.contains('open')) return;
    if (e.key === 'Escape') { closeTeam(); return; }
    if (e.key === 'Tab') {                       // fokus tetap di dalam popup
      const f = [...box.querySelectorAll('button, a[href]')].filter(n => n.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // logo di popup ikut miring mengikuti kursor (3D)
  const left = box.querySelector('.tm-left');
  if (left && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    left.addEventListener('mousemove', e => {
      const r = left.getBoundingClientRect();
      left.style.setProperty('--tx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      left.style.setProperty('--ty', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    });
    left.addEventListener('mouseleave', () => { left.style.setProperty('--tx', 0); left.style.setProperty('--ty', 0); });
  }
})();
