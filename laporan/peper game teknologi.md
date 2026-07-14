

Jurnal Teknologi Informasi dan Ilmu Komputer (JTIIK) DOI: 10.25126/jtiik...
Vol. x, No. x, April 2014, hlm. x-x  p-ISSN: 2355-7699
Akreditasi KEMENRISTEKDIKTI, No. 36/E/KPT/2019   e-ISSN: 2528-6579
## 1
## GAME EDUKASI PUZZLE INTERAKTIF BERBASIS AUGMENTED REALITY


## Nanda Bagus R
## 1
## , Dwi Safira
## 2
, M ilham Bintang
## 3
## , Euriko Lazuardi Gibran P
## 4
## , Nuril Habibatul F
## 5



## 1
## Nanda Bagus Ramadhani,
## 2
## Dwi Safira
## Email: 23103041071@gmail.ac.id,
## 2
dwisafira972@gmail.com


## Abstrak

Perkembangan   teknologi   augmented   reality   (AR)   membuka   peluang   baru   dalam   menciptakan   media
pembelajaran  yang  interaktif  dan  imersif  bagi  anak  usia  dini.  Penelitian  ini  bertujuan  untuk  mengembangkan
game  puzzle  interaktif  berbasis  AR  yang  menggabungkan  mekanisme  ambil  foto,  pemecahan  gambar  menjadi
potongan  puzzle,  dan  penyusunan  puzzle  menggunakan  bantuan  kamera  AR  serta  sistem  kontrol  lambaian
genggam  lepas tangan.  Game  ini  dirancang  untuk  memberikan  pengalaman  belajar  yang  menyenangkan
sekaligus melatih kemampuan kognitif, motorik  halus, dan koordinasi mata-tangan anak. Pengembangan game
menggunakan  metode  agile  dengan  pemodelan  Unified  Modelling  Language  (UML)  dan  diimplementasikan
menggunakan Unity 3D dengan Vuforia Engine untuk fitur AR. Sistem deteksi lambaian genggam lepas  tangan
diterapkan  menggunakan  HSV  color  space  untuk  mendeteksi  warna  kulit  tangan  secara  real-time.  Hasil
pengujian  black-box  menunjukkan  bahwa  seluruh  fungsi  pada  game  berjalan  dengan  baik,  mulai  dari  proses
pengambilan  foto,  pemecahan  gambar  menjadi  puzzle,  hingga  penyusunan  puzzle  menggunakan  gerakan
tangan. Penelitian ini menyimpulkan bahwa game puzzle interaktif berbasis AR dengan sistem lambaian tangan
berhasil  dikembangkan  dan  berpotensi  menjadi  media  pembelajaran  inovatif  yang  menggabungkan  unsur
teknologi, edukasi, dan interaktivitas fisik

Kata kunci:augmented reality,game puzzle,media pembelajaran interaktif


## INTERACTIVE EDUCATIONAL PUZZLE GAME BASED ON AUGMENTED REALITY

## Abstract


The  development of augmented reality  (AR) technology  opens up new opportunities in creating interactive and
immersive  learning  media  for  early  childhood.  This  research  aims  to  develop  an  interactive  AR-based  puzzle
game  that  combines  photo-taking  mechanisms,  image  fragmentation  into  puzzle  pieces,  and  puzzle  assembly
using AR camera assistance and hand  gesture grasp and relapse control. This game is designed to provide an
enjoyable  learning  experience  while  training  children's  cognitive  abilities,  fine  motor  skills,  and  hand-eye
coordination. Game development uses the agile method with Unified Modelling Language (UML) modeling and
is  implemented  using  Unity  3D  with  Vuforia  Engine  for  AR  features.  The  hand  gesturegrasp  and  releapse
detection  system  is  implemented  using  HSV  color  space  to detect  skin  color  in  real-time.  Black-box  testing
results  show  that  all  functions  in  the  game  run  well,  from  the  photo-taking  process,  image  fragmentation  into
puzzles, to puzzle assembly using hand gestures grasp and release. This research concludes that the interactive
AR-based  puzzle  game  with  a  hand  gesture  system  has  been  successfully  developed  and  has  the  potential  to
become an innovative learning medium that combines technology, education, and physical interactivity.


Keywords: augmented reality, puzzle game,interactive learning media




## I. PENDAHULUAN
Perkembangan   teknologi   informasi   yang
pesat   telah   membawa   perubahan   signifikan
dalam   berbagai   aspek   kehidupan,   termasuk
dunia    pendidikan(Uluwiyah    et    al.,    2025).
Pemanfaatan teknologi dalam proses

