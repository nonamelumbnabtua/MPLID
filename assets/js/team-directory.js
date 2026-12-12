(() => {
/* ===== Efek kartu tim (miring 3D + batas ketajaman logo) =====
   Dibuat sebagai fungsi agar kartu yang dibuat ulang lewat JS (menu MDL) ikut mendapat efeknya.
   Aman dipanggil berulang pada kartu yang sama. */
function bindCard(card) {
  if (!card || card.dataset.bound) return;
  const logo = card.querySelector('.team-logo');
  if (!logo) return;
  card.dataset.bound = '1';
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    card.addEventListener('mousemove', e => {
      const r = logo.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      card.style.setProperty('--tx', Math.max(-1, Math.min(1, x)).toFixed(3));
      card.style.setProperty('--ty', Math.max(-1, Math.min(1, y)).toFixed(3));
    });
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--tx', 0);
      card.style.setProperty('--ty', 0);
    });
  }
  /* Logo tidak diperbesar melebihi resolusi aslinya (logo kecil jadi buram kalau di-zoom 1,35x). */
  const setPop = () => {
    const shown = logo.clientWidth || 84;
    const dpr = window.devicePixelRatio || 1;
    const maxSharp = logo.naturalWidth / (shown * dpr);
    const pop = Math.max(1, Math.min(1.35, maxSharp));
    card.style.setProperty('--pop', pop.toFixed(3));
  };
  if (logo.complete && logo.naturalWidth) setPop();
  logo.addEventListener('load', setPop);
}

/* ===== Data tim MDL (menu MDL di halaman Tim) =====
   Panji MDL dibuat dari window.MDL_DATA (Data.js). Isi HTML yang sudah ada jadi cadangan bila data tidak ada.
   - Data hasil unduhan sebelumnya (localStorage) dipakai kalau "version"-nya lebih baru dari Data.js.
   - Kalau MDL_DATA.remoteUrl diisi, alamat itu diperiksa saat halaman dibuka, saat tab kembali aktif,
     saat internet tersambung lagi, dan tiap 10 menit; data yang lebih baru langsung dipakai. */
(() => {
  const grid = document.getElementById('grid-mdl');
  const BASE = window.MDL_DATA;
  if (!grid || !BASE) return;

  const CACHE = 'mdl-data-cache';
  const RECHECK_MS = 10 * 60 * 1000;
  const COLOR = /^#[0-9a-f]{3,8}$/i;
  const valid = d => d && typeof d.version === 'number' && d.teams && typeof d.teams === 'object';
  const safeUrl = u => typeof u === 'string' && u.trim() !== '' && !/^\s*(javascript|vbscript|data(?!:image\/)):/i.test(u);

  function watchLogo(img) {   // logo yang gagal dimuat: tampilkan nama tim
    const mark = () => {
      const card = img.closest('.team-card');
      if (!card) return;
      card.classList.add('no-logo');
      if (!card.querySelector('.team-name-fallback')) {
        const n = document.createElement('span');
        n.className = 'team-name-fallback';
        n.textContent = card.dataset.name || img.alt;
        card.appendChild(n);
      }
    };
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) mark();
    img.addEventListener('error', mark);
  }

  let shown = '';
  function render(data) {
    const rows = Object.entries(data.teams).filter(([, t]) => t && typeof t === 'object' && t.name && safeUrl(t.href) && safeUrl(t.logo));
    if (!rows.length) return;
    const sig = JSON.stringify(rows.map(([k, t]) => [k, t.name, t.href, t.logo, t.color, t.ink, !!t.whiteLogo]));
    if (sig === shown) return;   // tidak ada perubahan tampilan: jangan gambar ulang
    shown = sig;

    const items = rows.map(([tag, t], i) => {
      const li = document.createElement('li');
      li.style.setProperty('--i', i);
      if (COLOR.test(t.color || '')) {
        li.style.setProperty('--team', t.color);
        li.style.setProperty('--team-ink', COLOR.test(t.ink || '') ? t.ink : '#fff');
      }
      const a = document.createElement('a');
      a.className = 'team-card';
      a.href = t.href;
      a.dataset.name = t.name;
      const span = document.createElement('span');
      span.className = 'team-tag';
      span.textContent = tag;
      const img = document.createElement('img');
      img.className = 'team-logo' + (t.whiteLogo ? ' logo-white' : '');
      img.src = t.logo;
      img.alt = t.name;
      img.width = 84; img.height = 84;
      img.loading = 'lazy';
      a.append(span, img);
      li.append(a);
      return li;
    });
    grid.replaceChildren(...items);
    items.forEach(li => {
      const card = li.querySelector('.team-card');
      bindCard(card);
      watchLogo(card.querySelector('.team-logo'));
    });
    window.dispatchEvent(new Event('mdl:updated'));
  }

  let current = BASE;
  try {
    const c = JSON.parse(localStorage.getItem(CACHE));
    if (valid(c) && c.version > current.version) current = c;
  } catch (e) {}
  render(current);

  let last = 0;
  async function check(force) {
    const url = BASE.remoteUrl;
    if (!url || (!force && Date.now() - last < RECHECK_MS)) return;
    last = Date.now();
    try {
      const res = await fetch(url, { cache: 'no-cache' });
      if (!res.ok) return;
      const j = await res.json();
      if (!valid(j) || j.version <= current.version) return;
      current = j;
      try { localStorage.setItem(CACHE, JSON.stringify(j)); } catch (e) {}
      render(j);
    } catch (e) { /* offline / diblokir: pakai data yang ada */ }
  }
  check();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  window.addEventListener('online', () => check(true));
  setInterval(() => { if (!document.hidden) check(true); }, RECHECK_MS);
})();

