# AI Lycus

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

## Menjalankan Secara Lokal

1. Instal dependensi:

```bash
npm install
```

2. Salin template environment (opsional, aplikasi tetap berjalan penuh dengan indeks lokal dan ringkasan fallback):

```bash
cp .env.example .env.local
```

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

```bash
npm run dev
```

5. Verifikasi sebelum deploy:

```bash
npm run lint && npm run build
```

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
