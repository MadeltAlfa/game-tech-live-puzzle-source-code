# IMPLEMENTASI HALAMAN 31 - 40 (BAB II: TINJAUAN PUSTAKA & LANDASAN TEORI - LANJUTAN)

Dokumen ini berisi draf akademik lengkap untuk Halaman 31 hingga 40 yang merupakan lanjutan dan penutup dari **BAB II**. Panjang narasi setiap halaman dirancang sesuai kapasitas kertas A5 (sekitar 250-300 kata per halaman).

---

### HALAMAN 31: BAB II - LANDASAN TEORI (Lanjutan)

**2.5.4 Pentingnya *Game Design Document* (GDD)**
Dalam siklus hidup pengembangan perangkat lunak khusus hiburan atau permainan, dokumentasi teknis tradisional seringkali tidak cukup untuk menangkap esensi interaksi dan nilai artistik suatu karya. Oleh karena itu, *Game Design Document* (GDD) menjadi landasan mutlak sebelum penulisan kode dimulai. GDD adalah dokumen hidup yang sangat deskriptif, berfungsi memetakan keseluruhan cetak biru (*blueprint*) permainan.

GDD memuat visi utama permainan, sasaran pengguna, mekanisme aturan (*gameplay mechanics*), perancangan cerita (jika ada), antarmuka, hingga daftar aset karakter dan suara yang diperlukan. Pada proyek perancangan *Live Puzzle*, GDD dirancang dengan struktur yang ramah bagi tenaga pendidik. Tujuannya adalah agar pendidik yang membaca *Buku Tutorial* dari proyek ini dapat memahami alur logika permainan secara konseptual, sebelum mereka terjun ke dalam rumitnya kode TypeScript dan inisialisasi AI. GDD menjembatani komunikasi antara pakar pendidikan anak dan pengembang perangkat lunak.

---

### HALAMAN 32: BAB II - LANDASAN TEORI (Lanjutan)

**2.5.5 Papan Peringkat (*Leaderboard*) dan Web Storage API**
Elemen gamifikasi tidak akan lengkap tanpa adanya penghargaan (*reward*) atas pencapaian pemain. Dalam game "Live Puzzle", waktu tercepat yang dihabiskan seorang anak untuk menyelesaikan teka-teki alfabet akan direkam ke dalam papan peringkat (*Leaderboard*). Tantangan teknis dari game yang berjalan murni di sisi peramban (*client-side*) adalah bagaimana menyimpan data skor ini agar tidak hilang saat halaman *web* ditutup.

Sistem memanfaatkan *Web Storage API*, secara khusus menggunakan *Local Storage*. *Local Storage* menyediakan mekanisme penyimpanan data berformat *key-value pair* yang tersimpan langsung di dalam tembolok peramban perangkat pemain secara persisten (permanen hingga dihapus secara manual). 

Berbeda dengan sistem basis data server (seperti MySQL atau MongoDB) yang memerlukan koneksi internet untuk menyimpan skor, penggunaan *Local Storage* memungkinkan game "Live Puzzle" untuk dimainkan dan mencatat kemajuan anak secara *offline* di kelas-kelas PAUD yang mungkin tidak memiliki jaringan Wi-Fi yang stabil.

---

### HALAMAN 33: BAB II - LANDASAN TEORI (Lanjutan)

### 2.6 Prinsip Antarmuka dan Pengalaman Pengguna (UI/UX) Anak Prasekolah

Merancang antarmuka pengguna (*User Interface* / UI) untuk anak berusia 4-6 tahun membutuhkan pendekatan heuristik yang sama sekali berbeda dibandingkan merancang aplikasi untuk orang dewasa. Pada rentang usia prasekolah, perkembangan kognitif anak belum mampu mencerna teks instruksional yang panjang atau elemen navigasi yang terlalu sempit dan tersembunyi (*hidden menus*).

Menurut teori *User Experience* (UX) untuk anak usia dini, desain antarmuka harus menekankan penceritaan visual (*visual storytelling*). Tombol-tombol navigasi, seperti tombol "Mulai", "Ganti Kamera", atau "Keluar", dirancang dengan ukuran *hitbox* yang sangat besar. Bentuk membulat (*rounded corners*) diaplikasikan untuk memberikan kesan ramah dan tidak kaku.

**[Gambar 2.3: Konsep Antarmuka Pengguna Berbasis Ikon dan Bentuk Geometris Membulat]**

