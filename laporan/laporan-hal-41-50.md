# IMPLEMENTASI HALAMAN 41 - 50 (BAB III: ANALISIS & PERANCANGAN SISTEM)

Dokumen ini berisi draf akademik lengkap untuk Halaman 41 hingga 50 yang mencakup awal dari **BAB III**. Setiap halaman dirancang dengan panjang narasi yang sesuai untuk kertas A5 (sekitar 250-300 kata per halaman).

---

### HALAMAN 41: BAB III - ANALISIS & PERANCANGAN SISTEM

## BAB III
## ANALISIS DAN PERANCANGAN SISTEM

### 3.1 Analisis Kebutuhan Sistem

Tahap pertama dalam perancangan perangkat lunak adalah mengidentifikasi kebutuhan sistem secara spesifik. Karena proyek "Live Puzzle" ditujukan sebagai media edukasi mandiri sekaligus purwarupa *Buku Tutorial*, spesifikasi sistem harus menyeimbangkan antara kecanggihan teknologi dan kemudahan penggunaan. Kebutuhan sistem dibagi menjadi dua, yakni fungsional dan non-fungsional.

**3.1.1 Kebutuhan Fungsional**
Kebutuhan fungsional menjabarkan fitur-fitur wajib yang harus mampu dilakukan oleh aplikasi web ini:
1. Sistem harus mampu meminta dan menerima akses *webcam* atau kamera depan secara dinamis melalui antarmuka peramban (HTML5 MediaDevices API).
2. Sistem harus mampu mendeteksi kehadiran telapak tangan pemain secara seketika (*real-time*) di atas kanvas video menggunakan modul kecerdasan buatan MediaPipe.
3. Sistem harus mengalkulasi perubahan jarak dua titik (ibu jari dan telunjuk) untuk mengubah status kursor menjadi mencubit (*pinch/grasp*) atau melepas (*release*).
4. Sistem harus mampu memindahkan koordinat kepingan *puzzle* mengikuti pergerakan koordinat tangan yang sedang mencubit.
5. Sistem harus memvalidasi posisi akhir kepingan *puzzle*; jika sesuai siluet, kepingan akan terkunci (*snap*) dan sistem memberikan efek suara.

---

### HALAMAN 42: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

**3.1.2 Kebutuhan Non-Fungsional**
Kebutuhan non-fungsional berfokus pada atribut kualitas performa dan pengalaman sistem:
1. **Performa (*Frame Rate*)**: Animasi pergerakan *puzzle* dan inferensi MediaPipe harus berjalan mulus minimal pada 30 FPS di peramban standar agar anak tidak mengalami disorientasi visual.
2. **Portabilitas**: Aplikasi dirancang sebagai aplikasi web murni sehingga dapat diakses via peramban di komputer Windows, macOS, maupun tablet berbasis Android/iOS tanpa perlu proses instalasi eksternal.
3. **Keamanan (*Privacy*)**: Pemrosesan gambar *webcam* dilakukan seratus persen di pihak klien (*client-side browser*). Tidak ada data video wajah atau tangan anak yang dikirimkan ke peladen pusat (*server*), menjamin privasi anak sepenuhnya.

### 3.2 *Game Design Document* (GDD)

*Game Design Document* (GDD) disusun sebagai panduan cetak biru proyek. 

**3.2.1 Konsep Inti dan Tema**
Konsep permainan ini adalah memecahkan siluet teka-teki visual (*puzzle*) yang mengambang di atas tangkapan kamera nyata. Tema utama yang diangkat adalah "Pengenalan Kosakata Satwa dan Alfabet". Desain visual memadukan ruang kosong berbentuk hewan (misalnya singa atau sapi) yang harus diisi dengan kepingan huruf yang menyusun nama satwa tersebut.

---

### HALAMAN 43: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

