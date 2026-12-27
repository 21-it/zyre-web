# Zyre Portfolio Website — Panduan Audit & Pemeliharaan

Dokumen ini adalah panduan teknis untuk mengelola, memperbarui konten, serta mengaudit website portofolio **Asril Ilham Nur Firmansyah (Zyre)** tanpa merusak *codebase* yang sudah berjalan.

---

## 1. Peta Data di Dalam Kode

Seluruh konten utama website tersimpan rapi di bagian atas file `src/zyre_portfolio_website.tsx` (atau `zyre-portfolio.jsx`) dalam 4 objek/array utama:

| Konstanta | Fungsi |
| :--- | :--- |
| `TRANSLATIONS` | Menyimpan seluruh teks antarmuka dalam dua bahasa (`id` dan `en`). |
| `PROJECTS_DATA` | Daftar proyek yang tampil di section **Projects**. |
| `SKILLS_DATA` | Daftar kategori dan item keahlian di section **Skills**. |
| `SOCIAL_LINKS` | Daftar tautan media sosial dan email di section **Contact**. |

---

## 2. Cara Menambah Proyek Baru

Untuk menambahkan proyek baru, cukup tambahkan satu objek baru ke dalam array `PROJECTS_DATA`.

1. Buka file komponen utama dan cari `const PROJECTS_DATA = [`.
2. Tambahkan objek proyek baru sebelum tanda penutup `];`:

```ts
  {
    id: "nama-proyek-unik", // huruf kecil, gunakan tanda hubung (-)
    title: "Nama Proyek Baru",
    category: "Service/SaaS", // harus sama persis dengan daftar kategori yang ada
    role: "Solo Developer", // atau "Frontend Developer", "Full-Stack Developer"
    description: {
      id: "Deskripsi singkat proyek dalam Bahasa Indonesia.",
      en: "Short project description in English.",
    },
    techStack: ["React", "TypeScript", "Tailwind CSS"],
    demoUrl: "https://link-demo-proyek.vercel.app/",
    repoUrl: "https://github.com/21-it/nama-repo",
  },
```

> **Catatan:** Pastikan `id` unik agar tidak terjadi *warning* `key` di React, dan pastikan `category` cocok dengan kategori yang terdaftar.

---

## 3. Cara Menambah Kategori Proyek

Jika ingin menambahkan kategori baru (misalnya `Mobile App` atau `UI/UX`), ada **3 tempat** yang wajib diperbarui agar filter dan terjemahan berjalan mulus:

### Langkah 1: Tambahkan ke `TRANSLATIONS.id.projects.categories`
```ts
categories: {
  All: "Semua",
  "F&B": "F&B",
  "Service/SaaS": "Service/SaaS",
  "Environment/Social": "Environment/Social",
  "Mobile App": "Aplikasi Mobile", // <-- Tambahan baru
},
```

### Langkah 2: Tambahkan ke `TRANSLATIONS.en.projects.categories`
```ts
categories: {
  All: "All",
  "F&B": "F&B",
  "Service/SaaS": "Service/SaaS",
  "Environment/Social": "Environment/Social",
  "Mobile App": "Mobile App", // <-- Tambahan baru
},
```

### Langkah 3: Tambahkan ke array `categories` di dalam komponen `App`
Cari baris `const categories = ["All", "F&B", "Service/SaaS", "Environment/Social"];` lalu tambahkan kategori baru:

```ts
const categories = [
  "All",
  "F&B",
  "Service/SaaS",
  "Environment/Social",
  "Mobile App", // <-- Tambahan baru
];
```

Setelah itu, kamu sudah bisa memakai `category: "Mobile App"` di `PROJECTS_DATA`.

---

## 4. Cara Mengedit Tingkatan Kemahiran (Skills / Tools)

### A. Menambah atau Menghapus Item Skill
Cari `SKILLS_DATA` dan ubah isi array `items` pada kategori yang diinginkan:

```ts
  {
    key: "frontend",
    icon: Layout,
    items: ["HTML", "CSS", "JavaScript", "Responsive Design", "React", "Tailwind CSS"],
  },
```

### B. Mengubah Label Tingkat Kemahiran Global
Jika level kamu sudah naik (misalnya dari *Beginner* ke *Intermediate*), ubah nilai `levelBadge` di dalam `TRANSLATIONS`:
* **Indonesia:** `levelBadge: "Menengah / Intermediate"`
* **Inggris:** `levelBadge: "Intermediate"`

### C. Mengubah Bar Kemahiran Menjadi Dinamis Per-Skill (Opsional)
Saat ini semua bar kemahiran menampilkan level yang sama (40% / 4 dari 10 blok). Jika kamu ingin setiap skill punya persentase berbeda:
1. Ubah format `items` di `SKILLS_DATA` dari *string* menjadi *object*:
   ```ts
   items: [
     { name: "HTML", level: 80 },
     { name: "CSS", level: 70 },
     { name: "JavaScript", level: 50 },
   ]
   ```
