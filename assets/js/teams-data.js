/* =====================================================================
   DATA TIM MPL INDONESIA  (satu-satunya file yang perlu diedit tiap musim)
   =====================================================================
   Yang dibaca dari sini oleh tiap halaman tim:
     - Roster pemain & staf, beserta catatannya
     - Bagian "Musim terbaru" (peringkat, hasil playoff, dst.)
     - Nilai "Hasil terbaru" di Profil singkat
     - Tanggal "Data per ..." di bagian sumber

   CARA MEMPERBARUI (misalnya masuk MPL ID Season 19):
     1. Ubah roster/hasil tiap tim di bawah ini.
     2. Naikkan "version" (mis. 1 -> 2) dan ganti "updated" ke tanggal hari itu.
        Naiknya "version" membuat browser pengunjung memakai data baru
        (data lama yang tersimpan di cache otomatis diabaikan).

   PEMBARUAN OTOMATIS TANPA MENGEDIT FILE SITUS:
     Isi "remoteUrl" dengan alamat file JSON berbentuk sama dengan MPL_DATA ini
     (misalnya file mentah di GitHub: https://raw.githubusercontent.com/...).
     Tiap halaman dibuka, situs memeriksa alamat itu; kalau "version" di sana
     lebih tinggi, data baru langsung dipakai dan disimpan di browser pengunjung.
     Kalau alamatnya tidak bisa dijangkau (offline, dsb.), data di file ini dipakai.

   DATA MDL (window.MDL_DATA, di bagian bawah file ini) bekerja dengan cara yang sama
   dan punya "version", "updated", "remoteUrl" sendiri. Daftar panji tim di menu MDL
   (halaman Tim) dibuat dari data ini, jadi tim baru / logo baru / urutan baru cukup
   diubah di sini atau di file JSON online-nya.
   ===================================================================== */