**3.2.2 Mekanika Permainan (*Gameplay Mechanics*)**
Mekanika inti dari "Live Puzzle" berpusat pada eksplorasi spasial dan koordinasi gerak lambaian tangan.
1. **Kondisi Awal**: Pemain melihat wajah dan tubuh mereka di layar. Di atas tampilan kamera, bertebaran beberapa huruf alfabet secara acak dan sebuah kerangka siluet transparan.
2. **Aksi Pemain**: Anak merentangkan tangan ke arah kamera. Sistem merender kursor virtual (seperti titik warna-warni) tepat di atas koordinat ujung telunjuk anak.
3. **Mekanisme *Drag-and-Drop***: Ketika anak mendekatkan ibu jari dan telunjuknya (*pinch*), kursor akan "menangkap" huruf yang berada di titik tersebut. Huruf akan terus menempel di kursor selama cubitan ditahan (proses *drag*).
4. **Validasi**: Jika anak membuka jari (*release*) tepat di atas kotak siluet yang cocok, huruf akan terkunci. Jika salah letak, huruf akan memantul kembali ke posisi acak awal.

**3.2.3 Kondisi Menang (*Win State*) dan Skor**
Tidak ada sistem "nyawa" (*health/lives*) yang dapat habis, guna mencegah stres pada anak prasekolah. Game dimenangkan ketika seluruh huruf terpasang sempurna. Penghargaan (*reward*) diberikan berdasarkan waktu tercepat (dalam hitungan detik). Waktu penyelesaian ini akan disimpan menggunakan *Local Storage* API di peramban untuk membangun jiwa kompetitif yang positif.

---

### HALAMAN 44: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

**3.2.4 Sketsa Alur Layar (*Screen Flow*)**
Perpindahan antarmuka (*user interface*) dirancang selinier mungkin karena target penggunanya adalah balita. Pengelolaan alur layar ini diatur menggunakan deklarasi *state* (misalnya `screenState`) di dalam sistem komponen induk React.js.

1. **Layar Pemuatan (*Loading Screen*)**: Menampilkan animasi logo berputar sementara sistem mengunduh aset JavaScript dan model MediaPipe Tasks-Vision di latar belakang.
2. **Layar Menu Utama (*Main Menu*)**: Menampilkan tombol raksasa "Mainkan" dan "Papan Skor".
3. **Layar Kalibrasi Kamera (*Calibration Screen*)**: Tampilan sekilas yang meminta anak memosisikan wajah dan tangan di tengah bingkai agar algoritma dapat menangkap referensi awal.
4. **Layar Bermain (*Gameplay Screen*)**: Antarmuka bersih tanpa tombol kompleks. Layar sepenuhnya diisi oleh hasil *render* kamera, kepingan alfabet, dan tombol "Kembali" di pojok kiri atas.
5. **Layar Skor (*Victory Screen*)**: Muncul secara instan saat *puzzle* selesai. Menampilkan animasi bintang emas, waktu pencapaian, dan tombol untuk mengulang permainan.

**[Gambar 3.1: Diagram *Flowchart* Perpindahan Antarmuka Layar (Screen Flow)]**

---

### HALAMAN 45: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

### 3.3 Pemodelan Sistem Berbasis UML

*Unified Modelling Language* (UML) digunakan untuk menyederhanakan penjelasan alur sistem ke dalam bahasa pemodelan visual yang terstandar. Pemodelan ini disertakan sebagai materi esensial dalam *Buku Tutorial* agar pembaca teknis dapat memvisualisasikan interaksi komponen web sebelum melihat penulisan kode TypeScript.

**3.3.1 *Use Case Diagram***
*Use Case Diagram* mendeskripsikan tipe fungsionalitas yang disediakan sistem dan siapa saja aktor yang berinteraksi di dalamnya. Dalam proyek "Live Puzzle", aktor utama dibatasi hanya satu, yaitu "Pemain" (anak usia prasekolah beserta orang tua sebagai pengawas pendamping).

**[Gambar 3.2: *Use Case Diagram* Sistem Permainan Live Puzzle]**

Berdasarkan *Use Case* utama, terdapat empat fungsi sentral:
1. Pemain dapat **Memulai Permainan**, yang secara fungsional akan mewajibkan sistem memicu sub-fungsi (*include*) **Mengakses Kamera**.
2. Pemain dapat **Menggerakkan Kepingan Puzzle**, yang di dalamnya secara mandiri akan memicu sistem pelacakan (AI *Hand Landmarker*).
3. Pemain dapat **Menyelesaikan Level**.
4. Pemain dapat **Melihat Papan Skor**.

