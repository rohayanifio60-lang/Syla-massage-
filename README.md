# Syla Massage Home Spa

Website profil dan pemesanan **Syla Massage Home Spa** — layanan massage dan home spa panggilan **24 jam** untuk seluruh wilayah DKI Jakarta dengan tampilan bergaya aplikasi Android yang langsung terhubung ke WhatsApp resmi.

## Informasi Kontak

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

- **Tampilan seperti aplikasi Android** dengan header ringkas (`Syla Massage` dan tombol WhatsApp) serta navigasi bawah di layar ponsel.
- **Tombol WhatsApp resmi** dengan ikon WhatsApp di setiap layanan, artikel wilayah, dan footer.
- **Sheet booking WhatsApp interaktif** yang otomatis menyusun pesan berisi pilihan layanan, wilayah Jakarta, jenis lokasi (Rumah / Apartemen / Hotel), dan waktu kedatangan.
- **Sheet detail layanan & pembaca artikel** untuk pengalaman membaca yang bersih dan responsif.
- **Fitur salin nomor WhatsApp** sekali ketuk.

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

# Jalankan unit test logika WhatsApp & filter wilayah
npx tsx --test src/utils/whatsapp.test.ts

# Build untuk produksi
npm run build
```

## Struktur Folder Utama

```text
├── .github/workflows/ci.yml   # Workflow GitHub Actions (lint, test, build)
├── index.html                 # Entry HTML & metadata SEO Bahasa Indonesia
├── src/
│   ├── App.tsx                # Komponen utama aplikasi
│   ├── index.css              # Konfigurasi Tailwind v4 & token tema
│   ├── assets/images/         # Aset foto layanan spa
│   ├── components/            # Komponen UI modular (menu aplikasi, kartu, sheet)
│   ├── data/spaData.ts        # Data layanan & 5 artikel wilayah Jakarta
│   ├── types/spa.ts           # Definisi tipe TypeScript
│   └── utils/
│       ├── whatsapp.ts        # Helper tautan WhatsApp & filter artikel
│       └── whatsapp.test.ts   # Unit test (node:test)
└── vite.config.ts             # Konfigurasi Vite & penyalinan aset gambar
```

## GitHub Actions

Repository ini dilengkapi workflow `.github/workflows/ci.yml` yang otomatis berjalan setiap kali ada `push` atau `pull_request` ke branch `main` untuk menjalankan pemeriksaan TypeScript (`npm run lint`), unit test, dan build produksi (`npm run build`).