window.MPL_DATA = {
  "version": 2,
  "updated": "2026-11-24",
  "remoteUrl": "",
  "teams": {
    "AE": {
      "result": "Peringkat 4 · MPL ID S18",
      "roster": {
        "title": "Roster Season 18",
        "players": [
          [
            "EXP Laner",
            "Nino"
          ],
          [
            "Jungler",
            "Affan"
          ],
          [
            "Jungler",
            "Rey"
          ],
          [
            "Mid Laner",
            "Dalvin"
          ],
          [
            "Mid Laner",
            "Halim"
          ],
          [
            "Gold Laner",
            "Dingarai"
          ],
          [
            "Roamer",
            "Alenxander"
          ],
          [
            "Roamer",
            "Ivann"
          ]
        ],
        "staff": [
          [
            "Head Coach",
            "Xepher"
          ],
          [
            "Asisten Pelatih",
            "Styx"
          ]
        ],
        "note": "Alter Ego memasuki Season 18 dengan susunan pemain yang banyak berubah; menurut Dot Esports hanya Nino yang dipertahankan dari musim sebelumnya."
      },
      "latest": {
        "title": "Musim terbaru · MPL ID Season 18",
        "badge": "PERINGKAT 4",
        "sub": "MPL ID Season 18 · Playoff 4–8 November 2026, Surabaya",
        "bullets": [
          "Musim reguler: finis peringkat 3 dan langsung masuk playoff.",
          "Playoff ronde pertama: menyingkirkan ONIC 3–1 (4 November).",
          "Upper bracket semifinal: kalah 1–3 dari NAVI dan turun ke lower bracket.",
          "Lower bracket semifinal: kalah 2–3 dari Bigetron by Vitality (6 November), langkah berhenti di peringkat 4."
        ]
      }
    },
    "BTR": {
      "result": "Juara · MPL ID S18",
      "roster": {
        "title": "Roster Season 18",
        "players": [
          [
            "EXP Laner",
            "Shogun"
          ],
          [
            "Jungler",
            "Nnael"
          ],
          [
            "Mid Laner",
            "Moreno"
          ],
          [
            "Gold Laner",
            "Emann"
          ],
          [
            "Roamer",
            "Finn"
          ],
          [
            "Cadangan",
            "Miguel"
          ]
        ],
        "staff": [
          [
            "Head Coach",
            "K DOT"
          ],
          [
            "Asisten Pelatih",
            "Rubenhood"
          ],
          [
            "Analis",
            "Her"
          ]
        ],
        "note": "Bigetron mempertahankan skuad juara Season 17 dan hanya menambah Miguel sebagai pemain cadangan. Di game ketujuh grand final S18, Shogun terpilih sebagai player of the game."
      },
      "latest": {
        "title": "Musim terbaru · MPL ID Season 18",
        "badge": "JUARA",
        "sub": "MPL ID Season 18 · Grand final 8 November 2026, Jatim Expo Surabaya",
        "bullets": [
          "Musim reguler: finis peringkat 4.",
          "Playoff ronde pertama: menyingkirkan EVOS lewat comeback dramatis (4 November, hari pertama playoff).",
          "Upper bracket semifinal: kalah 1–3 dari Team Liquid ID dan turun ke lower bracket.",
          "Lower bracket: menyingkirkan Alter Ego 3–2 (6 November), lalu mengalahkan Team Liquid ID 4–3 di final lower bracket.",
          "Grand final: mengalahkan NAVI 4–3 untuk meraih gelar kedua beruntun dan tiket M8 World Championship di Istanbul (Januari 2027)."
        ]
      }
    },
    "DEWA": {
      "result": "Peringkat 7 · MPL ID S18",
      "roster": {
        "title": "Roster Season 18",
        "players": [
          [
            "EXP Laner",
            "Qinn"
          ],
          [
            "Jungler",
            "Kayn"
          ],
          [
            "Mid Laner",
            "Octa"
          ],
          [
            "Gold Laner",
            "Maybeee"
          ],
          [
            "Roamer",
            "Kesu"
          ],
          [
            "Cadangan",
            "RuL Good"
          ],
          [
            "Jungler",
            "Hazle"
          ],
          [
            "Roamer",
            "Shanee"
          ]
        ],
        "staff": [
          [
            "Head Coach",
            "Coach Right"
          ],
          [
            "Analis",
            "Laufeyson"
          ]
        ],
        "note": "Menurut Dot Esports, jungler asal Filipina Kayn naik ke tim utama menggantikan Dolynn. Dewa United juga kehilangan Muezza menjelang musim."
      },
      "latest": {
        "title": "Musim terbaru · MPL ID Season 18",
        "badge": "PERINGKAT 7",
        "sub": "MPL ID Season 18 · Musim reguler",
        "bullets": [
          "Finis peringkat 7 di klasemen reguler dan tidak lolos ke playoff (hanya enam tim teratas yang lolos)."
        ]
      }
    },
    "EVOS": {
      "result": "Peringkat 5–6 · MPL ID S18",
      "roster": {
        "title": "Roster Season 18",
        "players": [
          [
            "Gold Laner",
            "Erlan"
          ],
          [
            "Roamer",
            "Muezza"
          ],
          [
            "EXP Laner",
            "Rendyyy"
          ],
          [
            "Pemain",
            "Vell"
          ],
          [
            "Pemain",
            "Dojo"
          ],
          [
            "Pemain",
            "DrianW"
          ],
          [
            "Jungler",
            "Alberttt"
          ],
          [
            "Pemain",
            "Bravo"
          ],
          [
            "Mid Laner",
            "Ryzaa"
          ],
          [
            "Roamer",
            "EgaTzy"
          ]
        ],
        "staff": [
          [
            "Pelatih",
            "Aldo"
          ],
          [
            "Analis",
            "SamoHt"
          ]
        ],
        "note": "Daftar roster awal Season 18. Susunan pemain dapat berubah selama musim berjalan."
      },
      "latest": {
        "title": "Musim terbaru · MPL ID Season 18",
        "badge": "PERINGKAT 5–6",
        "sub": "MPL ID Season 18 · Playoff 4–8 November 2026, Surabaya",
        "bullets": [
          "Musim reguler: finis peringkat 5 dan lolos ke playoff.",
          "Pekan 6: menghentikan tujuh kemenangan beruntun Team Liquid ID.",
          "Playoff ronde pertama: kalah dari Bigetron by Vitality setelah comeback dramatis lawan (4 November, hari pertama playoff) dan tersingkir."
        ]
      }
    },
    "GEEK": {
      "result": "Peringkat 9 · MPL ID S18",
      "roster": {
        "title": "Roster Season 18",
        "players": [
          [
            "Roamer",
            "AudyTzy"
          ],
          [
            "Jungler",
            "Nazara"
          ],
          [
            "EXP Laner",
            "marceL"
          ],
          [
            "Mid Laner",
            "ABOY"
          ],
          [
            "Gold Laner",
            "KennzyySkie"
          ],
          [
            "EXP Laner",
            "Febriii"
          ],
          [
            "Jungler",
            "Maykidss"
          ],
          [
            "Roamer",
            "Frenzyy"
          ]
        ],
        "staff": [
          [
            "Head Coach",
            "Erpang"
          ],
          [
            "Team Manager",
            "MxMoreee"
          ],
          [
            "Asisten Pelatih",
            "Vivy"
          ]
        ],
        "note": "Geek Fam masuk Season 18 tanpa roamer lamanya, Baloyskie, yang pindah menjadi asisten pelatih ONIC. AudyTzy bergabung sebagai roamer baru dan Erpang kembali sebagai head coach."
      },
      "latest": {
        "title": "Musim terbaru · MPL ID Season 18",
        "badge": "PERINGKAT 9",
        "sub": "MPL ID Season 18 · Musim reguler",
        "bullets": [
          "Finis di dasar klasemen reguler (peringkat 9) dan tidak lolos playoff.",
          "Musim sebelumnya (S17), Geek Fam menumbangkan Team Liquid ID di playoff lalu melaju ke final upper bracket melawan ONIC."
        ]
      }
    },
    "NAVI": {
      "result": "Runner-up · MPL ID S18",
      "roster": {
        "title": "Roster Season 18",
        "players": [
          [
            "EXP Laner",
            "Karss"
          ],
          [
            "EXP Laner",
            "Febbb"
          ],
          [
            "Jungler",
            "Andoryuuu"
          ],
          [
            "Jungler",
            "Joshua"
          ],
          [
            "Mid Laner",
            "Jiizee"
          ],
          [
            "Gold Laner",
            "Zeonn"
          ],
          [
            "Roamer",
            "Aprho"
          ]
        ],
        "staff": [
          [
            "Head Coach",
            "Ynot"
          ],
          [
            "Asisten Pelatih",
            "Jacklee"
          ],
          [
            "Analis",
            "Han"
          ]
        ],
        "note": "Di grand final, Jiizee terpilih sebagai pemain terbaik game keempat."
      },
      "latest": {
        "title": "Musim terbaru · MPL ID Season 18",
        "badge": "RUNNER-UP",
        "sub": "MPL ID Season 18 · Grand final 8 November 2026, Jatim Expo Surabaya",
        "bullets": [
          "Musim reguler: finis peringkat 2 dan langsung ke upper bracket.",
          "Upper bracket semifinal: mengalahkan Alter Ego 3–1 (5 November).",
          "Final upper bracket: membalikkan ketertinggalan 1–2 untuk menang 3–2 atas Team Liquid ID (6 November) dan mengamankan tiket M8 World Championship.",
          "Grand final: kalah 3–4 dari Bigetron by Vitality di game ketujuh, setelah sempat unggul 3–2.",
          "Bersama Bigetron, NAVI mewakili Indonesia di M8 di Istanbul (Januari 2027)."
        ]
      }
    },
    "ONIC": {
      "result": "Peringkat 5–6 · MPL ID S18",
      "roster": {
        "title": "Roster Season 18",
        "players": [
          [
            "Pemain",
            "Lutpiii"
          ],
          [
            "Pemain",
            "Kairi"
          ],
          [
            "Pemain",
            "SANZ"
          ],
          [
            "Pemain",
            "Kelra"
          ],
          [
            "Pemain",
            "Kiboy"
          ],
          [
            "Pemain",
            "SsamueL"
          ],
          [
            "Mid Laner",
            "Killuaa"
          ]
        ],
        "staff": [
          [
            "Head Coach",
            "CW (Calvin Winata)"
          ],
          [
            "Asisten Pelatih",
            "Baloyskie"
          ]
        ],
        "note": "ONIC membawa kembali susunan pemain musim sebelumnya dan hanya menambah pelatih baru. Kairi adalah pemain asal Filipina di skuad yang selebihnya diisi pemain Indonesia."
      },
      "latest": {
        "title": "Musim terbaru · MPL ID Season 18",
        "badge": "PERINGKAT 5–6",
        "sub": "MPL ID Season 18 · Playoff 4–8 November 2026, Surabaya",
        "bullets": [
          "Musim reguler: finis peringkat 6 dan lolos playoff di batas enam besar; kekalahan dari Team Liquid ID di pekan terakhir menutup musim reguler.",
          "Playoff ronde pertama: kalah 1–3 dari Alter Ego (4 November) dan tersingkir.",
          "Musim sebelumnya (S17) ONIC menjadi runner-up dan lolos ke MSC 2026 bersama Bigetron."
        ]
      }
    },
    "RRQ": {
      "result": "Peringkat 8 · MPL ID S18",
      "roster": {
        "title": "Roster Season 18",
        "players": [
          [
            "EXP Laner",
            "Lynch"
          ],
          [
            "Jungler",
            "Demonkite"
          ],
          [
            "Gold Laner",
            "Kuroky"
          ],
          [
            "Gold Laner",
            "Arthur"
          ],
          [
            "Roamer",
            "Idok"
          ],
          [
            "Mid Laner",
            "Clayyy"
          ],
          [
            "Mid Laner",
            "Rinz"
          ],
          [
            "EXP Laner",
            "Joshua"
          ],
          [
            "Jungler",
            "Faviannn"
          ],
          [
            "Mid Laner",
            "Hajirin"
          ],
          [
            "Gold Laner",
            "Habil"
          ],
          [
            "Roamer",
            "Said"
          ],
          [
            "Roamer",
            "Excellent99"
          ]
        ],
        "staff": [
          [
            "Pelatih",
            "Adi"
          ],
          [
            "Asisten Pelatih",
            "Caleb"
          ],
          [
            "Manajer",
            "Maverick"
          ],
          [
            "Asisten Pelatih",
            "Kayleb"
          ]
        ],
        "note": "Daftar roster awal Season 18. Susunan pemain dapat berubah selama musim berjalan."
      },
      "latest": {
        "title": "Musim terbaru · MPL ID Season 18",
        "badge": "PERINGKAT 8",
        "sub": "MPL ID Season 18 · Musim reguler",
        "bullets": [
          "Finis peringkat 8 di klasemen reguler dan gagal lolos playoff untuk ketiga kalinya berturut-turut.",
          "Menjelang musim, RRQ merekrut jungler Demonkite (juara dunia M7) dan memulangkan Clayyy."
        ]
      }
    },
    "TLID": {
      "result": "Peringkat 3 · MPL ID S18",
      "roster": {
        "title": "Roster Season 18",
        "players": [
          [
            "EXP Laner",
            "Aran"
          ],
          [
            "Jungler",
            "Kevin"
          ],
          [
            "Mid Laner",
            "Drichel"
          ],
          [
            "Mid Laner",
            "Anaver"
          ],
          [
            "Gold Laner",
            "Keven"
          ],
          [
            "Roamer",
            "Lyoni"
          ]
        ],
        "staff": [
          [
            "Head Coach",
            "Honjaw"
          ],
          [
            "Staf Pelatih",
            "Facehugger"
          ],
          [
            "Asisten Pelatih",
            "Pahlevi"
          ]
        ],
        "note": "Di lini gold lane, Keven menggantikan Kyou sebagai carry baru untuk Season 18."
      },
      "latest": {
        "title": "Musim terbaru · MPL ID Season 18",
        "badge": "PERINGKAT 3",
        "sub": "MPL ID Season 18 · Playoff 4–8 November 2026, Surabaya",
        "bullets": [
          "Musim reguler: finis peringkat 1 dan menjadi tim pertama yang memastikan tiket playoff (pekan 7).",
          "Upper bracket semifinal: mengalahkan Bigetron by Vitality 3–1.",
          "Final upper bracket: kalah 2–3 dari NAVI setelah sempat unggul 2–1 dan turun ke lower bracket.",
          "Final lower bracket: kalah 3–4 dari Bigetron by Vitality (7 November) dan berhenti di peringkat 3."
        ]
      }
    }
  }
};

