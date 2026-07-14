# IMPLEMENTASI HALAMAN 51 - 60 (BAB III: ANALISIS & PERANCANGAN SISTEM - LANJUTAN)

Dokumen ini berisi draf akademik lengkap untuk Halaman 51 hingga 60 yang merupakan penutup dari **BAB III**. Setiap halaman dirancang dengan narasi yang sangat padat dan komprehensif, ditargetkan mencapai 300 hingga 350 kata per halaman sesuai spesifikasi.

---

### HALAMAN 51: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

### 3.6 Perancangan Arsitektur Perangkat Lunak Berbasis Komponen

Berbeda dengan perancangan perangkat lunak monolitik pada masa lalu yang menggabungkan seluruh elemen antarmuka ke dalam satu berkas raksasa, proyek "Live Puzzle" mengadopsi arsitektur berbasis komponen (*Component-Based Architecture*). Arsitektur ini difasilitasi secara natif oleh perpustakaan JavaScript React.js. Secara filosofis, pendekatan ini memecah antarmuka pengguna yang kompleks menjadi bagian-bagian (komponen) kecil yang terisolasi, independen, dan dapat digunakan kembali (*reusable*) di berbagai bagian aplikasi tanpa harus menulis ulang kode yang sama.

Dalam konteks perancangan sistem game edukasi ini, pemecahan komponen sangat krusial untuk menjaga isolasi kinerja. Sebagai contoh, komponen yang bertugas merender video dari *webcam* harus dipisahkan secara struktural dari komponen yang merender logika papan skor (*leaderboard*). Jika terjadi pembaruan status pada skor (misalnya penambahan waktu per detik), hanya komponen papan skor yang akan melakukan perenderan ulang (*re-render*). Sementara itu, komponen kamera yang sedang menjalankan beban berat mengeksekusi model kecerdasan buatan MediaPipe tidak akan ikut ter-render ulang, sehingga memori peramban (*browser*) tetap stabil dan tidak terjadi kebocoran memori (*memory leak*).

Pendekatan ini sejalan dengan prinsip *Separation of Concerns* (Pemisahan Tanggung Jawab) dalam rekayasa perangkat lunak. Untuk merealisasikan arsitektur ini, seluruh komponen inti dirancang dengan pendekatan fungsional murni (*Functional Components*) alih-alih menggunakan komponen berbasis kelas (*Class Components*). Pendekatan fungsional ini tidak hanya membuat penulisan sintaksis menjadi lebih ringkas dan mudah dibaca oleh para pendidik yang kelak menggunakan *Buku Tutorial*, namun juga memungkinkan pemanfaatan *React Hooks* tingkat lanjut untuk mengontrol siklus hidup (*lifecycle*) pemuatan model AI secara presisi. Setiap komponen akan menerima pasokan data dari luar melalui mekanisme pengiriman parameter yang disebut *Props*, dan akan berkomunikasi satu sama lain melalui fungsi *callback* hierarkis dari bawah ke atas.

---

### HALAMAN 52: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

**3.6.1 Struktur Hierarki Direktori Aplikasi**

Sebagai landasan teknis yang akan disertakan secara utuh di dalam *Buku Tutorial*, perancangan hierarki map (*directory structure*) dari proyek aplikasi ini diatur sedemikian rupa untuk mempermudah proses pemeliharaan kode (*code maintainability*). Proyek ini menggunakan standar tata letak *frontend* modern yang memisahkan logika antarmuka, aset statis, dan modul utilitas kecerdasan buatan.

Secara garis besar, hierarki direktori *client-side* diletakkan di dalam map `src/` (sumber) yang terdiri atas beberapa sub-map utama. Map pertama adalah `components/`, yang berisi berkas-berkas TypeScript React (berlokus ekstensi `.tsx`). Di sinilah komponen-komponen visual visual seperti tombol antarmuka, kerangka kanvas *puzzle*, dan panel skor bermukim. Map kedua adalah `hooks/`, tempat disimpannya logika-logika kustom (*custom hooks*) seperti `useMediaPipe` (untuk inisialisasi AI) atau `useWebcam` (untuk pengaturan resolusi video dan permohonan izin lensa perangkat).

Selanjutnya, terdapat map `assets/` yang menjadi lumbung penyimpanan seluruh sumber daya non-kode. Di sinilah fail suara berformat OGG/MP3, font geometris khusus untuk anak-anak, serta seluruh potongan gambar vektor berformat SVG yang merepresentasikan kepingan *puzzle* hewan dan alfabet disimpan. Memisahkan aset multimedia dari direktori kode sangat penting agar bundel akhir (*production build*) aplikasi tidak menjadi terlalu bengkak.

