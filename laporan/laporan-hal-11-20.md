# IMPLEMENTASI HALAMAN 11 - 20 (BAB I: PENDAHULUAN)

Dokumen ini berisi draf akademik lengkap untuk Halaman 11 hingga 20 yang mencakup keseluruhan isi **BAB I**. Setiap halaman telah diestimasi memiliki panjang narasi yang sesuai untuk kertas A5 (sekitar 250-300 kata per halaman).

---

### HALAMAN 11: BAB I - PENDAHULUAN

## BAB I
## PENDAHULUAN

### 1.1 Latar Belakang Masalah
Perkembangan teknologi komputasi berbasis *web browser* modern telah memungkinkan pemrosesan *Machine Learning* yang sebelumnya dinilai mustahil tanpa perangkat keras khusus. Saat ini, peramban internet mampu menjalankan algoritma kecerdasan buatan (*Artificial Intelligence*) secara langsung di pihak klien (*client-side*). Paralel dengan kemajuan ini, kebutuhan akan media edukasi anak usia dini yang atraktif semakin meningkat. 

Fase prasekolah dan taman kanak-kanak merupakan masa emas (*golden age*) bagi perkembangan saraf motorik dan kecerdasan kognitif anak. Pada masa ini, stimulasi visual yang kuat dan aktivitas pergerakan fisik yang selaras sangat krusial. Akan tetapi, mayoritas media pembelajaran digital yang beredar saat ini membatasi interaksi anak pada tahapan pasif. 

Sebagian besar perangkat lunak edukasi hanya meminta anak untuk mengetuk (*tap*) atau mengusap (*swipe*) layar gawai secara monoton. Keterbatasan interaksi fisik dalam lingkungan digital ini secara jangka panjang dapat menghambat pembangunan kognisi spasial anak, mengurangi tingkat antusiasme belajar, serta membatasi koordinasi antara mata dan gerak motorik halus.

Oleh karenanya, dibutuhkan sebuah inovasi terapan yang dapat memadukan keunggulan visual dunia digital dengan pergerakan fisik aktif secara mandiri di dunia nyata, tanpa mewajibkan pengguna untuk melakukan sentuhan fisik ke layar perangkat komputer (*contactless*).

---

### HALAMAN 12: BAB I - PENDAHULUAN (Lanjutan)

Sebagai solusi atas permasalahan tersebut, konsep permainan teka-teki (*puzzle*) menjadi salah satu jembatan yang ideal. Penyusunan *puzzle* telah terbukti secara akademis dan pedagogis sebagai instrumen yang luar biasa untuk melatih daya ingat jangka pendek, kesabaran, keterampilan pemecahan masalah (*problem solving*), dan kemampuan kognitif anak dalam menganalisis suatu pola secara utuh. 

Apabila mekanisme bermain *puzzle* tersebut dikawinkan dengan teknologi tanpa sentuhan layar, anak akan mendapatkan tingkat imersi (keterlibatan psikologis yang mendalam) yang jauh lebih tinggi. Mereka tidak lagi hanya duduk pasif menatap piksel di monitor, melainkan terdorong untuk berinteraksi langsung—berdiri, melambaikan tangan, menggerakkan jari-jemarinya di udara (*in-air gesture*) di depan kamera gawai mereka.

**[Gambar 1.2: Ilustrasi Anak Bermain "Live Puzzle" Menggunakan Gerakan Tangan di Depan Layar]**

Tantangan utama dalam mewujudkan interaksi fisik *contactless* ini terletak pada sisi teknologi aksesibilitas. Mayoritas teknologi pelacakan gerak fisik (*motion tracking*) di industri saat ini mewajibkan sekolah atau orang tua untuk membeli perangkat keras inframerah eksternal yang sangat mahal (misalnya perangkat *Kinect*), atau harus menginstal peranti lunak khusus yang berukuran sangat besar. Hal ini tentu tidak ramah untuk diterapkan pada skala pendidikan massal di dalam negeri.

---

### HALAMAN 13: BAB I - PENDAHULUAN (Lanjutan)

Untuk mendeteksi tangan anak secara akurat tanpa alat sensor inframerah tambahan, metode *computer vision* ringan namun presisi sangat dibutuhkan. Sebelumnya, beberapa peneliti menggunakan metode deteksi ruang warna *HSV (Hue, Saturation, Value)* untuk membedakan warna kulit dengan latar belakang ruangan. Sayangnya, metode tersebut seringkali gagal jika ruangan terlalu gelap atau jika ada objek berona sama dengan kulit pengguna.

