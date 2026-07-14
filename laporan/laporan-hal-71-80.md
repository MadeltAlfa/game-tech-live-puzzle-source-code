# IMPLEMENTASI HALAMAN 71 - 80 (BAB IV: IMPLEMENTASI SISTEM - LANJUTAN)

Dokumen ini berisi draf akademik lengkap untuk Halaman 71 hingga 80 yang merupakan penutup dari **BAB IV**. Narasi dirancang sangat padat (berkisar antara 300 hingga 375 kata per halaman) sesuai dengan kapasitas margin kertas A5.

---

### HALAMAN 71: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

### 4.6 Implementasi Logika *Gameplay* (Mekanisme *Drag-and-Drop* Udara)

Jantung interaktivitas dari aplikasi "Live Puzzle" tidak hanya berhenti pada kemampuan sistem mendeteksi ujung jari pemain, melainkan bagaimana sistem dapat menerjemahkan gestur tersebut menjadi mekanisme kendali permainan yang konkret. Implementasi mekanisme seret-dan-jatuhkan (*drag-and-drop*) di udara menuntut penggabungan yang sangat presisi antara koordinat spasial tiga dimensi dari kecerdasan buatan dengan sistem koordinat dua dimensi dari kanvas peramban web (*browser canvas*). 

Dalam penulisan kode *TypeScript*, ketika jarak Euklides (*Euclidean distance*) antara ibu jari dan jari telunjuk terbaca lebih kecil dari nilai ambang batas (*threshold* yang ditetapkan pada angka desimal 0.05), fungsi internal bertajuk `handlePinch` akan terpicu secara seketika. Fungsi ini mula-mula akan mengunci posisi *X* dan *Y* absolut dari jari telunjuk. Nilai koordinat mentah ini, yang awalnya direpresentasikan oleh MediaPipe sebagai rasio persentase layar (misalnya 0.5 untuk letak di tengah-tengah layar), langsung dikalikan dengan atribut `window.innerWidth` dan `window.innerHeight`. Operasi matematis linier ini membuahkan kordinat piksel absolut, sehingga jika telunjuk anak berada persis di tengah layar monitor laptop beresolusi 1920x1080, variabel status posisi jari telunjuk di dalam kerangka *React* akan seketika tercatat pada koordinat [960, 540]. 

Setelah koordinat kursor udara ini didapatkan, langkah berikutnya adalah mencocokkannya dengan daftar posisi semua potongan kepingan alfabet (*puzzle pieces*) yang sedang bertebaran secara acak di latar layar. Logika program akan melakukan perulangan (*looping*) melewati himpunan data (*array*) posisi huruf-huruf tersebut. Pada setiap iterasi perulangan, algoritma mengevaluasi apakah titik koordinat jari anak jatuh tepat di dalam dimensi panjang dan lebar batas luar (*bounding box*) dari sebuah kepingan huruf. Jika kondisi tumpang tindih (*overlap*) ini bernilai benar (*true*), maka status kepemilikan kepingan huruf tersebut berubah menjadi `isDragged = true`. Mulai saat itu, pembaruan posisi kepingan huruf tidak lagi dikendalikan oleh fungsi fisika inersia, melainkan posisinya sepenuhnya dipaksa untuk meniru (*binding*) nilai kordinat jari anak, menciptakan ilusi visual seolah-olah huruf tersebut sedang menempel pada jari anak meskipun tidak ada sentuhan fisik ke layar monitor sama sekali. Mekanika komputasi ilusi optik ini menjadi salah satu daya pikat paling magis bagi anak usia prasekolah.

---

### HALAMAN 72: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