2   Jurnal Teknologi Informasi dan Ilmu Komputer (JTIIK), Vol. x, No. x, April 2014, hlm. x-y
pembelajaran  menjadi  sebuah  kebutuhan  untuk
menciptakan   pengalaman   belajar   yang   lebih
menarik,    interaktif,    dan    efektif(Udjaja    &
Minhuei,  2021) .  Salah  satu  inovasi  teknologi
yang   menjanjikan   adalah   augmented   reality
(AR)(Cahyani   et   al.,   2023),   yaitu   teknologi
yang  menggabungkan  objek  virtual  ke  dalam
lingkungan  nyata  secara  real-time(Othman  &
Ching,   2024).   Teknologi   AR   telah   banyak
diterapkan   dalam   berbagai bidang,   termasuk
pendidikan    dan    hiburan(Hidayat,    2025) .
Anak  usia  dini  berada  pada   masa  emas
perkembangan  otak  (golden  age(Cahyani  et  al.,
2023),   di   mana   stimulasi   yang   tepat   sangat
penting   untuk    mengoptimalkan    kemampuan
kognitif, motorik, dan sosial-emosional
mereka(Zulaika  et  al.,  2022)(Permatasari  et  al.,
2024).   Pada   masa   ini,   anak-anak   cenderung
belajar    melalui permainan    dan    eksplorasi
fisik(Penelitian  et  al.,  2022).  Oleh  karena  itu,
media  pembelajaran  yang  melibatkan  interaksi
fisik  dan   visual   yang   menarik  sangat  cocok
untuk mendukung proses belajar mereka(Loaiza
et al., 2026). Penelitian sebelumnya
menunjukkan    bahwa    penggunaan    teknologi
interaktif  seperti  AR  dan  deteksi  gerakan  dapat
meningkatkan   minat   dan   efektivitas   belajar
anak(Made et al., 2025) .
Game  puzzle  merupakan  salah  satu  jenis
permainan    yang    efektif    untuk    mengasah
kemampuan kognitif (Nur Aminudin,
Mutmainah,  2024)seperti  pemecahan  masalah,
daya  ingat,  konsentrasi,  dan  koordinasi  mata-
tangan(Damayanti   et   al.,   2020) .   Aktivitas
menyusun potongan gambar melatih anak untuk
berpikir     strategis,     mengenali     pola,     serta
mengembangkan kesabaran dan
ketekunan(Hidayat, 2025). Namun, game puzzle
konvensional  memiliki  keterbatasan  dalam  hal
interaktivitas dan pengalaman imersif(Sumarno,
2024).   Penggabungan   teknologi   AR   dengan
mekanisme   puzzle   menawarkan   pengalaman
bermain  yang  lebih  menarik(Khotimaharani  et
al.,    2024) karena    anak    dapat    berinteraksi
langsung    dengan    objek    virtual    di    dunia
nyata(Othman & Ching, 2024) .
Penelitian ini bertujuan untuk
mengembangkan game puzzle interaktif
berbasis   AR   yang   menggabungkan   beberapa
fitur   inovatif(Sukri   &   Arisandi,   2020):   (1)
kemampuan  mengambil  foto  langsung  melalui
kamera  perangkat,  (2)  pemecahan  foto  menjadi
potongan-potongan  puzzle  secara  otomatis,  (3)
penyusunan puzzle dengan bantuan kamera AR,
dan  (4)  sistem  kontrol  menggunakan  lambaian
tangan(Hong et al., 2024). Dengan
menggabungkan    elemen-elemen    ini,    game
diharapkan    dapat    memberikan    pengalaman
bermain  yang  unik,  menyenangkan(Prayitno  et
al.,  2025)(Sungkaew  et  al.,  2022),  dan  edukatif
bagi anak   usia   dini(Farhate   et   al.,   2020)
Penelitian  ini  juga  merupakan  pengembangan
dari penelitian sebelumnya tentang game puzzle
dan    AR (Made    et    al., 2025),    dengan
menambahkan  inovasi  berupa  integrasi  sistem
deteksi    lambaian    tangan    sebagai    metode
interaksi utama (Farhate et al., 2020)
## II. METODE PENELITIAN
Metode  pengembangan  yang  digunakan  dalam
penelitian ini adalah Game  Development Life Cycle
(GDLC).  GDLC  adalah  metodologi  pengembangan
game  yang  terdiri  dari  beberapa  tahapan  sistematis
untuk menghasilkan produk game yang
berkualitas(Farhate   et   al.,   2020).   Metode   GDLC
dipilih karena memberikan kerangka kerja yang jelas
dan  terstruktur  dalam  pengembangan  game,  mulai
dari  konsep  awal  hingga  rilis  produk  akhir (Eryigit,
## 2025).

## 2.1 Tahapan Game Development Live Cycle
Metode  GDLC  dalam  penelitian  ini  terdiri
dari enam tahapan utama yang diadaptasi dari model
yang dikemukakan oleh Ramadan & Widyani (2013)
serta Novaliendry et al. (2020)(Chandra,
2017)(Taurusta & Findawati, 2017)

2.1.1 Initiation (Inisiasi)
Tahap    inisiasi    merupakan    tahap    awal
pengembangan game yang meliputi:
##  Analisis Kebutuhan: Mengidentifikasi
kebutuhan  pengguna  (target  audiens  anak  usia
dini),     tujuan     pengembangan     game,     dan
spesifikasi teknis yang dibutuhkan (Made et al.,
## 2025).
 Studi Literatur: Mempelajari berbagai referensi
tentang   game   edukatif,   augmented   reality,
deteksi   gerakan,  dan   metode  pengembangan
game(Larasati et al., 2026).
 Pengumpulan  Data:  Melakukan  observasi  dan
wawancara  dengan  guru  dan  orang  tua  untuk
memahami  karakteristik  dan  kebutuhan  anak
usia   dini   dalam   pembelajaran(Muna   et   al.,
## 2021).
 Perumusan  Konsep:  Menentukan  konsep  dasar
game   yang   akan   dikembangkan,   termasuk
tema,     mekanisme     permainan,     dan     fitur
unggulan.

Satu, dkk, Judul singkat ...   3
2.1.2. Pre production(Pra –Produksi)
Tahap pra-produksi mencakup perencanaan
dan  perancangan  detail  game  sebelum  memasuki
tahap produksi:
##  Perancangan    Game    Design    Document
(GDD):  Membuat  dokumen  perancangan
game yang berisi deskripsi lengkap tentang
gameplay,   mekanisme,   antarmuka,   dan
spesifikasi teknis (Penelitian et al., 2022).
##  Perancangan Arsitektur Sistem:
Merancang arsitektur sistem yang
mencakup    diagram    UML    (Use    Case
## Diagram,    Activity    Diagram,    Sequence
## Diagram).
 Perancangan Antarmuka (UI/UX):
Membuat    desain    antarmuka    pengguna
yang ramah anak, termasuk wireframe dan
mockup.
 Pemilihan  Tools:  Menentukan  tools  yang
akan  digunakan,  yaitu  Unity  3D,  Vuforia
Engine,    dan    pustaka    deteksi     warna
HSV(Krama et al., 2025).
 -Penjadwalan: Menyusun jadwal
pengembangan  dan  pembagian  tugas  antar
anggota tim.
2.1.3 Production (Produksi)
Tahap  produksi  adalah  tahap  implementasi
atau  pembuatan  game  sesuai  dengan  desain  yang
telah dirancang:
 Pengembangan Fitur AR:
Mengimplementasikan  fitur  augmented  reality
menggunakan  Vuforia  Engine  dengan  marker-
based tracking.
##  Pengembangan Deteksi Tangan:
Mengimplementasikan sistem deteksi lambaian
tangan  menggunakan  HSV  color  space  untuk
segmentasi warna kulit.
##  Pengembangan Mekanisme Puzzle:
Mengimplementasikan sistem pemecahan
gambar,  pengacakan  potongan,  validasi  posisi,
dan sistem reward.
 Integrasi    Sistem:    Menggabungkan    seluruh
komponen menjadi satu aplikasi yang utuh.
 Pembuatan Aset: Membuat atau
mengumpulkan   aset   visual   dan   audio   yang
dibutuhkan.
2.1.4 Testing (Pengujian Alpha)

Tahap   pengujian   alpha   dilakukan   untuk
menguji fungsionalitas internal game:
 Unit   Testing:   Menguji   setiap   fungsi   dan
modul secara terpisah.
 Integration  Testing:  Menguji  interaksi  antar
modul dan komponen sistem.
 Black-Box  Testing:  Menguji  fungsionalitas
sistem secara keseluruhan tanpa melihat kode
program.
 Usability     Testing:     Menguji     kemudahan
penggunaan game pada perangkat target.
 Bug  Fixing:  Memperbaiki  bug  dan  kendala
yang ditemukan selama pengujian.

## 2.1.5 Beta Testing
Tahap    beta    testing    dilakukan    dengan
melibatkan  pengguna  terbatas  untuk  mendapatkan
umpan balik:
 Pengujian   Lapangan:   Menguji   game   pada
perangkat Android yang berbeda-beda.
##  Pengujian   Pengguna   Terbatas:   Melibatkan
beberapa  anak  dan  orang  tua  untuk  mencoba
game dan memberikan masukan.
 Evaluasi:   Menganalisis   umpan   balik   dari
pengguna untuk perbaikan.
 Perbaikan     Akhir:     Melakukan     perbaikan
berdasarkan hasil evaluasi beta testing.

2.1.6 Release (Rilis)

Tahap   rilis   adalah   tahap   akhir   di   mana
game dipublikasikan:
 Packaging: Mengemas game  dalam format
APK (Android Package Kit).
 Dokumentasi:     Menyusun     dokumentasi
pengembangan dan panduan penggunaan.
 Rilis:    Mempublikasikan    game    secara
terbatas  atau  melalui  platform  distribusi
aplikasi(Pelealu et al., 2019).
## III. PERANCANGAN SISTEM
3.1.Use Case Diagram
Use  Case  Diagram  menggambarkan  interaksi
antara  pemain  dengan  sistem  aplikasi(Krama  et  al.,
## 2025).
## Keterangan:
-  Pemain  dapat  mengambil  foto  melalui  kamera
perangkat.
- Pemain dapat memilih gambar dari galeri.
-  Pemain  dapat  memilih  tingkat  kesulitan  (mudah,
sedang, sulit).
-   Sistem   memecah   gambar   menjadi   potongan
puzzle sesuai tingkat kesulitan.
-   Pemain   dapat   mengaktifkan   mode   AR   untuk
menyusun puzzle.
- Pemain dapat menggunakan gerakan tangan untuk
memindahkan dan memutar potongan puzzle.

4   Jurnal Teknologi Informasi dan Ilmu Komputer (JTIIK), Vol. x, No. x, April 2014, hlm. x-y
-  Sistem  memberikan  umpan  balik  saat  potongan
berada pada posisi yang benar.
- Pemain dapat melihat skor dan reward
3.2.Actifity Diagram
Activity  Diagram  menggambarkan  alur  kerja
sistem, khususnya pada proses permainan puzzle :
Keterangan alur:
-  Pemain  membuka  aplikasi  dan  memilih  menu
"Ambil Foto" atau "Pilih dari Galeri".
-   Sistem   menampilkan   hasil   foto/gambar   yang
dipilih.
-    Pemain    memilih    tingkat    kesulitan    (jumlah
potongan).
-   Sistem   memecah   gambar   menjadi   potongan-
potongan puzzle.
-    Pemain    mengaktifkan    mode    AR    dengan
mengarahkan kamera ke marker.
- Potongan puzzle muncul dalam ruang AR dengan
posisi acak.
-   Pemain   menggunakan   gerakan   tangan   untuk
memindahkan dan memutar potongan puzzle.
-  Sistem  mendeteksi  posisi  potongan  yang  benar
dan memberikan umpan balik.
-    Setelah    semua    potongan    tersusun,    sistem
menampilkan animasi reward dan skor akhir.

## 3.3 Perancangan Antar Muka

Perancangan    antarmuka    dilakukan    dengan
mempertimbangkan prinsip desain untuk anak-anak:
warna   cerah,   tombol   besar,   ikon   intuitif,   dan
navigasi sederhana(Nur et al., n.d.).

## 3.3.1 Rancangan Halaman Splash Screen
Halaman  ini  menampilkan  logo  game,  judul
"Live Puzzle AR", dan loading indicator.


## 3.3.2 Rancangan Halaman Menu Utama
Halaman  ini  menampilkan  tiga  pilihan  utama:
"Ambil Foto", "Pilih Gambar", dan "Mulai Bermain"
(jika gambar sudah dipilih).

## 3.3.3 Rancangan Halaman Pengambilan Foto
Halaman ini   mengaktifkan   kamera   dengan
tampilan   viewfinder.   Terdapat   tombol   "Ambil"
(lingkaran besar) dan "Ulangi".


## 3.3.4 Rancangan Halaman Pemilihan Level
Halaman  ini  menampilkan  tiga  pilihan  level:
"Mudah (4 potong)", "Sedang (9 potong)", "Sulit (16
potong)".

3.3.5 Rancangan Halaman Permainan AR
Halaman ini menampilkan area kamera dengan
overlay  marker.  Potongan  puzzle  muncul  di  atas
marker.  Terdapat  indikator  skor,  waktu,  dan  tombol
bantuan.

## IV. HASIL DAN PEMBAHASAN
## .
## 4.1 Implementasi Fitur Augmented Reality


Satu, dkk, Judul singkat ...   5
Fitur  AR  diimplementasikan  menggunakan
Vuforia  Engine. Sistem  menggunakan  marker-based
AR,  di  mana  kamera  akan  mendeteksi  marker  yang
telah   dicetak   dan   menampilkan   objek   virtual   di
atasnya   .   Marker   yang   digunakan   berupa   pola
dengan  kontras  tinggi  agar  mudah  dideteksi  oleh
sistem   .Proses   AR   dimulai   dengan   inisialisasi
kamera    dan    deteksi    marker.    Setelah    marker
terdeteksi,  potongan  puzzle  akan  muncul  di  atas
marker    dengan    posisi    yang    telah    ditentukan.
Implementasi  AR  ini  memungkinkan  anak  untuk
melihat potongan puzzle seolah-olah berada di dunia
nyata,  sehingga  pengalaman  bermain  menjadi  lebih
imersif dan menarik .

## 4.2    Implementasi    Sistem    Deteksi    Lambaian
## Tangan

Sistem deteksi lambaian tangan
diimplementasikan menggunakan pendekatan
deteksi  warna  kulit  dalam  ruang  warna  HSV  (Hue,
Saturation, Value) . Proses deteksi dilakukan dengan
langkah-langkah sebagai berikut:
 Akuisisi   Citra:   Kamera   menangkap   citra
secara real-time.
 Konversi   Warna:   Citra   dikonversi   dari
RGB ke HSV.
 Segmentasi Warna: Piksel dengan nilai Hue
yang   sesuai   dengan   rentang   warna   kulit
(sekitar 0-20 dan 170-180) diidentifikasi.
 Deteksi  Kontur:  Kontur  dari  area  tangan
yang terdeteksi diekstraksi.
 Pelacakan  Gerakan:  Posisi  dan  pergerakan
kontur  dilacak  untuk  menentukan  gerakan
lambaian Gerakan  tangan  yang  dideteksi
meliputi: menggenggam  dan  melepas  seta
melambaikan tangan.
Implementasi deteksi tangan ini memungkinkan
anak  untuk  berinteraksi  langsung  dengan  potongan
puzzle   tanpa   perlu   menyentuh   layar,   sehingga
melatih koordinasi mata-tangan dan motorik halus .

## 4.3 Implementasi Mekanisme Puzzle

Mekanisme     puzzle     diimplementasikan     dengan
langkah-langkah berikut:
Alur Permainan "Live Puzzle"

- Layar Pembuka (Welcome Screen)
a. Player  masuk  ke  dalam  game  dan  akan
melihat karakter maskot/pemandu
muncul.
b. Player  akan  melihat  dialog:  "Halo,  teman
hebat! Selamat datang di Live Puzzle!"
- Layar Menu utama

a. Setelah menekan selanjutnya
pengguna  akan  di  arahkan  ke  menu
utama  untuk  memilih  kategori  puzzle
yang diinginkan.
- Fase Pemilihan Gambar (Kamera/Galeri)
a. Player  dihadapkan  pada  dua  pilihan
tombol utama: "Ambil Foto"
(mengaktifkan   kamera)   atau   "Pilih
Galeri"    (mengambil    gambar    dari
perangkat).
b. Setelah gambar dipilih/diambil,
gambar  tersebut  akan  ditampilkan  di
layar   penuh   selama   beberapa   detik
agar player bisa mengingatnya.
c. Muncul    animasi    gambar    tersebut
pecah/teracak menjadi kepingan-
kepingan puzzle.
## 4. Fase Bermain Puzzle Gambar
a. Layar  menampilkan  kepingan  puzzle
yang sudah teracak di papan
permainan.
b. Pemandu memberikan instruksi
singkat   (opsional):   "Geser   kepingan
puzzle  ini  sampai  membentuk  gambar
yang benar ya!"
c. Player memindahkan/menggeser
kepingan-kepingan   puzzle   ke   posisi
yang tepat.
d. Saat semua kepingan tersusun
sempurna,     muncul     efek     animasi
meriah (confetti/bintang).
e. Dialog     pemandu     muncul:     "Wah,
gambar   yang   bagus! Tapi   tunggu,
masih ada satu tantangan lagi!"
## 5. Fase Bermain Susun Kata


6   Jurnal Teknologi Informasi dan Ilmu Komputer (JTIIK), Vol. x, No. x, April 2014, hlm. x-y
a. Berdasarkan  gambar  yang  baru  saja
diselesaikan,  sistem  akan  memberikan
tantangan tebak kata (misalnya
gambar Kucing,  maka  huruf  K-U-C-I-
N-G akan diacak).
b. Layar menampilkan kotak-kotak
kosong  sesuai  jumlah  huruf,  dan  di
bawahnya  terdapat  huruf-huruf  acak
## (misal: U, C, K, G, I, N).
c. Pemandu  berkata:  "Ayo  susun  huruf-
huruf   ini   menjadi   kata   yang   tepat
sesuai gambarmu!"
d. Player  menarik  (drag  and  drop)  atau
menekan   huruf   tersebut   ke   dalam
kotak-kotak    yang    kosong    hingga
membentuk kata yang benar.
- Layar Kemenangan (Victory Screen)
a. Setelah   kata   berhasil   disusun,   layar
akan menampilkan animasi
kemenangan yang meriah.
b. Pemandu     muncul     dengan     wajah
gembira   dan   dialog:   "Luar   biasa!
Kamu  berhasil  menyelesaikan  puzzle
dan menebak katanya!"
c. Layar  menampilkan  Skor  Akhir  dan
Waktu  yang  dihabiskan  player.  Skor
ini akan masuk ke dalam Leaderboard
d. Player  diberikan  opsi  tombol:  "Main
Lagi"    (mengulang    dari    pemilihan
gambar) atau "Lihat
Peringkat"(melihat   posisi   mereka   di
## Leaderboard).

4.4 Hasil Pengujian Black-Box

Pengujian  black-box  dilakukan  untuk  memastikan
seluruh  fungsi  pada  game   berjalan  dengan  baik.
Hasil pengujian ditunjukkan pada Tabel 1.

Tabel 1. 1. Hasil Pengujian Black-Box
## No Fungsi Hasil
1 Menampilkan halaman splash
screen
## Oke
2 Menampilkan menu utama Oke
3 Mengaktifkan kamera untuk
mengambil foto
## Oke
4 Menyimpan foto yang diambil Oke
5 Memilih gambar dari galeri Oke
6 Memecah gambar menjadi
potongan puzzle
## Oke
7 Menampilkan potongan puzzle
dalam ruang AR
## Oke
8 Mendeteksi marker AR Oke
9 Mendeteksi  gerakan  tangan  untuk
interaksi
## Oke
10 Memindahkan     potongan     puzzle
dengan gerakan tangan
## Oke
11 Memutar  potongan  puzzle  dengan
gerakan tangan
## Oke
12 Memvalidasi posisi potongan
puzzle
## Oke
13 Memberikan    umpan    balik    saat
potongan benar
## Oke
14 Menampilkan   reward   saat   puzzle
selesai
## Oke
15 Tombol kembali ke menu utama Oke

## 4.5 Pembahasan

Game  puzzle  interaktif  berbasis  AR  dengan  sistem
lambaian   tangan   ini   berhasil   dikembangkan   dan
diimplementasikan.   Penggabungan   teknologi   AR
dan deteksi gerakan tangan memberikan pengalaman
bermain    yang    unik    dan    interaktif    bagi    anak.
Beberapa temuan penting dari penelitian ini adalah:

## 1. Inovasi  Mekanisme  Permainan:  Penelitian
ini  berhasil  menggabungkan  tiga  elemen
inovatif:    pengambilan    foto,    pemecahan
puzzle, dan penyusunan puzzle dengan AR.
Fitur    pengambilan    foto    memungkinkan
anak   untuk   menggunakan   gambar   yang
mereka ambil sendiri, sehingga
meningkatkan rasa kepemilikan dan
keterlibatan dalam permainan.
- Interaksi Fisik yang Mendukung
Perkembangan   Motorik:    Sistem   deteksi
lambaian    tangan    memungkinkan    anak
berinteraksi dengan puzzle tanpa
menyentuh  layar.  Hal  ini  sejalan  dengan
penelitian  sebelumnya  yang  menunjukkan
bahwa  interaksi   fisik  dalam game  dapat
meningkatkan perkembangan motorik halus
anak   .   Gerakan   tangan   yang   diperlukan
untuk memindahkan dan memutar
potongan  puzzle  melatih  koordinasi  mata-
tangan dan kontrol motorik .
- Pengalaman Imersif dengan AR:
Penggunaan   teknologi    AR    memberikan
pengalaman    visual    yang    menarik    dan
imersif.    Anak    dapat    melihat    potongan
puzzle  seolah-olah  berada  di  dunia  nyata,
yang    dapat    meningkatkan    minat    dan
motivasi  bermain  .  Penelitian  sebelumnya
menunjukkan  bahwa  media  belajar  dengan
AR   memiliki   tingkat   ketertarikan   yang
tinggi,  dengan  90% responden  menyatakan
tertarik .

Satu, dkk, Judul singkat ...   7
- Potensi   Edukatif:   Selain   aspek   hiburan,
game  ini  memiliki  potensi  edukatif  yang
signifikan. Proses menyusun puzzle melatih
kemampuan   kognitif   seperti   pemecahan
masalah, penalaran spasial, dan
konsentrasi  .  Deteksi  lambaian  tangan  juga
melatih koordinasi mata-tangan dan
motorik   halus   anak   .   Dengan   demikian,
game ini tidak hanya menghibur tetapi juga
memberikan manfaat edukatif.
- Keterbatasan    dan    Tantangan:    Beberapa
tantangan yang dihadapi dalam
pengembangan   meliputi:   (1)   sensitivitas
deteksi  warna  kulit  yang  dipengaruhi  oleh
kondisi  pencahayaan,  (2)  kebutuhan  akan
marker   yang   stabil   untuk   AR,   dan   (3)
kompatibilitas  dengan  berbagai  perangkat
Android.  Hal  ini  perlu  menjadi  perhatian
untuk pengembangan selanjutnya.

## V KESIMPULAN DAN SARAN

## 5.1 Kesimpulan

Berdasarkan  penelitian  dan  pembahasan  yang  telah
dilakukan, dapat disimpulkan bahwa:

 Game puzzle interaktif berbasis AR dengan
sistem  lambaian  tangan  "Live  Puzzle  AR"
berhasil dikembangkan menggunakan
Unity   3D,   Vuforia   Engine,   dan   sistem
deteksi HSV untuk lambaian tangan. Game
ini  memiliki  fitur-fitur  utama:  pengambilan
foto,  pemecahan  gambar,  dan  penyusunan
puzzle  dengan  bantuan AR  serta  kontrol
gerakan  tangan  dengan  gerakan  genggam
dam lambaiaan lepas.
 Berdasarkan   hasil   pengujian   black-box,
seluruh  fungsi  pada  game  berjalan  dengan
baik  pada  perangkat  Android  yang  diuji.
Fitur  deteksi  marker,  visualisasi  AR,  dan
sistem  deteksi  lambaian  tangan  berfungsi
sesuai dengan yang dirancang.
 Game   ini   menggabungkan   tiga   inovasi
(ambil  foto,  puzzle,  AR  +  hand  gesture)
yang   menciptakan   pengalaman   bermain
interaktif   dan   imersif,   yang   berpotensi
menjadi media pembelajaran inovatif untuk
anak  usia  dini.  Penelitian  ini  berkontribusi
pada   pengembangan   media   pembelajaran
yang menggabungkan    unsur    teknologi,
edukasi, dan interaktivitas fisik.

## 5.2 Saran

Berkaitan  dengan  penelitian  ini,  saran   untuk
pengembangan lebih lanjut adalah:

1) Penambahan Mode dan Fitur:
Menambahkan  variasi  level  dengan  jumlah
potongan  yang  lebih  banyak,  tema  gambar
yang beragam (hewan, buah,
pemandangan), dan fitur multiplayer.
2) Pengembangan  Markerless  AR:  Mengganti
marker-based  AR  dengan  markerless  AR
(misalnya   menggunakan   plane   detection)
agar    pengguna    tidak    perlu    mencetak
marker.
3) Pengujian  Pengguna:  Melakukan  pengujian
langsung   kepada   anak   usia   dini   untuk
mengukur   tingkat   kepuasan,   kemudahan
penggunaan,  dan  efektivitas  game  dalam
meningkatkan   kemampuan   kognitif   dan
motorik anak.
## 4) Pengembangan Multiplatform:
Mengembangkan game  untuk platform iOS
dan   PC   agar dapat   menjangkau   lebih
banyak pengguna.
## 5) Integrasi  Konten  Edukatif:  Menambahkan
konten  edukatif  yang  lebih  spesifik,  seperti
pengenalan huruf, angka, atau budaya lokal,
mengingat potensi besar AR dalam hal ini
## DAFTAR PUSTAKA
## Cahyani, A. D., Suryani, N., & Nurlaela, L. (2023).
Pengembangan media pembelajaran
augmented reality sebagai inovasi pendidikan.
## Jurnal Inovasi Teknologi Pendidikan, 10(2),
## 115–124.
## Chandra, A. (2017). Rancang Bangun Game Edukasi
## Sebagai Media Pembelajaran Mata Kuliah
## Praktik Teknik Digital. Jurnal Edukasi
## Elektro, 1(1), 92–98.
https://doi.org/10.21831/jee.v1i1.15121
## Damayanti, D., Akbar, M. F., & Sulistiani, H.
## (2020). Game Edukasi Pengenalan Hewan
## Langka Berbasis Android Menggunakan
## Construct 2. Jurnal Teknologi Informasi Dan
## Ilmu Komputer, 7(2), 275–282.
https://doi.org/10.25126/jtiik.2020721671
Eryigit, C. D. (2025). and Motivation of Preschool
## Children. 22753–22778.
Farhate, C. V. V., de Souza, Z. M., Cherubin, M. R.,
Lovera, L. H., de Oliveira, I. N., Carneiro, M.
P., & La Scala, N. (2020). Abiotic soil health
indicators that respond to sustainable
management practices in sugarcane