Terakhir, struktur dilengkapi dengan map `utils/` atau fungsi pembantu murni. Berkas-berkas di dalam direktori ini berisi fungsi-fungsi matematis murni yang tidak bersentuhan langsung dengan DOM *browser*, misalnya fungsi untuk menghitung jarak antara dua titik koordinat (*Euclidean distance*) guna mendeteksi apakah jari anak sedang mencubit layar. Pemisahan hierarkis ini, meski tampak rumit di awal, adalah standar industri rekayasa perangkat lunak yang mutlak. Dengan menuliskannya di *Buku Tutorial*, guru atau pengembang prasekolah pemula akan langsung terbiasa dengan lingkungan produksi kode berskala profesional.

---

### HALAMAN 53: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

### 3.7 Perancangan *State Management* (Manajemen Status)

Sebuah game interaktif pada dasarnya adalah kumpulan manajemen status (*state management*) yang berubah dengan sangat cepat dalam hitungan milidetik. Dalam "Live Puzzle", status mewakili segala sesuatu mulai dari koordinat absolut kepingan *puzzle* di layar, status apakah kamera pengguna sudah aktif, hingga waktu detik yang tersisa pada papan hitung mundur. Mengingat kompleksitas ini, perancangan manajemen status yang efisien adalah kunci agar peramban tidak kehabisan memori (*out of memory*).

Alih-alih menggunakan pustaka manajemen status eksternal yang sangat berat dan rumit konfigurasinya (seperti *Redux* yang sering digunakan pada aplikasi *e-commerce* raksasa), proyek ini merancang aliran data menggunakan kombinasi bawaan *React Context API* dan *React Hooks* dasar (`useState` dan `useReducer`). Pendekatan ini dipilih secara strategis karena jauh lebih ringan diunduh oleh peramban pengguna dan kurva pembelajarannya (*learning curve*) lebih bersahabat bagi pemula yang akan membaca cetak biru *Buku Tutorial* ini kelak.

**[Gambar 3.3: Diagram Aliran Data searah (Unidirectional Data Flow) pada Manajemen Status React]**

Aliran data dirancang dengan prinsip searah (*unidirectional data flow*). Status global, seperti preferensi mode suara (nyala/mati) atau status otorisasi kamera, disimpan di komponen tingkat tertinggi (*Root Component*) menggunakan *Context Provider*. Sementara itu, status yang bersifat sangat lokal dan berkedip sangat cepat, seperti titik koordinat X dan Y ujung jari telunjuk anak yang melayang di udara, tidak akan dimasukkan ke dalam status global. Status koordinat super cepat ini akan diurus secara imperatif menggunakan fitur `useRef` di React. `useRef` memungkinkan aplikasi menyimpan nilai matriks koordinat yang senantiasa berubah 60 kali per detik dari keluaran MediaPipe tanpa harus memicu proses perenderan ulang (*re-render*) antarmuka HTML secara terus-menerus yang dapat mengakibatkan tampilan permainan menjadi patah-patah (*lag/stuttering*).

---

### HALAMAN 54: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

### 3.8 Logika Algoritma Euklides untuk Interaksi Cubitan (*Pinch*)

Inti sari dari keajaiban nirkontak (*contactless*) pada game "Live Puzzle" bersumber pada perancangan algoritma matematis yang menerjemahkan data mentah MediaPipe menjadi sebuah aksi klik atau "genggaman". MediaPipe Tasks-Vision mendeteksi telapak tangan manusia dan mengembalikan sebuah struktur data berformat *Array* yang berisi 21 titik koordinat tiga dimensi (X, Y, dan Z) yang dinormalisasi dalam rentang desimal 0 hingga 1. 

Akan tetapi, MediaPipe secara bawaan tidak menyediakan fungsi bawaan untuk mengetahui apakah tangan seseorang sedang terbuka, mengepal, atau mencubit. Oleh karena itu, pengembang harus merancang formulasi algoritma jarak Euklides (*Euclidean Distance Algorithm*) untuk mendeteksi gestur pencubitan di udara. Formulasi ini berfokus pada evaluasi jarak absolut antara Titik Nomor 4 (ujung ibu jari / *thumb tip*) dan Titik Nomor 8 (ujung jari telunjuk / *index finger tip*).