**4.6.1 Pendeteksian Tumbukan Area Bidik (*Collision Detection*)**
Tantangan rekayasa piranti lunak (*software engineering*) berikutnya setelah huruf sukses menempel di ujung kursor jari anak adalah membangun mekanisme validasi. Sistem web harus mampu mengevaluasi kapan dan di mana anak melepaskan cubitannya, serta memutuskan apakah posisi jatuhnya objek tersebut berhak mendapat penilaian benar atau salah. Implementasi ini dikelola melalui teknik kalkulasi pendeteksian tumbukan (*collision detection*) berbasis kotak batas ekuatorial (*Axis-Aligned Bounding Box / AABB*).

Dalam struktur *Game Design Document* yang diterjemahkan ke *TypeScript*, layar permainan direpresentasikan secara logis memiliki beberapa area siluet transparan berwujud kerangka hewan. Setiap kerangka siluet alfabet ini memiliki titik pusat koordinat target pendaratan (*target landing coordinate*). Ketika algoritma MediaPipe membaca pelebaran jarak ruang antara ibu jari dan telunjuk (melebihi *threshold* 0.05), fungsi internal komponen *React* akan serta-merta memancarkan *event* pemanggilan ulang bernama `onRelease`. 

Pada saat pemanggilan *event* ini dieksekusi, sistem dengan sigap membekukan (*freeze*) posisi kepingan huruf yang sedang diseret di udara. Selanjutnya, kode penguji tabrakan diaktifkan untuk mengalkulasi jarak Euklides antara titik tengah huruf yang sedang terlepas di udara dengan titik tengah siluet kotak pendaratan targetnya. Algoritma AABB tidak menuntut akurasi milimeter yang absolut; perancang sistem sengaja menyisipkan kelonggaran rentang toleransi radial sebesar 50 hingga 80 piksel (bervariasi mengikuti ukuran lebar jendela peramban). Parameter toleransi pendaratan yang lebar ini bukanlah sebuah cacat ketelitian algoritma (seperti kelemahan presisi *floating point*), melainkan sebuah implementasi desain inklusif (*inclusive design*) yang disengaja. Pengembang menyadari secara penuh bahwa keterampilan motorik lengan anak balita berusia 4-6 tahun sangat rentan mengalami getaran atau tremor minor saat berinteraksi dengan sensor non-fisik di udara. Pendekatan toleransi pendaratan (*snap snapping tolerance*) ini menjaga agar balita tidak merasa terhukum dan frustrasi hanya karena mereka keliru dalam hitungan beberapa piksel dari kotak siluet target, merawat motivasi psikologis mereka untuk terus belajar.

---

### HALAMAN 73: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

**4.6.2 Validasi Posisi Penguncian Target (*Snap-to-Grid*)**
Sesaat setelah fungsi pendeteksian tumbukan (*collision detection*) memvalidasi bahwa jarak jatuhnya huruf berada dalam batas radius toleransi pendaratan (kurang dari 80 piksel), maka blok kode pemrograman beralih mengeksekusi mekanisme validasi identitas. Sistem memastikan bahwa huruf alfabet yang dibawa (misalnya kepingan huruf "S") dicocokkan pada kerangka siluet yang tepat (slot untuk huruf "S"). Jika validasi pencocokan *String* tipe karakter ini mengembalikan nilai *false* (salah slot), maka algoritma penganimasi (*animation engine*) CSS Transition akan langsung mementalkan huruf tersebut ke letak acak posisi awalnya di sudut bawah layar, ditemani animasi bergetar (*shake animation*) singkat sebagai penanda umpan balik kesalahan gerak.

Sebaliknya, jika validasi *String* tersebut membuahkan nilai benar (*true*), fungsi pendaratan penguncian (*snap-to-grid function*) segera dipicu oleh mesin React. Properti kordinat X dan Y pada objek huruf yang berada di dalam *Virtual DOM* akan diretas (di-*overwrite*) secara paksa agar nilai angkanya sama persis dengan nilai koordinat titik pusat dari siluet tujuannya. Modifikasi data ini memunculkan transisi pergeseran magis di mana huruf yang dilepaskan secara melenceng tiba-tiba tersedot, meluncur cepat, dan terpasang sempurna presisi menutupi siluet abu-abu di atas kanvas. 

