# IMPLEMENTASI HALAMAN 61 - 70 (BAB IV: IMPLEMENTASI SISTEM)

Dokumen ini berisi draf akademik lengkap untuk Halaman 61 hingga 70 yang merupakan awal dari **BAB IV**. Setiap halaman ditargetkan memiliki kepadatan narasi sekitar 300-350 kata per halaman.

---

### HALAMAN 61: BAB IV - IMPLEMENTASI SISTEM

## BAB IV
## IMPLEMENTASI SISTEM

### 4.1 Lingkungan Implementasi Sistem

Fase implementasi sistem merupakan tahap krusial di mana cetak biru (*blueprint*) dan desain logika yang telah dirumuskan pada Bab III direalisasikan ke dalam baris-baris kode program (*source code*). Karena "Live Puzzle" dibangun sebagai sebuah purwarupa fungsional untuk *Buku Tutorial*, spesifikasi lingkungan pengembangan (*development environment*) yang digunakan harus didokumentasikan secara rinci agar para pengembang pemula dan guru PAUD dapat mereplikasi (*reproduce*) lingkungan kerja yang identik.

Lingkungan implementasi sistem terbagi ke dalam dua ranah spesifikasi utama: perangkat keras (*Hardware*) dan perangkat lunak (*Software*). Pemilihan komponen-komponen ini didasari oleh kebutuhan komputasi minimum untuk menjalankan pelatihan ringan atau inferensi model kecerdasan buatan (*MediaPipe Tasks-Vision*) secara seketika (*real-time*) di dalam peramban lokal, sekaligus untuk melakukan kompilasi berkas *TypeScript* (*transpiling*) menjadi *JavaScript* statis melalui perangkat bundel *Vite*.

**4.1.1 Spesifikasi Perangkat Keras (*Hardware*)**
Dalam proses penulisan kode dan kompilasi (*build*), pengembang menggunakan sebuah unit komputer jinjing (laptop) kelas menengah dengan rincian spesifikasi sebagai berikut:
1. **Unit Pemroses Sentral (CPU)**: Prosesor berinti ganda (*Dual-Core*) atau lebih dengan kecepatan dasar minimum 2.4 GHz. Spesifikasi ini mutlak diperlukan mengingat proses penarikan matriks kerangka (*skeleton*) dari *frame* video membebani siklus prosesor secara konstan (60 kali per detik).
2. **Memori Akses Acak (RAM)**: Kapasitas memori utama sebesar 8 Gigabyte (GB). Kapasitas ini memastikan kelancaran saat peramban web (*Google Chrome*), penyunting teks (*Visual Studio Code*), dan peladen lokal pengembangan (*Node.js local server*) berjalan secara bersamaan.
3. **Unit Pemroses Grafis (GPU)**: Kartu grafis terintegrasi (*Integrated Graphics*) yang mendukung akselerasi *WebGL*. Akselerasi grafis perangkat keras (*hardware acceleration*) pada peramban memungkinkan perenderan elemen HTML5 *Canvas* secara paralel tanpa mencekik CPU utama.
4. **Periferal Sensor (Webcam)**: Kamera web terintegrasi atau eksternal yang mendukung pengambilan resolusi gambar minimum *VGA* (640x480 piksel) pada 30 FPS.

---

### HALAMAN 62: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

**4.1.2 Spesifikasi Perangkat Lunak (*Software*)**
Sedangkan dari sisi sistem operasi dan fondasi *framework*, berikut adalah spesifikasi perangkat lunak yang diinstal sebagai kerangka kerja pengembangan aplikasi:
1. **Sistem Operasi**: Windows 11 (64-bit), yang menyediakan kompatibilitas luas terhadap berbagai peramban modern.
2. **Lingkungan Eksekusi Server (*Runtime*)**: *Node.js* (versi LTS atau *Long Term Support*). Kehadiran *Node.js* wajib ada karena digunakan sebagai motor penggerak manajer paket lokal (*NPM / Node Package Manager*) untuk mengunduh pustaka-pustaka pihak ketiga.
3. **Pustaka Utama *Frontend***: *React.js* versi 18. Versi ini dipilih karena arsitektur perenderan barunya (*Concurrent React*) sangat efisien dalam menangani pembaruan antarmuka asinkron tanpa memblokir benang utama (*main thread*) peramban.
4. **Alat Pembuat Bundel (*Build Tool*)**: *Vite* digunakan sebagai pengganti *Create React App* (CRA) atau *Webpack* konvensional. *Vite* menawarkan waktu pemuatan peladen lokal (*Hot Module Replacement*) yang instan berkat mekanisme ESM (*ECMAScript Modules*) bawaan peramban, sangat ideal untuk menguji pembaruan posisi *puzzle* secara kilat.
5. **Bahasa Pemrograman**: *TypeScript*, diaktifkan secara ketat (*strict mode*) guna menekan potensi galat (*error*) tipe data sebelum aplikasi dijalankan.
6. **Kecerdasan Buatan**: Paket *NPM* dari `@mediapipe/tasks-vision`, secara spesifik digunakan untuk menelan model berekstensi `.task` dari modul *Hand Landmarker*.
7. **Penyunting Teks (IDE)**: *Visual Studio Code* (VS Code) dengan ekstensi penganalisis kode (*ESLint* dan *Prettier*) untuk menjaga standar kerapian penulisan kode.

