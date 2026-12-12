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