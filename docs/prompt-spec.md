# Prompt Pembuatan Website Ulang Tahun Interaktif --- Konsep Pintu, Meja, dan Surat

Dokumen ini berisi empat prompt terpisah: 1. Membuat tampilan pintu
dengan keypad PIN. 2. Membuat tampilan meja kerja sebagai satu scene. 3.
Membuat tampilan surat yang menjadi fokus saat dibuka. 4. Membangun
website interaktif yang menggabungkan ketiga scene dan seluruh
animasinya.

## Arahan visual umum

Gunakan dua gambar referensi yang diberikan sebagai inspirasi visual: -
**Referensi pintu:** pintu kayu bernuansa hangat dengan smart door lock
hitam dan keypad numerik. - **Referensi meja:** setup meja komputer yang
realistis dan personal, dengan laptop, monitor eksternal, keyboard,
mouse, mousepad, meja kecil/stand di bawah monitor, serta sebuah surat.

Pertahankan nuansa visual yang konsisten: realistis, hangat, sedikit
sinematik, rapi, dan intim. Hindari tampilan kartun atau ilustrasi
datar. Komposisi boleh disederhanakan agar nyaman dilihat di layar,
tetapi objek utama harus mudah dikenali. Desain harus responsif untuk
desktop dan mobile.

------------------------------------------------------------------------

# PROMPT 1 --- Scene Pintu dan Keypad PIN

``` text
Buat sebuah scene pembuka website interaktif bertema ulang tahun dengan tampilan pintu kayu minimalis yang elegan dan realistis.

Gunakan gambar referensi pintu sebagai inspirasi utama: pintu kayu berwarna natural/light oak, pencahayaan hangat dari samping, dinding beige sederhana, dan smart door lock berwarna hitam yang memiliki keypad numerik pada bagian atas serta gagang pintu horizontal.

Komposisi:
- Pintu menjadi objek utama dan memenuhi sebagian besar layar.
- Smart lock berada pada posisi yang mudah dilihat dan dijangkau secara visual.
- Keypad menampilkan angka 0–9, tombol hapus/backspace, dan tombol konfirmasi.
- Sediakan area kecil untuk menampilkan PIN yang sedang dimasukkan, dengan karakter disamarkan menjadi titik-titik.
- Tampilkan instruksi singkat yang terasa misterius dan personal, misalnya: “Masukkan PIN untuk membuka pintu.”
- Jangan tampilkan elemen dekorasi yang terlalu ramai.

Interaksi:
- Keypad dapat diklik dan menerima input angka.
- Tombol hapus menghapus digit terakhir.
- Tombol konfirmasi memvalidasi PIN.
- PIN yang salah memunculkan feedback halus, seperti keypad bergetar singkat atau indikator merah.
- PIN yang benar memulai animasi pintu terbuka.
- Setelah pintu terbuka, scene menjadi transisi menuju ruangan/meja kerja.

Gaya animasi:
- Gerakan pintu harus terasa natural, seolah kamera berada di depan pintu.
- Tambahkan sedikit efek depth/parallax dan perubahan pencahayaan ketika pintu terbuka.
- Transisi tidak boleh terasa seperti sekadar berpindah halaman; buat seolah kamera melewati pintu menuju scene berikutnya.

Buat desain dengan kualitas visual premium, pencahayaan sinematik, tekstur kayu yang terlihat, dan tata letak yang responsif. Fokus pada tampilan pintu dan smart lock; jangan menambahkan meja atau surat pada scene ini.
```

------------------------------------------------------------------------

# PROMPT 2 --- Scene Meja Kerja