/* =====================================================================
   DATA TIM MDL INDONESIA  (menu MDL di halaman Tim)
   =====================================================================
   Tiap tim = satu panji. Urutan di bawah = urutan panji di halaman.
     name      nama tim (wajib)
     href      halaman tim (wajib)
     logo      alamat gambar logo (wajib)
     color     warna banner, mis. "#d43a32" (opsional; kalau kosong pakai warna di CSS)
     ink       warna teks label bila banner terang, mis. "#222" (opsional, bawaan putih)
     whiteLogo true bila logonya putih (dibalik jadi gelap di mode terang)
   Bagian "roster", "latest", "result" boleh ditambahkan per tim dengan bentuk yang
   sama seperti MPL_DATA di atas (dipakai halaman tim bila halamannya memuatnya).

   CARA MEMPERBARUI:
     1. Ubah data di bawah, naikkan "version" dan ganti "updated".
     2. Agar otomatis lewat internet tanpa mengedit situs: isi "remoteUrl" dengan
        alamat file JSON berbentuk sama dengan MDL_DATA ini (mis. file mentah di
        GitHub). Halaman memeriksanya saat dibuka, saat tab kembali aktif, saat
        internet tersambung lagi, dan tiap 10 menit selama halaman terbuka.
        Kalau "version" di sana lebih tinggi, panji langsung diperbarui.
   ===================================================================== */
