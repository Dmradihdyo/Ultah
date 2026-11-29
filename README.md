# Website Kejutan Ulang Tahun Interaktif

Pengalaman web interaktif bergaya sinematik yang dirancang layaknya memasuki sebuah ruangan pribadi: dimulai dari pintu kayu dengan smart lock, berlanjut ke meja kerja komputer, membaca surat fisik di atas meja, hingga memicu kejutan ulang tahun pada laptop dan monitor eksternal.

---

## Ringkasan Alur Pengalaman

1. **Scene Pintu (`DoorScene`)**
   - Menampilkan pintu kayu bernuansa *light oak* dengan dinding hangat serta *smart door lock* hitam dan keypad numerik (`0–9`, hapus/backspace, dan konfirmasi).
   - Mendukung input klik/sentuh maupun keyboard fisik (`0–9`, `Backspace`, `Enter`).
   - PIN salah memberikan feedback getar dan pesan status tanpa membuka pintu; PIN benar (`123456` secara default) memicu animasi gagang dan pintu terbuka dengan transisi kamera masuk ke ruangan.

2. **Scene Meja Kerja (`DeskScene`)**
   - Menampilkan satu komposisi meja kerja berisi laptop di sisi kiri, monitor eksternal di atas stand kayu, keyboard, mouse, mousepad besar, dan satu surat fisik.
   - Pada kondisi awal, layar laptop dan monitor berada dalam keadaan mati.
   - **Hanya surat** yang dapat diklik; seluruh objek lain di meja bersifat dekoratif dan tidak merespons klik.

3. **Scene Surat (`LetterScene`)**
   - Mengklik surat memicu transisi fokus dari posisi surat di meja menuju tampilan kertas *ivory/cream* di tengah layar dengan latar belakang meja yang dibuat redup dan blur.
   - Isi surat saat ini sengaja dikosongkan dan dapat diisi kapan saja melalui satu file konfigurasi.
   - Tombol **Tutup surat** (atau tombol `Esc`) mengembalikan surat ke posisi semula di meja sebelum kejutan dimulai.

4. **Sequence Kejutan Ulang Tahun (`BirthdaySequence`)**
   Berjalan otomatis setelah surat selesai ditutup dengan timing presisi:
   - **Detik `0.0`**: Laptop menyala terlebih dahulu dengan efek *glitch* (scanline, gangguan sinyal, dan pergeseran RGB) disertai suara elektronik.
   - **Detik `2.0`**: Monitor eksternal menyala menampilkan ucapan ulang tahun (`HAPPY BIRTHDAY!`) beserta animasi kembang api/confetti dan audio perayaan, sementara laptop tetap menampilkan *glitch*.
   - **Detik `7.0`**: Kedua layar mati kembali ke kondisi awal sehingga meja kembali *idle* dan kejutan dapat diulang dengan membuka dan menutup surat lagi tanpa memuat ulang halaman.

---

## Teknologi yang Digunakan

- **HTML5 & JavaScript (ES Modules)** — Arsitektur modular tanpa memerlukan proses build Node.js.
- **Tailwind CSS** — Layout responsif untuk desktop dan mobile.
- **GSAP 3** — Timeline animasi sinematik untuk bukaan pintu, transisi surat, efek *glitch* laptop, dan *power-on/off* monitor.
- **Howler.js & Web Audio API** — Pengelolaan audio (dengan efek suara *glitch* dan melodi ulang tahun sintetis bawaan apabila file MP3 kustom belum ditambahkan, serta tombol mute/unmute).
- **HTML5 Canvas** — Generator tekstur material prosedural (serat kayu, dinding plester, *desk mat*, kertas) dan partikel kembang api/confetti.

---

## Struktur Proyek

```text
.
├── index.html                    # Entry point utama
├── README.md                     # Rangkuman dan panduan proyek
├── serve.ps1                     # Server lokal opsional untuk uji coba di Windows
├── .nojekyll                     # Menonaktifkan Jekyll di GitHub Pages
├── .gitignore                    # Mengabaikan file sistem/editor
├── assets/                       # Folder opsional untuk foto & audio kustom
│   └── audio/
├── docs/                         # Referensi spesifikasi & prompt awal
│   ├── agent-skill.md
│   └── prompt-spec.md
└── src/
    ├── main.js                   # Inisialisasi aplikasi & penghubung antar-scene
    ├── audio/
    │   └── audioManager.js       # Pengelola audio & fallback Web Audio API
    ├── components/
    │   ├── DoorScene.js          # Scene 1: Pintu kayu & keypad PIN
    │   ├── DeskScene.js          # Scene 2: Meja kerja & surat interaktif
    │   ├── LetterScene.js        # Scene 3: Tampilan membaca surat
    │   └── BirthdaySequence.js   # Scene 4: Sequence glitch & ucapan monitor
    ├── config/
    │   └── birthdayConfig.js     # Pusat konfigurasi PIN, surat, ucapan, & timing
    ├── state/
    │   └── sceneMachine.js       # State machine pengatur transisi scene
    └── utils/
        └── proceduralTextures.js # Generator tekstur material prosedural
```

---

## Konfigurasi & Kustomisasi

Seluruh teks, PIN, dan pengaturan berada di [`src/config/birthdayConfig.js`](src/config/birthdayConfig.js):

- **PIN Akses**: Default `123456` (`pin.code` dan `pin.length`).
- **Isi Surat**: Edit objek `letterContent` (`title`, `body`, `senderName`, `recipientName`).
- **Ucapan Monitor**: Edit objek `birthdayDisplay` (`headline`, `recipientName`, `subMessage`).
- **Aset Foto Kustom (Opsional)**: Tambahkan `door-scene.png`, `desk-scene.png`, dan `paper-texture.png` ke folder `assets/`, lalu ubah `assets.useCustomAssets` menjadi `true`.
- **Audio Kustom (Opsional)**: Tambahkan `glitch.mp3` dan `birthday.mp3` ke folder `assets/audio/`, lalu ubah `audio.useCustomAudio` menjadi `true`.

---

## Hosting & Uji Coba

### Hosting via GitHub Pages
1. Push seluruh isi folder ini ke repository GitHub (branch `main`).
2. Buka **Settings → Pages** pada repository.
3. Pada **Source**, pilih **Deploy from a branch**, lalu pilih branch **`main`** dan folder **`/ (root)`**, kemudian klik **Save**.

### Uji Coba Lokal (Windows)
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File ".\serve.ps1" -Port 8080
```
Lalu buka `http://localhost:8080/` di browser.
