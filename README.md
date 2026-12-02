# TK PAUD Bintang Sembilan

Website resmi profil sekolah dan Sistem Penerimaan Murid Baru (SPMB) online untuk **TK PAUD Bintang Sembilan**, lembaga pendidikan anak usia dini bernuansa Islami Ahlussunnah wal Jama'ah An-Nahdliyah (NU) yang ceria, ramah anak, dan profesional.

## Fitur Utama

- **Beranda (Hero)**: Pengenalan singkat sekolah, nilai akreditasi, rasio guru dan murid, serta tombol navigasi cepat ke pendaftaran dan program belajar.
- **Profil, Visi, Misi & Nilai Luhur**: Penjabaran karakter Aswaja (*Tawasuth*, *Tawazun*, *I'tidal*, dan *Tasamuh*).
- **Keunggulan & Statistik Sekolah**: Informasi capaian, tenaga pendidik tersertifikasi, dan fasilitas ramah anak.
- **Program Belajar**: Rincian program unggulan mulai dari metode belajar sambil bermain hingga pembiasaan adab dan doa harian.
- **SPMB Online**: Alur pendaftaran siswa baru (4 tahap), informasi jadwal & rincian biaya, serta formulir pendaftaran interaktif.
- **Galeri Kegiatan Siswa**: Dokumentasi foto kegiatan dengan filter kategori (*Semua*, *Kegiatan Harian*, *MPLS*, *Acara Tahunan*) dan modal pratinjau (*lightbox*).
- **Testimoni & FAQ**: Ulasan dari wali murid serta daftar pertanyaan yang sering diajukan.
- **Kontak & WhatsApp Terintegrasi**: Informasi alamat, agenda kegiatan, dan tombol pintas konsultasi langsung melalui WhatsApp.

## Teknologi yang Digunakan

- [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Motion](https://motion.dev/) (animasi antarmuka)
- [Lucide React](https://lucide.dev/) (ikon)

## Menjalankan Proyek Secara Lokal

### Prasyarat

- [Node.js](https://nodejs.org/) (disarankan versi 18 atau lebih baru)
- `npm` atau `bun`

### Instalasi & Pengembangan

1. **Clone repository ini**
   ```bash
   git clone https://github.com/<username-anda>/tk-paud-bintang-sembilan.git
   cd tk-paud-bintang-sembilan
   ```

2. **Pasang dependensi**
   ```bash
   npm install
   ```

3. **Jalankan server pengembangan**
   ```bash
   npm run dev
   ```
   Aplikasi dapat diakses melalui `http://localhost:3000`.

### Build untuk Produksi

```bash
npm run build
```

Hasil build akan tersedia di folder `dist/` yang siap di-deploy ke layanan hosting statis seperti Vercel, Netlify, GitHub Pages, atau Cloudflare Pages.

Untuk memeriksa tipe TypeScript sebelum deploy:

```bash
npm run lint
```

## Struktur Direktori

```text
├── public/                 # Aset publik & favicon berbagai ukuran
├── src/
│   ├── assets/images/      # Aset gambar lokal (Hero & Galeri)
│   ├── components/         # Komponen UI modular tiap section
│   ├── App.tsx             # Komponen utama & tata letak halaman
│   ├── data.ts             # Data konten sekolah (program, galeri, FAQ, dll.)
│   ├── index.css           # Konfigurasi gaya & Tailwind CSS
│   ├── main.tsx            # Entry point aplikasi React
│   └── types.ts            # Definisi tipe TypeScript
├── index.html              # Dokumen HTML utama, meta SEO & konfigurasi favicon
├── package.json            # Daftar dependensi dan skrip npm
└── vite.config.ts          # Konfigurasi Vite
```

## Kustomisasi Konten

Seluruh teks profil, daftar program, item galeri, testimoni, jadwal agenda, hingga pertanyaan FAQ dapat diubah dengan mudah melalui file `src/data.ts`.

## Lisensi

Proyek ini dibuat untuk keperluan publikasi informasi resmi **TK PAUD Bintang Sembilan**. Silakan sesuaikan kembali jika digunakan untuk pengembangan internal sekolah.
