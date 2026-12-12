(() => {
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
})();