/* ===== Efek 3D + ketajaman logo: dipasang ke semua kartu yang sudah ada (lihat bindCard di atas) ===== */
document.querySelectorAll('.team-card').forEach(bindCard);

/* ===== Pilih region (ID / PH) dan liga (MPL / MDL) di halaman Tim =====
   - Tombol bendera di kanan atas membuka menu pilihan region: ID (MPL + MDL Indonesia) atau PH (MPL Philippines).
   - Region PH menampilkan tim dari #grid-ph di index.html; pilihan MDL dinonaktifkan karena belum ada data MDL PH.
   - Pilihan diingat lewat localStorage dan bisa dibuka langsung lewat index.html#ph, #mpl, atau #mdl. */
(() => {
  const sw = document.getElementById('league-switch');
  if (!sw) return;
  const root = document.documentElement;
  const btns = [...sw.querySelectorAll('.lg-btn')];
  const mdlBtn = sw.querySelector('[data-league="mdl"]');
  const sub = document.getElementById('league-sub');
  const flag = document.getElementById('region-toggle');
  const menu = document.getElementById('region-menu');
  const opts = menu ? [...menu.querySelectorAll('.rm-opt')] : [];
  const gridPh = document.getElementById('grid-ph');
  const gridMy = document.getElementById('grid-my');
  /* region selain ID: kartunya ditulis langsung di index.html (#grid-ph, #grid-my).
     Region baru: tambah satu entri di sini + satu <li> di menu region + satu <ul class="team-grid"> di index.html. */
  const EXT = {
    ph: { grid: gridPh, label: 'MPL Philippines' },
    my: { grid: gridMy, label: 'MPL Malaysia' }
  };
  const LEAGUES = {
    mpl: { grid: document.getElementById('grid-mpl'), label: () => 'MPL Indonesia · ' + document.querySelectorAll('#grid-mpl .team-card').length + ' tim' },
    mdl: { grid: document.getElementById('grid-mdl'), label: () => 'MDL Indonesia · ' + document.querySelectorAll('#grid-mdl .team-card').length + ' tim' }
  };
  const REGION_NAME = { id: 'Indonesia', ph: 'Filipina', my: 'Malaysia' };
  const KEY = 'mpl-league', RKEY = 'mpl-region';
  const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  const hasGrid = code => !!(EXT[code] && EXT[code].grid && EXT[code].grid.children.length);
  const extLabel = code => EXT[code].label + ' · ' + EXT[code].grid.querySelectorAll('.team-card').length + ' tim';

  /* --- status & tampilan --- */
  let region = 'id', league = 'mpl';
  function paint() {
    const ph = region !== 'id';                   // region luar Indonesia (PH / MY): hanya MPL
    const shownLeague = ph ? 'mpl' : league;
    root.dataset.region = region;
    root.dataset.league = shownLeague;
    sw.dataset.active = shownLeague;
    btns.forEach(b => {
      const on = b.dataset.league === shownLeague;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    mdlBtn.disabled = ph;
    mdlBtn.title = ph ? 'MDL ' + REGION_NAME[region] + ' belum tersedia' : '';
    LEAGUES.mpl.grid.hidden = ph || shownLeague !== 'mpl';
    LEAGUES.mdl.grid.hidden = ph || shownLeague !== 'mdl';
    Object.keys(EXT).forEach(code => { if (EXT[code].grid) EXT[code].grid.hidden = region !== code; });
    sub.textContent = ph ? extLabel(region) : LEAGUES[shownLeague].label();
    if (flag) {
      flag.dataset.region = region;
      flag.setAttribute('aria-label', 'Region: ' + REGION_NAME[region] + '. Tekan untuk memilih region');
      flag.title = 'Region: ' + REGION_NAME[region] + ' (tekan untuk memilih region)';
    }
    opts.forEach(o => {
      const on = o.dataset.region === region;
      o.setAttribute('aria-selected', String(on));
      o.tabIndex = on ? 0 : -1;
    });
  }
  function save() {
    write(RKEY, region); write(KEY, league);
    history.replaceState(null, '', '#' + (region !== 'id' ? region : league));
    window.scrollTo(0, 0);
  }

  btns.forEach((b, i) => {
    b.addEventListener('click', () => { if (b.disabled) return; league = b.dataset.league; paint(); save(); });
    b.addEventListener('keydown', e => {
      if (region !== 'id' || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
      const n = btns[(i + (e.key === 'ArrowRight' ? 1 : btns.length - 1)) % btns.length];
      league = n.dataset.league; paint(); save(); n.focus();
    });
  });
  /* --- menu pilih region --- */
  function setMenu(open, focusBack) {
    if (!menu || !flag) return;
    menu.hidden = !open;
    flag.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
    if (open) { const cur = opts.find(o => o.dataset.region === region) || opts[0]; if (cur) cur.focus(); }
    else if (focusBack) flag.focus();
  }
  function pick(code) {
    if (!REGION_NAME[code]) return;
    if (code !== 'id' && !hasGrid(code)) return;   // region tanpa data: tetap di region sekarang
    const changed = code !== region;
    region = code;
    setMenu(false, true);
    if (changed) { paint(); save(); }
  }
  if (flag && menu) {
    flag.addEventListener('click', () => setMenu(menu.hidden));
    flag.addEventListener('keydown', e => { if (e.key === 'ArrowDown' && menu.hidden) { e.preventDefault(); setMenu(true); } });
    opts.forEach((o, i) => {
      o.addEventListener('click', () => pick(o.dataset.region));
      o.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          opts[(i + (e.key === 'ArrowDown' ? 1 : opts.length - 1)) % opts.length].focus();
        } else if (e.key === 'Home') { e.preventDefault(); opts[0].focus(); }
        else if (e.key === 'End') { e.preventDefault(); opts[opts.length - 1].focus(); }
      });
    });
    document.addEventListener('pointerdown', e => { if (!menu.hidden && !menu.contains(e.target) && !flag.contains(e.target)) setMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { e.stopPropagation(); setMenu(false, true); } });
    document.addEventListener('focusin', e => { if (!menu.hidden && !menu.contains(e.target) && !flag.contains(e.target)) setMenu(false); });
  }

  const hash = location.hash.slice(1).toLowerCase();
  if (EXT[hash]) region = hash;
  else if (LEAGUES[hash]) league = hash;
  else {
    if (EXT[read(RKEY)]) region = read(RKEY);
    if (LEAGUES[read(KEY)]) league = read(KEY);
  }
  if (EXT[hash] && LEAGUES[read(KEY)]) league = read(KEY);   // ingat liga ID terakhir
  if (region !== 'id' && !hasGrid(region)) region = 'id';    // tanpa data region itu: kembali ke ID
  paint();
  window.addEventListener('mdl:updated', () => { if (region === 'id' && league === 'mdl') sub.textContent = LEAGUES.mdl.label(); });
})();