Oleh karena itu, proyek "Live Puzzle" ini memanfaatkan inovasi terbaru dari *framework* kecerdasan buatan Google, yakni **MediaPipe Tasks-Vision**. Dengan menggunakan modul *Hand Landmarker* milik MediaPipe, aplikasi mampu mendeteksi letak dan orientasi 21 titik koordinat tulang pada telapak dan ruas jari tangan secara mutlak. Sistem tidak lagi menebak warna, melainkan memprediksi struktur sendi tangan (*skeletonization*) berdasarkan pola citra gambar yang ditangkap *webcam* standar.

**[Gambar 1.3: Konsep Titik Koordinat (Landmarks) pada Model MediaPipe]**

Melalui penggunaan jarak absolut antara ujung ibu jari dan telunjuk, sistem dapat menstimulasi perintah logis seperti mencubit di udara untuk memulai pergerakan objek (*drag-and-drop*) kepingan *puzzle* secara mulus tanpa lag.

---

### HALAMAN 14: BAB I - PENDAHULUAN (Lanjutan)

Lebih jauh, aplikasi ini tidak hanya sekadar dibangun, namun disusun sedemikian rupa menggunakan kerangka kerja (framework) **React.js** dan bahasa pemrograman **TypeScript** yang stabil agar dapat dijalankan seratus persen di dalam *browser* biasa. Keunggulan basis *web* ini menuntaskan isu aksesibilitas; anak-anak maupun orang tua cukup membuka sebuah URL (*Uniform Resource Locator*) di laptop, dan *puzzle* interaktif langsung siap untuk dimainkan kapan saja dan di mana saja.

Aplikasi edukatif ini dijuluki **"Live Puzzle"**. Hal yang paling istimewa adalah bahwa perancangan antarmuka permainan, algoritma kecerdasan buatan, desain karakter, dan arsitektur kode (*source code*) React pada proyek ini didokumentasikan sedemikian rupa untuk kebutuhan transfer ilmu. Keseluruhan materi laporan ini bertujuan agar secara praktis dapat langsung diadaptasi menjadi sebuah **Buku Tutorial** pemrograman game *web* bagi pengembang maupun tenaga pendidik pemula.

Dengan perancangan aplikasi ini dan penyusunan bukunya, literasi penggunaan *Artificial Intelligence* pada peramban untuk keperluan pendidikan usia dini di Indonesia diharapkan menjadi lebih terbuka, interaktif, inklusif, dan menyehatkan bagi perkembangan fisik anak.

---

### HALAMAN 15: BAB I - PENDAHULUAN (Lanjutan)

### 1.2 Rumusan Masalah
Berpijak dari pemaparan latar belakang yang komprehensif di atas, maka rumusan masalah dalam perancangan dan implementasi aplikasi ini dapat dijabarkan dalam bentuk poin-poin berikut:

1. **Integrasi Logika Interaksi**: Bagaimana merancang logika permainan (*gameplay mechanics*) dan antarmuka *puzzle* interaktif yang digabungkan secara mulus dengan modul fitur pelacakan *Hand Landmarking* dari kecerdasan buatan MediaPipe agar responsif dan aman bagi anak prasekolah?
2. **Arsitektur Perangkat Lunak Web**: Bagaimana cara mengimplementasikan arsitektur perpustakaan JavaScript React.js serta sistem pengetikan *TypeScript* guna mengelola aliran data tiga dimensi (X, Y, Z) dari titik (*landmark*) tangan dan status memori permainan secara efisien pada *browser* klien?
3. **Konsep Genggaman (*Pinch* / *Grasp*)**: Bagaimana merumuskan perhitungan algoritmik untuk mendeteksi *event* klik maya (misalnya ketika anak mencubit di udara menggunakan ibu jari dan telunjuk) yang bertindak sebagai pengganti fungsi tetikus (*mouse*) fisik untuk kegiatan memindahkan objek *puzzle*?
4. **Transformasi Dokumentasi Ajar**: Bagaimana menyusun laporan teknis berupa *Game Design Document* (GDD), pemodelan objek, serta skenario penggunaan ini agar mudah ditransformasikan secara utuh menjadi draf dasar untuk pencetakan **Buku Tutorial** pembuatan game AI yang komprehensif bagi pemula?

---

