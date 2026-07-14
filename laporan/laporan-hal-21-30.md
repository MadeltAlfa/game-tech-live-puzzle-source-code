# IMPLEMENTASI HALAMAN 21 - 30 (BAB II: TINJAUAN PUSTAKA & LANDASAN TEORI)

Dokumen ini berisi draf akademik lengkap untuk Halaman 21 hingga 30 yang mencakup keseluruhan isi **BAB I**. Setiap halaman telah diestimasi memiliki panjang narasi yang sesuai untuk kertas A5 (sekitar 250-300 kata per halaman).

---

### HALAMAN 21: BAB II - TINJAUAN PUSTAKA & LANDASAN TEORI

## BAB II
## TINJAUAN PUSTAKA DAN LANDASAN TEORI

### 2.1 Penelitian Terkait

Perkembangan teknologi interaktif telah mendorong banyaknya inovasi dalam pengembangan media pembelajaran. Dalam penelitian ini, analisis komparatif dilakukan terhadap beberapa penelitian terdahulu yang relevan untuk menemukan letak kebaruan (*novelty*) dari proyek Game Edukasi "Live Puzzle" ini. 

Penelitian oleh Uluwiyah dkk. (2025) mengimplementasikan puzzle berbasis visual digital pada pembelajaran tematik untuk pendidikan lingkungan. Hasil penelitian tersebut menunjukkan bahwa penggunaan media interaktif efektif dalam mengembangkan kecerdasan naturalistik dan nilai sosial pada anak usia dini. Namun, interaksi pada penelitian tersebut masih sangat bergantung pada manipulasi layar sentuh (*touch screen*) konvensional atau penggunaan *mouse*. Hal ini membuat stimulasi motorik kasar kurang terbangun secara maksimal.

Penelitian lain oleh Pelealu dkk. (2019) mengembangkan game edukasi mobile untuk membantu pembelajaran anak dalam membaca, menulis, dan berhitung. Penggunaan aplikasi tersebut terbukti mampu menarik minat anak secara signifikan. Meski demikian, karena berbasis aplikasi seluler *native*, pengguna diwajibkan untuk mengunduh dan menginstal aplikasi yang cukup membebani kapasitas memori perangkat, serta menghambat aksesibilitas di lingkungan sekolah dengan perangkat yang terbatas.

---

### HALAMAN 22: BAB II - TINJAUAN PUSTAKA (Lanjutan)

Terkait pengembangan motorik, penelitian oleh Faruk dkk. (2025) mengenai pembelajaran interaktif memfokuskan tujuannya pada pengembangan keterampilan motorik kasar anak usia dini. Penelitian ini menegaskan pentingnya rangsangan gerak fisik dalam proses belajar kognitif. Berangkat dari analisis tersebut, proyek "Live Puzzle" mengisi celah dengan menggabungkan konsep *puzzle* virtual interaktif dengan kontrol lambaian tangan nirkontak (*contactless hand gesture*). 

Berbeda dengan penelitian-penelitian sebelumnya, "Live Puzzle" tidak mensyaratkan perangkat keras sensor tambahan yang mahal ataupun instalasi perangkat lunak (karena berjalan murni di peramban *web*).

Berikut adalah tabel matriks komparasi penelitian terkait untuk merangkum perbedaan antar teknologi:

**[Tabel 2.1: Matriks Komparasi Teknologi Game Edukasi]**
| Fitur / Parameter | Penelitian Terdahulu | Proyek "Live Puzzle" |
| :--- | :--- | :--- |
| **Metode Interaksi** | Sentuhan Layar (*Tap/Swipe*) | Lambaian & Cubitan Udara (*Contactless*) |
| **Platform** | Aplikasi *Native* (Instalasi) | Aplikasi Web (Browser/PWA) |
| **Teknologi Pendeteksi** | Sensor Fisik / Layar | Kecerdasan Buatan (*MediaPipe*) |
| **Aksesibilitas** | Terbatas pada OS tertentu | Lintas Platform (*Cross-Platform*) |

