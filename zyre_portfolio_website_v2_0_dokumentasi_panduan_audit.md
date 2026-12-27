# Zyre Portfolio Website (`v2.0`)

Portofolio digital resmi milik **Asril Ilham Nur Firmansyah (Zyre)** — siswa SMK jurusan Rekayasa Perangkat Lunak (RPL) dengan fokus pada *Full-Stack Development*. Website ini menggabungkan estetika **antarmuka terminal (CLI)** yang interaktif secara terarah dengan **Desktop Mode** modern yang bersih.

- **Live Production:** [https://zyre-web-pink.vercel.app/](https://zyre-web-pink.vercel.app/)
- **Versi Spesifikasi:** PRD `v2.0` (Static SPA — Dark Mode Only)

---

## Fitur Utama

- **Dual View Mode (`F-01`):** Beralih instan antara **Terminal Mode** (*Read-Only* default + *Interactive Command Bar* berbasis *whitelist*) dan **Desktop Mode** modern. Preferensi tersimpan di `localStorage` (`zyre_view_mode`).
- **Dual-Language Switcher (`F-02`):** Mendukung **Bahasa Indonesia (`id`, default)** dan **English (`en`)** tanpa *reload*, termasuk dukungan query parameter (`?lang=en` / `?lang=id`) serta pembaruan otomatis `<html lang>` dan `document.title`.
- **Dynamic Project Filter (`F-03`):** Filter kategori proyek (`All`, `F&B`, `Service/SaaS`, `Environment/Social`) dengan aturan anti-tombol-kosong dan *fallback* visual `aspect-video` bila thumbnail belum tersedia.
- **Lightweight Animations & Accessibility (`F-04` & `F-06`):** Custom hook `useTypewriter` (`<= 1.5s`, tombol *Skip*), patuh terhadap `prefers-reduced-motion`, *Skip Link*, kontras warna WCAG AA, *Global Error Boundary*, dan halaman `404` bertema terminal.
- **Web3Forms Contact Integration (`F-05`):** Form kontak statis terintegrasi **Web3Forms** lengkap dengan validasi *client-side*, *honeypot* `botcheck`, *timeout* 10 detik (`AbortController`), dan *cooldown* 30 detik pasca-kirim.

---

## Tech Stack

| Lapisan | Teknologi |
| :--- | :--- |
| **Framework & Language** | React 18 + TypeScript (`strict: true`) + Vite |
| **Styling** | Tailwind CSS + CSS Variables (`Dark Terminal Theme`) |
| **Icons** | `lucide-react` |
| **Form Service** | Web3Forms (`POST https://api.web3forms.com/submit`) |
| **Deployment** | Vercel (Static output `dist/` + `vercel.json` security headers) |

---

## Menjalankan Proyek Secara Lokal

### 1. Prasyarat
- Node.js `v18+` dan `npm`

### 2. Instalasi & Konfigurasi Environment
```bash
git clone https://github.com/21-it/<nama-repo-portofolio>.git
cd <nama-repo-portofolio>
npm install
```

Salin `.env.example` menjadi `.env.local` (jangan di-commit ke Git):
```env
VITE_WEB3FORMS_ACCESS_KEY=masukkan-access-key-web3forms-anda
VITE_SITE_URL=http://localhost:5173
```

### 3. Perintah Pengembangan & Verifikasi
```bash
npm run dev        # Menjalankan server lokal (Vite)
npm run typecheck  # Validasi TypeScript ketat (tsc --noEmit)
npm run build      # Build produksi ke folder dist/
npm run preview    # Pratinjau hasil build produksi secara lokal
```

> **Catatan `lint`:** Jika `npm run lint` belum terdaftar di `package.json`, gunakan `npm run typecheck && npm run build` sebagai gerbang verifikasi wajib sebelum *push*.

---

## Peta Struktur Proyek & Keselarasan PRD v2.0 (Zero Breaking Changes)

Saat ini seluruh logika antarmuka berada dalam **1 file utama** (`src/zyre_portofolio_website_v2_0.tsx`) agar mudah dikelola tanpa *over-engineering*. Tabel di bawah ini menyelaraskan blok internal di dalam file tersebut dengan struktur folder acuan **PRD v2.0**:

```text
zyre-portfolio/
├── .env.example
├── .env.local                  # Lokal saja (diabaikan oleh .gitignore)
├── .gitignore
├── index.html                  # Meta SEO, Open Graph, JSON-LD Person
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vercel.json                 # SPA rewrite & HTTP security headers
├── vite.config.ts
├── public/
│   ├── favicon.svg
│   ├── og-image.png            # 1200x630 PNG
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/                 # Screenshot proyek (.webp 16:9)
└── src/
    ├── index.css               # Tailwind + CSS Variables (:root)
    ├── main.tsx                # Entry point -> import './zyre_portofolio_website_v2_0'
    ├── vite-env.d.ts           # Deklarasi tipe Vite
    └── zyre_portofolio_website_v2_0.tsx  # Implementasi utama v2.0
```

| Target Folder PRD v2.0 | Lokasi Saat Ini di `src/zyre_portofolio_website_v2_0.tsx` |
| :--- | :--- |
| `src/types/portfolio.ts` | Bagian **1. Konfigurasi Tunggal & Konstanta** (`Language`, `ViewMode`, `ProjectItem`, `SkillGroup`, `SocialLink`) |
| `src/data/portfolio.ts` | Bagian **2. Single Source of Truth** (`PROFILE`, `PROJECTS`, `SKILL_GROUPS`, `SOCIAL_LINKS`) & Bagian **3. `UI_TEXT`** |
| `src/hooks/` | Bagian **4. Hooks** (`useReducedMotion`, `useTypewriter`) |
| `src/context/` | Bagian **5. `AppPreferencesProvider`** (`zyre_view_mode`, `zyre_lang`, `?lang=`, `JSON-LD`) |
| `src/lib/validation.ts` & `web3forms.ts` | Bagian **6. Validasi Form & Web3Forms Client** (`validateContactForm`, `submitToWeb3Forms`) |
| `src/lib/commands.ts` & `components/terminal/` | Bagian **7. `QUICK_COMMANDS`** & Bagian **10. `CommandBar`** |
| `src/components/layout/` | Bagian **8. `ErrorBoundary`**, Bagian **9. `SkipLink`, `Navbar`**, & Bagian **12. `Footer`, `NotFoundView`** |
| `src/components/sections/` | Bagian **11. Sections** (`HeroSection`, `AboutSection`, `ProjectsSection`, `SkillsSection`, `ContactSection`) |

---

## Panduan Pemeliharaan Konten

### 1. Menambah Proyek Baru
Buka `src/zyre_portofolio_website_v2_0.tsx`, cari `const PROJECTS: ProjectItem[] = [`, lalu tambahkan objek baru:

```ts
{
  id: 'nama-proyek-unik',
  title: 'Nama Proyek Baru',
  description: {
    id: 'Deskripsi singkat dalam Bahasa Indonesia.',
    en: 'Short description in English.',
  },
  role: { id: 'Solo Developer', en: 'Solo Developer' },
  category: 'Service/SaaS', // 'F&B' | 'Service/SaaS' | 'Environment/Social'
  techStack: ['React', 'TypeScript', 'Tailwind CSS'],
  thumbnailUrl: '/images/nama-proyek.webp', // atau null jika belum ada
  thumbnailAlt: {
    id: 'Pratinjau halaman utama Nama Proyek Baru',
    en: 'Homepage preview of Nama Proyek Baru',
  },
  liveUrl: 'https://link-proyek.vercel.app/', // atau null (tombol otomatis disembunyikan)
  repoUrl: 'https://github.com/21-it/nama-repo', // atau null
},
```

### 2. Menambah Kategori Proyek Baru
Jika ingin menambah kategori baru (misalnya `'Mobile App'`), perbarui **3 titik** agar TypeScript tetap lolos `tsc --noEmit`:
1. Tipe `ProjectCategory` di Bagian 1: tambahkan `| 'Mobile App'`.
2. Objek `UI_TEXT.id.projects.categories` dan `UI_TEXT.en.projects.categories` di Bagian 3.
3. Array `order` di dalam `ProjectsSection` (`availableCategories`).

### 3. Mengedit Skills (`core` / `learning` & Opsi Persentase)
- **Standar v2.0 (`core` vs `learning`):** Cari `SKILL_GROUPS` di Bagian 2, lalu ubah properti `stage`:
  - `'core'` → tampil dengan badge hijau (`Dasar Utama` / `Core Foundation`).
  - `'learning'` → tampil dengan badge kuning (`Sedang Diperdalam` / `Actively Learning`).
- **Opsi Upgrade ke Persentase / Level Lain:** Jika di kemudian hari ingin memakai persentase (`0–100`) atau level custom (`Basic` / `Intermediate` / `Advanced`), tambahkan properti opsional `level?: number` pada tipe `SkillGroup['items']` tanpa menghapus `stage` agar perubahan tetap *backward-compatible*.

### 4. Mengubah Default View Mode
Ubah satu baris di Bagian 1:
```ts
export const DEFAULT_VIEW_MODE: ViewMode = 'terminal'; // ganti ke 'desktop' bila diinginkan
```

---

## Kumpulan Prompt Audit AI (Anti-Loop & Anti-Over-Engineering)

### A. Inisialisasi Guardrails Wajib (Tempel di Awal Setiap Prompt Audit)

```text
ATURAN AUDIT KETAT (ANTI-LOOP & ANTI-OVER-ENGINEERING):
1. Ruang Lingkup Terkunci: Hanya audit/ubah bagian yang diminta. DILARANG memecah file `src/zyre_portofolio_website_v2_0.tsx`, menambah library baru, atau membuat abstraksi/file utilitas tambahan.
2. Zero Breaking Changes: Pertahankan kontrak PRD v2.0 (`zyre_view_mode`, `zyre_lang`, whitelist CommandBar, Web3Forms, dan dukungan ID/EN).
3. Output Terukur: Berikan HANYA potongan kode (diff / blok fungsi) yang berubah beserta lokasi baris/bagiannya. Jangan tulis ulang seluruh file.
4. Batas 1 Putaran: Selesaikan perbaikan dalam 1 iterasi yang tuntas, lalu sertakan langkah verifikasi singkat (`npm run typecheck` & `npm run build`). Jangan menawarkan refactor tambahan di luar permintaan.
```

### B. Rule of Thumb — Aturan Keluar dari Loop Saat Audit
Hentikan siklus *prompt* audit segera ketika **salah satu** kondisi ini terpenuhi:
1. `npm run typecheck` dan `npm run build` sudah hijau tanpa error, serta skenario uji manual pada bagian yang diubah sudah sesuai.
2. AI mulai menyarankan *refactor* arsitektur, pemecahan folder, atau penambahan *dependency* baru yang tidak diminta.
3. Sudah melewati **2 putaran perbaikan** pada bug yang sama — jika masih gagal, *revert* perubahan terakhir (`git checkout -- <file>`), salin pesan error asli dari terminal/console, lalu mulai *prompt* baru dengan konteks yang lebih sempit.

---

### Prompt 1: Tambah Perintah Baru di `CommandBar`
```text
[Tempel Guardrails Wajib di atas]

Audit hanya bagian `QUICK_COMMANDS` dan fungsi `executeCommand` di komponen `CommandBar` (`src/zyre_portofolio_website_v2_0.tsx`):
1. Tambahkan perintah whitelist baru bernama `<nama-perintah>` yang menampilkan output teks singkat dalam bahasa ID dan EN (tambahkan teksnya ke `UI_TEXT`).
2. Pastikan input tetap dibatasi `COMMAND_MAX_LENGTH` (64 karakter) dan dirender sebagai plain text React tanpa `eval` atau `dangerouslySetInnerHTML`.
```

### Prompt 2: Audit Form Kontak & Integrasi Web3Forms
```text
[Tempel Guardrails Wajib di atas]

Audit hanya fungsi `validateContactForm`, `submitToWeb3Forms`, dan komponen `ContactSection`:
1. Verifikasi seluruh edge states: `idle`, `submitting`, `success`, `api_error`, `network_error` (timeout 10 detik), `missing_key`, `cooldown` 30 detik, dan honeypot `botcheck`.
2. Pastikan saat terjadi error jaringan/API, teks input pengguna tidak ter-reset dan tombol Kirim kembali aktif.
3. Laporkan temuan singkat saja jika semua sudah sesuai, atau berikan diff perbaikan minimal bila ada celah.
```

### Prompt 3: Audit Skills (`core`/`learning` atau Opsi Persentase)
```text
[Tempel Guardrails Wajib di atas]

Audit hanya `SKILL_GROUPS` dan komponen `SkillsSection`:
1. Pastikan seluruh item skill memiliki label `stage` (`core` / `learning`) yang valid di bahasa ID dan EN.
2. [Opsional — hapus jika tidak dipakai] Tambahkan properti opsional `level?: number` (0–100) untuk menampilkan progress bar CSS murni (tanpa karakter Unicode) di samping badge `stage`.
```

### Prompt 4: Audit Gabungan — SEO, Open Graph & Aset Publik
```text
[Tempel Guardrails Wajib di atas]

Lakukan audit gabungan khusus kesiapan produksi untuk domain `https://zyre-web-pink.vercel.app/` pada file `index.html`, `public/robots.txt`, `public/sitemap.xml`, dan `vercel.json`:
1. Pastikan tidak ada lagi URL placeholder (`your-domain.vercel.app`) atau link `href="#"`.
2. Cek kelengkapan `<title>`, `meta description`, `canonical`, `og:title`, `og:description`, `og:image` (`/og-image.png`), Twitter Card, `favicon.svg`, dan `JSON-LD Person`.
3. Cek 4 HTTP security headers pada `vercel.json`.
Berikan hasil dalam bentuk checklist singkat (Lolos / Perlu Diperbaiki) + potongan kode perbaikan jika ada yang kurang.
```

---

## Checklist Rilis Sebelum Push ke GitHub & Vercel

- [ ] `npm run typecheck` dan `npm run build` lolos tanpa error.
- [ ] `.env.local` masuk `.gitignore` dan tidak ikut ter-stage di `git status`.
- [ ] `VITE_WEB3FORMS_ACCESS_KEY` dan `VITE_SITE_URL=https://zyre-web-pink.vercel.app` sudah terpasang di **Vercel Environment Variables**.
- [ ] `public/og-image.png` (`1200×630`), `public/favicon.svg`, `public/robots.txt`, `public/sitemap.xml`, dan `vercel.json` sudah tersedia.
- [ ] Uji kirim 1 pesan nyata lewat form kontak berhasil masuk ke inbox email tujuan.