Dengan lingkungan perangkat lunak dan keras di atas, segala fondasi awal yang akan dipaparkan dalam buku panduan dapat dieksekusi secara mulus, stabil, dan jauh dari kendala inkompatibilitas pustaka (*library conflict*).

---

### HALAMAN 63: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

### 4.2 Inisialisasi Proyek dan Pengaturan Lingkungan (Setup)

Sebagai sebuah proyek yang disusun untuk dipublikasikan sebagai purwarupa referensi, langkah implementasi kode pertama yang dilakukan adalah melakukan inisialisasi basis kode (*codebase*) yang bersih. Langkah ini mencerminkan instruksi bab pertama pada *Buku Tutorial*. 

Penciptaan kerangka aplikasi tidak lagi dilakukan secara manual dengan menulis berkas `index.html` kosong. Berbekal antarmuka baris perintah (*Command Line Interface / CLI*), pengembang memanggil modul eksekusi *Node.js* melalui terminal sistem operasi. Perintah yang dijalankan adalah implementasi skrip inisialisasi dari *Vite*: `npm create vite@latest live-puzzle -- --template react-ts`.

Perintah satu baris di atas secara magis dan seketika akan mengkonstruksi satu set direktori proyek lengkap. Di dalam direktori baru tersebut, perancang sistem menginstal pustaka-pustaka dependensi eksternal yang dibutuhkan melalui perintah `npm install`. Di tahap ini pulalah paket pustaka inti, yakni MediaPipe untuk pengolahan komputasi visual, disuntikkan ke dalam direktori modul proyek melalui baris perintah sekunder: `npm install @mediapipe/tasks-vision`.

Setelah semua bahan baku program terkumpul, peladen pengembangan dijalankan secara luring (*localhost*) menggunakan instruksi `npm run dev`. Mulai titik ini, sistem pemantau perubahan kilat (*Hot Module Replacement*) dari Vite akan aktif. Setiap kali pengembang menyimpan berkas *TypeScript* (menekan CTRL+S), aplikasi akan secara otomatis menyegarkan peramban dalam hitungan milidetik. Karakteristik pemrograman yang reaktif inilah yang membuat pengembangan arsitektur *SPA* (Single Page Application) berjalan sangat gesit, sehingga mempermudah validasi prototipe mekanika *puzzle* secara berulang (*Agile iteration*).

---

### HALAMAN 64: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

### 4.3 Implementasi Komponen Antarmuka (User Interface)

Sesuai dengan konsep pemecahan modul berbasis komponen (seperti yang telah direncanakan di dalam *Game Design Document* pada Bab III), implementasi kode antarmuka dipilah-pilah. Hal yang pertama dirajut adalah Komponen Induk (*Root Component*), yaitu berkas `App.tsx`. 

Berkas `App.tsx` ini tidak diisi dengan ratusan baris kode pengaturan kamera, melainkan hanya bertindak sebagai gerbang pengatur lalu lintas layar (*router* / navigasi penampil status layar). Di dalam berkas ini, dideklarasikan sebuah fungsi variabel memori (*React Hook: useState*) bernama `gameState`. Variabel ini bertugas mencatat di mana posisi pengguna saat ini: apakah di "MENU", "KALIBRASI", "BERMAIN", atau "SKOR". 

**[Gambar 4.1: Cuplikan Struktur Komponen Induk pada Antarmuka React]**

Berdasarkan status `gameState` tersebut, *App.tsx* menggunakan metode *Conditional Rendering* (perenderan bersyarat) untuk merender komponen turunan yang spesifik. Misalnya, ketika status berada di "MENU", sistem murni hanya merender antarmuka `MainMenuComponent.tsx`. Di dalam antarmuka menu ini, disematkan dua tombol vektor berukuran besar: "MULAI BERMAIN" dan "PAPAN PERINGKAT". Tombol ini dirancang dengan pendeteksi acara (*Event Listener*) statis `onClick`. 