Di samping bentuk, palet warna juga memegang peranan vital. Penggunaan warna-warna primer yang cerah namun tidak menyilaukan (seperti biru muda, jingga, dan hijau pastel) berfungsi memusatkan perhatian anak pada elemen kepingan *puzzle* dan menjauhkan kesan monoton.

---

### HALAMAN 34: BAB II - LANDASAN TEORI (Lanjutan)

### 2.7 Teknologi Pendukung Kinerja Web

**2.7.1 HTML5 *Canvas* API**
Sementara *React.js* bertugas mengelola siklus komponen *website* secara umum, manipulasi grafik dan animasi dua dimensi dengan kinerja tinggi tidak dapat ditangani hanya dengan menggunakan elemen HTML standar (seperti `<div>` atau `<img>`). Untuk menggerakkan potongan *puzzle* di udara yang dikoordinasikan oleh tangan anak melalui *webcam*, HTML5 *Canvas API* digunakan.

*Canvas* adalah sebuah area *bitmap* di dalam peramban web yang memungkinkan pengembang untuk menggambar grafik secara dinamis dan seketika (*on the fly*) menggunakan JavaScript. Dalam "Live Puzzle", *Canvas* beroperasi berlapis (sebagai *overlay*) tepat di atas tangkapan video *webcam* pemain. Setiap kali model MediaPipe menghasilkan data perubahan koordinat pergeseran jari, *Canvas* akan menghapus bidang gambarnya (*clear*) dan menggambar ulang (*redraw*) posisi *puzzle* dalam satuan milidetik (FPS tinggi). Metode ini menghindari perenderan ulang DOM React yang berlebihan dan memastikan kelancaran animasi *drag-and-drop*.

---

### HALAMAN 35: BAB II - LANDASAN TEORI (Lanjutan)

**2.7.2 Pemrograman Asinkron (*Asynchronous JavaScript*)**
Proses memuat model kecerdasan buatan, meminta izin penggunaan *webcam* dari pengguna, dan menjalankan inisialisasi *Computer Vision* adalah proses berat yang dapat membuat layar peramban "membeku" jika dieksekusi secara berurutan (*synchronous*).

Oleh karenanya, landasan teori asinkronus menggunakan *Promises* dan sintaks `async/await` merupakan pondasi yang tidak dapat dipisahkan dalam perakitan proyek ini. Saat game pertama kali dibuka, komponen React akan langsung menampilkan layar tunggu animasi ringan (*loading screen*). Di latar belakang, fungsi asinkron secara paralel memanggil modul MediaPipe Tasks-Vision.

Pendekatan *non-blocking* ini mencegah terjadinya interupsi pengalaman pengguna. Begitu *WebAssembly* milik MediaPipe mengembalikan sinyal penyelesaian (*resolve*), status React akan berubah secara otomatis, dan pemain langsung diarahkan ke arena bermain *puzzle* tanpa harus menghadapi layar yang macet (*frozen*). 

---

### HALAMAN 36: BAB II - LANDASAN TEORI (Lanjutan)

**2.7.3 *State Management* dan Siklus Hidup dengan *React Hooks***
Implementasi modern pada React berfokus secara eksklusif pada pendekatan komponen fungsional (*Functional Components*) yang digerakkan oleh peranti *Hooks*. 

Dalam ruang lingkup "Live Puzzle", dua *hook* paling kritikal adalah `useState` dan `useEffect`. 
*   `useState` bertugas memori untuk menyimpan letak posisi tiap potongan kepingan alfabet secara *real-time*. Jika kepingan X bergeser, *state* ini berubah dan antarmuka memperbarui visualnya secara instan.
*   `useEffect` bertugas sebagai pengatur peristiwa siklus hidup komponen (*lifecycle*). Fitur ini digunakan untuk memerintahkan *webcam* agar langsung hidup saat menu *puzzle* diakses, dan wajib segera mematikan akses kamera sistem ketika pengguna menekan tombol kembali ke menu utama. Pengelolaan yang tepat mencegah insiden kebocoran memori (*memory leak*) atau aplikasi peramban yang mendadak tertutup (crash) akibat alokasi sumber daya kamera gawai yang tidak dibebaskan.

---

### HALAMAN 37: BAB II - LANDASAN TEORI (Lanjutan)