``` text
Buat sebuah scene meja kerja komputer yang realistis dan sinematik untuk menjadi scene utama setelah pengguna berhasil membuka pintu.

Gunakan foto referensi meja komputer sebagai inspirasi tata letak dan jenis objek. Buat setup meja yang terasa personal, sedikit lived-in, tetapi tetap rapi dan estetis.

Objek yang wajib ada:
1. Meja utama dengan mousepad besar.
2. Laptop di sisi kiri meja, dalam posisi terbuka.
3. Monitor eksternal berukuran lebih besar di bagian tengah atau sedikit ke kanan.
4. Stand/meja kecil di bawah monitor.
5. Keyboard di bagian depan monitor.
6. Mouse di sisi kanan keyboard.
7. Sebuah surat atau amplop di area depan meja yang mudah terlihat dan mudah diklik.

Detail visual:
- Laptop dan monitor dalam keadaan mati pada awal scene.
- Monitor memiliki layar gelap dengan pantulan cahaya yang realistis.
- Laptop juga menampilkan layar gelap.
- Keyboard, mouse, dan perangkat lain menjadi objek dekoratif yang tidak interaktif.
- Surat harus terlihat paling mudah dikenali sebagai objek yang dapat dibuka. Berikan sedikit highlight, bayangan, atau efek hover agar pengguna memahami bahwa surat dapat diklik.
- Pertahankan proporsi objek agar terlihat seperti satu meja sungguhan, bukan kumpulan gambar yang ditempel.
- Gunakan pencahayaan hangat dan suasana ruangan yang nyaman.

Interaksi:
- Hanya surat yang dapat diklik.
- Laptop, monitor, keyboard, mouse, mousepad, stand monitor, dan meja tidak boleh merespons klik.
- Ketika pointer diarahkan ke surat, tampilkan efek hover yang lembut.
- Ketika surat diklik, kamera melakukan zoom-in/focus menuju surat, lalu bertransisi ke tampilan surat secara penuh.

Penting:
- Scene ini harus menjadi satu komposisi utuh.
- Jangan membuat setiap objek memiliki tombol atau interaksi sendiri.
- Sisakan ruang visual yang cukup agar surat tidak tertutup keyboard atau objek lainnya.
- Buat scene responsif untuk desktop dan mobile. Pada mobile, susun ulang perspektif atau lakukan scaling tanpa menghilangkan objek penting.
- Jangan menampilkan ucapan ulang tahun pada monitor di scene awal. Monitor dan laptop harus tetap mati sampai urutan kejutan dipicu setelah surat ditutup.
```

------------------------------------------------------------------------

# PROMPT 3 --- Scene Surat / Tampilan Membaca Surat

``` text
Buat sebuah tampilan surat pribadi yang menjadi fokus utama layar, dengan nuansa seperti adegan ketika pemain membuka dan membaca dokumen atau surat penting dalam game survival-horror seperti Resident Evil, tetapi tanpa elemen horor, darah, atau suasana menakutkan.

Konsep:
- Pengguna sebelumnya melihat surat di atas meja.
- Ketika surat diklik, kamera seolah mendekat dan mengangkat surat dari meja.
- Surat kemudian tampil besar di tengah layar, memenuhi sebagian besar area pandang.
- Latar belakang meja dibuat blur atau gelap secara halus agar perhatian tertuju pada isi surat.

Desain surat:
- Gunakan kertas berwarna ivory/cream dengan tekstur serat kertas yang halus.
- Tambahkan sedikit lipatan, bayangan, dan detail realistis agar terasa seperti surat fisik.
- Gunakan tipografi yang mudah dibaca dan nyaman di layar.
- Sediakan area untuk judul/pembuka, isi pesan, dan penutup.
- Isi surat harus mudah diganti melalui satu variabel/data atau file konfigurasi, bukan ditanam di banyak bagian kode.
- Jangan mengarang isi surat final. Gunakan placeholder seperti:
  [JUDUL SURAT]
  [ISI SURAT]
  [NAMA PENGIRIM]

Kontrol:
- Sediakan tombol tutup berupa ikon X atau tombol “Tutup surat”.
- Tombol tutup harus terlihat tetapi tidak mengganggu estetika.
- Pengguna dapat menggulir isi surat jika teks lebih panjang daripada tinggi layar.
- Klik di area luar surat boleh digunakan untuk menutup hanya jika perilakunya tidak mengganggu pembacaan; tombol tutup tetap harus tersedia.

Animasi:
- Saat dibuka, surat bergerak dari posisi surat di meja menuju tengah layar.
- Gunakan zoom, scale, opacity, dan sedikit rotasi untuk menciptakan kesan kamera sedang fokus pada surat.
- Saat ditutup, animasikan surat kembali menuju posisi semula di meja.
- Setelah transisi selesai, kembalikan fokus ke scene meja.

Buat tampilan yang hangat, emosional, elegan, dan sinematik. Pastikan teks tetap terbaca pada desktop maupun mobile.
```

------------------------------------------------------------------------

# PROMPT 4 --- Membangun Website Interaktif Secara Utuh

