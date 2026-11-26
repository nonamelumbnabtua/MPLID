# Tim - MPL Indonesia

Website sederhana buatan sendiri untuk mengisi waktu luang. Isinya daftar tim **MPL** dan **MDL** Indonesia (Mobile Legends), lengkap dengan halaman profil, roster, dan hasil musim terbaru tiap tim MPL.

Dibuat dengan HTML, CSS, dan JavaScript biasa, tanpa framework dan tanpa build.

## Fitur

- Pilih liga MPL atau MDL
- Halaman detail tiap tim MPL (sejarah, prestasi, roster, musim terbaru)
- Mode terang/gelap
- Efek kartu tim yang miring mengikuti kursor

## Cara menjalankan

Buka `index.html` di browser. Tidak perlu instalasi apa pun.

## Struktur

```
index.html      # Halaman daftar tim
css/Style.css   # Gaya
js/Data.js      # Data roster dan hasil (edit di sini tiap musim)
js/Script.js    # Logika halaman
img/            # Logo
ID/             # Halaman detail tim
```

## Memperbarui data

Edit `js/Data.js`, lalu naikkan angka `version` dan ganti tanggal `updated`.

## Catatan

Proyek penggemar. Logo dan nama tim milik masing-masing pemiliknya.
