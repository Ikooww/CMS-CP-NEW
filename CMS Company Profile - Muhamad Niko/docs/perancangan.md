# 🏢 PERANCANGAN CMS COMPANY PROFILE & PORTOFOLIO PROYEK
### 🛠️ Studi Kasus: PT. WAHANA ADYA (*Engineering Consultant*)

---
![Dashboard Admin](img/dashboard-preview.png)
![Landing Page Public](img/landing-page-preview.png)

## 🔗 1. Tautan Resource & Prototipe

| Resource | Deskripsi | Link Access |
| :--- | :--- | :--- |
| 🎨 **Google Stitch** | *Wireframe & HTML Layout Prototype* | `[Masukkan Link Google Stitch Di Sini]` |
| 🚀 **Figma Canvas** | *High-Fidelity UI & Interactive Prototype* | `https://www.figma.com/design/X53Q952j7OK1GjgOPJFj3x/CMS-CP---M-NIKO?node-id=0-1&t=6sw9zhbOGV4M29k2-1` |

---

## 🏛️ 2. Profil Singkat Perusahaan

* 🏢 **Nama Perusahaan:** PT. WAHANA ADYA
* 💼 **Bidang Usaha:** Jasa Konsultansi Teknik & Rekayasa (*Engineering Consultant*)
* 💧 **Spesialisasi:** 
  * Perencanaan & Pengawasan Teknik Sipil Keairan 🌊
  * Transportasi & Jalan 🛣️
  * Geoteknik & Pemetaan GIS 🗺️
  * Pengelolaan Lingkungan & IPAL 🌿
  * Pemberdayaan Masyarakat 🤝
* 📅 **Tahun Berdiri:** 1977 (45+ Tahun Pengalaman 🎖️)
* 📍 **Kantor Pusat:** Bandung
* 🌐 **Jaringan Cabang:** Malang, Aceh, Papua, Banten, dan wilayah Indonesia lainnya.

---

## 🗺️ 3. Struktur Hirarki Menu Website
### 3.1 🖥️ Website Frontend (Public)
1. 🏠 **Beranda (Home)**
   * 🌟 *Hero Banner:* 45+ Tahun Pengalaman Konsultan Teknik Keairan & Rekayasa.
   * 📊 *Counter Stats:* Jumlah Proyek Selesai, Klien BWS/BBWS, & Sebaran Cabang.
   * 🧩 *Pilar Layanan Utama & Highlight Proyek Unggulan.*
2. ℹ️ **Tentang Kami (About Us)**
   * 📜 Sejarah Singkat (Berdiri Sejak 1977) & Visi Misi.
   * 👔 Struktur Organisasi & Manajemen Eksekutif.
   * 📍 Peta Interactive Sebaran Kantor Cabang.
3. 🛠️ **Layanan Jasa (Services)**
   * 🌊 *Perencanaan Keairan:* DED Bendungan, Irigasi, Sempadan Sungai.
   * 🏗️ *Pengawasan & Supervisi:* Konstruksi Bangunan Sipil & Air.
   * ⛰️ *Spesialis Geologi & GIS:* Survey Geoteknik & Pemetaan Spasial.
   * 🌿 *Lingkungan & Sanitasi:* IPAL Komunal, AMDAL, & Penataan Permukiman.
4. 📂 **Pengalaman / Portofolio (Projects)**
   * 🔎 Filter berdasarkan Kategori (Keairan, Transportasi, Lingkungan).
   * 📑 Detail Proyek: Pemberi Kerja, Nilai Kontrak (Rp), Tahun, & Lokasi.
5. 📞 **Kontak (Contact Us)**
   * ✉️ Form Penawaran Kerjasama / Pertanyaan.
   * 📍 Peta Google Maps Kantor Pusat & Cabang Daerah.

---

### 3.2 🔐 Panel Admin (CMS Backoffice - Modular Tabs)
- 📊 **Tab 1: Dashboard Overview** — Ringkasan metrik statistik (Total Proyek, Kontrak Aktif, Pesan Baru) & Quick Actions.
- 🖼️ **Tab 2: Kelola Landing Page** — Konfigurasi Hero Banner, Tagline, CTA Button, dan urutan seksi beranda.
- ℹ️ **Tab 3: Kelola Tentang Kami** — Pengaturan Profil Perusahaan, Visi & Misi, serta Manajemen Tim Eksekutif.
- 🛠️ **Tab 4: Kelola Layanan (CRUD)** — Manajemen kategori & detail 5 pilar layanan rekayasa/teknik.
- 📂 **Tab 5: Kelola Portofolio (CRUD)** — Pengelolaan data proyek, pemberi kerja (BWS/BBWS), nilai kontrak, lokasi, & galeri foto.
- 🏢 **Tab 6: Kelola Cabang (CRUD)** — Pengaturan daftar kantor cabang, alamat, & koordinat Peta GIS.
- 📥 **Tab 7: Pesan & Inquiries** — Inbox formulir kontak masuk dari calon klien beserta status respon.