2. Di bagian render bar:
   * **Terminal Mode:** Ganti `idx < 4` menjadi `idx < Math.round(skill.level / 10)`.
   * **Desktop Mode:** Ganti `w-[40%]` menjadi `style={{ width: `${skill.level}%` }}`.

---

## 5. Kumpulan Prompt AI untuk Audit Bagian Kecil (Anti-Merusak Codebase)

Saat meminta bantuan AI untuk mengedit atau mengaudit bagian tertentu, **selalu sertakan aturan batas (*guardrails*)** agar AI tidak menulis ulang seluruh file atau menghapus fitur yang sudah ada.

### Template Aturan Dasar (Tempel di Awal Setiap Prompt)
```text
ATURAN KETAT:
1. Hanya ubah bagian yang saya minta. JANGAN mengubah struktur layout, state mode (Terminal/Desktop), atau sistem bahasa (ID/EN) di luar area yang diminta.
2. Berikan HANYA potongan kode (diff / blok fungsi) yang berubah beserta petunjuk baris/lokasi penempatannya, bukan seluruh file.
3. Pastikan kode 100% kompatibel dengan TypeScript (.tsx) dan Tailwind CSS yang sudah saya pakai.
```

---

### Prompt 1: Audit & Perbaikan Bagian Hero / Interactive CLI
```text
[Tempel Aturan Dasar]

Tolong audit hanya bagian SECTION 1 (Hero) dan fungsi `handleCliSubmit` pada file portofolio saya:
1. Tambahkan perintah CLI baru bernama `cv` yang menampilkan pesan bahwa CV sedang disiapkan (dalam bahasa ID & EN).
2. Cek apakah animasi typing `whoami` sudah aman dari memory leak.
Jangan ubah section lain.
```

### Prompt 2: Audit & Upgrade Bagian Projects (Filter & Modal)
```text
[Tempel Aturan Dasar]

Tolong audit hanya bagian SECTION 3 (Projects) dan `previewModal`:
1. Ubah tombol Live Demo dan GitHub Repo di dalam modal agar memiliki tombol "Buka di Tab Baru" (`target="_blank" rel="noopener noreferrer"`) selain menampilkan URL.
2. Pastikan filter kategori tetap bekerja mulus di mode Terminal dan Desktop.
Jangan sentuh section About, Skills, atau Contact.
```

### Prompt 3: Audit & Upgrade Bagian Skills (Level Per-Skill)
```text
[Tempel Aturan Dasar]

Tolong refactor hanya `SKILLS_DATA` dan SECTION 4 (Skills) agar setiap skill memiliki properti `level` (persentase 0-100) dan label level masing-masing (misal: Beginner / Intermediate).
- Di Terminal Mode: tampilkan bar blok 10 kotak sesuai persentase.
- Di Desktop Mode: tampilkan progress bar gradient sesuai persentase.
Pastikan tidak ada error TypeScript.
```

### Prompt 4: Audit Bagian Contact & Integrasi Formspree
```text
[Tempel Aturan Dasar]

Tolong audit hanya fungsi `handleFormSubmit`, `handleCopyEmail`, dan SECTION 5 (Contact):
1. Pastikan email yang disalin di `handleCopyEmail` sama dengan email di `SOCIAL_LINKS`.
2. Hubungkan `handleFormSubmit` dengan endpoint Formspree (`https://formspree.io/f/ENDPOINT_SAYA`) menggunakan `fetch` (method POST) dengan penanganan status loading, sukses, dan error jaringan.
Jangan ubah tampilan visual form yang sudah ada.
```

### Prompt 5: Audit Teknis Sebelum Deploy (TypeScript & Responsiveness)
```text
Tolong lakukan code review pada file `zyre_portfolio_website.tsx` ini tanpa menulis ulang seluruh kode. Berikan daftar temuan singkat saja untuk:
1. Potensi error TypeScript saat menjalankan `tsc --noEmit`.
2. Link atau data placeholder yang masih tertinggal.
3. Potensi masalah tampilan di layar mobile (lebar 360px).
```

---

## 6. Checklist Cepat Sebelum Push & Deploy ke Vercel

Jalankan perintah berikut di terminal sebelum melakukan `git push`:

```bash
# 1. Cek error TypeScript
npm run typecheck

# 2. Uji build produksi
npm run build
```

Pastikan juga pengujian manual berikut lolos di browser (`npm run dev`):
- [ ] Toggle **Terminal Mode** ↔ **Desktop Mode** berjalan mulus dan tersimpan saat halaman di-*refresh*.
- [ ] Switcher bahasa **ID | EN** menerjemahkan semua teks baru yang ditambahkan.
- [ ] Filter kategori proyek menampilkan jumlah proyek yang sesuai.
- [ ] Semua tautan proyek, media sosial, dan tombol **Salin Email** mengarah ke akun yang benar.
- [ ] Tampilan rapi di layar Desktop dan Mobile (gunakan *Inspect Element* → *Device Toolbar*).