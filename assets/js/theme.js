/* ===== Mode terang / gelap =====
   - Pilihan disimpan di localStorage ("mpl-theme"); kalau belum ada, ikut pengaturan sistem.
   - Tema awal dipasang oleh skrip kecil di <head> tiap halaman (agar tidak berkedip),
     bagian ini menangani tombol, perubahan pengaturan sistem, dan sinkron antar tab. */
(() => {
  const KEY = 'mpl-theme';
  const root = document.documentElement;
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const write = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  const COLORS = { light: '#DCDCDC', dark: '#14141a' };

  let btn = document.getElementById('theme-toggle');
  if (!btn) {   // cadangan: halaman baru yang belum punya tombol
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle';
    btn.id = 'theme-toggle';
    btn.innerHTML = '<i class="ri-moon-line ic-moon" aria-hidden="true"></i><i class="ri-sun-line ic-sun" aria-hidden="true"></i>';
    document.body.append(btn);
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    const dark = theme === 'dark';
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
    btn.title = dark ? 'Mode terang' : 'Mode gelap';
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'theme-color'; document.head.append(meta); }
    meta.content = COLORS[theme];
  }

  const saved = read();
  apply(saved === 'light' || saved === 'dark' ? saved : (mq.matches ? 'dark' : 'light'));

  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    write(next);
  });
  mq.addEventListener('change', e => { if (!read()) apply(e.matches ? 'dark' : 'light'); });
  window.addEventListener('storage', e => {
    if (e.key === KEY && (e.newValue === 'light' || e.newValue === 'dark')) apply(e.newValue);
  });
})();
