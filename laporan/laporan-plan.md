# Rencana Penulisan Laporan Proyek Akhir (100 Lembar - Kertas A5)

Dokumen ini berisi rencana kerja (roadmap) detail dan outline bab demi bab untuk penulisan laporan proyek akhir/skripsi sebanyak **100 lembar (halaman) menggunakan kertas ukuran A5**. Laporan ini disusun berdasarkan pengembangan aplikasi **Live Puzzle**, sebuah game edukasi interaktif berbasis web dengan teknologi *Computer Vision* menggunakan **MediaPipe** (Hand & Face Landmarking), **React.js**, dan **TypeScript**.

---

## 📋 Spesifikasi Teknis Dokumen (Format A5)
* **Ukuran Kertas**: A5 (148 mm x 210 mm)
* **Margin**: Atas 2 cm, Bawah 2 cm, Kiri 2.5 cm, Kanan 2 cm
* **Font**: Times New Roman 11 pt ATAU Georgia 10 pt 
* **Batas Visual/Gambar**: **Maksimal 2 gambar per 1 lembar halaman** (Sesuai instruksi dosen).
* **Aturan AI**: Boleh pakai AI.
* **Luaran Tambahan**: Seluruh materi yang dibuat dalam laporan ini (GDD, Storyboard, Asset Character/Sound, dll) disusun terstruktur sehingga dapat langsung dimasukkan di **Buku Tutorial**.

---

## 🗺️ Peta Pembagian 100 Lembar (5 Blok x 20 Lembar)

```mermaid
graph TD
    A[Total Laporan: 100 Lembar A5] --> B[Blok 1: Lembar 1-20<br>Pendahuluan]
    A --> C[Blok 2: Lembar 21-40<br>Tinjauan Pustaka]
    A --> D[Blok 3: Lembar 41-60<br>Analisis & Desain]
    A --> E[Blok 4: Lembar 61-80<br>Implementasi]
    A --> F[Blok 5: Lembar 81-100<br>Pengujian & Penutup]
```

### 🛡️ BLOK 1: Lembar 1 - 20 (Halaman Awal & Bab I: Pendahuluan)
*   **Lembar 1 - 10: Halaman Formal** (Cover, Profil, Abstrak, Daftar Isi). Terdapat panduan Buku Tutorial di halaman 3.
*   **Lembar 11 - 20: BAB I - Pendahuluan** (Latar Belakang, Rumusan Masalah MediaPipe, Tujuan pembuatan game & buku tutorial, Manfaat).

### 📚 BLOK 2: Lembar 21 - 40 (Bab II: Tinjauan Pustaka & Landasan Teori)
*   **Penelitian Terkait**: Mengulas literatur mengenai game puzzle interaktif dan edukasi tanpa harus menyebutkan satu paper sebagai "rujukan utama" secara berlebihan di teks, cukup masukkan ke daftar pustaka.
*   **Landasan Teori**: Game Edukasi, Kecerdasan Visual-Spasial.
*   **Teknologi Web & AI**: React.js, TypeScript, MediaPipe Hand Landmarker, SPA (Single Page Application).

### 📐 BLOK 3: Lembar 41 - 60 (Bab III: Analisis & Perancangan Sistem)
*   **Game Design Document (GDD) & Storyboard**.
*   **Material Aset**: Karakter, Sound Effect.
*   **UML & Flowchart**: Alur lambaian tangan untuk *drag-and-drop*.

### 💻 BLOK 4: Lembar 61 - 80 (Bab IV: Implementasi Sistem)
*   **Antarmuka Web**: Implementasi komponen React.
*   **Integrasi MediaPipe**: *Snippet* kode TypeScript untuk inisialisasi kamera dan pembacaan koordinat *landmark* jari.

### 🧪 BLOK 5: Lembar 81 - 100 (Bab V: Pengujian, Bab VI: Penutup, Lampiran)
*   **Pengujian**: Black-box testing fitur kamera, FPS rendering di browser.
*   **Penutup & Lampiran**: Kesimpulan, Daftar Pustaka, Lampiran untuk Buku Tutorial.