Begitu tombol "MULAI BERMAIN" disentuh atau diklik menggunakan *mouse* konvensional, komponen anak ini akan memancarkan sinyal umpan balik (*callback*) ke komponen induk. Komponen induk merespons dengan mengubah status `gameState` menjadi "BERMAIN". Secara seketika (kurang dari sepersekian detik), struktur peramban membuang (*unmount*) komponen menu dari *Virtual DOM*, lalu menanamkan (*mount*) komponen baru bernama `GameArenaComponent.tsx`. Pendekatan deklaratif yang bersih inilah yang memastikan transisi perpindahan layar berjalan bebas dari kedipan layar (*flicker*) atau waktu muat ulang halaman kosong beranda berwarna putih.

---

### HALAMAN 65: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

**4.3.1 Implementasi Gaya Visual (Styling & CSS)**
Implementasi logika navigasi komponen tidak akan bermakna jika tampilannya tidak ramah bagi psikologis visual balita prasekolah. Oleh karenanya, presentasi antarmuka "Live Puzzle" dilapisi oleh struktur Lembar Gaya Bertingkat (*Cascading Style Sheets / CSS*). Guna mempercepat penulisan dekorasi antarmuka tanpa harus berpindah-pindah berkas secara konstan, implementasi gaya menggunakan kelas utilitas yang fungsional (*Utility-First CSS*). 

Semua elemen tombol dihias dengan atribut tepi melengkung (*border-radius*) bernilai besar, sehingga tombol tidak membentuk sudut 90 derajat yang terkesan kaku layaknya aplikasi formulir kantoran. Properti pewarnaan latar belakang difokuskan pada spektrum warna primer dan sekunder yang menonjol (*solid vibrant colors*), seperti kuning matahari atau biru langit terang. 

Selain warna statis, CSS juga digunakan untuk merumuskan interaksi berkedip ringan (*micro-animations*) dengan mengimplementasikan atribut `transform: scale(1.05)` saat tombol disentuh (*hover state*). Skrip gaya (*stylesheet*) ini juga diberi properti pendaran cahaya atau bayangan di belakang objek (*drop shadow*). Kombinasi warna terang dan bayangan tebal ini menciptakan ilusi ruang (tiga dimensi tiruan) pada kepingan *puzzle* atau antarmuka. Dengan memisahkan kepingan huruf alfabet dari latar belakang layar (*webcam*) melalui ilusi bayangan ini, mata anak prasekolah mampu membedakan dengan jelas objek mana yang bisa mereka genggam di udara, dan area mana yang sekadar berupa cermin video diri mereka sendiri. Semuanya dilakukan sepenuhnya menggunakan aturan *CSS* modern yang disokong perangkat keras grafis bawaan gawai pengguna.

---

### HALAMAN 66: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

### 4.4 Implementasi Permintaan Akses Modul Kamera

Tantangan operasional paling krusial pasca perenderan menu antarmuka adalah menyambungkan peramban perangkat lunak web dengan perangkat keras optik dari gawai pengguna, yaitu *Webcam*. Pada era peramban modern yang memprioritaskan keamanan ketat, sebuah situs web tidak diperkenankan mencuri rekam jejak video secara sembunyi-sembunyi. Pengembang harus merangkai kode JavaScript agar sistem web memohon izin eksplisit terlebih dahulu kepada pengguna sesaat setelah tombol "MULAI BERMAIN" ditekan.

Proses permohonan akses hak istimewa ini diimplementasikan di dalam fungsi yang dibungkus oleh blok perintah asinkron (*asynchronous promise*). Ketika antarmuka `GameArenaComponent.tsx` dimuat (*mounted*) untuk pertama kalinya ke layar (memicu siklus *React Hook: useEffect*), sebuah perintah spesifik diluncurkan memanggil antarmuka program bawaan HTML5: `navigator.mediaDevices.getUserMedia()`. 

