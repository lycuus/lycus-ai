# AI Lycus

Asisten AI pribadi minimalis untuk **Mansesi** dalam mencari berkas penting, metadata dokumen lokal, repositori GitHub, dan informasi web bersitasi. Dibangun dengan Next.js (App Router), TypeScript, dan Tailwind CSS v4, siap dijalankan di web Vercel maupun dibungkus ke aplikasi mobile Capacitor (Android APK / iOS).

## Pembaruan Utama

- Tema hitam pekat bersih (`#040705`) dengan aksen hijau tua emerald (`#064e3b` / `#10b981`) dan lime lembut (`#84cc16` / `#a3e635`) mengikuti logo `public/lycuspay-logo.png`.
- Tipografi `Inter` untuk teks utama dan `JetBrains Mono` khusus path, token, dan label status singkat.
- **Floating 3D glass bottom navigation pill** di tampilan mobile dengan `backdrop-blur-2xl`, inner highlight 1px, dan dukungan `safe-area-inset` untuk iOS/Android.
- Panel **Access & Tokens** minimalis untuk memantau status environment server (`GEMINI_API_KEY`, `GITHUB_TOKEN`, `SEARCH_API_KEY`), mengatur `SERVER_URL` (khusus mode APK Capacitor), toggle tampilkan/sembunyikan token, dan tombol nyata `TEST CONNECTION` (`POST /api/test-connection`).

## Endpoint API

| Endpoint | Fungsi |
| --- | --- |
| `POST /api/search` | Mencari `LOCAL_INDEX` (`data/files-index.json`), opsional `GITHUB`, dan opsional `WEB` |
| `POST /api/chat` | Menyusun ringkasan bersitasi (Gemini bila ada key, fallback terstruktur bila kosong, `[NO_MATCH]` bila tidak cocok) |
| `GET /api/status` | Status konektor server (hanya boolean, tanpa membocorkan nilai secret) |
| `GET /api/index` | Daftar metadata berkas lokal |
| `POST /api/test-connection` | Menguji koneksi nyata ke Gemini, GitHub, atau provider web search |

## Menjalankan Secara Lokal

1. Instal dependensi:

```bash
npm install
```

2. (Opsional) Salin `.env.example` ke `.env.local` dan isi secret yang ingin diaktifkan:

```bash
cp .env.example .env.local
```

3. Jalankan server pengembangan:

```bash
npm run dev
```

4. Verifikasi sebelum push atau deploy:

```bash
npm run lint && npm run build
```

## Push ke GitHub & Deploy ke Vercel

1. Pastikan `.env.local`, `node_modules/`, `.next/`, `android/app/build/`, dan `*.apk` tetap diabaikan oleh `.gitignore`.
2. Commit dan push ke branch `main` GitHub.
3. Hubungkan repositori di dashboard Vercel (**Add New > Project**).
4. Tambahkan variabel opsional di **Project Settings > Environment Variables** tanpa prefix `NEXT_PUBLIC_`:
   - `GEMINI_API_KEY` (dan opsional `GEMINI_MODEL`, default `gemini-2.5-flash`)
   - `GITHUB_TOKEN` (dan opsional `GITHUB_DEFAULT_REPO=owner/repo`)
   - `SEARCH_API_KEY` (dan opsional `SEARCH_PROVIDER=tavily|serper|brave`)
   - `ALLOWED_ORIGINS` (opsional, tambahkan origin tambahan jika memakai build mobile kustom)

## Koneksi Mobile APK (Capacitor)

1. Deploy backend Next.js ke Vercel terlebih dahulu.
2. Pada aplikasi AI Lycus di perangkat mobile, buka tab **Tokens** (`Access & Tokens`), isi kolom `SERVER_URL` dengan URL produksi Vercel (contoh: `https://ai-lycus.vercel.app`), lalu tekan **TEST CONNECTION**.
3. Mode CORS default sudah mengizinkan origin standar Capacitor (`capacitor://localhost`, `https://localhost`, `http://localhost`).
4. Jangan memasukkan file `.apk` atau folder `android/app/build/` ke repositori Git (sudah tercantum di `.gitignore`).
