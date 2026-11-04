/**
 * mock-data.js
 * Data dummy proyek konsultansi teknik PT. WAHANA ADYA
 * Digunakan untuk inisialisasi LocalStorage saat pertama kali aplikasi dijalankan.
 *
 * Kategori:
 *   - DED          : Detailed Engineering Design
 *   - SUPERVISI    : Pengawasan / Supervisi Konstruksi
 *   - SURVEY       : Survey, Investigasi & Desain (SID) / Geoteknik
 *
 * Pemberi Kerja Umum:
 *   - BWS  : Balai Wilayah Sungai
 *   - BBWS : Balai Besar Wilayah Sungai
 *   - Dinas PU Provinsi / Kabupaten
 */

const MOCK_PROJECTS = [
    // ─────────────────────────────────────────────
    //  DED – Bendungan & Embung
    // ─────────────────────────────────────────────
    {
        id: "PRJ-001",
        nama: "DED Bendungan Rawa Pitu",
        pemberiKerja: "BBWS Mesuji Sekampung",
        nilaiKontrak: 4_850_000_000,
        tahun: 2023,
        kategori: "DED",
        subKategori: "Bendungan",
        lokasi: "Lampung",
        durasi: 10,          // bulan
        status: "Selesai",
        deskripsi: "Perencanaan detail teknis bendungan pengendalian banjir dan irigasi seluas 3.200 ha di Kabupaten Tulang Bawang.",
        gambar: "assets/images/projects/ded-bendungan-rawa-pitu.jpg",
        thumbnail: "assets/images/projects/thumb/ded-bendungan-rawa-pitu.jpg"
    },
    {
        id: "PRJ-002",
        nama: "DED Embung Serbaguna Nusa Ina",
        pemberiKerja: "BWS Maluku",
        nilaiKontrak: 1_250_000_000,
        tahun: 2023,
        kategori: "DED",
        subKategori: "Embung",
        lokasi: "Maluku",
        durasi: 7,
        status: "Selesai",
        deskripsi: "Desain detail embung kapasitas 500.000 m³ untuk kebutuhan air baku dan irigasi perdesaan.",
        gambar: "assets/images/projects/ded-embung-nusa-ina.jpg",
        thumbnail: "assets/images/projects/thumb/ded-embung-nusa-ina.jpg"
    },
    {
        id: "PRJ-003",
        nama: "DED Bendungan Ciawi II – Rehabilitasi",
        pemberiKerja: "BBWS Ciliwung Cisadane",
        nilaiKontrak: 6_700_000_000,
        tahun: 2024,
        kategori: "DED",
        subKategori: "Bendungan",
        lokasi: "Jawa Barat",
        durasi: 12,
        status: "Berjalan",
        deskripsi: "Perencanaan detail teknis rehabilitasi dan peningkatan kapasitas tampung Bendungan Ciawi II pasca-evaluasi keamanan.",
        gambar: "assets/images/projects/ded-ciawi2.jpg",
        thumbnail: "assets/images/projects/thumb/ded-ciawi2.jpg"
    },
    {
        id: "PRJ-004",
        nama: "DED Bendungan Temef",
        pemberiKerja: "BWS Nusa Tenggara II",
        nilaiKontrak: 3_400_000_000,
        tahun: 2022,
        kategori: "DED",
        subKategori: "Bendungan",
        lokasi: "Nusa Tenggara Timur",
        durasi: 10,
        status: "Selesai",
        deskripsi: "Perencanaan detail teknis bendungan dengan kapasitas tampung 45 juta m³ untuk irigasi 5.000 ha dan air baku.",
        gambar: "assets/images/projects/ded-temef.jpg",
        thumbnail: "assets/images/projects/thumb/ded-temef.jpg"
    },
    {
        id: "PRJ-005",
        nama: "DED Embung Desa Bungkuk Kapasitas 200.000 m³",
        pemberiKerja: "Dinas PUPR Kab. Bondowoso",
        nilaiKontrak: 780_000_000,
        tahun: 2024,
        kategori: "DED",
        subKategori: "Embung",
        lokasi: "Jawa Timur",
        durasi: 6,
        status: "Berjalan",
        deskripsi: "Detail desain embung untuk mengatasi kekeringan pada lahan pertanian seluas 320 ha di wilayah pegunungan.",
        gambar: "assets/images/projects/ded-embung-bondowoso.jpg",
        thumbnail: "assets/images/projects/thumb/ded-embung-bondowoso.jpg"
    },

    // ─────────────────────────────────────────────
    //  SUPERVISI – Irigasi & Bangunan Air
    // ─────────────────────────────────────────────
    {
        id: "PRJ-006",
        nama: "Supervisi Konstruksi Jaringan Irigasi D.I. Batang Anai",
        pemberiKerja: "BBWS Sumatera V",
        nilaiKontrak: 2_100_000_000,
        tahun: 2023,
        kategori: "SUPERVISI",
        subKategori: "Irigasi",
        lokasi: "Sumatera Barat",
        durasi: 18,
        status: "Berjalan",
        deskripsi: "Pengawasan teknis konstruksi rehabilitasi jaringan irigasi primer dan sekunder seluas 8.400 ha.",
        gambar: "assets/images/projects/sup-irigasi-batang-anai.jpg",
        thumbnail: "assets/images/projects/thumb/sup-irigasi-batang-anai.jpg"
    },
    {
        id: "PRJ-007",
        nama: "Supervisi Pembangunan Bendungan Bener",
        pemberiKerja: "BBWS Serayu Opak",
        nilaiKontrak: 9_200_000_000,
        tahun: 2021,
        kategori: "SUPERVISI",
        subKategori: "Bendungan",
        lokasi: "Jawa Tengah",
        durasi: 36,
        status: "Selesai",
        deskripsi: "Manajemen konstruksi dan pengawasan pembangunan bendungan tipe CFRD setinggi 159 m (tertinggi di Indonesia).",
        gambar: "assets/images/projects/sup-bendungan-bener.jpg",
        thumbnail: "assets/images/projects/thumb/sup-bendungan-bener.jpg"
    },
    {
        id: "PRJ-008",
        nama: "Supervisi Rehabilitasi D.I. Jatiluhur (Saluran Induk Tarum Barat)",
        pemberiKerja: "BBWS Citarum",
        nilaiKontrak: 5_600_000_000,
        tahun: 2022,
        kategori: "SUPERVISI",
        subKategori: "Irigasi",
        lokasi: "Jawa Barat",
        durasi: 24,
        status: "Selesai",
        deskripsi: "Pengawasan pekerjaan rehabilitasi saluran induk Tarum Barat sepanjang 72 km melayani 242.000 ha lahan sawah.",
        gambar: "assets/images/projects/sup-jatiluhur-tarum.jpg",
        thumbnail: "assets/images/projects/thumb/sup-jatiluhur-tarum.jpg"
    },
    {
        id: "PRJ-009",
        nama: "Supervisi Irigasi D.I. Laeya – Paket II",
        pemberiKerja: "BWS Sulawesi IV",
        nilaiKontrak: 1_350_000_000,
        tahun: 2024,
        kategori: "SUPERVISI",
        subKategori: "Irigasi",
        lokasi: "Sulawesi Tenggara",
        durasi: 15,
        status: "Berjalan",
        deskripsi: "Pengawasan konstruksi pembangunan baru jaringan irigasi tersier dan bangunan pelengkap seluas 2.100 ha.",
        gambar: "assets/images/projects/sup-irigasi-laeya.jpg",
        thumbnail: "assets/images/projects/thumb/sup-irigasi-laeya.jpg"
    },
    {
        id: "PRJ-010",
        nama: "Supervisi Konstruksi Pengaman Pantai Kota Palu",
        pemberiKerja: "BBWS Palu Poso",
        nilaiKontrak: 3_750_000_000,
        tahun: 2022,
        kategori: "SUPERVISI",
        subKategori: "Pengaman Pantai",
        lokasi: "Sulawesi Tengah",
        durasi: 20,
        status: "Selesai",
        deskripsi: "Pengawasan pembangunan breakwater, revetment, dan groin sepanjang 4,2 km pasca-bencana tsunami 2018.",
        gambar: "assets/images/projects/sup-pantai-palu.jpg",
        thumbnail: "assets/images/projects/thumb/sup-pantai-palu.jpg"
    },

    // ─────────────────────────────────────────────
    //  SURVEY – SID & Geoteknik
    // ─────────────────────────────────────────────
    {
        id: "PRJ-011",
        nama: "Survey Geoteknik & Investigasi Bendungan Lausimeme",
        pemberiKerja: "BWS Sumatera II",
        nilaiKontrak: 2_850_000_000,
        tahun: 2023,
        kategori: "SURVEY",
        subKategori: "Geoteknik",
        lokasi: "Sumatera Utara",
        durasi: 9,
        status: "Selesai",
        deskripsi: "Penyelidikan tanah dan geoteknik (boring, SPT, uji laboratorium) untuk fondasi dan tubuh bendungan.",
        gambar: "assets/images/projects/survey-geo-lausimeme.jpg",
        thumbnail: "assets/images/projects/thumb/survey-geo-lausimeme.jpg"
    },
    {
        id: "PRJ-012",
        nama: "SID Pengembangan Jaringan Irigasi D.I. Kambuno",
        pemberiKerja: "BBWS Pompengan Jeneberang",
        nilaiKontrak: 1_900_000_000,
        tahun: 2022,
        kategori: "SURVEY",
        subKategori: "SID",
        lokasi: "Sulawesi Selatan",
        durasi: 8,
        status: "Selesai",
        deskripsi: "Survey, investigasi, dan desain pengembangan irigasi baru seluas 4.800 ha di Kabupaten Bone.",
        gambar: "assets/images/projects/sid-irigasi-kambuno.jpg",
        thumbnail: "assets/images/projects/thumb/sid-irigasi-kambuno.jpg"
    },
    {
        id: "PRJ-013",
        nama: "Survey Topografi & Bathimetri Waduk Jatigede",
        pemberiKerja: "BBWS Cimanuk Cisanggarung",
        nilaiKontrak: 980_000_000,
        tahun: 2024,
        kategori: "SURVEY",
        subKategori: "Topografi",
        lokasi: "Jawa Barat",
        durasi: 5,
        status: "Berjalan",
        deskripsi: "Pemetaan topografi tepi waduk dan pengukuran bathimetri untuk pemutakhiran kapasitas tampung Waduk Jatigede.",
        gambar: "assets/images/projects/survey-topo-jatigede.jpg",
        thumbnail: "assets/images/projects/thumb/survey-topo-jatigede.jpg"
    },
    {
        id: "PRJ-014",
        nama: "Investigasi Geoteknik Embung Ai Nipa",
        pemberiKerja: "BWS Nusa Tenggara I",
        nilaiKontrak: 620_000_000,
        tahun: 2023,
        kategori: "SURVEY",
        subKategori: "Geoteknik",
        lokasi: "Nusa Tenggara Barat",
        durasi: 4,
        status: "Selesai",
        deskripsi: "Penyelidikan geoteknik meliputi boring, CPT, dan analisis stabilitas lereng untuk lokasi embung baru.",
        gambar: "assets/images/projects/survey-geo-ainipa.jpg",
        thumbnail: "assets/images/projects/thumb/survey-geo-ainipa.jpg"
    },
    {
        id: "PRJ-015",
        nama: "SID Sumber Air Baku SPAM Regional Kalimantan Selatan",
        pemberiKerja: "BBWS Barito",
        nilaiKontrak: 3_100_000_000,
        tahun: 2024,
        kategori: "SURVEY",
        subKategori: "SID",
        lokasi: "Kalimantan Selatan",
        durasi: 10,
        status: "Berjalan",
        deskripsi: "Survey identifikasi sumber air, analisis hidrologi, dan desain prasarana air baku untuk 3 kabupaten.",
        gambar: "assets/images/projects/sid-spam-kalsel.jpg",
        thumbnail: "assets/images/projects/thumb/sid-spam-kalsel.jpg"
    }
];
