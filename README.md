# AI Lycus

<<<<<<< HEAD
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
=======
Asisten AI pribadi untuk **Mansesi** dalam mencari berkas penting, metadata dokumen lokal, repositori GitHub, dan informasi web dalam satu ruang kerja berbasis Next.js (App Router), TypeScript, dan Tailwind CSS.

## Fitur Utama

- Antarmuka 3 kolom responsif (Sidebar navigasi, Workspace utama, Panel status & aktivitas) bertema hijau tua dan hitam pekat tanpa ketergantungan file logo PNG eksternal.
- Command Palette cepat dengan pintasan `⌘ K` (atau `Ctrl + K`) untuk berpindah menu, mencari indeks lokal, dan menjalankan kueri ulang.
- `POST /api/search`: menggabungkan sumber `LOCAL_INDEX` (`data/files-index.json`), opsional `GITHUB` (`GITHUB_TOKEN`), dan opsional `WEB` (`SEARCH_API_KEY`). Setiap hasil dilengkapi skor kecocokan, tag, path/URL, tombol `COPY PATH`, dan `OPEN`.
- `POST /api/chat`: menyusun ringkasan jawaban bersitasi `[1]`, `[2]` dengan sapaan untuk Mansesi. Menggunakan `GEMINI_API_KEY` bila tersedia; jika kosong, otomatis memakai ringkasan terstruktur dari hasil indeks. Jika tidak ada kecocokan, respons menampilkan `[NO_MATCH]` secara jujur.
- `GET /api/status` dan `GET /api/index`: menampilkan status konektor server tanpa membocorkan nilai secret, serta daftar metadata lokal.
- Riwayat pencarian, log aktivitas, ekspor log JSON, dan grafik waktu respons (`ms`) dihitung dari data pencarian nyata yang tersimpan di `localStorage`.
- Lampiran berkas di browser (ekstraksi teks otomatis untuk MD, TXT, JSON, CSV, LOG hingga 512 KB; format lain dicatat sebagai metadata) dan tombol input suara via Web Speech API bila browser mendukung.

## Struktur Proyek

```text
data/files-index.json         # Contoh metadata berkas lokal (aman diedit/diganti)
src/app/api/search/route.ts   # Endpoint pencarian multi-sumber
src/app/api/chat/route.ts     # Endpoint ringkasan AI bersitasi (Gemini / fallback)
src/app/api/status/route.ts   # Status konektor server (boolean saja)
src/app/api/index/route.ts    # Endpoint baca data indeks lokal
src/lib/                      # Utilitas env, validasi, konektor, dan scoring
src/components/               # Workspace 3 kolom, modal, grafik, dan views
.env.example                  # Template variabel environment
```
>>>>>>> aafbd26 (feat: initial AI Lycus dashboard for Mansesi)

## Menjalankan Secara Lokal

1. Instal dependensi:

```bash
npm install
```

<<<<<<< HEAD
2. (Opsional) Salin `.env.example` ke `.env.local` dan isi secret yang ingin diaktifkan:
=======
2. Salin template environment (opsional, aplikasi tetap berjalan penuh dengan indeks lokal dan ringkasan fallback):
>>>>>>> aafbd26 (feat: initial AI Lycus dashboard for Mansesi)

```bash
cp .env.example .env.local
```

<<<<<<< HEAD
3. Jalankan server pengembangan:
=======
3. Isi variabel yang ingin diaktifkan pada `.env.local`:

| Variabel | Status | Kegunaan |
| --- | --- | --- |
| `GEMINI_API_KEY` | Opsional | Mengaktifkan ringkasan AI langsung via Gemini API di `POST /api/chat` |
| `GEMINI_MODEL` | Opsional | Nama model Gemini (default: `gemini-2.5-flash`) |
| `GITHUB_TOKEN` | Opsional | Mengaktifkan pencarian repositori/kode GitHub di `POST /api/search` |
| `GITHUB_DEFAULT_REPO` | Opsional | Membatasi pencarian kode ke satu repo (`owner/repo`) |
| `SEARCH_API_KEY` | Opsional | Mengaktifkan pencarian web di `POST /api/search` |
| `SEARCH_PROVIDER` | Opsional | `tavily` (default), `serper`, atau `brave` |

4. Jalankan server pengembangan:
>>>>>>> aafbd26 (feat: initial AI Lycus dashboard for Mansesi)

```bash
npm run dev
```

<<<<<<< HEAD
4. Verifikasi sebelum push atau deploy:
=======
5. Verifikasi sebelum deploy:
>>>>>>> aafbd26 (feat: initial AI Lycus dashboard for Mansesi)

```bash
npm run lint && npm run build
```

<<<<<<< HEAD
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
=======
## Push ke GitHub

1. Pastikan `.env` dan `.env.local` tidak ikut ter-commit (sudah diabaikan di `.gitignore`):

```bash
git init
git status
git add .
git commit -m "feat: initial AI Lycus app for Mansesi"
```

2. Buat repositori baru di GitHub (misal `ai-lycus`), lalu hubungkan dan push:

```bash
git branch -M main
git remote add origin https://github.com/<username>/ai-lycus.git
git push -u origin main
```

## Deploy ke Vercel

1. Masuk ke dashboard Vercel, klik **Add New > Project**, lalu pilih repositori GitHub `ai-lycus`.
2. Framework preset otomatis terdeteksi sebagai **Next.js**. Build command default: `npm run build`.
3. Buka bagian **Environment Variables** jika ingin mengaktifkan konektor opsional (`GEMINI_API_KEY`, `GITHUB_TOKEN`, `SEARCH_API_KEY`, `SEARCH_PROVIDER`, `GITHUB_DEFAULT_REPO`, `GEMINI_MODEL`). **Jangan** menambahkan prefix `NEXT_PUBLIC_` pada secret apa pun.
4. Klik **Deploy**. Setiap kali Anda push ke branch `main`, Vercel otomatis membangun ulang dan memperbarui aplikasi.

## Mengganti Data Indeks Berkas

Entri di `data/files-index.json` saat ini ditandai `"sample": true` sebagai data contoh awal. Mansesi dapat menggantinya dengan metadata berkas nyata sesuai skema:

```json
{
  "id": "doc-001",
  "title": "Judul Dokumen",
  "path": "folder/nama-berkas.md",
  "url": null,
  "fileType": "MD",
  "category": "Category",
  "updatedAt": "2026-12-24",
  "sizeLabel": "12 KB",
  "tags": ["tag1", "tag2"],
  "summary": "Ringkasan isi dokumen.",
  "excerpt": "Kutipan singkat yang relevan.",
  "sample": false
}
```

## Keamanan

- Seluruh token dan API key hanya diakses di server melalui `process.env`.
- URL eksternal pada tombol `OPEN` divalidasi hanya untuk skema `http://` dan `https://`.
- Response headers menyertakan `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, dan `Permissions-Policy`.
- Semua output teks dirender sebagai node React tanpa `dangerouslySetInnerHTML`.
>>>>>>> aafbd26 (feat: initial AI Lycus dashboard for Mansesi)