Bersamaan dengan penyelarasan koordinat tersebut, objek status komponen (*Component State*) untuk huruf itu dimodifikasi sehingga properti boolean `isLocked` berubah wujud menjadi `true`. Kepingan *puzzle* huruf yang telah berstatus terkunci akan kebal dan resistan terhadap seluruh gangguan interaksi di masa depan; ia tidak bisa lagi ditarik keluar, dicubit ulang, atau dihancurkan oleh pemain hingga level permainan usai. Pada detik persis ketika nilai boolean terkunci ini dikonfirmasi ke dalam repositori *Memory State* pusat antarmuka, *browser* akan menembakkan animasi perayaan kecil (berupa efek kembang api kepingan piksel atau bintang jatuh yang berpusat dari koordinat huruf) untuk membanjiri indera penglihatan anak balita dengan rangsangan hormon dopamin seketika atas pencapaian berharganya. Implementasi bertingkat ini menempatkan arsitektur gim melampaui produk pameran belaka menjadi instrumen edukasi interaktif.

---

### HALAMAN 74: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

### 4.7 Implementasi Reproduksi Suara dengan *Web Audio API*

Rangsangan visual berupa kelap-kelip animasi kembang api belumlah memadai untuk merengkuh atensi psikologis anak secara paripurna tanpa kehadiran umpan balik rangsangan auditori. Dalam permainan interaktif masa kini, suara (audio) adalah jembatan sinapsis terpenting kedua setelah pandangan mata. Implementasi modul pemutaran audio di dalam lingkungan web sering kali menghadapi rintangan klasikal, yakni penundaan waktu jeda (*audio delay / latency*). Metode peninggalan lawas berupa penyematan tag `<audio>` pada dokumen HTML sangat rawan mengalami kemacetan pemutaran (tidak langsung berbunyi ketika *event* terjadi) akibat ketergantungan tag tersebut pada sinkronisasi pembacaan cakram keras gawai. Penundaan pemutaran suara sesingkat 200 milidetik dapat memutus rantai ilusi bahwa anak sendirilah yang memicu suara tersebut melalui gerak tubuhnya.

Untuk mengatasi momok latensi, implementasi suara pada "Live Puzzle" dibangun secara murni di atas fondasi standar HTML5 tingkat rendah (*low-level*), yakni *Web Audio API*. Kerangka kerja antarmuka (*Interface*) ini menjanjikan reproduksi modulasi suara dengan *latency* nol mutlak. Pada saat komponen halaman arena dimuat (*mounted*), instrumen penyedia konteks suara (`new AudioContext()`) dideklarasikan di latar belakang. Bersamaan dengan pengunduhan matriks *MediaPipe*, sistem mengirim permintaan (*XMLHttpRequest* asinkronus) ke direktori lokal peladen `/assets/sounds/` guna menyedot fail berkas audio berekstensi ringan, `.mp3` atau `.ogg`.

Berkas-berkas suara murni (berupa instrumen musik *Bossa Nova*, suara letupan gelembung *bloop*, serta dentingan harpa *ting* yang merepresentasikan pencapaian) didekodekan seketika lalu disimpan lekat-lekat di dalam tembolok peramban (*ArrayBuffer* RAM), bukan lagi di dalam media penyimpanan lokal. Ketika telunjuk sang anak terekam mencubit kepingan aksara di udara, fungsi pemanggilan pemicu `audioContext.play()` dilontarkan. Karena struktur data gelombang suara sudah siaga di dalam *RAM*, peramban dapat mereproduksi dentingan ke sepiker eksternal nyaris bersamaan dengan sepersekian milidetik yang sama saat kepingan objek *puzzle* bergerak di layar. Harmoni penggabungan antara *Web Audio API* berkinerja tinggi, algoritma *collision detection*, serta matriks pelacak kerangka tulang inilah yang menciptakan manifestasi pengalaman bermain serealistis perangkat lunak instalasi bawaan sistem (*Native OS application*).

