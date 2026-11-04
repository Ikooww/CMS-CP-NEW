/**
 * main.js — PT. WAHANA ADYA CMS
 * ─────────────────────────────────────────────────────────────────────────────
 * Berisi:
 *  1. Inisialisasi LocalStorage dari MOCK_PROJECTS (mock-data.js)
 *  2. CRUD Proyek  : getProjects, getProjectById, addProject, updateProject, deleteProject
 *  3. Sidebar      : toggleSidebar, initSidebar
 *  4. Utilities    : formatRupiah, formatTanggal, truncateText, generateId
 *  5. Kategori     : getCategoryLabel, getCategoryBadgeClass, getStatusBadgeClass
 * ─────────────────────────────────────────────────────────────────────────────
 * Dependensi: mock-data.js (MOCK_PROJECTS) harus di-load sebelum file ini.
 */

'use strict';

// ─────────────────────────────────────────────────────────────────────────────
//  KONSTANTA
// ─────────────────────────────────────────────────────────────────────────────

/** Kunci utama penyimpanan data proyek di LocalStorage. */
const LS_KEY_PROJECTS  = 'wahana_adya_projects';

/** Kunci status sidebar (collapsed / expanded). */
const LS_KEY_SIDEBAR   = 'wahana_adya_sidebar_collapsed';

// ─────────────────────────────────────────────────────────────────────────────
//  1. INISIALISASI LOCAL STORAGE
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Menginisialisasi LocalStorage dengan data dummy (MOCK_PROJECTS) apabila
 * data proyek belum tersedia. Dipanggil sekali saat halaman pertama kali dimuat.
 *
 * @returns {void}
 */
function initStorage() {
    try {
        const existing = localStorage.getItem(LS_KEY_PROJECTS);
        if (!existing) {
            // Pastikan MOCK_PROJECTS sudah ter-load dari mock-data.js
            if (typeof MOCK_PROJECTS === 'undefined') {
                console.error('[CMS] MOCK_PROJECTS tidak ditemukan. Pastikan mock-data.js di-load lebih dulu.');
                return;
            }
            localStorage.setItem(LS_KEY_PROJECTS, JSON.stringify(MOCK_PROJECTS));
            console.info(`[CMS] LocalStorage diinisialisasi dengan ${MOCK_PROJECTS.length} proyek dummy.`);
        } else {
            const parsed = JSON.parse(existing);
            console.info(`[CMS] ${parsed.length} proyek ditemukan di LocalStorage.`);
        }
    } catch (err) {
        console.error('[CMS] Gagal menginisialisasi LocalStorage:', err);
    }
}

// ─────────────────────────────────────────────────────────────────────────────
//  2. CRUD PROYEK
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Membaca semua data proyek dari LocalStorage.
 *
 * @param {Object} [filter={}] - Opsi filter (opsional).
 * @param {string} [filter.kategori]  - Filter berdasarkan kategori ('DED' | 'SUPERVISI' | 'SURVEY').
 * @param {string} [filter.status]    - Filter berdasarkan status ('Selesai' | 'Berjalan').
 * @param {number} [filter.tahun]     - Filter berdasarkan tahun (mis. 2024).
 * @param {string} [filter.q]         - Pencarian teks bebas (nama / pemberiKerja / lokasi).
 * @returns {Array<Object>} Array proyek yang sudah difilter.
 */
function getProjects(filter = {}) {
    try {
        const raw = localStorage.getItem(LS_KEY_PROJECTS);
        let projects = raw ? JSON.parse(raw) : [];

        if (filter.kategori) {
            projects = projects.filter(p => p.kategori === filter.kategori);
        }
        if (filter.status) {
            projects = projects.filter(p => p.status === filter.status);
        }
        if (filter.tahun) {
            projects = projects.filter(p => p.tahun === Number(filter.tahun));
        }
        if (filter.q && filter.q.trim() !== '') {
            const keyword = filter.q.toLowerCase().trim();
            projects = projects.filter(p =>
                p.nama.toLowerCase().includes(keyword) ||
                p.pemberiKerja.toLowerCase().includes(keyword) ||
                p.lokasi.toLowerCase().includes(keyword) ||
                (p.deskripsi && p.deskripsi.toLowerCase().includes(keyword))
            );
        }

        return projects;
    } catch (err) {
        console.error('[CMS] getProjects error:', err);
        return [];
    }
}