### HALAMAN 16: BAB I - PENDAHULUAN (Lanjutan)

### 1.3 Tujuan Penelitian
Sesuai dengan rumusan masalah yang diajukan, perancangan sistem game edukasi interaktif ini berupaya mencapai target-target operasional berikut:

1. **Realisasi Aplikasi Nirkontak**: Berhasil memproduksi dan merilis sistem aplikasi game edukasi "Live Puzzle" berbasis Web (*browser*) interaktif, di mana interaksi fisik anak prasekolah dengan objek virtual (*puzzle*) terintegrasi secara *real-time* tanpa mewajibkan pemain menyentuh layar atau menggunakan *mouse*.
2. **Penerapan MediaPipe Web**: Berhasil mengembangkan dan melakukan penyempurnaan kontrol logika *drag-and-drop* (*pinch* udara) dengan memadukan algoritma perhitungan matematis jarak Euklides (*Euclidean Distance*) dengan keluaran data koordinat matriks *Hand Landmarker* MediaPipe.
3. **Penerapan Standar Frontend**: Mencapai standar keamanan aliran data pada level kode program (*type-safety*) yang stabil dan bebas galat melalui integrasi sintaks statis TypeScript dengan React.js untuk manajemen siklus hidup (*lifecycle*) status komponen.
4. **Penyediaan Literasi Terapan (*Buku Tutorial*)**: Menyusun keseluruhan perancangan sistem piranti lunak, penyediaan material *asset*, dokumentasi uji coba fungsionalitas, hingga panduan pengkodean dalam format terstruktur akademis. Draf komprehensif ini ditujukan sebagai cetak biru materi ajar untuk penyusunan Buku Tutorial.

---

### HALAMAN 17: BAB I - PENDAHULUAN (Lanjutan)

### 1.4 Batasan Masalah
Untuk menghindari meluasnya ruang lingkup perancangan sistem perangkat lunak, serta guna memastikan pencapaian tujuan proyek yang terfokus pada kualitas kode dan stabilitas deteksi gestur, maka perancangan "Live Puzzle" ini memiliki batasan-batasan teknis berikut:

1. **Ekosistem Basis Web (Browser)**: Aplikasi dirancang murni menggunakan teknologi web mutakhir (*HTML5 Canvas, React.js, dan TypeScript*). Proyek tidak menggunakan sistem *Game Engine* berat yang berbasis tiga dimensi (seperti *Unity* atau *Unreal Engine*). Oleh karena itu, *rendering* bergantung pada kinerja mesin peramban pengguna.
2. **Lingkup Kecerdasan Buatan (AI)**: Model pengenalan *computer vision* yang digunakan adalah pustaka *MediaPipe Tasks-Vision* dari *Google*, dan difokuskan secara eksklusif pada pembacaan struktur *Hand Landmarking* (dan/atau pendukung *Face Landmarking* untuk pengenalan ekspresi wajah), tanpa menambahkan inferensi jaringan saraf tiruan kustom tambahan lainnya yang dapat membebani *bandwidth*.
3. **Platform Perangkat Keras dan Periferal**: Game ini tidak menggunakan atau mewajibkan ketersediaan perlengkapan pelacak virtual khusus (seperti sarung tangan *VR*, *Leap Motion*, atau *Kinect*). Sistem inferensi akan murni memanfaatkan tangkapan bingkai gambar (*video frame*) 2D dari kamera *Webcam* bawaan perangkat laptop, komputer meja, ataupun lensa depan perangkat seluler modern.

---

### HALAMAN 18: BAB I - PENDAHULUAN (Lanjutan)

4. **Batasan Fisik Pencahayaan**: Meski model deteksi tulang MediaPipe jauh lebih tangguh terhadap fluktuasi sinar dibandingkan pelacakan warna kulit murni (*HSV color tracking*), sistem ini masih tetap memiliki ambang batas ketahanan. Deteksi dipastikan bekerja optimal pada lingkungan ruangan berintensitas pencahayaan (lux) yang memadai dan tidak saling *backlight* melawan sinar lampu secara langsung, sehingga lensa kamera terhindar dari bias putih silau (*glare*) yang mengaburkan deteksi ruas tulang jemari.
5. **Audien dan Materi Pembelajaran (Konten Game)**: Logika *gameplay*, antarmuka pengguna (*User Interface*), efek transisi audio visual, tata warna tema grafis, dan kompleksitas tantangan *puzzle* dirancang secara fundamental agar sesuai dengan minat perkembangan anak-anak prasekolah hingga usia taman kanak-kanak (rentang usia 4–6 tahun). Puzzle akan memprioritaskan susunan bentuk alfabet ataupun kata-kata dasar kosakata anak.