---

### HALAMAN 75: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

### 4.8 Implementasi Manajemen Fase Akhir Permainan (*Win Condition*)

Fase puncak dari suatu putaran iterasi permainan terletak pada mekanisme validasi kemenangan (*Victory Validation*). Mengakhiri permainan bukan sekadar urusan memberikan medali digital, melainkan menuntut manajemen penghentian sistem yang sangat rapi. Di dalam ekosistem React.js, status kepingan alfabet yang berjumlah ganda direpresentasikan ke dalam sebuah susunan tatasusunan data (*Array of Objects*), di mana masing-masing entitas objek aksara dibekali dengan status kepemilikan khusus. 

Setelah sebuah aksara sukses mendarat secara presisi dan variabel `isLocked` diubah menjadi `true`, fungsi rekursif pemantau keadaan (*State Watcher*) yang dibungkus di dalam kerangka *React useEffect* segera terbangun dari mode siaganya. Kode pengawas ini melempar evaluasi iterasi pada panjang larik tatasusunan objek alfabet. Jika metode turunan `Array.every()` melaporkan bahwa seratus persen elemen huruf (dari indeks urutan pertama hingga indeks posisi terakhir pada susunan kata, semisal "S-I-N-G-A") telah tertanam sempurna dan mengantongi bendera berstatus `true`, maka kerangka aplikasi mendeklarasikan peristiwa puncak pemicuan keadaan menang (*Win Condition Triggered*). 

Menyusul pengesahan tersebut, serangkaian perhentian proses komputasi yang radikal diimplementasikan dengan tertib. Algoritma perulangan tak terhingga *requestAnimationFrame* yang mengatur kursor kecerdasan buatan dimatikan (*break loop*) secara permanen guna menghentikan *CPU* peramban agar lekas mendingin. Setelahnya, komponen layar panggung permainan (*Gameplay Screen Component*) digugurkan seketika, dan sebagai penggantinya, komponen kemenangan akhir (*Victory Board Component*) segera direpresentasikan di atas *Virtual DOM*. Layar penutup ini secara teatrikal merender rentetan taburan konfeti digital berkat dukungan pustaka *React Canvas Confetti*, menghadirkan papan selebrasi berisi keterangan waktu pemecahan rekor, serta sebuah tombol navigasi raksasa dengan bayangan berdimensi tinggi yang mengundang anak untuk segera menekan tuas "Bermain Sekali Lagi!". Rangkaian alur logis yang berujung pada resolusi penutup inilah yang menuntaskan pengalaman psikologis siklus gamifikasi edukasi secara paripurna bagi sang balita.

---

### HALAMAN 76: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

### 4.9 Perekaman Ketahanan Data (*Persistence*) pada *Local Storage*

Sebuah karya permainan edukatif tidak akan memantik jiwa gigih dan hasrat untuk meningkatkan kemampuan daya kognisi (*cognitive replayability*) jika seluruh rekaman prestasi anak musnah terhapus begitu saja tatkala jendela tab peramban ditutup oleh sang guru pengawas. Namun, mengintegrasikan sistem basis data peladen terpusat (*cloud backend SQL/NoSQL*) tentu menciderai pedoman perancangan portabilitas proyek "Live Puzzle" yang diwajibkan harus sanggup berselancar tanpa koneksi kabel maya sama sekali (*offline capabilities*). Oleh karena itu, arsitektur diimplementasikan bersandar sepenuhnya kepada Antarmuka Program Aplikasi *Web Storage* berstandar W3C, khususnya fitur spesifik `window.localStorage`.