Tidak ada fitur otentikasi (seperti *Login* dengan kata sandi) karena rancangan ini mengutamakan kecepatan akses dan kepraktisan pembelajaran di kelas PAUD.

---

### HALAMAN 46: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

Penjabaran lebih rinci dari spesifikasi *Use Case* adalah sebagai berikut:

**Skenario *Use Case*: Menggerakkan Kepingan Puzzle**
*   **Aktor**: Pemain
*   **Kondisi Awal**: Layar permainan sudah aktif, izin kamera telah diberikan, dan model MediaPipe telah berhasil diinisialisasi.
*   **Alur Utama (*Normal Flow*)**:
    1. Pemain merentangkan dan memperlihatkan tangan ke arah kamera gawai.
    2. Sistem AI mendeteksi kerangka tangan dan menggambar kursor indikator di ujung telunjuk pemain.
    3. Pemain melakukan gestur cubitan udara (*pinch*) dengan mendekatkan ibu jari dan telunjuk.
    4. Sistem web mengalkulasi titik koordinat dan mengenali objek kepingan *puzzle* mana yang berada tepat di bawah kursor tersebut (mekanisme *raycasting* 2D).
    5. Pemain menggerakkan tangan sementara cubitan tetap ditahan. Sistem memperbarui posisi X dan Y *puzzle* sesuai dengan pergerakan kursor di atas *HTML5 Canvas*.
    6. Pemain melepaskan cubitan. Sistem menjatuhkan kepingan di koordinat terakhir.
*   **Alur Alternatif (*Exception Flow*)**: Jika tangan pemain keluar dari sorotan lensa kamera, kursor akan hilang sementara. Jika kepingan *puzzle* dilepas bukan pada kotak siluet yang tepat, koordinat *puzzle* akan dikembalikan (di-reset) ke pojok layar.

---

### HALAMAN 47: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

**3.3.2 *Activity Diagram***
*Activity Diagram* merepresentasikan alur kerja (*workflow*) logika internal, selangkah demi selangkah. Diagram ini sangat penting bagi pengembang *frontend* karena menggambarkan secara presisi di mana fungsi pemanggilan fungsi peramban (*browser API call*) terjadi, dan bagaimana *React* merespons perubahan tersebut.

Alur aktivitas berjalan berurutan mulai dari inisialisasi aplikasi. Ketika pengguna membuka tautan *web*, React melakukan inisialisasi komponen induk (*App Component*). Secara bersamaan, *useEffect hook* dipanggil untuk meminta izin penggunaan `navigator.mediaDevices.getUserMedia`. 

Jika pengguna menolak akses (*Permission Denied*), *Activity* akan memunculkan pesan galat dan berhenti. Jika diizinkan, *video stream* akan disalurkan ke dalam elemen `<video>` HTML5 yang disembunyikan (*hidden*). Setelah itu, fungsi asinkron mengunduh model MediaPipe WASM. Barulah setelah pengunduhan selesai 100%, status React berubah ke `isLoaded = true` dan mengalihkan layar ke *Main Menu*.

Dalam putaran (*loop*) permainan, diagram ini menggambarkan fungsi rekursif menggunakan `requestAnimationFrame`. Pada setiap *frame* penyegaran peramban, *Activity* akan membaca data video, meneruskannya ke MediaPipe, mengonversi matriks hasil AI, merender *Canvas*, dan memvalidasi letak *puzzle*, berulang-ulang hingga 60 kali per detik.

---

### HALAMAN 48: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

### 3.4 *Storyboard* Visual Antarmuka

*Storyboard* adalah representasi sketsa kasar (kerangka gambar / *wireframe*) yang menceritakan pengalaman interaktif anak prasekolah. Bagian ini menyoroti bagaimana teori antarmuka dikonversi menjadi panel-panel sekuensial yang mudah dipahami, sehingga rancangan ini relevan sebagai acuan dalam *Buku Tutorial*.