---

## 🎨 4. Design System (Material Design 3 / Material You)

### 🎨 Color Tokens (MD3 Palette)
- 🔵 **Primary:** `#005088` *(Ocean Blue)*
- 🔹 **On-Primary:** `#FFFFFF`
- 🟢 **Secondary / Accent:** `#11CAA0` *(Teal Green)*
- ⚪ **Surface / Container:** `#F8FAFC` *(Slate Light Tonal Surface)*
- 🏬 **Surface Variant:** `#E2E8F0`
- 🖤 **On-Surface / Text:** `#1E293B` *(Dark Slate)*

### 🔤 Tipografi Hierarchy
- 📜 **Display & Headline:** *Merriweather* (Serif — Kesan Kredibel & Legacy Sejak 1977)
- 📱 **Body & UI Components:** *DM Sans* / *Inter* (Sans-serif — Standar MD3 Keterbacaan Tinggi)

---

## ⚡ 5. Alur Kerja Implementasi (Stitch & Figma)

### 📝 Tahap 1: Finalisasi Dokumen `PERANCANGAN.md`
* ✅ Validasi data entitas proyek, layanan, dan cabang dari dokumen profil perusahaan.
* ✅ Kunci *tokens* warna, font, dan hirarki navigasi.

### 🧩 Tahap 2: Google Stitch (Low/Mid-Fidelity Wireframing)
1. 📐 Susun grid dasar HTML/CSS layout admin & frontend.
2. 🧱 Buat struktur komponen tabel data pengalaman proyek, pilar layanan, dan sidebar admin.
3. 🔗 Salin URL Google Stitch Canvas ke dalam **Bab 1** dokumen ini.

### 🎨 Tahap 3: Figma (High-Fidelity UI & Prototype)
1. 🎨 Terapkan *Color Styles* & *Typography Styles* dari Bab 4.
2. 🧩 Buat komponen UI reusable (`ProjectCard`, `DataTable`, `HeaderNavbar`, `FormInput`).
3. 🖥️ Rancang tampilan presisi untuk Halaman Beranda, Detail Portofolio, dan Dashboard Admin CMS.
4. 🔄 Buat alur interaktif (*Prototyping*) dan bagikan tautan dengan opsi *"Anyone with the link can view"*.
5. 🔗 Salin URL Figma Prototype ke dalam **Bab 1** dokumen ini.

---

## 🎨 6. Ketentuan Tema Visual & Arsitektur UI
- **Tema Visual:** **Material Design 3 (Material You)** — Clean, Modular, & Accessible Corporate Admin UI.
- **Styling Specification:** 
  * **Layout Grid:** Responsive Grid dengan Navigation Rail / Drawer di sisi kiri.
  * **Surface & Cards:** MD3 Tonal Surface Cards dengan sudut membulat (*Border Radius*: 12px – 16px) dan *Elevation/State Layers* halus.
  * **Interactive Components:** Material Outlined Text Fields, Filled & Outlined Buttons, Filter Chips, serta Extended FAB (*Floating Action Button*) untuk aksi CRUD utama.

---

## 💾 7. Arsitektur Data & Client-Side Strategy (No Backend)
* **Penyimpanan Data:** Menggunakan **Client-Side Mock Data** (File `assets/js/mock-data.json`) dan **Browser LocalStorage** untuk mensimulasikan operasi CRUD (Create, Read, Update, Delete).
* **Integrasi Opsional:** Menggunakan Google Sheets API (via Fetch API) untuk sumber data dinamis tanpa server backend.

---

## 📁 8. Struktur Folder Repositori Proyek
```text
cms-wahana-adya/
├── docs/
│   └── perancangan.md          <-- Dokumentasi Perencanaan (Milestone 1)
├── assets/
│   ├── css/
│   │   └── style.css           <-- Custom Style / Glassmorphism Utility
│   ├── js/
│   │   ├── main.js             <-- DOM Manipulation, Sidebar Toggle, Modal
│   │   ├── mock-data.js        <-- Sample Data Proyek PT. Wahana Adya
│   │   └── dashboard-chart.js  <-- Integration Chart.js
│   └── img/                    <-- Logo & Dokumentasi Proyek
├── pages/
│   ├── dashboard.html           <-- Tab 1: Overview Metrik & Quick Actions
│   ├── landing-page.html        <-- Tab 2: CMS Hero Banner & Landing Config
│   ├── tentang-kami.html        <-- Tab 3: CMS Profil, Visi Misi, & Tim
│   ├── layanan.html             <-- Tab 4: CRUD Layanan Jasa Teknik
│   ├── portofolio.html          <-- Tab 5: CRUD Proyek & Pengalaman
│   ├── cabang.html              <-- Tab 6: CRUD Kantor Cabang & Peta
│   └── pesan.html               <-- Tab 7: Inbox Pesan & Form Inquiries
├── layout.html                 <-- Master Template Admin Panel (Milestone 2)
├── index.html                  <-- Landing Page / Login Admin
└── README.md