/**
 * Mengambil satu proyek berdasarkan ID-nya.
 *
 * @param {string} id - ID proyek (mis. 'PRJ-001').
 * @returns {Object|null} Objek proyek atau null jika tidak ditemukan.
 */
function getProjectById(id) {
    const projects = getProjects();
    return projects.find(p => p.id === id) ?? null;
}

/**
 * Menambahkan proyek baru ke LocalStorage.
 * ID akan digenerate otomatis jika tidak disertakan.
 *
 * @param {Object} projectData - Data proyek baru (tanpa field `id`).
 * @returns {{ success: boolean, project: Object|null, message: string }}
 */
function addProject(projectData) {
    try {
        // Validasi field wajib
        const required = ['nama', 'pemberiKerja', 'nilaiKontrak', 'tahun', 'kategori', 'status'];
        for (const field of required) {
            if (!projectData[field] && projectData[field] !== 0) {
                return { success: false, project: null, message: `Field '${field}' wajib diisi.` };
            }
        }

        const projects = getProjects();
        const newProject = {
            id: projectData.id || generateId(),
            gambar: 'assets/images/projects/default.jpg',
            thumbnail: 'assets/images/projects/thumb/default.jpg',
            deskripsi: '',
            subKategori: '',
            lokasi: '',
            durasi: 0,
            ...projectData,
            // Pastikan tipe data numerik
            nilaiKontrak: Number(projectData.nilaiKontrak),
            tahun: Number(projectData.tahun),
            durasi: Number(projectData.durasi ?? 0),
        };

        projects.push(newProject);
        _saveProjects(projects);

        console.info(`[CMS] Proyek '${newProject.nama}' (${newProject.id}) berhasil ditambahkan.`);
        return { success: true, project: newProject, message: 'Proyek berhasil ditambahkan.' };
    } catch (err) {
        console.error('[CMS] addProject error:', err);
        return { success: false, project: null, message: 'Terjadi kesalahan saat menyimpan proyek.' };
    }
}

/**
 * Memperbarui data proyek yang sudah ada berdasarkan ID.
 *
 * @param {string} id - ID proyek yang akan diperbarui.
 * @param {Object} updatedFields - Objek berisi field-field yang ingin diubah (partial update).
 * @returns {{ success: boolean, project: Object|null, message: string }}
 */
function updateProject(id, updatedFields) {
    try {
        const projects = getProjects();
        const index    = projects.findIndex(p => p.id === id);

        if (index === -1) {
            return { success: false, project: null, message: `Proyek dengan ID '${id}' tidak ditemukan.` };
        }

        // Jangan izinkan perubahan ID
        const { id: _ignoredId, ...safeFields } = updatedFields;

        // Normalisasi tipe data numerik jika ada
        if (safeFields.nilaiKontrak !== undefined) safeFields.nilaiKontrak = Number(safeFields.nilaiKontrak);
        if (safeFields.tahun       !== undefined) safeFields.tahun        = Number(safeFields.tahun);
        if (safeFields.durasi      !== undefined) safeFields.durasi       = Number(safeFields.durasi);

        projects[index] = { ...projects[index], ...safeFields };
        _saveProjects(projects);

        console.info(`[CMS] Proyek '${id}' berhasil diperbarui.`);
        return { success: true, project: projects[index], message: 'Proyek berhasil diperbarui.' };
    } catch (err) {
        console.error('[CMS] updateProject error:', err);
        return { success: false, project: null, message: 'Terjadi kesalahan saat memperbarui proyek.' };
    }
}

/**
 * Menghapus proyek berdasarkan ID.
 *
 * @param {string} id - ID proyek yang akan dihapus.
 * @returns {{ success: boolean, message: string }}
 */
function deleteProject(id) {
    try {
        const projects = getProjects();
        const filtered = projects.filter(p => p.id !== id);

        if (filtered.length === projects.length) {
            return { success: false, message: `Proyek dengan ID '${id}' tidak ditemukan.` };
        }

        _saveProjects(filtered);
        console.info(`[CMS] Proyek '${id}' berhasil dihapus.`);
        return { success: true, message: 'Proyek berhasil dihapus.' };
    } catch (err) {
        console.error('[CMS] deleteProject error:', err);
        return { success: false, message: 'Terjadi kesalahan saat menghapus proyek.' };
    }
}

/**
 * [INTERNAL] Menyimpan array proyek kembali ke LocalStorage.
 *
 * @param {Array<Object>} projects
 * @returns {void}
 */
