<div align="center">

<!-- Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0d1117,100:2563eb&height=200&section=header&text=MLBB%20Esports%20Directory&fontSize=38&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Personal%20Project%20%7C%20Esports%20%7C%20Web%20Development&descAlignY=58&descSize=15" width="100%"/>

<!-- Logo -->
<img src="assets/img/ID/MPL/Logo_Liga_MPL_Indonesia_1.png" width="120" alt="MPL Indonesia"/>

# MLBB Esports Directory

**Direktori tim, profil, dan sejarah esports Mobile Legends: Bang Bang.**

Proyek pribadi untuk eksplorasi pengembangan website
dan dunia esports Mobile Legends.

<!-- Technology Badges -->
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

<!-- Project Status -->
![Repository](https://img.shields.io/badge/Repository-Private-555555?style=flat-square&logo=github)
![Status](https://img.shields.io/badge/Status-Dalam%20Pengembangan-2ea44f?style=flat-square)
![Project](https://img.shields.io/badge/Project-Personal-8b5cf6?style=flat-square)

<!-- Project Statistics -->
![Region](https://img.shields.io/badge/Region-3-2563eb?style=flat-square)
![Liga](https://img.shields.io/badge/Liga-4-f59e0b?style=flat-square)
![Tim](https://img.shields.io/badge/Tim-41-dc2626?style=flat-square)

---

[Deskripsi](#deskripsi) •
[Fitur](#fitur) •
[Liga dan Region](#liga-dan-region) •
[Struktur Direktori](#struktur-direktori) •
[Cara Menjalankan](#cara-menjalankan) •
[Roadmap](#rencana-pengembangan)

---

</div>

## Deskripsi

Website direktori tim esports Mobile Legends: Bang Bang (MLBB)
yang dikembangkan sebagai proyek pribadi untuk mengisi waktu
luang sekaligus mengembangkan kemampuan pemrograman web.

Website ini menampilkan berbagai tim esports dari beberapa liga
dan negara, beserta logo, identitas, profil, dan sejarah tim.

Proyek ini masih dalam tahap pengembangan dan akan diperbarui
secara bertahap.

## Fitur

- Daftar tim esports berdasarkan negara dan liga.
- Pemilihan region Indonesia, Filipina, dan Malaysia.
- Pemilihan liga MPL dan MDL.
- Tampilan logo dan identitas masing-masing tim.
- Pop-up informasi dan sejarah tim.
- Halaman detail masing-masing tim.
- Light mode dan dark mode.
- Deteksi tema berdasarkan pengaturan perangkat.
- Penyimpanan preferensi tema menggunakan Local Storage.
- Lazy loading pada gambar.

## Liga dan Region

| Negara | Liga | Jumlah Tim |
|--------|------|------------|
| Indonesia | MPL Indonesia | 9 |
| Indonesia | MDL Indonesia | 16 |
| Filipina | MPL Philippines | 8 |
| Malaysia | MPL Malaysia | 8 |
| **Total** | **4 Liga** | **41 Tim** |

Jumlah dan daftar tim dapat berubah mengikuti perkembangan
liga dan pembaruan website.

## Teknologi

Proyek ini dikembangkan menggunakan:

- HTML5
- CSS3
- Vanilla JavaScript
- Local Storage
- Remix Icon

## Struktur Direktori

```text
.
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── img/
│   │   ├── ID/
│   │   │   ├── MDL/
│   │   │   └── MPL/
│   │   ├── MY/
│   │   │   └── MPL/
│   │   └── PH/
│   │       └── MPL/
│   └── js/
│       ├── site-ui.js
│       ├── team-directory.js
│       ├── team-popup.js
│       ├── team-profile.js
│       ├── teams-data.js
│       └── theme.js
├── teams/
│   ├── ID/
│   │   ├── Mobile-legends-bang-bang/
│   │   │   └── MPL/
│   │   └── Pubg-mobile/
│   └── PH/
│       └── Mobile-legends-bang-bang/
│           └── MPL/
├── index.html
└── README.md
```

## Keterangan Direktori

| Direktori / File | Keterangan |
|------------------|------------|
| `assets/css/` | Menyimpan file CSS untuk mengatur tampilan website. |
| `teams/` | Menyimpan halaman profil tim berdasarkan negara, game, dan liga. |
| `assets/img/` | Menyimpan logo tim, logo liga, dan aset gambar. |
| `assets/js/` | Menyimpan data dan logika JavaScript. |
| `style.css` | Mengatur desain dan tampilan utama website. |
| `teams-data.js` | Menyimpan data tim dan sejarah untuk pop-up. |
| `team-directory.js` | Mengatur panji, region, dan liga. |
| `team-popup.js` | Mengatur pop-up sejarah tim. |
| `team-profile.js` | Memuat data roster dan musim di halaman profil. |
| `theme.js` | Mengatur dan menyimpan pilihan tema. |
| `site-ui.js` | Mengatur navigasi dan interaksi global. |
| `index.html` | Halaman utama website. |
| `README.md` | Dokumentasi utama proyek. |

## Cara Menjalankan

### Melalui Browser

1. Buka folder proyek.
2. Cari file `index.html`.
3. Buka file tersebut menggunakan browser.

### Melalui Visual Studio Code

1. Buka folder proyek menggunakan Visual Studio Code.
2. Instal ekstensi Live Server.
3. Klik kanan pada file `index.html`.
4. Pilih Open with Live Server.

Website utama tidak memerlukan instalasi framework, database,
atau konfigurasi backend.

## Rencana Pengembangan

### Fitur Utama

- [x] Halaman utama direktori tim.
- [x] Pemilihan region.
- [x] Pemilihan liga MPL dan MDL.
- [x] Daftar tim MPL Indonesia.
- [x] Daftar tim MDL Indonesia.
- [x] Daftar tim MPL Filipina.
- [x] Daftar tim MPL Malaysia.
- [x] Antarmuka light mode dan dark mode.
- [x] Antarmuka pop-up sejarah tim.
- [ ] Penyempurnaan halaman profil setiap tim.
- [ ] Halaman Home.
- [ ] Halaman Schedule.
- [ ] Fitur pencarian tim.
- [ ] Halaman MPL Journey.

### Pengembangan Lanjutan

- [ ] Penambahan region dan liga lainnya.
- [ ] Penambahan profil pemain.
- [ ] Penambahan roster setiap tim.
- [ ] Riwayat perpindahan pemain.
- [ ] Riwayat prestasi setiap tim.
- [ ] Jadwal pertandingan.
- [ ] Hasil pertandingan.
- [ ] Klasemen liga.
- [ ] Integrasi API.
- [ ] Optimalisasi tampilan perangkat mobile.
- [ ] Penyempurnaan desain dan animasi website.

## Status Proyek

- Jenis proyek: Proyek pribadi.
- Status repository: Private.
- Status pengembangan: Dalam pengembangan.
- Tujuan: Eksperimen, pembelajaran, dan hobi.

Tidak terdapat target waktu tertentu untuk menyelesaikan
proyek ini.

## Catatan

Website ini merupakan proyek pribadi dan bukan website resmi
Mobile Legends: Bang Bang, MPL, MDL, maupun MOONTON Games.

Seluruh logo, merek, dan aset esports merupakan milik
masing-masing pemegang hak cipta.

---

Personal Project — MLBB Esports Directory
