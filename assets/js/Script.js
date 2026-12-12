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

const hamburger = document.getElementById('hamburger');
const navbarMenu = document.getElementById('navbar-menu');
const navbar = document.querySelector('.navbar');
const brand = document.getElementById('brand');
const navLinks = document.querySelectorAll('.navbar-menu a');

/* ===== Kode lama (menu hamburger) =====
   Sekarang navbar hanya berisi ikon, jadi #hamburger dan #navbar-menu tidak ada di HTML.
   Pengecekan "if (hamburger && navbarMenu)" mencegah error yang menghentikan seluruh script. */
function setMenu(open) {
  if (!hamburger || !navbarMenu) return;
  hamburger.classList.toggle('active', open);
  navbarMenu.classList.toggle('active', open);
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? 'Tutup Menu' : 'Buka Menu');
}

// 1. Toggle menu mobile
if (hamburger && navbarMenu) {
  hamburger.addEventListener('click', () => {
    setMenu(!navbarMenu.classList.contains('active'));
  });
}

// 2. Tutup menu saat link diklik, Escape ditekan, atau klik di luar navbar
navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
document.addEventListener('click', e => { if (!e.target.closest('.navbar')) setMenu(false); });

// 3. Reset menu saat layar melebar ke desktop
window.matchMedia('(min-width: 981px)').addEventListener('change', e => {
  if (e.matches) setMenu(false);
});

