# 📚 UKL Frontend - Perpustakaan Digital SMK Telkom Malang

**UKL (Uji Kenaikan Level) Frontend Development**  
Kelas XI RPL 6 - Tahun Ajaran 2024/2025

## 🎯 **Deskripsi Proyek**
Website Perpustakaan Digital yang dikembangkan sebagai bagian dari UKL Frontend Development. Platform ini memungkinkan pengguna untuk:
- Melihat daftar buku digital
- Melacak progress membaca
- Mengikuti penulis favorit
- Mengakses detail penulis

## 🚀 **Fitur Utama**

### 📖 **Fitur Buku**
- Daftar buku yang sedang dibaca
- Progress bar untuk melacak halaman yang sudah dibaca
- Tombol untuk menambah progress membaca
- Statistik progress keseluruhan

### ✍️ **Fitur Penulis**
- Daftar penulis dengan informasi biografi
- Fitur follow/unfollow penulis
- Detail profil penulis
- Daftar karya penulis

### 📱 **Fitur Teknis**
- **Responsive Design** - Optimal di semua device (Mobile, Tablet, Desktop)
- **Clean Architecture** - Komponen terpisah dan reusable
- **State Management** - Menggunakan React Hooks
- **Type Safety** - Menggunakan TypeScript
- **Modern Stack** - Next.js 14 + Tailwind CSS

## 🛠️ **Teknologi yang Digunakan**

### **Frontend Framework**
- **Next.js 14** - React framework dengan App Router
- **TypeScript** - Type safety untuk kode yang lebih reliable
- **Tailwind CSS** - Utility-first CSS framework

### **Development Tools**
- **React Hooks** - useState, useEffect
- **Next.js Features** - Dynamic Routing, Image Optimization
- **ES6+ Features** - Modern JavaScript syntax

## 📁 **Struktur Proyek**
```
ukl-frontend/
├── src/
│ ├── app/
│ │ ├── layout.tsx # Layout utama dengan Sidebar
│ │ ├── page.tsx # Halaman Beranda
│ │ ├── buku/
│ │ │ └── page.tsx # Halaman Buku Saya
│ │ └── penulis/
│ │ ├── page.tsx # Halaman Daftar Penulis
│ │ └── [id]/
│ │ └── page.tsx # Halaman Detail Penulis
│ ├── components/ # Komponen reusable
│ └── data/ # Data statis
├── public/ # Asset static
├── package.json # Dependencies
├── next.config.ts # Konfigurasi Next.js
├── tailwind.config.ts # Konfigurasi Tailwind
└── README.md # Dokumentasi ini
```


## 🎨 **Desain & Responsif**

### **Breakpoints yang Digunakan**
```css
Mobile:     < 640px    (1 kolom, layout vertikal)
Tablet:     640px - 1024px (2 kolom, layout hybrid)
Desktop:    > 1024px   (3 kolom, layout horizontal)
```

Prinsip Responsif
Mobile First Approach - Design dimulai dari mobile

Fluid Typography - Font size menyesuaikan device

Adaptive Layouts - Grid dan flexbox responsif

Touch-Friendly - Tombol besar untuk mobile

🚀 Cara Menjalankan
1. Clone atau Download Proyek
```bash
git clone https://github.com/Nabilkencana22/UKL-FRONTEND
cd ukl-frontend
```

2. Install Dependencies
```bash
npm install
# atau
yarn install
# atau
pnpm install
```
3. Jalankan Development Server
```bash
npm run dev
# atau
yarn dev
# atau
pnpm dev
```
4. Buka di Browser
```text
http://localhost:3000
```
## 📱 Testing Responsif
### Di Browser Desktop
Tekan F12 untuk Developer Tools

Klik icon mobile/tablet di toolbar

Pilih device preset atau resize manual

Test berbagai breakpoint:
```
Mobile: 375px - 640px

Tablet: 768px - 1024px

Desktop: 1280px+
```
### Device Testing
Mobile: Smartphone dengan berbagai ukuran

