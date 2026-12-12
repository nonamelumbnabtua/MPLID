/* ===== Data tim yang bisa diperbarui otomatis (halaman detail tim) =====
   Roster, bagian "Musim terbaru", "Hasil terbaru", dan tanggal "Data per ..." diisi dari
   window.MPL_DATA (Data.js). Isi HTML yang sudah ada tetap jadi cadangan bila data tidak tersedia.
   - Data di browser (hasil unduhan sebelumnya) dipakai kalau "version"-nya lebih baru dari Data.js.
   - Kalau MPL_DATA.remoteUrl diisi, halaman memeriksa alamat itu dan memakai data yang lebih baru. */
(() => {
  const key = document.body && document.body.dataset.team;
  const pools = document.body && document.body.dataset.league === 'mdl'
    ? [window.MDL_DATA, window.MPL_DATA] : [window.MPL_DATA, window.MDL_DATA];
  const BASE = pools.find(d => d && d.teams && d.teams[key]);
  if (!BASE || !key) return;

  const CACHE = BASE === window.MDL_DATA ? 'mdl-data-cache' : 'mpl-data-cache';
  const RECHECK_MS = 10 * 60 * 1000;
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const valid = d => d && typeof d.version === 'number' && d.teams && typeof d.teams === 'object';
  const arr = v => (Array.isArray(v) ? v : []);
  const fmtDate = iso => {
    const d = new Date(iso + 'T00:00:00');
    return isNaN(d) ? String(iso) : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  function facts(rows) {
    const ul = el('ul', 'tm-facts');
    arr(rows).forEach(r => {
      const li = el('li');
      li.append(el('small', null, r[0]), el('b', null, r[1]));
      ul.append(li);
    });
    return ul;
  }

  function renderRoster(sec, r) {
    if (!sec || !r) return;
    sec.replaceChildren(el('h2', 'tm-sec-title', r.title || 'Roster'));
    sec.append(facts(r.players));
    if (arr(r.staff).length) {
      sec.append(el('h4', 'tm-sec-title tp-sub', 'Staf'), facts(r.staff));
    }
    if (r.note) sec.append(el('p', 'tm-note', r.note));
  }

  function renderLatest(sec, l) {
    if (!sec || !l) return;
    const head = el('div', 'tp-s18-head');
    head.append(el('span', 'tp-badge', l.badge), el('span', 'tp-s18-sub', l.sub));
    const ul = el('ul', 'tp-bullets');
    arr(l.bullets).forEach(t => ul.append(el('li', null, t)));
    sec.replaceChildren(el('h2', 'tm-sec-title', l.title || 'Musim terbaru'), head, ul);
  }

  function render(data) {
    const t = data.teams[key];
    if (!t) return;
    renderRoster(document.getElementById('tp-roster'), t.roster);
    renderLatest(document.getElementById('tp-latest'), t.latest);
    const fact = document.querySelector('[data-fact="latest"] b');
    if (fact && t.result) fact.textContent = t.result;
    if (data.updated) document.querySelectorAll('[data-updated]').forEach(n => { n.textContent = fmtDate(data.updated); });
  }

  let current = BASE;
  try {
    const c = JSON.parse(localStorage.getItem(CACHE));
    if (valid(c) && c.version > current.version) current = c;
  } catch (e) {}
  render(current);

  let last = 0;
  async function check() {
    const url = BASE.remoteUrl;
    if (!url || Date.now() - last < RECHECK_MS) return;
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
})();
