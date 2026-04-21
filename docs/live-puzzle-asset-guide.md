# Live Puzzle Asset Guide

Panduan singkat aset visual untuk mode ejaan:

- Gunakan 1 objek utama per gambar.
- Pilih background polos atau sangat lembut.
- Warna cerah, kontras tinggi, bentuk mudah dikenali.
- Hindari ilustrasi terlalu detail atau banyak objek kecil.
- Pakai style yang konsisten antar kategori.

Struktur folder:

- `public/category-icons/`
- `public/word-images/<category>/`

Contoh:

- `public/category-icons/fruits.svg`
- `public/word-images/fruits/apel.svg`
- `public/word-images/fruits/mangga.svg`
- `public/word-images/fruits/pisang.svg`

Urutan migrasi aman:

1. Pasang `iconSrc` untuk kategori.
2. Pasang `imageSrc` untuk beberapa kata contoh.
3. Tetap simpan fallback text/emoji sampai semua aset siap.
4. Setelah render gambar di canvas stabil, baru hapus fallback emoji bertahap.