function _saveProjects(projects) {
    localStorage.setItem(LS_KEY_PROJECTS, JSON.stringify(projects));
}

/**
 * Mereset semua data proyek ke data dummy awal (MOCK_PROJECTS).
 * Berguna untuk keperluan development/testing.
 *
 * @returns {void}
 */
function resetToMockData() {
    if (typeof MOCK_PROJECTS === 'undefined') {
        console.error('[CMS] MOCK_PROJECTS tidak ditemukan.');
        return;
    }
    localStorage.setItem(LS_KEY_PROJECTS, JSON.stringify(MOCK_PROJECTS));
    console.info('[CMS] Data proyek telah direset ke data dummy.');
}

// ─────────────────────────────────────────────────────────────────────────────
//  3. SIDEBAR TOGGLE
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Men-toggle sidebar antara keadaan collapse dan expand.
 * Menyimpan preferensi user ke LocalStorage agar persisten saat refresh.
 *
 * Konvensi class:
 *   - Element sidebar : id="sidebar"
 *   - Saat collapse   : tambahkan class 'sidebar-collapsed' ke <aside> dan <body>
 *   - Tombol toggle   : id="sidebar-toggle"
 *
 * @returns {void}
 */
function toggleSidebar() {
    const sidebar   = document.getElementById('sidebar');
    const body      = document.body;
    const toggleBtn = document.getElementById('sidebar-toggle');

    if (!sidebar) {
        console.warn('[CMS] Elemen #sidebar tidak ditemukan.');
        return;
    }

    const isCollapsed = sidebar.classList.toggle('sidebar-collapsed');
    body.classList.toggle('sidebar-collapsed', isCollapsed);

    // Simpan state ke LocalStorage
    localStorage.setItem(LS_KEY_SIDEBAR, isCollapsed ? '1' : '0');

    // Update aria-label tombol toggle
    if (toggleBtn) {
        toggleBtn.setAttribute('aria-label', isCollapsed ? 'Buka sidebar' : 'Tutup sidebar');
        toggleBtn.setAttribute('title',      isCollapsed ? 'Buka sidebar' : 'Tutup sidebar');
        // Animasikan icon hamburger / panah
        const icon = toggleBtn.querySelector('i');
        if (icon) {
            icon.className = isCollapsed
                ? 'fa-solid fa-bars'
                : 'fa-solid fa-angles-left';
        }
    }

    console.info(`[CMS] Sidebar ${isCollapsed ? 'di-collapse' : 'di-expand'}.`);
}

/**
 * Menginisialisasi sidebar berdasarkan preferensi terakhir yang tersimpan
 * di LocalStorage. Dipanggil saat DOMContentLoaded.
 *
 * @returns {void}
 */
function initSidebar() {
    const savedState = localStorage.getItem(LS_KEY_SIDEBAR);
    if (savedState === '1') {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) {
            sidebar.classList.add('sidebar-collapsed');
            document.body.classList.add('sidebar-collapsed');
        }
        const toggleBtn = document.getElementById('sidebar-toggle');
        if (toggleBtn) {
            toggleBtn.setAttribute('aria-label', 'Buka sidebar');
            toggleBtn.setAttribute('title',      'Buka sidebar');
            const icon = toggleBtn.querySelector('i');
            if (icon) icon.className = 'fa-solid fa-bars';
        }
    }

    // Pasang event listener ke tombol toggle (jika ada)
    const toggleBtn = document.getElementById('sidebar-toggle');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', toggleSidebar);
    }
}

// ─────────────────────────────────────────────────────────────────────────────
//  4. UTILITY FUNCTIONS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Memformat angka menjadi string Rupiah (IDR).
 *
 * @param {number} value - Nilai numerik yang akan diformat.
 * @param {boolean} [short=false] - Jika true, gunakan format ringkas (mis. "4,85 M").
 * @returns {string} String terformat, contoh: "Rp 4.850.000.000" atau "Rp 4,85 M".
 *
 * @example
 * formatRupiah(4850000000)        // → "Rp 4.850.000.000"
 * formatRupiah(4850000000, true)  // → "Rp 4,85 M"
 * formatRupiah(780000000,  true)  // → "Rp 780 Jt"
 */