// 4. Tandai navbar saat di-scroll (dicek juga saat halaman dimuat)
function onScroll() {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
  document.documentElement.classList.toggle('is-scrolled', window.scrollY > 8);   // bar atas kaca muncul saat di-scroll
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ===== Kode baru: ganti logo (fade in/out) tiap 3,5 detik ===== */
if (brand) {
  setInterval(() => brand.classList.toggle('alt'), 3500);
}

/* ===== Navbar: menu aktif tetap di halaman yang sedang dibuka =====
   Menu aktif ditentukan oleh halaman, bukan oleh klik. Di halaman Tim, ikon Tim tetap menyala.
   - Link ke halaman lain (href asli) berpindah halaman seperti biasa; halaman tujuan
     menandai menunya sendiri (class="active" + aria-current="page" di HTML-nya).
   - Link yang belum punya halaman (href="#") hanya memberi efek tekan, tanpa memindahkan sorotan. */
const here = location.pathname.split('/').pop() || 'index.html';
navLinks.forEach(link => {
  const href = link.getAttribute('href') || '#';
  if (href !== '#' && href.split('#')[0].split('/').pop() === here) {
    navLinks.forEach(l => { l.classList.remove('active'); l.removeAttribute('aria-current'); });
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }
  if (href === '#') link.addEventListener('click', e => e.preventDefault());
});

/* ===== Efek 3D + ketajaman logo: dipasang ke semua kartu yang sudah ada (lihat bindCard di atas) ===== */
document.querySelectorAll('.team-card').forEach(bindCard);

/* ===== Popup sejarah tim =====
   Klik panji -> popup ringkas (logo kiri, sejarah kanan). Tombol "Selengkapnya" membuka
   penjelasan lengkap di popup yang sama. Data diisi per tim di objek TEAMS (kunci = teks label panji). */
const WIKI_MPL = ['Wikipedia: MPL Indonesia', 'https://en.wikipedia.org/wiki/MPL_Indonesia'];
const TEAMS = {
  AE: {
    name: 'Alter Ego Esports',
    page: 'teams/ID/Mobile-legends-bang-bang/MPL/alterego.html',
    short: 'Alter Ego dipimpin pemilik sekaligus CEO Delwyn Sukamto. Tim Mobile Legends-nya debut di MPL Indonesia Season 3 (2019), dijuluki “dark horse” pada Season 4, lalu menjadi runner-up Season 6 (2020) dan Season 16 (2025). Pada 2020 mereka juga menjuarai MPL Invitational.',
    facts: [['Pemilik / CEO', 'Delwyn Sukamto'], ['Debut MPL ID', 'Season 3 (2019)'], ['Runner-up MPL ID', 'Season 6 & Season 16'], ['Gelar lain', 'MPL Invitational 2020']],
    timeline: [
      ['2019 · S3', 'Debut di MPL ID. Kalah 2–1 dari Louvre di playoff dan finis di peringkat 5.'],
      ['2019 · S4', 'Peringkat 3 klasemen musim reguler (10 menang, 4 kalah) dan dijuluki “dark horse”; disingkirkan RRQ di playoff.'],
      ['2020 · S5', 'Musim berat dengan 7 kekalahan dari 14 laga; tersingkir di hari pertama playoff oleh ONIC (2–1).'],
      ['2020 · S6', 'Memuncaki klasemen reguler (11 menang, 3 kalah), lolos ke final namun kalah dari RRQ Hoshi — runner-up.'],
      ['2020', 'Juara MPL Invitational, gelar pro pertama di Mobile Legends; menang di final atas Bren Esports (Filipina) tanpa kehilangan poin.'],
      ['2025 · S16', 'Kembali ke final MPL ID dan finis sebagai runner-up setelah kalah dari ONIC.']
    ],
    notes: ['Alter Ego mengawali kiprahnya di kompetisi IESPL, tempat mereka debut sebagai tim pendatang dan finis di puncak klasemen.'],
    sources: [['DuniaGames: profil Alter Ego', 'https://duniagames.co.id/amp/discover/article/profil-singkat-tim-mobile-legends-alter-ego/en'], WIKI_MPL]
  },
  BTR: {
    name: 'Bigetron by Vitality',
    page: 'teams/ID/Mobile-legends-bang-bang/MPL/bigetronbyvitality.html',
    short: 'Bigetron Esports didirikan pada 2017 oleh Edwin Chia, yang masih menjabat CEO. Pada Mei 2025 organisasinya diakuisisi Team Vitality dan berganti nama menjadi Bigetron by Vitality. Tim Mobile Legends-nya menjuarai MPL Indonesia Season 17 dan Season 18 (2026).',
    facts: [['Didirikan', '2017'], ['Pendiri & CEO', 'Edwin Chia'], ['Pemilik', 'Team Vitality (sejak 2025)'], ['Juara MPL ID', 'Season 17 & Season 18 (2026)']],
    timeline: [
      ['2017', 'Bigetron Esports didirikan oleh Edwin Chia.'],
      ['2018 · S1', 'Tampil di MPL ID sejak musim pertama dengan nama Bigetron Player Kill.'],
      ['2019', 'Divisi PUBG Mobile menjuarai PUBG Mobile Club Open – Fall Split Global Finals.'],
      ['S5–S14', 'Berkompetisi dengan nama Bigetron Alpha.'],
      ['2021 · S7', 'Runner-up MPL ID, kalah dari EVOS Legends.'],
      ['2024', 'Team Vitality lebih dulu mengakuisisi tim putri MLBB Bigetron.'],
      ['2025', 'Team Vitality mengakuisisi seluruh organisasi; berganti nama menjadi Bigetron by Vitality.'],
      ['2026 · S17', 'Juara MPL ID setelah mengalahkan ONIC di final.'],
      ['2026 · S18', 'Juara MPL ID kedua beruntun; Natus Vincere menjadi runner-up.']
    ],
    notes: ['Bigetron memiliki empat divisi mobile: Mobile Legends, PUBG Mobile, Free Fire, dan Honor of Kings. Edwin Chia tetap memimpin operasional bisnis di Indonesia setelah akuisisi.'],
    sources: [WIKI_MPL, ['Esports Insider: akuisisi Bigetron', 'https://esportsinsider.com/2025/05/team-vitality-acquires-bigetron-esports-interview-mlbb']]
  },
  DEWA: {
    name: 'Dewa United Esports',
    page: 'teams/ID/Mobile-legends-bang-bang/MPL/dewaunited.html',
    short: 'Tim MLBB Dewa United Esports berdiri pada 18 Februari 2021 dan bergabung ke MPL Indonesia Season 12 (2023) sebagai tim kesembilan liga. Sebelumnya mereka menjuarai Delta Cup MLBB: Around Nation (2022) dan menjadi runner-up MDL ID Season 7.',
    facts: [['Tim MLBB berdiri', '18 Februari 2021'], ['Pendiri', 'Tommy Hermawan Lo'], ['Debut MPL ID', 'Season 12 (2023)'], ['CEO', 'David Gadun']],
    timeline: [
      ['2021', 'Tim MLBB Dewa United Esports berdiri pada 18 Februari 2021.'],
      ['2022', 'Juara Delta Cup MLBB: Around Nation.'],
      ['MDL ID S7', 'Finis sebagai runner-up Mobile Legends Development League Indonesia Season 7.'],
      ['2023 · S12', 'Debut di MPL ID sebagai tim ekspansi (tim kesembilan) dan langsung lolos playoff, peringkat 5–6.'],
      ['2024 · S13', 'Finis di peringkat 9.'],
      ['2024 · S14', 'Finis di peringkat 7.']
    ],
    notes: [],
    sources: [['DuniaGames: Dewa United MLBB', 'https://duniagames.co.id/amp/discover/article/dewa-united-mlbb/en'], WIKI_MPL]
  },
  EVOS: {
    name: 'EVOS Esports',
    page: 'teams/ID/Mobile-legends-bang-bang/MPL/evos.html',
    short: 'EVOS berdiri di Jakarta pada 2016, awalnya dengan divisi Dota 2 sebelum merambah Mobile Legends dan game lain. Di MPL Indonesia mereka tampil sebagai EVOS Esports, EVOS Legends, EVOS Glory, hingga kini EVOS, dan meraih dua gelar juara (Season 4 dan Season 7).',
    facts: [['Berdiri', '2016, Jakarta'], ['Warna tim', 'Biru & putih'], ['Juara MPL ID', '2× (Season 4 & 7)'], ['Runner-up MPL ID', '5× (S1, S2, S5, S11, S13)']],
    timeline: [
      ['2016', 'EVOS Esports berdiri di Jakarta (21 Agustus 2016 menurut Wikipedia), dimulai dari divisi Dota 2.'],
      ['2018 · S1–S3', 'Tampil sebagai EVOS Esports; runner-up pada Season 1 dan Season 2.'],
      ['2019 · S4', 'Sebagai EVOS Legends, juara MPL ID pertama setelah mengalahkan RRQ di grand final.'],
      ['2019', 'EVOS menjuarai M1 World Championship di Kuala Lumpur — satu-satunya gelar M-series organisasi ini.'],
      ['2020 · S5', 'Runner-up MPL ID.'],
      ['2021 · S7', 'Juara MPL ID kedua; Bigetron Alpha menjadi runner-up.'],
      ['2023 · S11', 'Runner-up MPL ID.'],
      ['2024 · S13', 'Tampil sebagai EVOS Glory dan kembali menjadi runner-up.'],
      ['2025', 'Memakai nama EVOS sejak Season 15; terpilih dalam Club Partner Program Esports World Cup Foundation (Maret 2025).']
    ],
    notes: ['Nama di MPL ID: EVOS Esports (S1–S3), EVOS Legends (S4–S12), EVOS Glory (S13–S14), dan EVOS (S15 dan seterusnya). Organisasi ini sempat dikenal sebentar sebagai Zero Latitude.'],
    sources: [['Wikipedia: EVOS Esports', 'https://en.wikipedia.org/wiki/EVOS_Esports'], WIKI_MPL]
  },
  GEEK: {
    name: 'Geek Fam ID',
    page: 'teams/ID/Mobile-legends-bang-bang/MPL/geekfam.html',
    short: 'Geek Fam didirikan pada 2016 oleh Joseph Yeoh dan Lim Keat Kuang, bermula dari tim Dota 2. Tim Mobile Legends Indonesia (Geek Fam ID) dibuka pada 2019 lewat MPL ID Season 4. Setelah bertahun-tahun di papan bawah, mereka mencapai final Season 12 dan tampil di M5.',
    facts: [['Berdiri', '2016'], ['Pendiri', 'Joseph Yeoh & Lim Keat Kuang'], ['Tim MLBB Indonesia', 'Sejak 2019 (Season 4)'], ['Prestasi terbaik', 'Runner-up MPL ID Season 12']],
    timeline: [
      ['2016', 'Geek Fam berdiri dan memulai dari tim Dota 2 yang tampil di ESL One Genting dan The International.'],
      ['2019 · S4', 'Membuka tim Mobile Legends Indonesia, Geek Fam ID, lewat liga franchise MPL ID.'],
      ['S4–S10', 'Awal yang sulit: sering finis di dasar klasemen dan belum pernah lolos playoff; hasil mulai membaik di Season 10.'],
      ['2023 · S11', 'Lolos playoff untuk pertama kalinya (musim ini sempat memakai nama Geek Slate).'],
      ['2023 · S12', 'Mencapai grand final (runner-up setelah ONIC) dan meraih tiket M5 World Championship, M-series pertama mereka.']
    ],
    notes: ['Geek Fam juga memiliki divisi putri Geek Girls (Mobile Legends dan PUBG Mobile) serta Geek Academy yang melatih calon pemain profesional.'],
    sources: [['VCGamers: fakta Geek Fam', 'https://www.vcgamers.com/news/en/5-interesting-facts-about-geek-fam'], WIKI_MPL]
  },
  NAVI: {
    name: 'Natus Vincere',
    page: 'teams/ID/Mobile-legends-bang-bang/MPL/navi.html',
    short: 'Natus Vincere (NAVI) adalah organisasi esports asal Ukraina. NAVI pertama masuk Mobile Legends pada 2021 lewat roster Deus Vult, lalu kembali pada 2025 dengan mengambil slot Rebellion Esports di MPL Indonesia Season 15. Debutnya tanpa kemenangan, tetapi mereka mencapai final Season 18 (2026).',
    facts: [['Asal organisasi', 'Ukraina'], ['MLBB pertama', '2021 (roster Deus Vult)'], ['Masuk MPL ID', 'Season 15 (2025)'], ['Prestasi terbaik', 'Runner-up MPL ID Season 18']],
    timeline: [
      ['2021', 'Mengakuisisi roster Deus Vult (Rusia) yang lolos ke M3 World Championship dan finis di peringkat 7–8.'],
      ['Setelah M3', 'Roster dibubarkan dan NAVI tidak aktif di Mobile Legends untuk beberapa waktu.'],
      ['2025 · S15', 'Kembali dengan mengambil slot Rebellion Esports di MPL ID — tim yang finis juru kunci di setiap musim sejak Season 8.'],
      ['2025 · S15', 'Debut yang berat: sepanjang musim reguler belum meraih kemenangan.'],
      ['2026 · S18', 'Melesat ke grand final MPL ID dan menjadi runner-up setelah kalah dari Bigetron by Vitality.']
    ],
    notes: ['NAVI memilih Indonesia dibanding wilayah fokus sebelumnya (CIS) karena kuatnya skena Mobile Legends di sini.'],
    sources: [['esports.gg: NAVI di MPL ID S15', 'https://esports.gg/news/mobile/navi-joins-mpl-id-season-15-acquires-rebellion-esports-slot'], ['GosuGamers: debut NAVI', 'https://gosugamers.net/mobile-legends/news/75227-natus-vincere-mlbb-goes-winless-to-complete-abysmal-debut-in-mpl-indonesia-season-15'], WIKI_MPL]
  },
  ONIC: {
    name: 'ONIC Esports',
    page: 'teams/ID/Mobile-legends-bang-bang/MPL/onic.html',
    short: 'ONIC Esports didirikan pada 26 Juli 2018 di Jakarta oleh Justin Widjaja dan berjulukan “King of Sky”. Sejak debut di MPL ID Season 2, ONIC menjadi tim tersukses liga dengan 8 gelar juara MPL Indonesia.',
    facts: [['Berdiri', '26 Juli 2018, Jakarta'], ['Pendiri', 'Justin Widjaja'], ['Juara MPL ID', '8× (S3, 8, 10, 11, 12, 13, 15, 16)'], ['Identitas', 'Kuning-hitam, maskot landak']],
    timeline: [
      ['2018', 'ONIC berdiri dan divisi MLBB-nya bergabung ke MPL Indonesia pada Season 2.'],
      ['2019 · S3', 'Juara MPL ID pertama; juga juara MSC 2019.'],
      ['2021 · S8', 'Juara MPL ID; menjuarai MPL Invitational 2021.'],
      ['2022 · S10', 'Juara MPL ID; menjuarai MPL Invitational 2022.'],
      ['2023 · S11–S12', 'Juara MPL ID dua musim beruntun dan menjuarai MSC 2023.'],
      ['2023', 'Runner-up M5 World Championship.'],
      ['2024 · S13', 'Juara MPL ID sebagai Fnatic ONIC (kemitraan Mei 2024 – Januari 2025).'],
      ['2025 · S15–S16', 'Kembali memakai nama ONIC dan juara dua musim beruntun.'],
      ['2026 · S17', 'Mencapai final, tetapi menjadi runner-up setelah kalah dari Bigetron by Vitality.']
    ],
    notes: ['Basis penggemar ONIC dikenal sebagai SONIC Republic. Pada Maret 2025, ONIC termasuk tiga organisasi Indonesia yang terpilih dalam Club Partner Program Esports World Cup Foundation.'],
    sources: [['Wikipedia: ONIC Esports', 'https://en.wikipedia.org/wiki/Onic_Esports'], WIKI_MPL]
  },
  RRQ: {
    name: 'RRQ Hoshi',
    page: 'teams/ID/Mobile-legends-bang-bang/MPL/rrq.html',
    short: 'Rex Regum Qeon (RRQ) berdiri pada 22 Oktober 2013 di Jakarta, awalnya sebagai tim DotA, oleh Andrian “AP” Pauline Husen dan Riki Kawano “Qeon” Suliawan. Tim Mobile Legends-nya hadir sejak 2017 dan kini bernama RRQ Hoshi, dengan 4 gelar juara MPL Indonesia (Season 2, 5, 6, dan 9).',
    facts: [['Berdiri', '22 Oktober 2013, Jakarta'], ['Pendiri', 'Andrian “AP” Pauline Husen & Riki “Qeon” Suliawan'], ['Juara MPL ID', '4× (S2, 5, 6, 9)'], ['Runner-up MPL ID', '5× (S4, 8, 10, 14, 15)']],
    timeline: [
      ['2013', 'RRQ berdiri di Jakarta sebagai tim DotA.'],
      ['2017', 'Masuk Mobile Legends dengan RRQ.O2, salah satu tim profesional pertama di Indonesia.'],
      ['2018 · S2', 'Juara MPL ID pertama dengan mengalahkan EVOS Legends di grand final.'],
      ['2019 · S3–S4', 'Tampil sebagai PSG.RRQ, lalu menjadi RRQ Hoshi sejak Season 4 (runner-up).'],
      ['2019', 'Runner-up M1 World Championship, hasil terbaik RRQ di M-series.'],
      ['2020 · S5–S6', 'Juara MPL ID dua musim beruntun.'],
      ['2022 · S9', 'Juara MPL ID keempat; runner-up lagi di Season 10.'],
      ['2024–2025', 'Runner-up di Season 14 (kalah 3–4 dari Team Liquid ID) dan Season 15.'],
      ['2025–2026 · S16–S18', 'Belum lolos playoff pada tiga musim terakhir.']
    ],
    notes: ['RRQ dimiliki Midplaza Holding di bawah grup PT Qeon Interactive. Di luar Mobile Legends, RRQ menjuarai VCT Pacific Stage 1 (Valorant, 2025), gelar VCT pertama bagi Indonesia.'],
    sources: [['Wikipedia: Rex Regum Qeon', 'https://en.wikipedia.org/wiki/Rex_Regum_Qeon'], WIKI_MPL]
  },
  TLID: {
    name: 'Team Liquid ID',
    page: 'teams/ID/Mobile-legends-bang-bang/MPL/tlid.html',
    short: 'Team Liquid ID adalah cabang Indonesia dari organisasi Team Liquid, yang masuk Mobile Legends dengan mengakuisisi AURA Esports. Di Season 14 (2024) mereka menjuarai MPL Indonesia dengan mengalahkan RRQ Hoshi 4–3 di grand final dan lolos ke M6 World Championship.',
    facts: [['Berasal dari', 'AURA Esports (AURA Fire)'], ['Nama sekarang', 'Team Liquid ID'], ['Juara MPL ID', 'Season 14 (2024)'], ['M-series', 'Lolos M6 World Championship']],
    timeline: [
      ['2019 · S3–S12', 'Berkompetisi di MPL ID sebagai AURA Fire.'],
      ['2024', 'Team Liquid mengakuisisi AURA Esports dan ECHO; cabang Indonesia menjadi Liquid AURA lalu Team Liquid ID, dengan lineup lama dipertahankan di MPL ID Season 13 (peringkat 5–6).'],
      ['2024 · S14', 'Awal musim buruk (dua kali kalah 0–2 di pekan pertama), lalu tiga pemain akademi dipromosikan dan tim bangkit: finis seed kedua dengan rekor 12–4.'],
      ['2024 · S14 playoff', 'Menang 3–2 atas Bigetron Alpha, kalah dari RRQ di upper final, menyapu Bigetron Alpha 3–0 di lower final.'],
      ['2024 · S14 final', 'Mengalahkan RRQ Hoshi 4–3 dalam seri tujuh game dan menjadi juara MPL ID.'],
      ['2024', 'Lolos ke M6 World Championship (Swiss Stage).']
    ],
    notes: [],
    sources: [['GosuGamers: profil Team Liquid ID', 'https://gosugamers.net/mobile-legends/features/73757-m6-world-championship-team-profile-team-liquid-id-the-cavalry-of-new-blood'], WIKI_MPL]
  },
  ONPH: {
    name: 'ONIC Esports',
    page: 'teams/PH/Mobile-legends-bang-bang/MPL/onicph.html',
    short: 'ONIC Esports didirikan pada 26 Juli 2018 di Jakarta oleh Justin Widjaja dan berjulukan “King of Sky”. Sejak debut di MPL ID Season 2, ONIC menjadi tim tersukses liga dengan 8 gelar juara MPL Indonesia.',
    facts: [['Berdiri', '26 Juli 2018, Jakarta'], ['Pendiri', 'Justin Widjaja'], ['Juara MPL PH', '1× (S14)'], ['Identitas', 'Kuning-hitam, maskot landak']],
    timeline: [
      ['2018', 'ONIC berdiri dan divisi MLBB-nya bergabung ke MPL Indonesia pada Season 2.'],
      ['2019 · S3', 'Juara MPL ID pertama; juga juara MSC 2019.'],
      ['2021 · S8', 'Juara MPL ID; menjuarai MPL Invitational 2021.'],
      ['2022 · S10', 'Juara MPL ID; menjuarai MPL Invitational 2022.'],
      ['2023 · S11–S12', 'Juara MPL ID dua musim beruntun dan menjuarai MSC 2023.'],
      ['2023', 'Runner-up M5 World Championship.'],
      ['2024 · S13', 'Juara MPL ID sebagai Fnatic ONIC (kemitraan Mei 2024 – Januari 2025).'],
      ['2025 · S15–S16', 'Kembali memakai nama ONIC dan juara dua musim beruntun.'],
      ['2026 · S17', 'Mencapai final, tetapi menjadi runner-up setelah kalah dari Bigetron by Vitality.']
    ],
    notes: ['Basis penggemar ONIC dikenal sebagai SONIC Republic. Pada Maret 2025, ONIC termasuk tiga organisasi Indonesia yang terpilih dalam Club Partner Program Esports World Cup Foundation.'],
    sources: [['Wikipedia: ONIC Esports', 'https://en.wikipedia.org/wiki/Onic_Esports'], WIKI_MPL]
  }
};

const tm = document.getElementById('tm');
if (tm) {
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
    const d = TEAMS[key];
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
    const key = card.querySelector('.team-tag').textContent.trim();
    if (!TEAMS[key]) return;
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
    const tag = card.querySelector('.team-tag');
    if (!tag || !TEAMS[tag.textContent.trim()]) return;
    e.preventDefault();
    openTeam(card, e.detail === 0);
  });

  $('tm-more').addEventListener('click', () => {
    const page = TEAMS[lastKey] && TEAMS[lastKey].page;   // ada halaman khusus tim -> buka halamannya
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
}

/* ===== Proteksi gambar: tidak bisa di-drag, klik kanan "Simpan gambar", atau ditahan lama (mobile) =====
   Memakai event delegation di document, jadi gambar yang dibuat/diganti lewat JS
   (misalnya logo di popup sejarah tim) otomatis ikut terlindungi. */
(() => {
  // area yang berisi gambar (img sering tertutup elemen induk/overlay saat diklik kanan)
  const GUARD = 'img, picture, .team-card, .brand, .tm-left, .tm-detail-head';
  const guarded = e => e.target instanceof Element && e.target.closest(GUARD);

  // 1. Matikan menu klik kanan hanya di area gambar (di area lain tetap normal)
  document.addEventListener('contextmenu', e => { if (guarded(e)) e.preventDefault(); });

  // 2. Matikan drag gambar (ke desktop, tab lain, atau kolom upload)
  document.addEventListener('dragstart', e => {
    if (e.target instanceof Element && e.target.closest('img')) e.preventDefault();
  });

  // 3. Matikan seleksi/blok pada gambar (mencegah copy gambar lewat Ctrl+C setelah select all)
  document.addEventListener('selectstart', e => { if (guarded(e)) e.preventDefault(); });
  document.addEventListener('copy', e => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount && sel.getRangeAt(0).cloneContents().querySelector('img')) e.preventDefault();
  });

  // 4. Set atribut draggable=false pada semua gambar, termasuk yang ditambahkan belakangan
  const lock = img => img.setAttribute('draggable', 'false');
  document.querySelectorAll('img').forEach(lock);
  new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType !== 1) return;
    if (n.tagName === 'IMG') lock(n);
    n.querySelectorAll && n.querySelectorAll('img').forEach(lock);
  }))).observe(document.body, { childList: true, subtree: true });
})();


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