8   Jurnal Teknologi Informasi dan Ilmu Komputer (JTIIK), Vol. x, No. x, April 2014, hlm. x-y
cultivation. Sustainability (Switzerland),
## 12(22), 1–19.
https://doi.org/10.3390/su12229407
Hidayat, D. F. (2025). PENGARUH PERMAINAN
## TREASURE HUNT BERBANTUAN
## AUGMENTED REALITY TERHADAP
## KETERAMPILAN PEMECAHAN MASALAH
## ANAK USIA DINI PROGRAM STUDI.
## Hong, Y., Saab, N., & Admiraal, W. (2024).
Approaches and game elements used to tailor
digital gamification for learning: A systematic
literature review. Computers and Education,
212(May 2023), 105000.
https://doi.org/10.1016/j.compedu.2024.10500
## 0
## Khotimaharani, S., Nur Azizah, N., Rahmadianti, S.,
## Kahaerul, A., Yanuar Abadi, H., & Nugraha
Asyahidda, F. (2024). Hero in Augmented
Reality (HEAR): Interactive Learning Media
to Increase Learning Interest in Knowing
about Indonesian Heroes for Kindergarten
Student. Sea-Ceccep, 5(01), 83–92.
https://doi.org/10.70896/seaceccep.v5i01.65
## Krama, T., Lapatta, N. T., Lamasitudju, C. A., &
## Syahrullah, S. (2025). Analisis Sentimen
## Masyarakat Di Media Sosial X Terhadap
## Masalah Rohingya Menggunakan Algoritma
## Support Vector Machine Dan Teknik
Resampling. JIPI (Jurnal Ilmiah Penelitian
## Dan Pembelajaran Informatika), 10(3), 1902–
- https://doi.org/10.29100/jipi.v10i3.6193
## Larasati, D. A., Binti, N., & Hanafi, M. (2026).
Assemblr EDU Augmented Reality Puzzle for
## Elementary Learning. 15(1).
https://doi.org/10.21070/pedagogia.v15i1.2172
## Loaiza, J., Romero, H., Solano, A., Peláez, C. A.,
## Ospina, J. A., Cortés, N., Sánchez, J., & Díaz,
L. (2026). The Convergence of Gamification
and Interactive Multimedia Experiences in
Promoting a Culture of Recognition: A
Wizeline Case Study. International Journal of
## Serious Games, 13(2), 33–52.
https://doi.org/10.17083/tnqtcm59
## Made, N., Liyoga, A., Suartama, I. K., Made, N.,
Vitri, D., & Sari, S. (2025). Coding-Based AR
Puzzle Media to Improve Mutual Cooperation
and Computational Thinking in Elementary
## School Students. 8(1), 68–77.
## Muna, A. N., Sunardi, S., & Widyastono, H. (2021).
Parenting Module for Parents of Children with
Mental Retardation to Improve Understanding
in Parenting. JPI (Jurnal Pendidikan
## Indonesia), 10(4), 722–731.
https://doi.org/10.23887/jpi-
undiksha.v10i4.31017
## Nur, A., Jannah, R., & Wachidah, K. (n.d.).
Development of AR ( Augmented Reality )
Puzzle Media to Improve the Social and
Emotional Competence of Students with
Autism Spectrum Disorder in Primary School
[ Pengembangan Media Puzzle AR (
Augmented Reality ) untuk Meningkatkan
## Kompetensi Sosial Emosional Siswa Autism
Spectrum Disorder di Sekolah Dasar ]. 1–15.
## Nur Aminudin, Mutmainah, A. Z. S. A. (2024).
## Implementasi Tekhnologu Augmented Reality
## Dalam Sains Berbasis Android. Jurnal
## Teknologi Terpadu, 10(2), 134–141.
## Othman, M. K., & Ching, S. K. (2024). Gamifying
science education: How board games enhances
engagement, motivate and develop social
interaction, and learning. In Education and
Information Technologies (Vol. 29, Issue 18).
Springer US. https://doi.org/10.1007/s10639-
## 024-12818-5
## Pelealu, B. N., Afirianto, T., & Wardhono, W. S.
## (2019). Pengembangan Game Edukasi Mobile
Afile:///D:/BISMILLAH
S.KOM/REFERENSI/2381-Article Text-
## 7950-1-10-20201030.pdfugmented Reality
untuk Membantu Pembelajaran Anak dalam
Membaca, Menulis, dan Berhitung. Jurnal
## Pengembangan Teknologi Informasi Dan Ilmu
Komputer, 3(2), 1492–1499. http://j-
ptiik.ub.ac.id
## Penelitian, J., Pendidikan, P., Profesionalisme, P.,
## Pendidikan, G., Katolik, A., Bahan, P.,
## Lembar, A., Siswa, K., Supervisi, M.,
## Pengawas, K., Sekolah, D., Binaan, D.,
## Mataram, K., Naben, M., Kantor, P., &
## Agama, K. (2022). Jurnal Paedagogy. Jurnal
Paedagogy, 9(1), 2022. https://e-
journal.undikma.ac.id/index.php/pedagogy/ind
ex
## Permatasari, N. M., Saputra, H. A., Oktafarisky, F.,
## Widodo, A., Gumelar, A. B., & Rizqi, M.
## (2024). Penerapan Games Back To School
## Dengan Genre Education Fantasy Untuk
## Pelajar Usia Dini. Jurnal Repositor, 4(4), 507–
## 516.
https://doi.org/10.22219/repositor.v4i4.32292
## Prayitno, K., Sunardi, & Yuliansyah, H. (2025).
Implementasi Markerless Location-Based
## Untuk Aplikasi Augmented Reality Berbasis
## Android. Jurnal Teknologi Informasi Dan
## Ilmu Komputer, 12(1), 47–56.
https://doi.org/10.25126/jtiik.2025129193
## Sukri, & Arisandi, D. (2020). Jurnal Resti. Resti,
## 1(1), 19–25.
Sumarno, S. (2024). Comprehensive Framework for
Rehabilitation: Social, Legal, and Economic
Perspectives in Indonesia. In Technium Books.
https://doi.org/10.47577/book12147
## Sungkaew, K., Lungban, P., & Lamhya, S. (2022).
Game development software engineering:
digital educational game promoting

Satu, dkk, Judul singkat ...   9
algorithmic thinking. International Journal of
Electrical and Computer Engineering, 12(5),
## 5393–5404.
https://doi.org/10.11591/ijece.v12i5.pp5393-
## 5404
## Taurusta, C., & Findawati, Y. (2017). Rancang
Bangun Game Algoritma dan Struktur Data
Berbasis Role Playing Game (RPG) Sebagai
## Media Pembelajaran Mahasiswa Teknik
## Informatika Universitas Muhammadiyah
## Sidoarjo. Kinetik: Game Technology,
## Information System, Computer Network,
Computing, Electronics, and Control, 2(3),
## 175–188.
https://doi.org/10.22219/kinetik.v2i3.167
Udjaja, Y., & Minhuei, C. (2021). The beginning of
the glass age with holographic game
technology. International Journal of Emerging
Technology and Advanced Engineering,
## 11(11), 48–52.
https://doi.org/10.46338/IJETAE1121_06
## Uluwiyah, A., Mudiono, A., & Aisyah, E. N. (2025).
Implementation of Augmented Reality Puzzle
in Thematic Learning on Environmental
Education to Develop Naturalistic Intelligence
and Social Values in Early Childhood. 1–10.
## Zulaika, A., Erlina, & Rachmat Sahputra. (2022).
Jurnal Pendidikan MIPA. Jurnal Pendidikan
## MIPA, 12(1), 1–7.
## Takkaç Tulgar, A., Yılmaz, R. M., & Yücel, A.
(2022). Trends in Using Augmented Reality in
## English Language Teaching: A Bibliometric
Analysis. Education and Information
## Technologies, *27*(8), 11411-11436
Neira-Piñeiro, M. R., Fombona, J., & Paredes-Labra,
J. (2024). Emotional Responses and
Engagement in Gamified Narratives with
Augmented Reality in Early Childhood
Education. Technology, Knowledge and
## Learning.
Faruk, M., et al. (2025). Mobile-based Learning with
Augmented Reality for Gross Motor Skills
Development in Early Childhood. Jurnal
## Pendidikan Anak Usia Dini