Tablet: iPad, tablet Android

Desktop: Laptop dan monitor

# 🎯 Kriteria UKL yang Dipenuhi
### 1. Style and Design (30%)
✅ Responsive Design - Optimal di semua device

✅ Clean Layout - Layout rapi dan konsisten

✅ Good Contrast - Warna teks jelas terbaca

✅ Consistent Typography - Hierarchy font yang baik

### 2. Next.js Concept (50%)
✅ App Router - Menggunakan Next.js App Router

✅ Dynamic Routing - /penulis/[id] untuk detail penulis

✅ Client Components - Menggunakan 'use client' untuk interaktif

✅ Server Components - Untuk static generation

✅ Image Optimization - Menggunakan next/image

### 3. Demo & Functionality (20%)
✅ Interactive Features - Follow, Progress tracking

✅ State Management - Menggunakan useState

✅ Error Handling - 404 page untuk penulis tidak ditemukan

✅ Navigation - Sidebar dengan active state

# 📝 Komentar Kode
Struktur Komentar
```typescript
/**
 * Deskripsi komponen/fungsi
 * @param props - Parameter yang diterima
 * @returns JSX element
 */
```
Komentar yang Ditambahkan
Penjelasan fungsi utama

Parameter dan return value

Logic penting

Responsive behavior

State management

🔧 Konfigurasi
```
next.config.ts
typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'images.unsplash.com',
      pathname: '/**',
    },
    {
      protocol: 'https',
      hostname: 'randomuser.me',
      pathname: '/api/**',
    },
  ],
}
```
```
Tailwind Config
javascript
content: [
  './src/**/*.{js,ts,jsx,tsx,mdx}',
],
theme: {
  extend: {},
},
```
## 📊 Statistik Proyek
Halaman: 4 halaman utama

Komponen: 3+ komponen reusable

Responsive: 3 breakpoints utama

Interactive: 2+ fitur interaktif

Lines of Code: ~500+ lines

## 👨‍🎓 Informasi Siswa
Sekolah
Nama: SMK Telkom Malang

Program Keahlian: Rekayasa Perangkat Lunak (RPL)

Kelas: XI RPL 6

Tahun Ajaran: 2024/2025

Kompetensi Dasar
Frontend Development dengan Next.js

Responsive Web Design

TypeScript Programming

Modern Web Development

## 📞 Kontak & Support
### Untuk Issues
Cek documentation terlebih dahulu

Pastikan dependencies terinstall

Cek console untuk error messages

### Development Notes
Proyek menggunakan App Router (Next.js 14+)

Semua komponen dalam bahasa Indonesia

Kode dilengkapi dengan komentar penjelasan

Mengikuti best practices React/Next.js

# 🎉 Selesai!
## Proyek UKL Frontend ini telah memenuhi semua requirement:

✅ Website Perpustakaan Digital

✅ Responsive untuk semua device

✅ Menggunakan Next.js + TypeScript

✅ Clean code dengan komentar

✅ Fitur interaktif lengkap

## Ready untuk dinilai! 🚀

*Dibuat dengan ❤️ oleh Siswa SMK Telkom Malang - Kelas XI RPL 6*

## 📁 **File yang Harus Ada di Root:**

1. **README.md** - Dokumentasi proyek ini
2. **next.config.ts** - Konfigurasi Next.js
3. **tailwind.config.ts** - Konfigurasi Tailwind CSS
4. **package.json** - Dependencies dan scripts
5. **tsconfig.json** - Konfigurasi TypeScript

## 📝 **Instruksi:**

1. **Copy** semua kode di atas
2. **Buat file baru** bernama `README.md` di root folder project
3. **Paste** kode ke dalam file tersebut
4. **Save** file

File README.md sudah siap digunakan untuk dokumentasi proyek UKL! 🎯