function formatRupiah(value, short = false) {
    const num = Number(value);
    if (isNaN(num)) return 'Rp -';

    if (short) {
        if (num >= 1_000_000_000) {
            return `Rp ${(num / 1_000_000_000).toLocaleString('id-ID', { maximumFractionDigits: 2 })} M`;
        }
        if (num >= 1_000_000) {
            return `Rp ${(num / 1_000_000).toLocaleString('id-ID', { maximumFractionDigits: 0 })} Jt`;
        }
        return `Rp ${num.toLocaleString('id-ID')}`;
    }

    return `Rp ${num.toLocaleString('id-ID')}`;
}

/**
 * Memformat objek Date atau string tanggal menjadi format lokal Indonesia.
 *
 * @param {string|Date} dateInput - Tanggal dalam format ISO atau objek Date.
 * @param {'short'|'long'} [style='long'] - Gaya tampilan tanggal.
 * @returns {string} Tanggal terformat, mis. "15 Januari 2023" atau "15 Jan 2023".
 *
 * @example
 * formatTanggal('2023-01-15')          // → "15 Januari 2023"
 * formatTanggal('2023-01-15', 'short') // → "15 Jan 2023"
 */
function formatTanggal(dateInput, style = 'long') {
    if (!dateInput) return '-';
    try {
        const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
        return date.toLocaleDateString('id-ID', {
            day  : 'numeric',
            month: style === 'short' ? 'short' : 'long',
            year : 'numeric',
        });
    } catch {
        return String(dateInput);
    }
}

/**
 * Memotong teks menjadi panjang maksimum dan menambahkan "..." di akhir.
 *
 * @param {string} text   - Teks yang akan dipotong.
 * @param {number} [maxLength=80] - Panjang karakter maksimum.
 * @returns {string} Teks yang sudah dipotong (jika perlu).
 *
 * @example
 * truncateText('Pengawasan teknis konstruksi rehabilitasi...', 30)
 * // → "Pengawasan teknis konstruksi r..."
 */
function truncateText(text, maxLength = 80) {
    if (!text || text.length <= maxLength) return text ?? '';
    return text.substring(0, maxLength).trimEnd() + '...';
}

/**
 * Menghasilkan ID proyek baru yang unik dengan format "PRJ-XXX".
 *
 * @returns {string} ID unik berbasis timestamp, mis. "PRJ-1728837600123".
 */
function generateId() {
    return `PRJ-${Date.now()}`;
}

// ─────────────────────────────────────────────────────────────────────────────
//  5. LABEL & BADGE HELPERS
// ─────────────────────────────────────────────────────────────────────────────

/** @type {Object<string, string>} */
const CATEGORY_LABELS = {
    DED      : 'Detailed Engineering Design (DED)',
    SUPERVISI: 'Supervisi Konstruksi',
    SURVEY   : 'Survey, Investigasi & Desain',
};

/**
 * Mengembalikan label panjang dari kode kategori.
 *
 * @param {string} kategori - Kode kategori ('DED' | 'SUPERVISI' | 'SURVEY').
 * @returns {string} Label kategori.
 */
function getCategoryLabel(kategori) {
    return CATEGORY_LABELS[kategori] ?? kategori;
}

/**
 * Mengembalikan Tailwind CSS class untuk badge kategori.
 *
 * @param {string} kategori
 * @returns {string} Class Tailwind untuk warna badge.
 */
function getCategoryBadgeClass(kategori) {
    const map = {
        DED      : 'bg-blue-100 text-blue-700',
        SUPERVISI: 'bg-green-100 text-green-700',
        SURVEY   : 'bg-purple-100 text-purple-700',
    };
    return map[kategori] ?? 'bg-gray-100 text-gray-600';
}

/**
 * Mengembalikan Tailwind CSS class untuk badge status proyek.
 *
 * @param {string} status - Status proyek ('Selesai' | 'Berjalan').
 * @returns {string} Class Tailwind untuk warna badge.
 */
function getStatusBadgeClass(status) {
    const map = {
        Selesai: 'bg-emerald-100 text-emerald-700',
        Berjalan: 'bg-amber-100 text-amber-700',
    };
    return map[status] ?? 'bg-gray-100 text-gray-600';
}

// ─────────────────────────────────────────────────────────────────────────────
//  AUTO-INIT  (DOMContentLoaded)
// ─────────────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    initStorage();   // Seed LocalStorage jika kosong
    initSidebar();   // Restore state sidebar & pasang event listener
    console.info('[CMS] PT. WAHANA ADYA — main.js siap.');
});