Rumus matematika jarak Euklides dalam ruang dua dimensi dijabarkan sebagai akar kuadrat dari selisih kuadrat koordinat horizontal ditambah selisih kuadrat koordinat vertikal:  
*d = √ [ (X2 – X1)^2 + (Y2 – Y1)^2 ]*

Dalam implementasi *TypeScript*-nya kelak, algoritma sistem akan terus-menerus menghitung nilai jarak *d* ini di setiap *frame* (60 FPS). Jika hasil perhitungan *d* menunjukkan angka desimal yang lebih kecil dari *threshold* (ambang batas kelonggaran) yang telah ditentukan secara heuristik (misalnya kurang dari 0.05), maka logika program akan menyimpulkan bahwa kedua ujung jari anak sedang bersentuhan. Sistem kemudian akan memancarkan sebuah *event* sintetik bertipe `onGrasp`, yang setara dengan menekan tombol klik kiri pada perangkat *mouse*. Sebaliknya, jika jarak membesar melebihi *threshold*, sistem memancarkan *event* `onRelease`. Logika komputasi visual inilah yang membangkitkan keajaiban interaksi fisik tanpa harus menyentuh kaca layar komputer.

---

### HALAMAN 55: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

### 3.9 Perancangan Siklus Modul Akses Kamera 

Mengingat game edukasi ini mengandalkan aliran video (*video stream*) murni dari sisi peramban, siklus hidup manajemen kamera menjadi area perancangan yang sangat kritis. Manajemen kamera yang buruk sering menjadi penyebab utama peramban mogok kerja (*crash*) atau munculnya peringatan privasi yang menakutkan bagi pengguna. Oleh sebab itu, perancangan fungsi pemanggilan perangkat keras video ditangani dengan ekstra hati-hati.

Sistem dirancang untuk menggunakan *MediaDevices API* bawaan HTML5, spesifiknya pada *method* `navigator.mediaDevices.getUserMedia()`. Namun, pemanggilan *API* ini tidak boleh dilakukan serta-merta pada saat laman web pertama kali dibuka. Menurut kaidah pengalaman pengguna (*UX*), sistem harus menunggu hingga pengguna (dalam hal ini orang tua atau guru) menekan sebuah tombol persetujuan besar (misalnya tombol "Mulai Bermain dan Aktifkan Kamera"). Barulah setelah itu, sistem mengeksekusi permintaan *stream*. 

Untuk perangkat seluler atau tablet yang memiliki dua sisi kamera, sistem dirancang dengan preferensi `facingMode: "user"` untuk secara otomatis mengutamakan pengaktifan kamera depan (*selfie camera*), karena pemain (anak-anak) harus dapat melihat wajah mereka sendiri sebagai cermin virtual di layar gawai saat mereka melambaikan tangan. Selain itu, resolusi aliran video dibatasi (misalnya pada resolusi *VGA* atau setara *640x480* piksel). Pembatasan batas atas dimensi video ini dirancang secara sengaja; resolusi yang terlalu tajam (*High Definition / HD*) tidak memberikan nilai akurasi tambahan yang signifikan bagi model kerangka tangan MediaPipe, justru resolusi tinggi akan melipatgandakan beban komputasi prosesor (*CPU*) yang akhirnya memicu naiknya suhu gawai pemain dengan sangat cepat (*overheating*).

---

### HALAMAN 56: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

### 3.10 Perancangan Keamanan Data (Web Security) & Privasi Anak

Aspek keamanan informasi dan perlindungan ranah pribadi (*privacy*) merupakan prioritas absolut yang tidak dapat dikompromikan, terutama ketika merancang perangkat lunak yang berhadapan langsung dengan target audiens anak di bawah umur. Mayoritas orang tua memiliki kekhawatiran valid terkait penggunaan aplikasi kamera web (*webcam*), takut jika rekaman video, wajah, atau situasi kamar anak mereka secara diam-diam ditransmisikan dan disimpan di peladen awan (*cloud server*) milik pihak ketiga yang tidak bertanggung jawab.

Untuk meredam kekhawatiran tersebut dan menjamin kepatuhan pada undang-undang perlindungan data daring anak, arsitektur "Live Puzzle" dibangun secara murni tanpa dukungan peladen belakang (*backend-less architecture*). Pemrosesan algoritma kecerdasan buatan, termasuk penarikan matriks koordinat sendi jari dan deteksi batas wajah dari pustaka *MediaPipe WebAssembly*, dieksekusi seratus persen di dalam memori peramban gawai milik klien (pemain) secara luring atau *offline* (*client-side edge computing*). 