Panggilan *API* ini disisipi dengan parameter kriteria paksa (*constraints*). Dalam aplikasi "Live Puzzle", sistem memerintahkan peramban untuk mengaktifkan video beresolusi sedang dan secara khusus memberikan nilai mutlak mematikan (*false*) pada penangkapan audio lokal (mikrofon gawai). Keputusan menolak perekaman mikrofon ini diambil demi alasan performa; *MediaPipe Tasks-Vision* adalah model penganalisis grafis visual, ia tidak memerlukan sama sekali masukan frekuensi pita suara. Mengaktifkan mikrofon secara sia-sia hanya akan menggerus daya baterai pengguna dan memicu peringatan sekuriti ekstra dari sistem operasi gawai tanpa memberikan keuntungan fungsional apapun pada alur bermain gim.

---

### HALAMAN 67: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

**4.4.1 Cuplikan Logika Asinkron Akses Media**
Berikut adalah gambaran deskriptif bagaimana blok logika otorisasi tersebut bekerja di bawah layar kaca peramban pengguna. Jika pemanggilan asinkron berhasil diselesaikan (*resolved*), sistem operasi gawai akan merespons dengan melempar sebuah *MediaStream Object* (objek aliran rekaman langsung). 

Pengembang kemudian menggunakan fitur referensi *React* (`useRef`) yang menunjuk pada elemen tag `<video>` statis di struktur *HTML*. Properti sumber aliran video (*srcObject*) dari tag video tersebut akan langsung diganti nilainya dengan *MediaStream Object* yang baru saja didapat. Di saat yang bersamaan, *CSS* digunakan untuk memastikan elemen tag `<video>` ini tetap bersemayam secara tersembunyi (ter-render di belakang layer utama), atau dalam beberapa implementasi, dirender secara kasat mata dengan properti membalikkan cermin (*mirroring/transform: scaleX(-1)*). Membalikkan tangkapan layar secara horizontal ini hukumnya mutlak; anak prasekolah yang mengangkat tangan kanannya harus melihat bayangan tangan kanan yang bergerak di sisi kanan layar komputer, demi menjaga sinapsis koordinasi ruang kognitif mereka agar tidak terbalik (*cognitive spatial disorientation*).

Apabila pengguna menolak (*deny*) permintaan keamanan saat penanda peramban muncul (*Permission Prompt*), blok kode akan jatuh pada kondisi eksepsi penangkap kesalahan (`catch block`). Aplikasi dirancang agar tidak langsung tertutup atau rusak (*crash*). Melainkan, aplikasi akan kembali (*redirect*) ke menu utama sembari memunculkan dialog spanduk peringatan santun yang menjelaskan kepada orang tua bahwa "Permainan membutuhkan akses kamera untuk menggerakkan kursor jari." Mekanisme penanganan galat (*Error Handling*) berlapis ini menjadi nilai esensial yang akan ditekankan berulang kali kelak di dalam penulisan *Buku Tutorial*.

---

### HALAMAN 68: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

### 4.5 Implementasi Otak Kecerdasan Buatan (MediaPipe *Hand Landmarker*)

Setelah aliran video *webcam* mengalir dengan lancar menembus peramban web, langkah implementasi selanjutnya adalah menanamkan "otak" kecerdasan buatan (*AI*) untuk menerjemahkan kumpulan piksel warna kulit wajah menjadi data matriks kerangka (*skeleton*). Modul yang bertanggung jawab mengemban tugas berat ini adalah *MediaPipe Tasks-Vision Hand Landmarker*.

Inisialisasi *MediaPipe* bukanlah proses yang bersifat seketika (*synchronous*). Karena model jaringan saraf tiruan (*Neural Network*) pendeteksi jari memiliki kerumitan jutaan parameter bobot (*weights*), berkas model *AI* (yang biasanya berekstensi `.task`) berukuran beberapa megabita dan harus diunduh dari peladen statis atau *CDN (Content Delivery Network)*. Memaksakan pengunduhan ini di alur utama eksekusi kode *JavaScript* akan mengakibatkan pembekuan peramban seketika (*browser freeze*). 

Oleh karenanya, otak *AI* ini dimuat secara terpisah dalam sebuah berkas isolasi atau modul inisialisator asinkron. Menggunakan pustaka *MediaPipe* standar, pengembang merumuskan kode untuk membangun kerangka modul penyelesai berkas (*FilesetResolver*). Fungsi utama modul asinkron ini adalah untuk membongkar (*decode*) modul inti *WebAssembly* (WASM) kepunyaan *MediaPipe*. *WebAssembly* adalah teknologi kompilasi aras bawah (*low-level*) yang berjalan jauh lebih secepat instruksi *JavaScript* murni. Keberadaan bahasa tingkat mesin (*WASM*) di dalam peramban inilah yang memungkinkan model pendeteksi tulang yang sangat berat tersebut bisa dijalankan pada spesifikasi prosesor gawai pas-pasan sekalipun.

