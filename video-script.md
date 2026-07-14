# Script Video Tutorial: Membuat Game Live Puzzle dengan React & Vite (7 Menit)

**Target Durasi:** 7 Menit
**Bahasa:** Indonesia
**Tone:** Kasual, Edukatif, dan To-the-point

---

## 1. Intro & Showcase (0:00 - 1:00)
**Visual:** 
- Tampilkan cuplikan gameplay "Live Puzzle" di layar (pemain sedang menyusun puzzle dengan interaksi kamera).
- Teks judul: "Membuat Game Live Puzzle dengan React & Vite!"
- Tampilkan juga sekilas aplikasinya berjalan di HP (Android).

**Audio (Voice Over/Host):**
"Pernah nggak kepikiran bikin game puzzle interaktif yang bisa ngambil gambar langsung dari kamera kalian secara live? Di video kali ini, kita bakal bedah tuntas cara bikin game 'Live Puzzle' menggunakan React, Vite, dan sedikit bantuan AI dari MediaPipe. Game ini punya fitur leaderboard, akses kamera, dan di akhir video kita bakal nge-build gamenya jadi aplikasi Android APK! Yuk, langsung kita mulai bedah kode-nya!"

---

## 2. Setup Project & Instalasi (1:00 - 2:00)
**Visual:** 
- Screen record terminal menjalankan `npm install`.
- Buka file `package.json`, highlight bagian `dependencies` dan Capacitor CLI.

**Audio (Host):**
"Pertama-tama, pastikan kalian sudah clone repository-nya. Ketik `npm install` di terminal untuk menginstal semua library. 
Di project ini, kita tidak hanya menggunakan React, tapi juga Express untuk local server, TailwindCSS untuk styling, MediaPipe Vision, dan Capacitor untuk build ke mobile. Kalau sudah terinstal, langsung saja jalankan perintah `npm run dev` untuk ngetes web-nya."

---

## 3. Setup Backend & Server (2:00 - 3:00)
**Visual:** 
- Buka file `server.ts`.
- Highlight fungsi `getLeaderboard`, `saveLeaderboard`, dan setup *Vite middleware*.

**Audio (Host):**
"Kita lompat sebentar ke file `server.ts`. File ini berfungsi sebagai backend simpel menggunakan Express untuk menyimpan Leaderboard (nama, waktu, dan skor) secara lokal.
Kerennya, di file ini kita mensetting agar server Express ini digabung dengan Vite Middleware. Artinya, frontend React dan backend Express bisa berjalan bersamaan hanya dengan satu command!"

---

## 4. UI Utama & Entry Point (3:00 - 4:00)
**Visual:** 
- Buka file `src/features/live-puzzle/LivePuzzleApp.tsx`.
- Tampilkan UI Main Menu yang sudah dirender di browser.

**Audio (Host):**
"Masuk ke bagian Frontend, titik utama aplikasi kita ada di `LivePuzzleApp.tsx`. 
File ini adalah 'pembungkus' utama untuk game kita, mengatur perpindahan halaman antara menu utama, leaderboard, atau game. Berkat penggunaan TailwindCSS, kalian bisa lihat kita cukup menuliskan utility classes, sehingga UI terlihat modern tanpa file CSS terpisah."

---

## 5. Core Game Logic (Bagian Paling Penting) (4:00 - 5:30)
**Visual:** 
- Buka file `src/features/live-puzzle/LivePuzzleGame.tsx`.
- Highlight penggunaan `useRef` (untuk video dan canvas) dan state.
- Buka file `canvas.ts` untuk menunjukkan pemrosesan gambar.

**Audio (Host):**
"Nah, ini dia jantung dari game kita: file `LivePuzzleGame.tsx`. Di sinilah semua logika *live puzzle* dieksekusi.
Kita menggunakan hook `useRef` untuk menangkap elemen video dari webcam dan menggambar puzzle-nya di tag `<canvas>`. 
Logika utamanya: kita mengambil stream video dari kamera, memotongnya menjadi beberapa grid, mengacak posisinya, dan pemain harus menyusunnya kembali. 
Agar rapi, fungsi teknis untuk memotong dan menggambar di canvas dipisahkan ke dalam file helper `canvas.ts`."

---

## 6. Konfigurasi & Utilitas (5:30 - 6:00)
**Visual:** 
- Buka file `wordDatabase.ts` dan `config.ts`.
- Tunjukkan struktur JSON.

**Audio (Host):**
"Untuk menambah variasi game, kita menyediakan file `wordDatabase.ts`. File ini bertindak sebagai database lokal yang menyimpan daftar level atau kata yang digunakan di mode permainan. Struktur terpisah ini membuatnya sangat mudah di-scale kalau kalian ingin menambahkan stage atau level baru."

---

## 7. Build Project ke APK Android (6:00 - 7:00)
**Visual:** 
- Buka file `package.json` dan sorot script `"apk:debug"`.
- Buka terminal, ketik perintah `npm run apk:debug`.
- Tunjukkan proses build, Capacitor melakukan sync ke Android, dan proses Gradle berjalan. Lalu tunjukkan letak file `.apk` (biasanya di folder `android/app/build/outputs/apk/debug/`).

**Audio (Host):**
"Web-nya sudah jadi, sekarang gimana cara ubah game ini jadi aplikasi Android alias APK? Gampang banget! Karena project ini sudah disetting menggunakan Capacitor, kalian cukup buka terminal, dan jalankan perintah `npm run apk:debug`.
Script ini akan otomatis melakukan build frontend Vite kita, sinkronisasi ke folder Android via Capacitor, dan menggunakan Gradle untuk mem-build APK-nya. Tunggu beberapa saat, dan boom! File APK-nya sudah jadi dan siap diinstal di HP kalian atau dibagikan ke teman-teman."
