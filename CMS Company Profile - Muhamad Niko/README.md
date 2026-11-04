# 🏢 CMS Company Profile - PT. WAHANA ADYA

Selamat datang di repositori proyek **CMS Company Profile & Back-Office Admin Panel** untuk **PT. WAHANA ADYA** (*Engineering Consultant*). Proyek ini dibangun untuk memenuhi Tugas Mata Kuliah **Pemrograman Web 2 (Client-Side Programming)**.

---

## 👨‍💻 Identitas Mahasiswa
* **Nama:** Muhamad Niko Aninda Putra
* **NIM:** 231011401778
* **Kelas:** 07TPLP012
* **Mata Kuliah:** Pemrograman Web 2 (Client-Side Programming)

---

## 📌 Ringkasan Proyek
Proyek ini merupakan antarmuka web client-side berbasis Material Design 3 (Material You) yang dirancang modular per modul/tab untuk mengelola konten landing page, profil perusahaan, layanan teknik, portofolio proyek, jaringan kantor cabang, serta formulir kontak PT. Wahana Adya (berdiri sejak 1977).

---

## 🎨 Teknologi & Tema Visual
* **Framework CSS:** Tailwind CSS / Custom CSS3 / Material Web Components
* **Tema Visual UI:** Material Design 3 / Material You (Ocean Navy #005088 Tonal Palette, Rounded Corners 12-16px, MD3 Surface Cards, Floating Action Buttons)
* **Interaktivitas Client-Side:** Vanilla JavaScript (DOM Manipulation, Material Dialogs, LocalStorage CRUD)
* **Grafik & Chart:** Chart.js

---

## 🔗 Tautan Penting
* 📄 [Dokumentasi Perencanaan (.md)](docs/perancangan.md)
* 🎨 [Desain Figma (High-Fidelity UI)](https://www.figma.com/proto/X53Q952j7OK1GjgOPJFj3x/CMS-CP---M-NIKO?node-id=2056-581)
* 🌐 [Demo Live Vercel](https://vercel.com/)

---

## 📁 Struktur Repositori
```text
cms-wahana-adya/
├── docs/
│   ├── img/                  <-- Asset Screenshot UI
│   └── perancangan.md        <-- Dokumentasi Perencanaan (Milestone 1)
├── assets/
│   ├── css/                  <-- Custom Styling Glassmorphism
│   ├── js/                   <-- Logic JS, Chart, & Mock Data
│   └── img/                  <-- Logo & Image Assets
├── pages/
│   ├── dashboard.html        <-- Tab 1: Ringkasan Metrik Statistik & Quick Actions
│   ├── landing-page.html     <-- Tab 2: CMS Hero Banner & Konfigurasi Beranda
│   ├── tentang-kami.html     <-- Tab 3: CMS Profil Perusahaan, Visi Misi, & Tim
│   ├── layanan.html          <-- Tab 4: CRUD Layanan Jasa Rekayasa/Teknik
│   ├── portofolio.html       <-- Tab 5: CRUD Data Proyek & Galeri Pengalaman
│   ├── cabang.html           <-- Tab 6: CRUD Kantor Cabang & Peta GIS
│   └── pesan.html            <-- Tab 7: Inbox Pesan & Form Inquiries Klien
│   └── laporan.html          <-- Halaman Cetak Laporan
├── layout.html               <-- Template Master Layout Admin (Milestone 2)
├── index.html                <-- Landing Page Public / Login Admin
└── README.md