``` text
Bertindaklah sebagai senior frontend developer, creative developer, dan motion designer. Bangun sebuah website kejutan ulang tahun interaktif berdasarkan konsep berikut.

TUJUAN
Website ini merupakan pengalaman singkat seperti memasuki sebuah ruangan:
1. Pengunjung melihat pintu kayu dengan smart lock dan keypad PIN.
2. PIN yang benar membuka pintu.
3. Kamera berpindah ke scene meja komputer.
4. Hanya surat di atas meja yang bisa diklik.
5. Surat terbuka dalam tampilan fokus/full-screen seperti inspeksi dokumen di dalam game.
6. Setelah surat ditutup, terjadi kejutan berurutan: laptop menyala dengan efek glitch, kemudian monitor menampilkan ucapan ulang tahun dan petasan.
7. Setelah animasi selesai, semua layar mati dan scene kembali ke keadaan awal sehingga kejutan dapat dipicu lagi dengan membuka surat.

REFERENSI VISUAL
Gunakan gambar referensi pintu kayu dengan smart lock keypad sebagai acuan scene pertama. Gunakan gambar referensi meja komputer sebagai acuan scene kedua. Buat kedua scene terasa berasal dari ruangan yang sama dan memiliki arah pencahayaan serta gaya visual yang konsisten.

TECH STACK — GUNAKAN STACK MODERN INI SEBAGAI PILIHAN UTAMA
- Next.js dengan React.js sebagai framework dan fondasi aplikasi.
- TypeScript untuk menjaga struktur kode, state, konfigurasi, dan event tetap aman serta mudah dirawat.
- Tailwind CSS untuk styling, layout, responsive design, typography, dan visual treatment.
- GSAP (GreenSock Animation Platform) sebagai animation engine utama, khususnya GSAP Timeline dan ScrollTo/Flip hanya jika memang relevan. Gunakan timeline untuk mengatur urutan animasi pintu, perpindahan kamera, fokus surat, glitch laptop, dan power-on monitor dengan timing presisi.
- Framer Motion (Motion for React) untuk transisi komponen, hover states, keypad feedback, entrance effects, dan micro-interactions yang tidak membutuhkan timeline kompleks.
- Howler.js untuk mengelola sound effect, musik ulang tahun, volume, mute/unmute, dan penghentian audio.
- Three.js atau React Three Fiber bersifat OPSIONAL. Gunakan hanya jika memang diperlukan untuk membuat ruangan/pintu 3D yang nyata. Jangan menambahkan 3D hanya demi terlihat canggih jika CSS transforms, layered assets, dan GSAP sudah menghasilkan pengalaman yang baik.
- Gunakan SVG, CSS gradients, masks, filters, blend modes, dan layered images untuk detail visual seperti scanlines, static noise, glow, confetti, serta efek layar elektronik.
- Jangan menggunakan Bootstrap jika Tailwind CSS sudah dipilih; hindari mencampur banyak framework styling yang fungsinya tumpang tindih.
- Jangan bergantung pada backend untuk fungsi utama. PIN, isi surat, ucapan, dan konfigurasi audio cukup dikelola melalui file konfigurasi lokal.
- Pisahkan komponen menjadi DoorScene, DeskScene, LetterScene, dan BirthdaySequence.
- Susun kode modular, reusable, typed, mudah dibaca, dan mudah disesuaikan. Jangan membuat satu file besar yang menampung seluruh logika.

ALUR WEBSITE DAN STATE

A. DOOR SCENE
- Saat website pertama kali dibuka, tampilkan pintu kayu dan smart lock.
- Tampilkan keypad angka 0–9, tombol hapus, indikator digit PIN, dan tombol konfirmasi.
- PIN harus disimpan sebagai konfigurasi terpisah agar mudah diganti oleh pemilik website.
- Untuk prototipe, gunakan PIN contoh yang mudah diganti, bukan PIN yang ditulis berulang di banyak tempat.
- Input juga harus mendukung keyboard fisik: angka untuk memasukkan PIN, Backspace untuk menghapus, dan Enter untuk konfirmasi.
- Batasi jumlah digit sesuai panjang PIN konfigurasi.
- Jika PIN salah, berikan feedback visual dan jangan pindah scene.
- Jika PIN benar, jalankan animasi pintu terbuka lalu transisi menuju Desk Scene.
- Jangan tampilkan PIN asli di layar atau console.

B. DESK SCENE
- Tampilkan satu komposisi meja yang mencakup laptop, monitor eksternal, keyboard, mouse, mousepad, stand/meja kecil monitor, dan surat.
- Pada kondisi awal, laptop dan monitor dalam keadaan mati.
- Hanya surat yang interaktif.
- Objek selain surat tidak boleh memiliki event klik, hover interaktif, atau cursor pointer.
- Surat memiliki cursor pointer dan efek hover lembut.
- Ketika surat diklik, ubah state ke Letter Scene dan jalankan animasi fokus/zoom dari posisi surat menuju tampilan surat besar.
- Simpan posisi surat secara konsisten agar animasi kembali ke meja terasa menyatu.

C. LETTER SCENE
- Tampilkan surat besar di tengah layar.
- Latar belakang meja dibuat blur atau sedikit lebih gelap.
- Surat menggunakan kertas ivory/cream, tekstur halus, bayangan, dan tipografi yang nyaman dibaca.
- Isi surat berasal dari satu objek konfigurasi, misalnya `letterContent`, sehingga judul, isi, dan nama pengirim dapat diganti dengan mudah.
- Sediakan tombol tutup yang jelas.
- Jika isi surat panjang, area isi dapat di-scroll tanpa membuat tombol tutup hilang.
- Ketika tombol tutup ditekan, jalankan animasi surat kembali ke meja.
- Setelah transisi kembali selesai, mulai Birthday Sequence secara otomatis.
- Jangan memulai Birthday Sequence ketika surat baru dibuka. Urutan kejutan hanya dimulai setelah surat ditutup.

D. BIRTHDAY SEQUENCE
Jalankan urutan waktu berikut secara presisi dan jangan memulai sequence lebih dari satu kali dalam satu siklus.

Waktu dihitung mulai setelah surat selesai ditutup dan scene meja kembali terlihat:

- Detik 0:
  - Laptop masih mati.
  - Monitor masih mati.
  - Scene meja berada pada kondisi normal.

- Detik 0–2:
  - Laptop menyala lebih dahulu.
  - Tampilkan layar laptop dengan garis-garis glitch, noise, flicker, scanline, atau artefak visual seperti layar elektronik yang mengalami gangguan.
  - Buat efek glitch terlihat seperti gangguan sinyal, bukan kerusakan fisik.
  - Putar sound effect elektronik pendek berulang atau berdenyut dengan nuansa “bzzzt/bzz”, tetapi jangan terlalu keras.
  - Efek suara harus berasal dari file audio lokal yang disediakan proyek dan memiliki kontrol volume.
  - Jika browser memblokir autoplay audio, mulai audio setelah interaksi pengguna pertama dan sediakan fallback tanpa suara.

- Detik 2:
  - Monitor eksternal menyala.
  - Tampilkan ucapan ulang tahun yang besar, jelas, dan meriah.
  - Contoh teks: “HAPPY BIRTHDAY!”
  - Sediakan teks tambahan yang dapat dikonfigurasi, misalnya nama penerima dan pesan singkat.
  - Jalankan animasi petasan/confetti di area layar monitor.
  - Putar musik atau sound effect ulang tahun selama bagian ini.
  - Laptop tetap menampilkan glitch.

- Detik 2–7:
  - Monitor menampilkan ucapan ulang tahun dan animasi petasan selama 5 detik.
  - Laptop tetap menyala dengan glitch selama total 7 detik sejak awal sequence.
  - Jangan membuat suara glitch dan musik ulang tahun saling menutupi secara berlebihan. Atur volume dan timing agar transisi audio terasa baik.

- Detik 7:
  - Laptop dan monitor mati kembali.
  - Hentikan semua efek suara dan animasi.
  - Kembalikan kedua layar ke tampilan gelap seperti kondisi awal.

- Setelah detik 7:
  - Scene meja kembali idle.
  - Surat dapat diklik lagi.
  - Ketika surat dibuka dan kemudian ditutup lagi, seluruh Birthday Sequence dapat berjalan ulang dari awal.

PENTING UNTUK LOOP
- Sequence harus dapat diulang berkali-kali tanpa reload halaman.
- Cegah pemicu ganda jika pengguna melakukan klik berulang dengan cepat.
- Gunakan state yang jelas, misalnya `door`, `desk`, `letter`, dan `birthdaySequence`.
- Gunakan timer yang dikelola dengan baik dan bersihkan timer/audio saat komponen dilepas atau state berubah.
- Setelah sequence selesai, reset state laptop dan monitor ke mati.
- Jangan memicu sequence ketika surat dibuka; hanya ketika surat ditutup.

ANIMATION DIRECTION — CINEMATIC MOTION DESIGN
Gunakan GSAP Timeline sebagai pengendali utama rangkaian animasi yang saling bergantung. Semua transisi harus memiliki timing, easing, dan urutan yang konsisten.

- Door opening sequence: gunakan transform-origin, perspective, rotateY/rotateZ sesuai arah bukaan, depth layering, lighting shift, dan camera push-in. Buat ilusi kamera melewati ambang pintu menuju ruangan.
- Scene transition: gunakan layered parallax, scale, translate, opacity, blur, dan mask/reveal transition. Hindari sekadar mengganti halaman atau melakukan hard cut.
- Desk-to-letter focus: gunakan cinematic push-in/zoom, perubahan focal emphasis, depth-of-field illusion melalui blur pada background, serta transisi posisi surat dari koordinat di meja ke posisi fokus.
- Letter presentation: gunakan smooth scale-up, subtle rotation correction, opacity fade, dan paper settling motion agar surat terasa diangkat dan didekatkan ke kamera.
- Letter close: reverse/compose the transition sehingga surat kembali tepat ke posisi awal di meja sebelum Birthday Sequence dimulai.
- Laptop boot/glitch: gunakan staged flicker, scanline animation, RGB split/chromatic aberration, noise overlay, horizontal tearing, dan intermittent brightness pulses. Jaga agar efek tetap terbaca dan tidak membuat layar terlalu menyilaukan.
- Monitor power-on: gunakan brief CRT/LCD-inspired power-on, glow ramp-up, screen reveal, lalu confetti/fireworks animation di dalam area layar monitor.
- Monitor power-off: gunakan quick brightness collapse atau vertical/center shrink effect sebelum kembali gelap.
- Gunakan easing yang disengaja seperti power2, power3, expo, sine, atau custom cubic-bezier sesuai karakter gerakan. Hindari easing yang sama untuk semua animasi.
- Gunakan GSAP context dan cleanup yang benar pada React lifecycle. Jangan membuat timeline atau event listener ganda ketika komponen re-render.
- Framer Motion boleh digunakan untuk interaksi komponen yang berdiri sendiri, tetapi jangan mengendalikan elemen/timeline yang sama secara bersamaan dengan GSAP.
- Hormati prefers-reduced-motion dengan menyediakan versi transisi yang lebih sederhana.
- Hindari perpindahan scene mendadak. Semua transisi harus terasa sebagai satu pengalaman sinematik yang berkesinambungan.

AUDIO
- Siapkan file audio terpisah, misalnya:
  - `glitch.mp3` untuk suara gangguan laptop.
  - `birthday.mp3` untuk musik/efek ucapan ulang tahun.
- Jangan mengambil audio berhak cipta dari sumber yang tidak jelas.
- Gunakan audio original, bebas lisensi, atau file yang disediakan pemilik website.
- Tambahkan kontrol mute/unmute kecil yang tidak mengganggu tampilan.
- Tangani kebijakan autoplay browser dengan benar.

RESPONSIVE DESIGN
- Desktop menjadi prioritas visual karena komposisi meja membutuhkan ruang.
- Pada tablet dan mobile, lakukan penyesuaian perspektif, scaling, dan posisi objek.
- Jangan biarkan surat atau keypad keluar dari viewport.
- Tombol keypad harus nyaman disentuh di layar ponsel.
- Pastikan surat tetap terbaca dan tombol tutup mudah dijangkau.

AKSESIBILITAS DAN KUALITAS
- Gunakan semantic HTML untuk tombol dan kontrol.
- Berikan focus state untuk navigasi keyboard.
- Hormati `prefers-reduced-motion` dengan menyediakan transisi yang lebih sederhana.
- Jangan mengandalkan warna saja untuk menunjukkan PIN salah atau status.
- Pastikan tidak ada error JavaScript, event listener ganda, atau timer yang terus berjalan setelah sequence selesai.

STRUKTUR KONFIGURASI
Buat konfigurasi terpusat yang mudah diedit, misalnya:
- PIN akses.
- Judul dan isi surat.
- Nama penerima.
- Nama pengirim.
- Ucapan ulang tahun pada monitor.
- Pesan tambahan.
- Path file audio.
- Durasi sequence (laptop 7 detik, monitor 5 detik, monitor mulai pada detik ke-2).

OUTPUT YANG DIHARAPKAN
1. Website berjalan dan seluruh alur dapat diuji.
2. Komponen Door Scene, Desk Scene, Letter Scene, dan Birthday Sequence dipisahkan secara rapi.
3. Semua animasi dan interaksi sesuai urutan yang dijelaskan.
4. Hanya surat yang dapat diklik pada scene meja.
5. PIN, isi surat, teks ucapan, dan audio mudah diganti melalui konfigurasi.
6. Sertakan instruksi menjalankan proyek dan daftar aset gambar/audio yang perlu disiapkan.
7. Jika ada aset visual yang belum tersedia, gunakan placeholder yang jelas dan jelaskan cara menggantinya. Jangan mengklaim aset atau audio sudah tersedia jika belum dibuat.

Sebelum menyelesaikan, uji skenario berikut:
- PIN salah: pintu tetap tertutup.
- PIN benar: pintu terbuka dan berpindah ke meja.
- Klik laptop/monitor/keyboard/mouse: tidak terjadi apa-apa.
- Klik surat: surat terbuka.
- Tutup surat: laptop menyala pada detik 0.
- Pada detik 2: monitor menyala dan ucapan ulang tahun tampil.
- Pada detik 7: kedua layar mati.
- Buka dan tutup surat kembali: sequence berjalan ulang dengan benar.
- Uji juga ukuran desktop dan mobile.
```