Pada fase pemicuan keadaan menang (*Win Condition*), sistem pewaktu internal (*chronometer*) yang sejak awak mulai menghitung laju durasi bermain seketika diberhentikan. Hasil rekaman detik mentah ini (berupa bilangan bulat) dialirkan ke dalam suatu fungsi utilitas untuk disandingkan (dikomparasi) melawan rekor-rekor masa silam yang tertimbun di dalam repositori gawai. Proses penulisan dan pembacaan data memanfaatkan sintaks bawaan `JSON.parse` serta `JSON.stringify`. Karena `localStorage` murni merespons kamus penyimpanan berbasis tipe data teks mentah (*string*), setiap riwayat peringkat harus terlebih dahulu dikonversi menjadi format struktur data seragam (*JavaScript Object Notation*) yang memuat label identitas anak semu serta perolehan waktu emasnya.

Algoritma pengurutan data (*Sorting Algorithm*) sederhana diimplementasikan dengan landasan metode *Descending/Ascending* agar peramban selalu merender urutan lima peraih penyelesaian teka-teki tercepat di tangga Papan Peringkat Menu Utama (*Main Menu Leaderboard*). Kemampuan penyimpanan lokal permanen ini mengeliminasi secara absolut segala persyaratan instalasi peranti lunak mahadatabases. Bagi pendidik taman prasekolah masa depan, fitur cemerlang ini bermakna bahwa sebuah peladen peramban tablet murah tak bersinyal sekalipun sudah lebih dari memadai untuk difungsikan secara independen sebagai stasiun terminal turnamen asah letak spasial di pojok kelas, menyimpan seluruh daftar skor murid-murid di dalam mesin penjelajahnya hingga peladen memori gawai sengaja dibersihkan (*Clear Cache*).

---

### HALAMAN 77: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

### 4.10 Pengendalian Tetesan Memori dan Penutupan Modul (*Cleanup Phase*)

Kejatuhan terbesar (*pitfall*) yang paling sering menimpa pengembangan sistem *Web* dengan muatan *Computer Vision* ekstrem terletak pada kekurangpahaman mengendalikan siklus pembongkaran memori (*Teardown Phase*). Modul pelacakan tangkapan kamera web yang dikelola oleh *MediaDevices API* memonopoli arus interupsi antarmuka level sistem operasi secara kontinu. Apabila seorang balita keluar secara prematur dari layar panggung arena dengan menghentak tombol panah navigasi "Kembali ke Menu", mesin peramban web (*Google Chrome* atau *Safari*) tidak selamanya memiliki kecerdasan otomatis memutus suplai daya kepada perangkat modul lensa gawai tersebut; menyebabkan lampu hijau indikator *webcam* gawai terus menyala secara membahayakan, menyerot kapasitas penampungan cadangan baterai, serta memancing histeria ketakutan insiden penyadapan layar pada pihak orang tua murid.

Perbaikan absolut terhadap anomali fatal ini ditangani di dalam implementasi arsitektur peranti lunak reaktif dengan mengeksploitasi fungsi balasan kembali (*Callback Return Function*) di penutup akhir deklarasi blok *useEffect React.js*. Fungsi spesifik penumpas residu memori ini secara terminologis dijuluki fungsi *Cleanup*. Pada detik bilamana pilar struktur hirarki komponen arena bermain digusur keluar oleh komponen menu dari perantara *Virtual DOM*, *React* secara proaktif akan mengeksekusi panggilan fungsi pamungkas ini. 

Kode penumpas residu secara paksa mencari letak ikatan pita referensi jalur *MediaStream* yang tersemat pada tag kanvas `<video>`. Selanjutnya, perulangan internal diinstruksikan menyisir seluruh keping cabang rekam jejak jalur video maupun audio (`mediaStream.getTracks()`) dan menebas mati (`track.stop()`) segala sirkuit komunikasi lensa tanpa ampun. Setelah sirkuit padam, pengosongan status instrumen *MediaPipe Tasks-Vision* dieksekusi dengan perintah deklaratif `handLandmarker.close()`, menghancurkan modul *WebAssembly* dari tembolok RAM utama. Tindak tanduk pengelolaan pembasmian sampah memori (*garbage cleanup management*) berdisiplin tinggi ini menjamin keawetan masa pakai perangkat purwarupa agar senantiasa ringan dan responsif walaupun permainan edukatif ditekan ulang ratusan siklus putaran per jamnya oleh siswa-siswi secara bergantian.