---

### HALAMAN 69: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

**4.5.1 Konfigurasi Logika Model *Hand Landmarker***
Begitu fondasi *WebAssembly* sukses didekonstruksi di dalam peramban pengguna, barulah fungsi asinkron selanjutnya (pembentukan instrumen `HandLandmarker.createFromOptions`) dipanggil secara prosedural. Di dalam pemanggilan inilah pengembang aplikasi menanamkan beberapa variabel parameter spesifikasi (*options/constraints*) guna menyesuaikan kapasitas memori komputer pengguna target.

Variabel pertama yang diatur adalah `numHands`. Dalam proyek edukasi "Live Puzzle" ini, pengembang membatasi jumlah maksimum tangan yang dapat dilacak secara seketika hanya berjumlah satu tangan saja (`numHands: 1`). Meski mesin AI pada dasarnya sangat mampu melacak sepuluh tangan sekalipun yang muncul di depan layar kamera kelas secara bersamaan, pembatasan ketat menjadi satu tangan tunggal ini diambil demi dua alasan krusial. Pertama, untuk meringankan seperempat beban komputasi peramban pada gawai berspesifikasi rendah. Kedua, pembatasan satu tangan menuntun fokus anak prasekolah agar melatih koordinasi fungsi motorik satu lengan mereka untuk menyelesaikan *puzzle* terlebih dahulu (mengurangi disorientasi pilihan otak kanan/kiri saat bermain lambaian).

Variabel konfigurasi yang kedua adalah `runningMode`. Mode eksekusi mesin pelacak ditetapkan secara statis menjadi mode `"VIDEO"`. Status ini bersifat memandatkan mesin otak AI untuk mengevaluasi aliran data *webcam* sebagai serangkaian *frame* video berkesinambungan yang terkait erat satu sama lain secara sekuensial waktu (*time-series*), bukan sekadar menilai rentetan gambar foto lepas yang terpisah-pisah (`"IMAGE"` mode). Dengan memberlakukan mode video, algoritma pelacak *MediaPipe* secara otomatis mengaplikasikan metode penghalusan pergerakan bayangan (algoritma interpolasi) pada letak posisi kursor telunjuk, menghasilkan transisi pergerakan ikon di *HTML5 Canvas* yang terasa sangat mulus seperti aliran cairan.

---

### HALAMAN 70: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

**4.5.2 Integrasi Mesin *AI* ke dalam *Lifecycle* Aplikasi Web**
Fase paling kompleks dalam babak awal implementasi sistem tidak lain adalah mensinkronisasikan antara mesin *AI MediaPipe* yang telah dimuat asinkron, elemen video *HTML5* yang menyediakan *frame* tangkapan dari *webcam*, dan sistem status komponen visual dari *React.js*. Tiga ranah ini harus beroperasi layaknya roda gigi jam tangan Swiss yang presisi dan mengunci satu sama lain.

Koreografi sinkronisasi ini diimplementasikan menggunakan kombinasi fungsi referensi memori (*useRef*), pengait efek eksekusi statis (*useEffect*), serta perulangan eksekusi berbasis bingkai grafik yang disediakan peramban (*requestAnimationFrame*). Singkatnya, fungsi deteksi (*detection loop*) memanggil mesin kerangka tangan untuk membaca piksel dari elemen video tepat sebelum peramban web menggambar bingkai selanjutnya di layar komputer (*pre-render phase*). 

Jika mesin otak kecerdasan buatan mengonfirmasi adanya objek manusia (mendapatkan nilai matriks balik), fungsi rekursif tersebut langsung mengekstrak nilai koordinat sumbu X dan sumbu Y dari ruas jari telunjuk (Landmark indeks ke-8). Nilai koordinat mentah ini, yang sebelumnya bernilai desimal rasio antara 0.0 hingga 1.0, lalu dikalikan secara matematis dengan ukuran panjang serta lebar asli jendela peramban pengguna agar nilai tersebut dapat dipetakan secara absolut di atas sistem kordinat *HTML5 Canvas*. Perhitungan matematika proporsi ruang yang berlangsung dalam kurun waktu nanodetik ini dieksekusi secara ketat tanpa henti. Berkat arsitektur logika bersiklus inilah, ikon kursor kecil di atas kanvas terlihat senantiasa menempel lekat pada lekukan ujung jari pemain, menghasilkan imersi permainan sentuh-udara tanpa sensor fisik tambahan yang sungguh menawan.

---