---

### HALAMAN 23: BAB II - LANDASAN TEORI (Lanjutan)

### 2.2 Landasan Teori

**2.2.1 Konsep Game Edukasi**
Game edukasi merupakan genre perangkat lunak multimedia yang dirancang sedemikian rupa untuk menciptakan lingkungan simulasi interaktif dengan tujuan utama merangsang proses belajar penggunanya (Nur Aminudin & Mutmainah, 2024). Berbeda dengan aplikasi hiburan murni, game edukasi memiliki sasaran *learning outcomes* (hasil pembelajaran) yang spesifik. Dalam konteks anak usia dini, game edukasi bertindak sebagai alat peraga virtual yang mampu menarik minat, meningkatkan durasi konsentrasi (*attention span*), serta menurunkan tingkat stres anak saat mempelajari hal baru.

**2.2.2 Permainan Puzzle dan Kecerdasan Kognitif**
Dalam ruang lingkup pendidikan anak prasekolah, permainan *puzzle* merupakan salah satu instrumen paling krusial untuk mengasah kemampuan kognitif. Aktivitas menyusun potongan gambar melatih anak untuk mengenali pola, bentuk geometri, serta meningkatkan memori jangka pendek. Pada proyek "Live Puzzle", mekanisme *puzzle* digital ditingkatkan agar tidak hanya memberikan umpan balik visual, tetapi juga pengalaman spasial yang mendalam. Anak menggeser potongan *puzzle* tidak dengan jemari di atas kaca gawai, melainkan dengan merentangkan tangan mereka di udara, yang mana memicu hubungan antara otak kiri (logika letak) dan otak kanan (spasial visual).

---

### HALAMAN 24: BAB II - LANDASAN TEORI (Lanjutan)

**2.2.3 Gamifikasi dalam Pembelajaran**
Gamifikasi (*Gamification*) adalah proses penerapan elemen, mekanika, dan prinsip-prinsip desain permainan ke dalam konteks non-game. Menurut Othman & Ching (2024), gamifikasi dalam pendidikan sangat krusial untuk memicu motivasi intrinsik pelajar. Pada proyek ini, elemen gamifikasi diterapkan dalam bentuk tantangan menyusun huruf, pemberian skor instan, efek suara apresiasi, dan papan peringkat (*leaderboard*).

**[Gambar 2.1: Diagram Siklus Motivasi Pemain dalam Konsep Gamifikasi]**

Dengan adanya elemen tantangan dan pencapaian instan (seperti animasi bintang saat *puzzle* tersusun benar), anak didorong oleh motivasi untuk terus memecahkan teka-teki alfabet berulang kali tanpa merasa dipaksa.

**2.2.4 Kecerdasan Visual-Spasial**
Kecerdasan visual-spasial memungkinkan anak untuk mengenali bentuk geometri, warna, letak ruang, serta mengasosiasikan suatu gambar dengan benda di dunia nyata. Melalui proses menyeret (*drag*) dan menjatuhkan (*drop*) objek di udara, anak memproses letak spasial dari ruang kosong yang ada pada kanvas *puzzle*. Pendekatan *Learning by Doing* ini merangsang sinapsis saraf secara bersamaan dengan memori kognitif.

---

### HALAMAN 25: BAB II - LANDASAN TEORI (Lanjutan)

### 2.3 Teknologi Pengembangan Web Modern (*Front-End*)

Pengembangan antarmuka game pada peramban web modern memerlukan arsitektur perangkat lunak yang tangguh, ringan, dan memiliki latensi rendah. 

**2.3.1 Konsep React.js dan *Single Page Application* (SPA)**
React.js adalah pustaka JavaScript *open-source* yang berfokus pada pembangunan antarmuka pengguna (*user interface*). Salah satu fondasi utama React adalah dukungannya terhadap arsitektur *Single Page Application* (SPA). SPA adalah metode pengembangan di mana aplikasi web hanya memuat satu dokumen HTML tunggal secara utuh di awal, sementara konten halaman selanjutnya diperbarui secara dinamis tanpa perlu melakukan muat ulang (*refresh*) halaman secara keseluruhan setiap kali ada navigasi atau interaksi.