Pada perancangan jaringan, aplikasi hanya akan melakukan kontak jaringan luar (*HTTP request*) sekali di awal waktu (*initial loading*) semata-mata untuk mengunduh berkas statis (seperti antarmuka HTML, logika *JavaScript*, model AI MediaPipe berekstensi `.task`, dan aset suara). Setelah berkas-berkas tersebut bersarang di dalam memori tembolok peramban (*browser cache*), sistem akan memutus siklus komunikasi eksternal. Tidak ada satu pun bingkai (*frame*) piksel dari aliran kamera video yang diserialisasi apalagi dikirimkan keluar dari mesin peramban pengguna. Desain tertutup (*sandboxed design*) ini secara inheren mustahil untuk melanggar privasi visual anak-anak, menjadikan platform permainan edukasi ini sangat aman untuk disebarkan secara publik tanpa risiko kebocoran data pelacakan biometrik.

---

### HALAMAN 57: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

### 3.11 Transformasi Dokumen Menjadi Perancangan Buku Tutorial

Sebagai pembeda yang paling esensial dibandingkan dengan tugas perancangan perangkat lunak pada umumnya, laporan akhir proyek "Live Puzzle" ini memiliki luaran (*output*) sekunder yang amat penting, yaitu penyusunan draf **Buku Tutorial**. Tujuan dari draf ini bukan sekadar menjadi pameran teknis, melainkan medium pemindahan wawasan (*knowledge transfer*) terapan yang dirancang agar dapat diadaptasi, dibaca, dan dipraktikkan langsung oleh komunitas pendidik anak usia dini, mahasiswa pengembang *frontend* pemula, hingga akademisi lintas disiplin.

Untuk mencapai target luaran tersebut, struktur desain *Buku Tutorial* harus dirancang sedari fase analisis. Penulisan kode sumber (*source code*) dalam aplikasi ini diwajibkan menyertakan komentar baris (*inline comments*) berformat JSDoc yang sangat deskriptif pada setiap fungsi krusial. Selain itu, perancangan modul dipecah menjadi modul-modul berskala mikro agar mempermudah pembagian bab (*chaptering*) pada saat pencetakan buku. 

Misalnya, bab pendahuluan di *Buku Tutorial* hanya akan meminta pembaca untuk menampilkan video murni dari *webcam* menggunakan *React Hooks*. Kemudian, bab selanjutnya perlahan-lahan menuntun pembaca untuk menempelkan siluet matriks *MediaPipe* di atas video tersebut. Pendekatan bertahap (*step-by-step scaffolding*) ini mencegah pembaca pemula mengalami kelebihan beban kognitif (*cognitive overload*). Seluruh model diagram *Unified Modelling Language* (UML) dan sekumpulan sketsa alur cerita (*Storyboard*) yang dibahas dalam bab ini juga dipersiapkan sebagai sisipan ilustrasi bab guna memperkaya visualisasi buku, sehingga teori pemrograman tidak terasa mengintimidasi bagi pembaca non-teknis.

---

### HALAMAN 58: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

**3.11.1 Strategi Transfer Pengetahuan Lintas Disiplin**
Tantangan terbesar dalam mengonversi laporan sistem pakar teknis menjadi sebuah bahan ajar pedagogis adalah perbedaan diksi (kosakata). Seorang perancang antarmuka web sangat fasih dengan terminologi seperti *Virtual DOM*, *asynchronous promise*, maupun *type casting* pada *TypeScript*. Sebaliknya, target pembaca *Buku Tutorial* kelak, yang mungkin berlatar belakang sebagai guru Pendidikan Anak Usia Dini (PAUD), akan lebih akrab dengan terminologi stimulasi sensorik, motorik halus, dan rentang perhatian anak (*attention span*).

Untuk menjembatani jurang antar-disiplin ini, setiap implementasi logika dalam perancangan aplikasi harus diterjemahkan fungsinya secara psikologis. Sebagai contoh konkret, pada bab *Buku Tutorial* yang mengajarkan penulisan fungsi membesarkan objek atau mencerahkan warna *puzzle* saat tersentuh (*hover*), penulis tidak hanya membahas metode fungsi sintaksis `onMouseEnter`, tetapi juga secara eksplisit menguraikan alasan pedagogisnya: *"Pendaran animasi ini krusial untuk memberikan umpan balik afirmatif pada otak anak balita, meyakinkan mereka secara instan bahwa lambaian tangannya di udara baru saja berhasil terdeteksi, sehingga meminimalkan potensi frustrasi."* Penggabungan rasionalisasi psikologi anak di dalam instruksi penulisan blok-blok kode pemrograman *React* inilah yang akan mendongkrak nilai tambah buku tutorial menjadi panduan edukasi holistik berteknologi tinggi.