Dengan penetapan parameter pembatas proyek seperti di atas, desain permainan interaktif ini dapat dikontrol skalabilitasnya, menjaga performa memori peramban, serta tidak melenceng dari objektif utama pengembangan sarana ajar responsif anak usia dini.

---

### HALAMAN 19: BAB I - PENDAHULUAN (Lanjutan)

### 1.5 Manfaat Penelitian
Pengembangan perancangan produk aplikasi edukasi "Live Puzzle" ini ditargetkan untuk dapat menghadirkan ragam dampak positif. Manfaat praktis dan teoretis yang dijanjikan antara lain:

1. **Bagi Anak Usia Prasekolah (Pengguna Akhir)**:
   * Menjadi sarana untuk memacu keterampilan motorik halus lengan anak-anak. Melalui kebiasaan merentangkan tangan untuk melakukan gestur menjepit dan menggeser potingan gambar pada udara kosong (*contactless pinch & pan*), sinapsis koordinasi otot penggerak bahu dan mata menjadi lebih selaras.
   * Melatih konsentrasi, ingatan spasial, serta kemampuan untuk memecahkan teka-teki logika ruang dengan metode gamifikasi yang terasa santai tanpa tekanan.
2. **Bagi Orang Tua dan Instansi Sekolah PAUD/TK**:
   * Menyediakan inovasi fasilitas belajar yang amat praktis. Para guru atau orang tua hanya membutuhkan peramban *web* standar dengan ketersediaan kamera (*webcam*) internet. Ini membebaskan mereka dari kewajiban berbelanja peranti lunak khusus yang berharga mahal.
3. **Bagi Kalangan Pendidik dan Komunitas Pengembang Perangkat Lunak**:
   * Penulisan dan pendokumentasian kode program berbasis TypeScript beserta perancangan algoritmanya dalam buku laporan ini berfungsi sebagai bahan ajar otodidak. Draf proyek ini sangat ideal digunakan sebagai referensi cetak (Buku Tutorial) untuk mempelajari perancangan model AI Web.

---

### HALAMAN 20: BAB I - PENDAHULUAN (Lanjutan)

### 1.6 Sistematika Penulisan
Struktur dari laporan proyek perancangan *Live Puzzle* ini diurai secara berurutan dan logis ke dalam enam pilar bahasan utama:

*   **BAB I: PENDAHULUAN**  
    Pemaparan latar masalah mengenai urgensi aktivitas anak dan kelemahan layar sentuh. Disertai perumusan sistem web, batasan penggunaan *MediaPipe*, dan manfaat pencetakan buku ajar.
*   **BAB II: TINJAUAN PUSTAKA & LANDASAN TEORI**  
    Pemaparan ragam referensi kajian terdahulu, pendefinisian elemen psikologi gamifikasi *puzzle*, tinjauan pustaka mengenai infrastruktur React.js, *Type Safety* (TypeScript), dan pengenalan konsep *Computer Vision* (*Landmarker*).
*   **BAB III: ANALISIS & PERANCANGAN SISTEM**  
    Bab yang didedikasikan untuk desain tata letak arsitektur, mencakup dokumen desain permainan (GDD), perancangan diagram *Use-case/Activity* berbasis UML, penyusunan *storyboard* visual, dan alur perancangan algoritma pencubitan udara (*pinch threshold*).
*   **BAB IV: IMPLEMENTASI SISTEM**  
    Pendokumentasian teknis proses penulisan kode pada komponen web. Mengurai fungsi inisialisasi modul *webcam*, integrasi MediaPipe, dan mekanisme kanvas untuk fungsionalitas pergerakan potongan maya.
*   **BAB V: PENGUJIAN & EVALUASI**  
    Pelaksanaan dan verifikasi kelayakan operasional sistem (uji *black-box*), tes sinkronisasi bingkai layar (*frame rate* rendering pada web), dan parameter responsibilitas gestur tangan terhadap *puzzle*.
*   **BAB VI: PENUTUP**  
    Perumusan kesimpulan ringkas dari proyek yang diimplementasikan beserta paparan singkat saran bagi pengembang masa depan yang tertarik untuk mengembangkan kelanjutan Buku Tutorial ini.

---