/* ===== Logo tim MDL / PH yang belum ada: sembunyikan gambar rusak, pakai nama tim ===== */
document.querySelectorAll('#grid-mdl .team-logo, #grid-ph .team-logo, #grid-my .team-logo').forEach(img => {
  const mark = () => {
    const card = img.closest('.team-card');
    card.classList.add('no-logo');
    if (!card.querySelector('.team-name-fallback')) {
      const n = document.createElement('span');
      n.className = 'team-name-fallback';
      n.textContent = card.dataset.name || img.alt;
      card.appendChild(n);
    }
  };
  if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) mark();
  img.addEventListener('error', mark);
});

/* ===== Progress scroll neon (khusus menu MDL) =====
   Scroll bar bawaan disembunyikan; garis neon di tepi kanan menunjukkan sejauh mana halaman di-scroll. */
(() => {
  if (!document.getElementById('grid-mdl')) return;
  const root = document.documentElement;
  const bar = document.createElement('div');
  bar.className = 'scroll-neon';
  bar.setAttribute('aria-hidden', 'true');
  bar.innerHTML = '<span class="sn-fill"></span><span class="sn-head"></span>';
  document.body.append(bar);

  let ticking = false;
  function update() {
    ticking = false;
    const max = root.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.setProperty('--p', p.toFixed(4));
    bar.classList.toggle('on', max > 4);
  }
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('mdl:updated', queue);
  new MutationObserver(queue).observe(root, { attributes: true, attributeFilter: ['data-league'] });
  if ('ResizeObserver' in window) new ResizeObserver(queue).observe(document.body);
  update();
})();
})();
