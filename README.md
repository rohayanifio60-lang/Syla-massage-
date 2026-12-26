# Syla Massage Home Spa

Website profil dan pemesanan **Syla Massage Home Spa** — layanan massage dan home spa panggilan **24 jam** untuk seluruh wilayah DKI Jakarta dengan tampilan bergaya aplikasi Android yang langsung terhubung ke WhatsApp resmi.

## Informasi Kontak

- **Website**: `https://www.sylamassage.my.id`
- **WhatsApp Resmi**: `081401610376` (`https://wa.me/6281401610376`)
- **Jam Layanan**: Buka setiap hari, 24 jam
- **Pemesanan**: Tanpa daftar harga di website — konsultasi layanan dan booking terapis langsung via WhatsApp

## Layanan Massage

1. **Body Massage** — Pijat relaksasi seluruh tubuh dengan minyak aromaterapi hangat.
2. **Body Massage Scrub** — Perpaduan pijat relaksasi tubuh dan lulur herbal alami.
3. **Massage Vitality** — Terapi pijat kebugaran fokus titik refleksi dan pemulihan stamina.
4. **Massage Body to Body** — Layanan relaksasi privat dengan sentuhan hangat menyeluruh di lokasi Anda.

## Cakupan Artikel & Wilayah Jakarta

Website menyediakan artikel panduan layanan terpisah dan filter wilayah untuk seluruh area Jakarta:

- **Jakarta Pusat** (Menteng, Sudirman, Thamrin, Kemayoran, Tanah Abang, Senen, Cempaka Putih, Cikini)
- **Jakarta Selatan** (Kemang, Senopati, Pondok Indah, Kuningan, Tebet, Kebayoran Baru, SCBD, Cilandak)
- **Jakarta Timur** (Rawamangun, Duren Sawit, Jatinegara, Pulogadung, Cakung, Cibubur, Matraman, Kramat Jati)
- **Jakarta Utara** (Kelapa Gading, PIK, Pluit, Sunter, Ancol, Tanjung Priok, Pantai Mutiara, Pademangan)
- **Jakarta Barat** (Puri Indah, Kebon Jeruk, Tanjung Duren, Grogol, Slipi, Kalideres, Cengkareng, Palmerah)

## Fitur Utama

- **Tampilan seperti aplikasi Android** dengan header ringkas (`Syla Massage` dan tombol WhatsApp) serta navigasi bawah yang otomatis mengikuti posisi gulir di layar ponsel.
- **Navigasi kembali ke atas** berupa tombol mengambang yang muncul saat halaman digulir serta tautan di footer.
- **Tombol WhatsApp resmi** dengan ikon WhatsApp di setiap layanan, artikel wilayah, dan footer.
- **Sheet booking WhatsApp interaktif** yang otomatis menyusun pesan berisi pilihan layanan, wilayah Jakarta, jenis lokasi (Rumah / Apartemen / Hotel), dan waktu kedatangan.
- **Sheet detail layanan & pembaca artikel** untuk pengalaman membaca yang bersih dan responsif.
- **Fitur salin nomor WhatsApp** sekali ketuk.
- **Siap SEO & GitHub Pages**: dilengkapi favicon SVG, Web App Manifest (`manifest.webmanifest`), OpenGraph/Twitter meta tags, JSON-LD `HealthAndBeautyBusiness`, `robots.txt`, serta path aset relatif agar berjalan mulus di domain kustom maupun subpath GitHub Pages.

## Teknologi

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Lucide React Icons

## Pengembangan Lokal

Pastikan Node.js versi 20+ sudah terpasang.

```bash
# Install dependensi
npm install

# Jalankan server pengembangan (port 3000)
npm run dev

# Cek tipe TypeScript
npm run lint

# Jalankan unit test logika WhatsApp, filter wilayah, & aset gambar
npx tsx --test src/utils/whatsapp.test.ts

# Build untuk produksi
npm run build
```

## Struktur Folder Utama

```text
├── .github/workflows/
│   ├── ci.yml                 # Workflow GitHub Actions (lint, test, build)
│   └── deploy-pages.yml       # Workflow build & deploy otomatis ke GitHub Pages
├── public/
│   ├── 404.html               # Halaman pengalihan saat path tidak ditemukan
│   ├── favicon.svg            # Ikon website & aplikasi
│   ├── manifest.webmanifest   # Konfigurasi tampilan aplikasi Android
│   ├── robots.txt             # Panduan indeks mesin pencari
│   └── sitemap.xml            # Peta situs untuk www.sylamassage.my.id
├── CNAME                      # Domain kustom GitHub Pages (www.sylamassage.my.id)
├── index.html                 # Entry HTML, canonical, SEO, OpenGraph & JSON-LD
├── src/
│   ├── App.tsx                # Komponen utama aplikasi
│   ├── index.css              # Konfigurasi Tailwind v4 & token tema
│   ├── assets/images/         # Aset foto layanan spa
│   ├── components/            # Header ringkas, layanan, artikel, booking sheet, navigasi bawah, kembali ke atas
│   ├── data/spaData.ts        # Data layanan & 5 artikel wilayah Jakarta
│   ├── types/spa.ts           # Definisi tipe TypeScript
│   └── utils/
│       ├── whatsapp.ts        # Helper tautan WhatsApp & filter artikel
│       └── whatsapp.test.ts   # Unit test (node:test)
└── vite.config.ts             # Konfigurasi Vite (base relatif & salin aset/CNAME)
```

## Deploy ke GitHub Pages

Repository ini sudah dilengkapi dua workflow GitHub Actions:

1. **`.github/workflows/ci.yml`** — Menjalankan pemeriksaan TypeScript, unit test, dan build produksi di setiap `push` / `pull_request`.
2. **`.github/workflows/deploy-pages.yml`** — Membangun folder `dist/` dan menayangkannya otomatis ke GitHub Pages setiap kali ada `push` ke branch `main` (file `CNAME` di root akan ikut disalin otomatis jika tersedia).

**Langkah mengaktifkan di GitHub (cukup sekali):**
1. Buka repository di GitHub → **Settings** → **Pages**.
2. Pada bagian **Build and deployment → Source**, ubah dari *Deploy from a branch* menjadi **GitHub Actions**.
3. Lakukan `push` ke `main` atau jalankan workflow **Deploy GitHub Pages** dari tab **Actions**.