Dalam pengembangan *Live Puzzle*, arsitektur SPA menjamin kelancaran transisi layar dari "Mode Menu" ke "Mode Bermain". Hal ini sangat penting mengingat inisialisasi modul kamera *webcam* dan pemuatan aset kecerdasan buatan MediaPipe membutuhkan alokasi memori yang signifikan. Melalui pendekatan SPA, koneksi kamera tidak akan terputus atau harus dimuat ulang saat pengguna berpindah di antara level permainan.

---

### HALAMAN 26: BAB II - LANDASAN TEORI (Lanjutan)

**2.3.2 *Virtual DOM* pada React**
React mengimplementasikan konsep *Virtual Document Object Model* (Virtual DOM), yaitu representasi abstrak dan ringan dari struktur antarmuka pengguna yang disimpan dalam memori sistem. Setiap ada perubahan keadaan (*state*) pada game—misalnya kepingan *puzzle* digeser beberapa piksel, atau skor bertambah—React akan membandingkan Virtual DOM baru dengan yang lama (*diffing*). React hanya akan mengubah *node* yang spesifik di DOM peramban yang asli. Hal ini membuat *frame rate* (FPS) game tetap tinggi dan stabil di browser.

**2.3.3 TypeScript dan *Type Safety***
TypeScript adalah bahasa pemrograman superset dari JavaScript yang dikembangkan oleh Microsoft, dengan keunggulan utamanya pada sistem pengetikan statis (*Static Typing*). Dalam proyek "Live Puzzle", aliran data dari modul *Computer Vision* (seperti koordinat jari X, Y, Z dari 21 titik *landmark*) sangat masif dan rumit.

Jika menggunakan JavaScript murni, salah mengetik nama properti koordinat dapat menyebabkan kegagalan sistem (*runtime error*). TypeScript memungkinkan definisi *Interface* dan tipe data yang tegas, sehingga peramban dapat mendeteksi kesalahan tersebut saat proses *compile-time*. Ini memastikan stabilitas logika permainan tingkat tinggi (*Type Safety*).

---

### HALAMAN 27: BAB II - LANDASAN TEORI (Lanjutan)

### 2.4 Kecerdasan Buatan dan *Computer Vision* di Web

*Computer Vision* (Komputasi Visual) adalah cabang kecerdasan buatan (*Artificial Intelligence*) yang melatih komputer untuk menafsirkan dan memahami dunia visual. Dengan menggunakan gambar digital dari kamera atau video, mesin dapat secara akurat mengidentifikasi, mengklasifikasikan objek, dan bereaksi terhadap apa yang mereka "lihat". Di masa lalu, komputasi ini sangat berat dan hanya bisa dijalankan di komputer desktop bertenaga besar. Namun, dengan hadirnya *WebAssembly* (WASM) dan *WebGL*, komputasi AI kini dapat dijalankan secara langsung dan mulus di dalam peramban peramban internet sisi klien (*client-side*).

**2.4.1 MediaPipe Tasks-Vision**
MediaPipe adalah sebuah *framework open-source* yang dikembangkan oleh tim riset Google. Framework ini didesain secara khusus untuk membangun alur pemrosesan media lintas *platform* (termasuk *web browser*) yang membutuhkan inferensi *machine learning* secara seketika (*real-time*). Proyek "Live Puzzle" menggunakan paket modul **MediaPipe Tasks-Vision** untuk menganalisis setiap *frame* gambar yang ditangkap oleh kamera pengguna tanpa harus mengirimkan video tersebut ke peladen (*server*) luar, menjamin kecepatan dan privasi data anak-anak.

---

### HALAMAN 28: BAB II - LANDASAN TEORI (Lanjutan)

**2.4.2 Model *Hand Landmarker***
Komponen inti dari MediaPipe yang mentenagai game ini adalah *Hand Landmarker*. Model ini memanfaatkan jaringan saraf tiruan (*neural network*) yang telah dilatih dengan jutaan gambar tangan manusia untuk memprediksi sendi-sendi pergerakan (*skeleton*).