**2.7.4 Manajemen Audio pada Web (*Web Audio API*)**
Pengalaman bermain game tidak hanya mengandalkan rangsangan mata, namun juga stimulasi auditori. Khusus untuk media belajar, bunyi adalah instrumen penguat asosiasi dan pemusatan perhatian anak. Ketika potongan *puzzle* alfabet berhasil digeser dan dicocokkan ke letak siluet yang benar, anak memerlukan *feedback* instan berupa bunyi positif (seperti dentingan magis atau efek tepuk tangan).

Alih-alih menggunakan pemutar audio statis bawaan HTML5, proyek memanfaatkan *Web Audio API* untuk memastikan efek suara berdurasi sangat singkat dimainkan seketika tanpa penundaan (latensi nol). Sistem pemutaran suara di-pra-muat (*preloaded*) pada antrean tembolok peramban sehingga ketika MediaPipe mengonfirmasi logika tumpang tindih (*overlap*) koordinat penyelesaian *puzzle*, *Web Audio API* akan segera memicu *buffer* suara di telinga anak-anak dalam waktu hitungan milidetik.

---

### HALAMAN 38: BAB II - LANDASAN TEORI (Lanjutan)

### 2.8 Metodologi dan Pendekatan Pemodelan Sistem

**2.8.1 *Agile Development***
Mengingat ini adalah perancangan perangkat lunak yang diperuntukkan bagi demografi anak prasekolah yang responsnya sulit diprediksi, metode perancangan tradisional (seperti *Waterfall*) dirasa kaku dan kurang adaptif. Proyek ini mengadopsi pendekatan *Agile*.

*Agile* menekankan iterasi yang cepat (fase *sprint*). Pengembang dapat menguji prototipe awal logika lambaian tangan (*Hand Landmarker*) secara langsung pada pengguna (anak prasekolah). Jika hasil pengujian awal mendapati bahwa kriteria jarak cubitan jari (*Euclidean threshold*) terlalu rapat untuk ukuran jari balita yang mungil, parameter logika matematis dapat segera disesuaikan dan di-peluncuran-ulang (deploy) ke web di iterasi hari berikutnya, tanpa perlu menunggu keseluruhan game selesai dibuat. Siklus adaptif ini menghemat banyak waktu pengembangan.

---

### HALAMAN 39: BAB II - LANDASAN TEORI (Lanjutan)

**2.8.2 *Unified Modelling Language* (UML)**
Sebagai kelengkapan landasan rekayasa perangkat lunak, sistem interaksi permainan ini dimodelkan terlebih dahulu secara konseptual menggunakan kerangka standar *Unified Modelling Language* (UML). UML berfungsi menjabarkan aliran logika dan relasi entitas dalam format visual diagram yang terstruktur, yang sangat esensial sebagai lampiran buku panduan.

Model UML utama yang digunakan dalam proyek ini meliputi:
1.  **Use Case Diagram**: Mendeskripsikan aktor (pemain anak) dan batasan interaksi fungsionalitas yang dapat mereka lakukan terhadap sistem (contoh: Memilih Puzzle, Memberikan Akses Kamera, Menggerakkan Kepingan).
2.  **Activity Diagram**: Memetakan runutan alur aliran kerja logika (flow of events). Diagram ini krusial untuk memvisualisasikan bagaimana aliran data berantai dari titik saat kamera mengambil *frame* gambar, diolah oleh MediaPipe, dikalkulasi oleh TypeScript, hingga di-render kembali menjadi *feedback* pergerakan gambar pada *Canvas* layar peramban.

---

### HALAMAN 40: BAB II - LANDASAN TEORI (Lanjutan)

### 2.9 Kesimpulan Bab II
Tinjauan literatur dan kajian landasan teori pada bab ini menegaskan bahwa fondasi pembangunan game "Live Puzzle" dibangun di atas teknologi yang berkesinambungan. Interaksi fisik nirkontak yang merangsang saraf motorik dan kognitif anak balita kini dapat disimulasikan menggunakan model *Computer Vision* yang sangat ringan milik Google MediaPipe Tasks-Vision.

Arsitektur aplikasi di dalam proyek ini didorong secara utuh oleh perpustakaan komponen React.js yang menjamin render halaman yang efisien melalui konsep *Virtual DOM* dan *Single Page Application*. Sementara itu, bahasa pemrograman inti dikendalikan secara tangguh oleh TypeScript yang memberikan *Type Safety* sempurna demi menghindari galat aliran data array multivariabel. Kombinasi metodologi *Agile*, pemodelan UML, dan teori prinsip UX ramah anak membekali fondasi proyek ini untuk masuk ke babak perancangan operasional dan analisis teknis pada bab selanjutnya.

---
