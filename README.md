# Website Ulang Tahun Interaktif

Website ulang tahun interaktif berbasis alur ruangan sinematik (**Pintu → Meja Kerja → Surat → Kejutan Laptop & Monitor**). Siap di-hosting langsung menggunakan **GitHub Pages** tanpa proses build.

## Struktur Folder

```text
.
├── index.html                    # Entry point utama (root untuk GitHub Pages)
├── README.md                     # Dokumentasi proyek & panduan deploy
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
    │   └── audioManager.js       # Pengelola audio (Howler.js + Web Audio fallback)
    ├── components/
    │   ├── DoorScene.js          # Scene 1: Pintu kayu & smart lock keypad PIN
    │   ├── DeskScene.js          # Scene 2: Meja kerja (hanya surat yang interaktif)
    │   ├── LetterScene.js        # Scene 3: Tampilan membaca surat
    │   └── BirthdaySequence.js   # Scene 4: Kejutan laptop (0–7s) & monitor (2–7s)
    ├── config/
    │   └── birthdayConfig.js     # Pusat konfigurasi PIN, isi surat, ucapan, & aset
    ├── state/
    │   └── sceneMachine.js       # State machine antar-scene
    └── utils/
        └── proceduralTextures.js # Generator tekstur kayu, dinding, mat, & kertas
```

## Cara Hosting di GitHub Pages

1. Buat repository baru di GitHub dan push seluruh isi folder ini ke branch `main`.
2. Buka **Settings → Pages** di repository GitHub Anda.
3. Pada bagian **Build and deployment → Source**, pilih **Deploy from a branch**.
4. Pilih branch **`main`** dan folder **`/ (root)`**, lalu klik **Save**.
5. Tunggu beberapa saat hingga URL `https://<username>.github.io/<nama-repo>/` aktif.

## Cara Mengubah PIN, Isi Surat, & Aset

Edit file `src/config/birthdayConfig.js`:
- **PIN**: Default `"123456"` (6 digit).
- **Isi Surat**: Saat ini sengaja dikosongkan (`title`, `body`, `senderName`, `recipientName`). Isi kapan saja di bagian `letterContent`.
- **Ucapan Monitor**: Ubah `birthdayDisplay.headline`, `recipientName`, dan `subMessage`.
- **Foto & Audio Kustom (Opsional)**: Letakkan file ke `assets/` (`door-scene.png`, `desk-scene.png`, `paper-texture.png`) atau `assets/audio/` (`glitch.mp3`, `birthday.mp3`), lalu aktifkan `useCustomAssets: true` / `useCustomAudio: true`.

## Uji Coba Lokal (Windows)

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File ".\serve.ps1" -Port 8080
```

Buka `http://localhost:8080/` di browser.