window.MDL_DATA = {
  "version": 1,
  "updated": "2026-11-23",
  "remoteUrl": "",
  "teams": {
    "AEX":  { "name": "ALTER EGO X",      "href": "teams/ID/Mobile-legends-bang-bang/MDL/alterexmdl.html",      "logo": "assets/img/ID/MDL/Alter_Ego_X.png",                                  "color": "#d43a32" },
    "BTRA": { "name": "Bigetron Academy", "href": "teams/ID/Mobile-legends-bang-bang/MDL/bigetronacademy.html", "logo": "assets/img/ID/MDL/Bigetron_Academy.png",       "color": "#d62828", "whiteLogo": true },
    "CFG":  { "name": "Cosmic Frogs",     "href": "teams/ID/Mobile-legends-bang-bang/MDL/cosmicfrogs.html",     "logo": "assets/img/ID/MDL/Cosmic_Frogs.png",           "color": "#3aa655" },
    "DUH":  { "name": "Dewa United Heka", "href": "teams/ID/Mobile-legends-bang-bang/MDL/dewaunitedheka.html",  "logo": "assets/img/ID/MDL/Dewa_United_Heka.png",        "color": "#c8a24a" },
    "EVS":  { "name": "EVOS Icon",        "href": "teams/ID/Mobile-legends-bang-bang/MDL/evosicon.html",        "logo": "assets/img/ID/MDL/EVOS_Icon.png",               "color": "#2f9be6" },
    "GFJR": { "name": "Geek Fam Jr",      "href": "teams/ID/Mobile-legends-bang-bang/MDL/geekfamjr.html",       "logo": "assets/img/ID/MDL/Geek_Fam_Jr.png",                            "color": "#e31b23" },
    "KAGE": { "name": "Kagendra",         "href": "teams/ID/Mobile-legends-bang-bang/MDL/kagendra.html",        "logo": "assets/img/ID/MDL/Kagendra.webp",                         "color": "#7a3fb8" },
    "NAVJ": { "name": "NAVI Jr",          "href": "teams/ID/Mobile-legends-bang-bang/MDL/navijr.html",          "logo": "assets/img/ID/MDL/navi_jr.png",                               "color": "#ffd400", "ink": "#222" },
    "ONCP": { "name": "ONIC Prime",       "href": "teams/ID/Mobile-legends-bang-bang/MDL/onicprime.html",       "logo": "assets/img/ID/MDL/ONIC_Prime.png",                                  "color": "#ffbf00", "ink": "#222" },
    "ONPW": { "name": "ONIC Pertiwi",     "href": "teams/ID/Mobile-legends-bang-bang/MDL/onicpertiwi.html",     "logo": "assets/img/ID/MDL/ONIC_Pertiwi.png",                          "color": "#ffbf00", "ink": "#222" },
    "RRQS": { "name": "RRQ Sena",         "href": "teams/ID/Mobile-legends-bang-bang/MDL/rrqsena.html",         "logo": "assets/img/ID/MDL/rrq_sena.png",                              "color": "#e8a23a" },
    "SE":   { "name": "Shadow Esports",   "href": "teams/ID/Mobile-legends-bang-bang/MDL/shadowesports.html",   "logo": "assets/img/ID/MDL/Shadow_Esports.png",               "color": "#4a4a5e" },
    "TLAC": { "name": "TL Academy ID",    "href": "teams/ID/Mobile-legends-bang-bang/MDL/tlacademyid.html",     "logo": "assets/img/ID/MDL/TL_Academy_ID.png",                                  "color": "#1d6fb8" },
    "TRIX": { "name": "IXON TRB",         "href": "teams/ID/Mobile-legends-bang-bang/MDL/ixontrb.html",         "logo": "assets/img/ID/MDL/IXON_TRB.png",                     "color": "#e2562b" },
    "VESA": { "name": "Vesakha Esports",  "href": "teams/ID/Mobile-legends-bang-bang/MDL/vesakha.html",         "logo": "assets/img/ID/MDL/Vesakha_Esports.png",                               "color": "#d9a21f" },
    "VL":   { "name": "VL Team",          "href": "teams/ID/Mobile-legends-bang-bang/MDL/vlteam.html",          "logo": "assets/img/ID/MDL/VL_Team.png",                                "color": "#2a9d8f" }
  }
};

/* Data sejarah tim untuk pop-up direktori. */
const WIKI_MPL = ['Wikipedia: MPL Indonesia', 'https://en.wikipedia.org/wiki/MPL_Indonesia'];
const TEAM_POPUP_DATA = {
  'id-alterego': {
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
  'id-bigetronbyvitality': {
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
  'id-dewaunited': {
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
  'id-evos': {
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
  'id-geekfam': {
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
  'id-navi': {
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
  'id-onic': {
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
  'id-rrq': {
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
  'id-tlid': {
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
  'ph-onicph': {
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