Secara spesifik, *Hand Landmarker* mendeteksi 21 titik koordinat 3D utama pada telapak dan jari-jari tangan, mulai dari pergelangan tangan (titik 0), pangkal ibu jari (titik 1), hingga ujung jari kelingking (titik 20). Setiap titik (*landmark*) direpresentasikan dalam nilai desimal yang ternormalisasi (X, Y) untuk sumbu dua dimensi di layar, dan Z untuk merepresentasikan kedalaman letak tangan dari layar kamera.

**[Gambar 2.2: Peta 21 Titik Koordinat (Landmarks) pada Model MediaPipe Hand]**

Dengan presisi tingkat sendi ini, aplikasi dapat membaca orientasi pergerakan tangan anak dalam presisi yang jauh melampaui sensor penangkap gerakan konvensional. Fitur ini stabil di bawah berbagai warna pencahayaan karena dilatih menggunakan data ragam warna kulit dan kondisi cahaya ruangan yang nyata.

---

### HALAMAN 29: BAB II - LANDASAN TEORI (Lanjutan)

**2.4.3 Logika Interaksi Cubitan (*Pinch*)**
Berbeda dengan layar sentuh di mana sistem operasi perangkat mendeteksi ketukan fisik jari, pada *computer vision*, gestur "mengklik" atau "menggenggam" harus dirumuskan secara matematis. 

Untuk mengendalikan *puzzle* maya di layar, proyek ini mengadopsi gestur cubitan (*pinch*) sebagai pengganti klik *mouse*. Secara logika, sistem selalu menghitung jarak euklides (*Euclidean distance*) antara dua titik koordinat krusial:
1. Ujung Ibu Jari / *Thumb tip* (Landmark nomor 4)
2. Ujung Jari Telunjuk / *Index finger tip* (Landmark nomor 8)

Jika jarak absolut antara kedua ujung jari ini lebih kecil dari nilai ambang batas (*threshold*) tertentu, sistem menganggap pemain sedang mencubit atau "menggenggam" (*Grasp*) sebuah objek *puzzle*. Selama gestur cubitan dipertahankan dan tangan digerakkan ke koordinat lain, sistem melakukan mekanisme perpindahan objek (*Drag*). Jika jarak jemari kembali menjauh, sistem mencatat peristiwa pelepasan (*Release / Drop*).

---

### HALAMAN 30: BAB II - LANDASAN TEORI (Lanjutan)

### 2.5 Hubungan Interaksi Fisik Terhadap Psikologi Belajar Anak

Penggunaan sistem kontrol nirkontak (*contactless*) yang didukung oleh AI *Landmarking* memberikan implikasi pedagogis yang positif bagi anak prasekolah.

Pertama, interaksi ini memicu **Stimulasi Multisensori**. Melambaikan tangan, menggerakkan lengan untuk meraih objek di kanvas layar, dan menyelaraskan gerak tangan dengan posisi *puzzle* membutuhkan koordinasi mata-tangan yang kompleks (*hand-eye coordination*). Sinkronisasi fungsi visual (mata yang melihat layar) dan proprioseptif (tubuh yang merasakan posisi lengannya) terbukti merangsang konektivitas sinapsis otak anak dengan lebih kuat dibandingkan interaksi pasif sentuhan tunggal.

Kedua, interaksi hibrida antara lingkungan fisik anak dengan ruang digital menekan angka kebosanan (*burnout*) dalam belajar. Rasa penasaran anak-anak akan muncul secara natural saat menyadari bahwa gerakan tubuh nyata mereka menciptakan keajaiban (menggerakkan objek) secara seketika di dalam layar komputer tanpa mereka menyentuhnya. 

Berdasarkan fondasi-fondasi teori *Web Development*, AI *Landmarking*, dan psikologi game edukasi di atas, proyek "Live Puzzle" diimplementasikan.

---