**Panel 1: Transisi Masuk**
*   Layar menampilkan hitung mundur (3, 2, 1). 
*   Di pojok kanan atas, terdapat skor waktu berjalan (misalnya 00:05).
*   Di latar belakang, video pemain tertampil cerah.
*   Di tengah atas, ada siluet gambar beruang. Di bagian bawah layar, terdapat potongan huruf "B", "E", "R", "U", "A", "N", "G" yang diacak posisinya.

**Panel 2: Deteksi Awal dan Kursor Maya**
*   Anak mengangkat tangannya ke depan.
*   *Storyboard* menunjukkan sebuah titik merah melingkar yang langsung menempel di jari telunjuk pemain pada layar. Ini berfungsi sebagai panduan fokus anak agar mereka tahu tangan mana yang sedang "dilihat" oleh komputer.

---

### HALAMAN 49: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

**Panel 3: Aksi Menjepit dan Menggeser**
*   Pemain mencubit ibu jari dan telunjuknya tepat di atas huruf "B".
*   Titik merah pada telunjuk tadi berubah warna menjadi hijau terang dan sedikit membesar. Perubahan warna seketika ini adalah penerapan mikro-animasi (*micro-interaction*) yang secara psikologis memberi tahu anak bahwa mereka telah berhasil "memegang" sesuatu.
*   Huruf "B" kini mengikuti tangan pemain saat digeser ke arah siluet beruang.

**Panel 4: Penguncian Posisi (*Snap to Grid*)**
*   Pemain melepas cubitannya tepat di kotak siluet huruf pertama.
*   *Storyboard* menunjukkan huruf "B" yang awalnya miring, berputar dan melekat sempurna ke dalam tempatnya (efek *snap to grid*). 
*   Sebuah animasi pendaran cahaya (kilauan bintang kuning kecil) memancar dari huruf tersebut, didampingi efek suara instan berkat *Web Audio API*. Skenario diulang hingga semua huruf terisi dan memicu layar *Victory*.

Rancangan sekuensial *Storyboard* ini memastikan bahwa logika pengkodean nanti tidak melenceng dari pengalaman pedagogis awal yang diinginkan.

---

### HALAMAN 50: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

### 3.5 Rancangan Kebutuhan Material Aset

Agar antarmuka React.js tidak sekadar berupa kode blok yang kering, dibutuhkan perancangan material aset multimedia. Pengembangan "Live Puzzle" dipecah menjadi dua alur aset yang disiapkan sebelum masuk ke fase implementasi kode:

1. **Aset Vektor dan Tipografi (UI/UX)**
   Peramban web bekerja sangat optimal dalam melakukan perenderan format SVG (*Scalable Vector Graphics*). Semua ikon antarmuka (tombol kembali, ikon suara, panel waktu) dirancang dalam bentuk vektor dua dimensi. Jenis huruf (*font*) difokuskan pada famili *Sans-Serif* (seperti Comic Sans, Poppins, atau Fredoka One) yang melengkung lembut dan berukuran ekstra besar (di atas 24 *pixels*) demi menekan ambang batas kelelahan mata anak (*visual fatigue*).

2. **Aset Kepingan *Puzzle* dan Audio**
   Kepingan *puzzle* huruf menggunakan blok warna solid primer (kuning cerah, merah, biru) dengan tepi bayangan yang tegas (*drop shadow*) agar mencolok dan kontras dari video wajah anak yang berada di latarnya. 
   
   Untuk audio, terdapat aset suara (*sound effect*) berekstensi MP3/OGG berdurasi pendek, yang terbagi menjadi:
   *   Suara "Bloop" (saat tangan mencubit udara).
   *   Suara "Ting!" magis (saat huruf berhasil terpasang di pola siluet).
   *   Musik *Bossa Nova* bertempo pelan sebagai musik latar instrumen untuk menjaga keasyikan bermain.

Perancangan matang pada material aset dan logika di Bab III ini memberikan fondasi yang utuh untuk masuk ke tahap pengkodean arsitektur di dalam Bab IV.

---