**[Gambar 3.4: Skema Konversi Modul Rekayasa Kode menjadi Silabus Buku Tutorial]**

---

### HALAMAN 59: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

### 3.12 Kriteria Penerimaan Sistem (*Acceptance Criteria*)

Sebelum beralih dari fase perancangan (*design*) menuju fase pemrograman inti (*implementation*), tolok ukur kesuksesan sistem harus didefinisikan secara tegas melalui Kriteria Penerimaan Sistem (*System Acceptance Criteria*). Kriteria ini berfungsi sebagai landasan pakem saat melakukan pengujian unit (*unit testing*) dan pengujian kotak hitam (*black-box testing*) pada tahap akhir pengembangan nanti.

Kriteria keberhasilan untuk proyek "Live Puzzle" ditetapkan pada empat parameter utama:
1. **Responsivitas Inferensi (Kelancaran Lambaian)**: Modul *Computer Vision* dari MediaPipe Tasks-Vision harus mampu mengenali kerangka 21 titik jari telapak tangan dengan *delay* (jeda waktu latensi) yang nyaris tidak kasat mata oleh manusia. Pergerakan bayangan potongan alfabet di kanvas harus mampu mengunci koordinat telunjuk (*tracking*) minimal pada laju 30 bingkai per detik (*Frames Per Second/FPS*) pada peramban moderen kelas menengah.
2. **Stabilitas Deteksi Pencubitan Udara**: Algoritma rumusan jarak Euklides harus sanggup menyaring (*filtering*) gerakan meremas/menggenggam jari (*pinch*) yang disengaja, serta tidak mudah terpicu tanpa niat (*false positive*) saat jari pemain sekadar menyilang satu sama lain di depan lensa.
3. **Imunitas Skala Jarak**: Pengenalan matriks *AI* harus tetap berfungsi optimal dan ukuran rasio kepingan *puzzle* harus menyesuaikan secara logis, terlepas dari apakah anak berdiri sejauh satu meter dari laptop maupun berada sangat dekat dengan ponsel pintar mereka.
4. **Resiliensi Silang-Layar (*Cross-Browser Resilience*)**: Tampilan antarmuka grafis permainan tidak boleh hancur atau bertumpuk ketika diakses dari peramban yang berbeda-beda, seperti *Google Chrome*, *Mozilla Firefox*, maupun *Safari* di ekosistem Apple.

---

### HALAMAN 60: BAB III - ANALISIS & PERANCANGAN SISTEM (Lanjutan)

### 3.13 Kesimpulan Bab III

Keseluruhan uraian pada Bab III ini menyajikan kerangka perancangan komprehensif bagi proyek "Live Puzzle". Dimulai dari penetapan analisis kebutuhan fungsional dan non-fungsional, arsitektur aplikasi telah dibingkai secara solid sebagai sebuah *Single Page Application* yang mengedepankan keamanan privasi anak dengan pemrosesan deteksi gerakan secara luring (*offline*) di dalam peramban, tanpa melibatkan transmisi peladen awan. 

*Game Design Document* (GDD) telah menguraikan mekanika aturan permainan tanpa batas kekalahan (*no fail state*) yang diadaptasi khusus demi kesehatan psikologis balita. Melalui pemodelan *Unified Modelling Language* (UML) dan visualisasi kerangka panel berurutan (*Storyboard*), aliran data asinkron antara antarmuka React.js, *Canvas* render grafis HTML5, serta mesin prediksi titik sendi kerangka tangan MediaPipe telah dipetakan dengan cermat. Lebih dari sekadar rekayasa peranti lunak, bab ini juga menanamkan pedoman *UI/UX* anak-anak, pengaturan aset multimedia berekstensi *SVG* dan *Web Audio API*, dan strategi penyusunan *Buku Tutorial*. 

Penyusunan kerangka arsitektural logis pada fase analisis dan perancangan ini berperan sebagai pilar yang esensial. Seluruh fondasi teori, formula perhitungan matematis jarak Euklides, dan sketsa antarmuka visual yang terangkum pada bab ini siap untuk dieksekusi ke dalam baris-baris kode struktur *TypeScript* pada fase berikutnya, yakni Bab IV: Implementasi Sistem.

---