---

### HALAMAN 78: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

### 4.11 Proses Kompilasi Pengemasan Berkas (*Build & Deployment*)

Langkah terminal dari siklus implementasi *software* peramban ditandai dengan transisi wujud kode mentah menjadi bundel berkas produksi siap konsumsi (*Production Ready Build*). Ribuan serpihan berkas kode *TypeScript* yang telah disusun, diwarnai deklarasi logika pemisahan modul *React Hooks* serta tata letak elemen modular vektor CSS, semestinya dipadatkan dan dirantai ukurannya karena mayoritas peladen peramban klien konvensional menolak mentah-mentah penafsiran (*parsing*) format *TypeScript* secara telanjang bulat. Untuk menundukkan prosedur penyatuan tersebut, perkakas kompilasi mutakhir bernama **Vite JS** bertindak sebagai perakit raksasa di belakang layar.

Perintah pamungkas `npm run build` dijalankan pada kerangka terminal layar baris baris (Command Line). Seketika itu, perkakas kompilator terdedikasi, *ESBuild* (inti mesin milik *Vite*), menelan mentah seluruh alur perakitan struktur berkas `src/`. Proses penyatuan sandi ini melenyapkan semua sintaks keamanan sistem pengetikan *Type-Safety*, membuang setiap karakter jarak putih spasi kosong yang tidak krusial, hingga mengamputasi fungsi-fungsi konsol uji perbaikan (*console.log debugging removal*). Teknik pemadatan ekstrem, lazim dinamai pengerdilan berkas (*Minification* dan *Uglification*), meringkas kode berlapis belasan megabita ke dalam seonggok dokumen muatan statis berekstensi HTML, *JavaScript* ES6 (*.js*), dan lembar keping gaya (*.css*) berukuran kurang dari sepuluh megabita per satu failnya. 

Tumpukan produk akhir murni yang dilahirkan di pangkuan map (direktori) berlabel `/dist` (Distribusi) tersebut kini memiliki watak yang teramat stabil, siap digotong dan dilabuhkan kepada beragam medium perantara statis seperti peladen *GitHub Pages*, *Vercel*, *Netlify*, atau semata-mata langsung dijalankan menyilang secara swadaya (tanpa akses daring) di atas piranti keras penjelajah gawai komputer jinjing para tenaga pendidik di sekolah taman prasekolah tanpa menuntut instalasi tambahan apa pun. Transisi sempurna ini menandai penyelesaian fase implementasi pengkodean perangkat lunak dasar.

---

### HALAMAN 79: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

### 4.12 Panduan Penulisan Silabus Modul Cetak Buku Tutorial 

Setelah arsitektur mesin perangkat lunak berdiri kokoh tak tertandingi di pelataran maya, fokus transisi implementasi bergeser menuju penulisan manuskrip fisik, mengingat salah satu fondasi utama tujuan berdirinya proyek raksasa "Live Puzzle" adalah pengadaan purwarupa *Buku Tutorial*. Modul buku pedoman pemrograman (*Coding Book Module*) dipercaya sebagai perantara pemindahan ilmu ke ranah pendidik anak usia dini yang bukan berlatar belakang disiplin ilmu komputer teknikal. Mengonversi algoritma jarak radius ekuatorial dan sinkronisasi rekursif *React Hook* ke bahasa tutur pedagogis mengharuskan pengenaan arsitektur strategi literatur instruksional.

