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

/* ===== Klik panji: hanya efek tekan (CSS :active), tidak ada status yang menempel ===== */
document.querySelectorAll('.team-card').forEach(card => {
  card.addEventListener('click', e => {
    e.preventDefault();
    card.blur(); // lepas fokus supaya tampilan kembali normal setelah klik
  });
});

/* ===== Efek 3D logo tim: miring mengikuti kursor saat di-hover ===== */
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.team-card').forEach(card => {
    const logo = card.querySelector('.team-logo');
    if (!logo) return;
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
  });
}

/* ===== Jaga ketajaman: logo tidak diperbesar melebihi resolusi aslinya =====
   Logo beresolusi kecil (mis. EVOS, GEEK) jadi buram kalau di-zoom 1,35x,
   jadi skala hover dibatasi sesuai ukuran asli gambarnya. */
document.querySelectorAll('.team-card').forEach(card => {
  const logo = card.querySelector('.team-logo');
  if (!logo) return;
  const setPop = () => {
    const shown = logo.clientWidth || 84;                 // ukuran tampil (px CSS)
    const dpr = window.devicePixelRatio || 1;
    const maxSharp = logo.naturalWidth / (shown * dpr);   // skala maksimum agar tetap tajam
    const pop = Math.max(1, Math.min(1.35, maxSharp));
    card.style.setProperty('--pop', pop.toFixed(3));
  };
  if (logo.complete && logo.naturalWidth) setPop();
  logo.addEventListener('load', setPop);
});