------------------------------------------------------------------------

## Catatan implementasi penting

### 1. Pisahkan aset visual dari logika website

Agar hasil akhirnya mudah dirawat, buat aset atau komponen secara
terpisah: - `door-scene` untuk pintu dan keypad. - `desk-scene` untuk
komposisi meja. - `letter-scene` untuk surat. - `birthday-sequence`
untuk animasi layar dan audio.

Ketiganya harus memiliki perspektif dan gaya visual yang konsisten. Jika
scene dibuat menggunakan gambar latar, pastikan surat tetap merupakan
elemen terpisah yang dapat diklik, bukan bagian dari gambar meja yang
tidak bisa dipilih.

### 2. Perhatikan pemicu audio

Browser umumnya membatasi pemutaran audio otomatis sebelum ada interaksi
pengguna. Interaksi memasukkan PIN dapat digunakan untuk mempersiapkan
izin audio, tetapi tetap tangani kemungkinan audio diblokir. Sediakan
mode mute dan jangan membuat website gagal hanya karena audio tidak
dapat diputar.

### 3. Rekomendasi teknologi

Gunakan kombinasi berikut sebagai baseline proyek:
- **Next.js + React + TypeScript:** struktur aplikasi dan komponen.
- **Tailwind CSS:** desain visual dan responsive layout.
- **GSAP:** cinematic timeline, camera movement illusion, morph-like transitions, glitch sequence, serta sinkronisasi animasi berdasarkan waktu.
- **Framer Motion:** hover, feedback keypad, dan transisi UI sederhana.
- **Howler.js:** audio glitch, birthday soundtrack, mute, volume, dan audio lifecycle.
- **Three.js / React Three Fiber:** opsional jika ingin membangun pintu atau ruangan 3D sungguhan.

Jangan memaksakan penggunaan seluruh library jika tidak dibutuhkan. Untuk konsep ini, GSAP + CSS sudah dapat menangani sebagian besar kebutuhan animasi; Three.js hanya digunakan jika aset 3D benar-benar meningkatkan hasil akhir.

## 4. Rekomendasi urutan pengerjaan

1.  Buat dan setujui visual pintu.
2.  Buat dan setujui visual meja.
3.  Buat dan setujui visual surat.
4.  Implementasikan navigasi dan state antar-scene.
5.  Implementasikan animasi surat.
6.  Implementasikan sequence laptop dan monitor.
7.  Tambahkan audio, responsive layout, dan pengujian loop.

**Prinsip utama:** pengalaman ini harus terasa seperti satu ruangan
interaktif yang dilihat melalui kamera, bukan empat halaman web yang
berpindah secara biasa.