Setiap belahan pecahan kode dalam perangkat lunak ini dipecah belah kembali menjadi kerangka modul babak-babak di dalam format *Buku Tutorial*. Sebuah silabus modul dikonstruksikan menggunakan prinsip tahapan berangsur-angsur (*Incremental Scaffolding Method*). Contoh manifestasi di lapangan, bab pengenalan pertama untuk calon pembaca guru tidak lantas menjejalkan sintaks *API* lensa kamera; sebaliknya, buku akan menyajikan analogi sederhana: "Mari menganggap Peramban sebagai Teater dan Komponen Web sebagai Aktornya." Ketika membahas bab implementasi MediaPipe, algoritma deteksi tulang (*skeleton landmarking*) disederhanakan penjabarannya sebagai teknik "Memasang Sarung Tangan Tak Kasatmata di Udara Kosong".

Seluruh cuplikan *source code* (sandi sumber) dipaparkan dalam bentuk bingkai kutipan terpotong yang disorot warnanya (*syntax highlighting*) agar pembaca awam dengan mudah membedakan mana entitas sebuah nilai pengubah (Variabel), atribut pemanggil Fungsi, dan Komentar Barisan Pemandu Teks. Keberadaan Buku Pedoman terstruktur ini berfungsi mencairkan kekakuan terminologi peranti lunak aras berat (*low-level software nomenclature*) menjadi pedoman ramah pembelajar awam; membuktikan bahwa dengan pengarah naratif yang logis, perancangan kecerdasan buatan bukan lagi eksklusif monopoli para ahli matematika semata, melainkan alat pengabdian ilmu (*tool of service*) yang sanggup diajarkan pelan-pelan kepada ujung tombak pembentuk generasi usia diniah, para pendidik murni balita nusantara.

---

### HALAMAN 80: BAB IV - IMPLEMENTASI SISTEM (Lanjutan)

### 4.13 Kesimpulan Bab IV

Uraian deskriptif teknikal yang tercermin melintasi lembaran Bab IV telah menunaikan perwujudan material manifestasi konsep maya, mengurai kerangka *Game Design Document* pada paruh Bab III sebelumnya menjadi manifestasi perangkat lunak rekayasa yang berwujud nyata dan interaktif seutuhnya. Tahapan implementasi ini memetakan jalan pembukaan dengan mendefinisikan prasyarat mutlak piranti pengembang bertenaga kerangka lunak *Node.js* (*Vite*). Pengoperasian pemetaan rute komponen visual React telah mendemonstrasikan kelincahan luar biasa perpindahan antarmuka tunggal tanpa penundaan penyegaran laman di depan mata penggunanya. 

Jalinan asinkron yang melingkupi pemanggilan perizinan modul *API* media lensa (*webcam*) mematuhi hukum penjagaan ketat privasi penggunanya, dengan sigap mencegah tangkapan pita mikrofon eksternal yang tidak diperlukan. Kinerja implementasi algoritma kecerdasan peramban Google MediaPipe Tasks-Vision diaktifkan sangat mulus berkat bantuan ekstraksi modul komputasi inti bawah sadar *WebAssembly* (WASM). Sinkronisasi krusial pencocokan antara matriks siluet telunjuk, keping teka-teki alfabet gantung, validasi tumbukan area batas (*collision bounds*), hingga perenderan rekaman capaian kemenangan akhir di brankas *Local Storage*, segenap dipersenjatai lapisan pengontrol daya peretas perputaran sampah memori *Cleanup Hooks*.

Akhir fase bab ini ditandai pula dengan rincian strategi bundel akhir pengerucutan (*minification build*) Vite serta rencana taktis pemindahan warisan wawasan kognitif silabus kode menjadi naskah *Buku Tutorial* yang siap serap di bangku kelas pendidikan pendidik anak balita. Implementasi piranti lunak berparadigma lengkap ini mempersenjatai arena aplikasi "Live Puzzle" untuk berhadapan dengan tembok uji pembuktian ekstrem di ranah penaksiran *black-box* evaluasi lapangan di dalam Bab V mendatang: Pengujian dan Evaluasi Kinerja.

---
