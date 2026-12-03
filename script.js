/**
 * idacode.my.id - Interactive JavaScript
 * Author: Ida Feriani Nurya
 */

// --- DATA PROYEK PORTOFOLIO ---
const projectsData = [
  {
    id: "motocare",
    title: "MotoCare",
    category: "Mobile App",
    categoryTag: "mobile",
    subtitle: "Aplikasi Manajemen Perawatan Motor Offline-First & AI Maintenance",
    image: "assets/motocare.jpeg",
    badge: "Featured Mobile App",
    techStack: ["Dart", "Flutter", "BLoC Pattern", "Clean Architecture", "SQLite", "Hive", "Local Notification"],
    demoUrl: "",
    githubUrl: "https://github.com/idaferiani1915",
    problem: "Pengendara sepeda motor kerap terlambat melakukan penggantian oli, v-belt, busi, dan komponen vital lainnya karena mengandalkan ingatan manual. Di sisi lain, aplikasi pemeliharaan kendaraan yang ada umumnya memerlukan koneksi internet aktif setiap saat dan tidak memperhitungkan pola degradasi komponen berdasarkan odometer harian.",
    solution: "MotoCare dikembangkan sebagai solusi perawatan preventif kendaraan berbasis offline-first dengan Flutter. Mengadopsi Clean Architecture (Domain, Data, Presentation) dan BLoC State Management untuk stabilitas tinggi, serta algoritma prediktif berbasis pemakaian km untuk memperkirakan sisa umur pakai komponen sebelum terjadi malfungsi teknis.",
    features: [
      "Manajemen multi-kendaraan dengan profil spesifikasi teknis lengkap.",
      "Prediksi cerdas siklus ganti oli mesin, oli gardan, dan suku cadang berbasis riwayat pemakaian.",
      "Offline-First Architecture: Penyimpanan lokal SQLite & Hive cepat tanpa membutuhkan kuota internet.",
      "Sistem pengingat pintar (Smart Notification) saat batas ambang kilometer terlampaui.",
      "Kalkulasi statistik efisiensi konsumsi BBM dan estimasi biaya servis berkala.",
      "Ekspor riwayat servis ke format PDF/CSV untuk kebutuhan rekam jejak penjualan kendaraan."
    ]
  },
  {
    id: "ruangrasa",
    title: "Ruang Rasa",
    category: "Web",
    categoryTag: "web",
    subtitle: "Sistem Kasir (POS) & Manajemen Operasional Coffee Shop",
    image: "assets/Screenshot 2026-11-30 192405.png",
    badge: "Live Production",
    techStack: ["PHP 8.x", "MySQL", "Tailwind CSS", "Vanilla JavaScript", "Cloudflare Tunnel", "Chart.js"],
    demoUrl: "https://ruangrasa.idacode.my.id",
    githubUrl: "https://github.com/idaferiani1915",
    problem: "Operasional kedai kopi skala UMKM membutuhkan sistem transaksi cepat, perhitungan resep bahan baku otomatis untuk menghindari selisih stok (loss/shrinkage), serta laporan pembukuan yang transparan tanpa biaya lisensi bulanan yang memberatkan pengelola.",
    solution: "Membangun sistem web kasir Point of Sales (POS) end-to-end yang telah beroperasi langsung di domain ruangrasa.idacode.my.id. Sistem dirancang ringan, responsif pada tablet/desktop kasir, dan dilengkapi modul manajemen meja, kalkulasi diskon otomatis, dan integrasi audit kasir antar-shift.",
    features: [
      "Antarmuka kasir cepat (Rapid POS Billing) dengan dukungan single-click checkout dan kembalian.",
      "Sistem inventory resep otomatis: Stok bahan (biji kopi, susu, sirup) terpotong otomatis per porsi menu.",
      "Multi-Role Permission: Akses berjenjang untuk Kasir, Barista/Dapur, dan Pemilik Usaha.",
      "Rekapitulasi kas harian, catatan kas keluar-masuk, dan audit pergantian shift kasir.",
      "Dukungan cetak struk thermal via printer Bluetooth/USB dan struk digital.",
      "Dashboard analitik penjualan berkala dengan visualisasi grafik omzet dan menu terlaris."
    ]
  },
  {
    id: "ethera-scan",
    title: "ETHERA-SCAN",
    category: "IoT",
    categoryTag: "iot",
    subtitle: "Purwarupa Detektor Kualitas Air Minum Portabel Berbasis ESP32",
    image: "assets/projects/ethera-scan.svg",
    badge: "Hardware & IoT",
    techStack: ["ESP32", "C++ / Arduino IDE", "TDS Sensor", "Turbidity Sensor", "pH Probe", "MySQL", "REST API"],
    demoUrl: "",
    githubUrl: "https://github.com/idaferiani1915",
    problem: "Pengujian kualitas air minum depot isi ulang dan konsumsi rumah tangga di daerah sering terhambat oleh minimnya alat portabel yang mampu membaca multi-parameter sekaligus secara akurat tanpa harus mengirim sampel ke laboratorium kimia yang memakan waktu lama.",
    solution: "Merancang instrumen IoT portabel ETHERA-SCAN bertenaga mikrokontroler ESP32 yang mengintegrasikan sensor TDS (Total Dissolved Solids), sensor kekeruhan optik (Turbidity), dan elektroda sensor pH air. Hasil pengukuran diolah dengan kalibrasi polinomial, ditampilkan langsung pada layar OLED fisik, dan disinkronkan ke server web melalui protokol Wi-Fi.",
    features: [
      "Pengukuran 3 parameter utama baku mutu air: TDS (ppm), Kekeruhan (NTU), dan pH (0-14).",
      "Layar OLED 0.96 inch pada sirkuit fisik untuk inspeksi lapangan mandiri tanpa laptop.",
      "Algoritma penyaringan sinyal analog (digital filtering) guna meminimalkan noise pembacaan sensor.",
      "Konektivitas Wi-Fi terintegrasi untuk pengiriman data historis ke basis data MySQL.",
      "Indikator LED status & buzzer peringatan bila air terdeteksi tidak memenuhi baku mutu kesehatan.",
      "Desain casing portabel ergonomis untuk pengujian lapangan yang cepat."
    ]
  },

  {
    id: "sistem-peminjaman",
    title: "Sistem Peminjaman Alat Laboratorium",
    category: "Web",
    categoryTag: "web",
    subtitle: "Web Desktop Manajemen Peminjaman & Inventarisasi Laboratorium",
    image: "assets/image.png",
    badge: "Web Application",
    techStack: ["PHP", "CodeIgniter", "MySQL", "Tailwind CSS", "JavaScript", "REST API"],
    demoUrl: "",
    githubUrl: "https://github.com/idaferiani1915/SistemPeminjaman.git",
    problem: "Pencatatan peminjaman alat laboratorium elektronika dan informatika kampus yang masih mengandalkan buku konvensional menyebabkan risiko kehilangan barang tinggi, ketidaktahuan posisi alat yang sedang dipinjam, serta kesulitan pelacakan saat ada alat yang rusak.",
    solution: "Membangun sistem web desktop responsif berbasis Tailwind CSS dan arsitektur REST API. Sistem mengotomatisasi seluruh alur kerja laboratorium: mulai dari katalog inventaris alat, validasi identitas peminjam, persetujuan asisten lab, hingga pencatatan kondisi alat saat pengembalian.",
    features: [
      "Katalog alat laboratorium komprehensif dengan kode seri inventaris, kategori, dan kondisi fisik.",
      "Alur peminjaman terintegrasi dengan validasi identitas mahasiswa dan asisten dosen.",
      "Dashboard pemantauan status alat real-time (Tersedia, Dipinjam, Perbaikan/Rusak).",
      "Countdown peringatan jatuh tempo pengembalian untuk mencegah keterlambatan.",
      "Sistem log inspeksi kondisi fisik perangkat sebelum diserahkan dan sesudah dikembalikan.",
      "Ekspor laporan rekapitulasi inventaris laboratorium untuk audit berkala universitas."
    ]
  },
  {
    id: "bantu-in",
    title: "bantu-in",
    category: "Mobile App",
    categoryTag: "mobile",
    subtitle: "Aplikasi Layanan Jasa Panggilan On-Demand Multi-Role",
    image: "assets/bantuin.jpeg",
    badge: "Full-Stack Mobile",
    techStack: ["Flutter", "Dart", "CodeIgniter 4 (REST API)", "MySQL", "JWT Authentication", "Postman"],
    demoUrl: "",
    githubUrl: "https://github.com/Bagus550/bantu-in-project.git",
    problem: "Masyarakat perkotaan dan perumahan kesulitan menemukan tenaga teknisi harian (seperti servis elektronik, reparasi pendingin, perbaikan instalasi rumah) yang transparan dalam tarif dan dapat dipanggil ke rumah dengan cepat, sementara para teknisi lokal kekurangan akses digital untuk mendapatkan pelanggan.",
    solution: "Merancang dan membangun aplikasi mobile on-demand berbasis Flutter yang terhubung dengan backend REST API CodeIgniter 4. Menggunakan sistem autentikasi aman JWT Token dengan dukungan arsitektur multi-role: antarmuka bagi Pengguna Jasa untuk memesan layanan, serta antarmuka bagi Mitra Teknisi untuk menerima pekerjaan.",
    features: [
      "Arsitektur Multi-Role: Portal konsumen untuk booking jasa & portal mitra teknisi untuk accept order.",
      "Autentikasi terenkripsi menggunakan JSON Web Token (JWT) dengan refresh token otomatis.",
      "Katalog layanan terstruktur dengan estimasi biaya dan durasi pengerjaan yang transparan.",
      "Sistem tracking status pesanan real-time dari konfirmasi, pengerjaan, hingga selesai.",
      "Fitur ulasan bintang dan testimoni pelanggan untuk menjaga standar kualitas mitra.",
      "Dasbor dompet dan rekapitulasi komisi penghasilan bagi mitra teknisi."
    ]
  },
  {
    id: "pengurus-evaluasi",
    title: "Sistem Evaluasi Kinerja Pengurus UKM Intermedia",
    category: "Web",
    categoryTag: "web",
    subtitle: "Web Manajemen Penilaian & Pelaporan Kinerja Organisasi Kampus",
    image: "assets/pengurua.png",
    badge: "Organization Web",
    techStack: ["PHP", "MySQL", "Tailwind CSS", "JavaScript", "Role Management"],
    demoUrl: "",
    githubUrl: "https://github.com/idaferiani1915/PENGURUS.git",
    problem: "Evaluasi kinerja ratusan staf dan pengurus divisi organisasi mahasiswa yang dikerjakan secara manual lewat spreadsheet seringkali memicu bias, keterlambatan pelaporan program kerja, dan tidak adanya rekapitulasi nilai yang terintegrasi.",
    solution: "Membangun sistem web evaluasi berbasis peran (Role-Based Access Control) yang mengotomatisasi instrumen penilaian indikator kinerja kunci (KPI), absensi rapat, serta pelaporan program kerja organisasi UKM Intermedia secara terpusat.",
    features: [
      "Matriks instrumen penilaian KPI pengurus berdasarkan divisi kerja.",
      "Akses multi-tingkat: Anggota, Koordinator Divisi, dan Badan Pengurus Harian (BPH).",
      "Kalkulasi akumulasi skor otomatis dan grafik ketercapaian program kerja divisi.",
      "Penyimpanan dokumen LPJ dan bukti kegiatan digital terorganisir.",
      "Ekspor rekapitulasi penilaian akhir periode ke format siap cetak."
    ]
  }
];

// --- FALLBACK SVG GENERATOR JIKA GAMBAR BELUM ADA / GAGAL LOAD ---
window.handleImageError = function (imgElement, title, category) {
  imgElement.onerror = null;
  const safeTitle = title || "Karya Proyek";
  const safeCategory = category || "Software Engineering";

  const svgData = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" width="100%" height="100%">
      <defs>
        <linearGradient id="fallbackBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#070c18"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
      </defs>
      <rect width="800" height="480" fill="url(#fallbackBg)"/>
      <circle cx="400" cy="220" r="160" fill="rgba(6,182,212,0.06)" />
      <g stroke="#334155" stroke-width="1.5" opacity="0.4">
        <circle cx="400" cy="200" r="50" fill="none"/>
        <path d="M370 200 H430 M400 170 V230"/>
        <rect x="360" y="160" width="80" height="80" rx="12" fill="none"/>
      </g>
      <text x="400" y="270" text-anchor="middle" fill="#38bdf8" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="14" font-weight="600" letter-spacing="1.5">${safeCategory.toUpperCase()}</text>
      <text x="400" y="305" text-anchor="middle" fill="#f8fafc" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="20" font-weight="bold">${safeTitle}</text>
      <text x="400" y="335" text-anchor="middle" fill="#64748b" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="12">idacode.my.id • Rekayasa Solusi Cerdas</text>
    </svg>
  `;

  imgElement.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgData.trim());
};

// --- INIT RENDERING & INTERACTIONS ---
document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  renderProjects("all");
  initProjectFilters();
  initModalListeners();
  initNavbarScroll();
  initMobileMenu();
  initCopyEmail();
  initScrollSpy();
});

// --- RENDER PROJECT CARDS ---
function renderProjects(filter) {
  const container = document.getElementById("projects-grid");
  if (!container) return;

  const filtered = filter === "all"
    ? projectsData
    : projectsData.filter(p => {
      if (filter === "web") return p.categoryTag === "web";
      if (filter === "mobile") return p.categoryTag === "mobile";
      if (filter === "iot") return p.categoryTag === "iot";
      if (filter === "ai") return p.categoryTag === "ai";
      return true;
    });

  container.innerHTML = "";

  filtered.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card group glass-card rounded-2xl overflow-hidden cursor-pointer flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40";
    card.setAttribute("data-id", project.id);
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `Buka detail proyek ${project.title}`);

    // Tech badges preview (first 3)
    const techPills = project.techStack.slice(0, 3).map(tech =>
      `<span class="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-800/80 text-cyan-300/90 border border-slate-700/60">${tech}</span>`
    ).join("");

    const extraTechCount = project.techStack.length > 3 ? `<span class="text-[11px] font-mono px-2 py-1 rounded-md bg-slate-800/50 text-slate-400">+${project.techStack.length - 3}</span>` : "";

    card.innerHTML = `
      <div class="relative w-full aspect-[16/10] bg-slate-950 overflow-hidden border-b border-slate-800/80">
        <img 
          src="${project.image}" 
          alt="Visualisasi Proyek ${project.title} — ${project.category}" 
          class="img-zoom w-full h-full object-cover"
          loading="lazy"
          decoding="async"
          onerror="handleImageError(this, '${project.title}', '${project.category}')"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
        <div class="absolute top-3 left-3">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-900/90 text-cyan-300 border border-cyan-500/30 backdrop-blur-md">
            <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            ${project.category}
          </span>
        </div>
        ${project.badge ? `
          <div class="absolute top-3 right-3">
            <span class="px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-cyan-950/80 text-cyan-300 border border-cyan-800/60 backdrop-blur-md">
              ${project.badge}
            </span>
          </div>
        ` : ''}
      </div>

      <div class="p-6 flex flex-col flex-grow justify-between">
        <div>
          <h3 class="text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors flex items-center justify-between">
            <span>${project.title}</span>
            <svg class="w-5 h-5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
            </svg>
          </h3>
          <p class="text-sm text-slate-400 mt-2 line-clamp-2 leading-relaxed">
            ${project.subtitle}
          </p>
        </div>

        <div class="mt-6 pt-4 border-t border-slate-800/70 flex flex-wrap gap-1.5 items-center">
          ${techPills}
          ${extraTechCount}
        </div>
      </div>
    `;

    // Click & Keyboard support
    card.addEventListener("click", () => openProjectModal(project.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(project.id);
      }
    });

    container.appendChild(card);
  });
}

// --- PROJECT FILTER BUTTONS ---
function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      renderProjects(filter);
    });
  });
}

// --- MODAL DETAIL PROYEK ---
function openProjectModal(projectId) {
  const project = projectsData.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body-content");
  if (!modal || !modalBody) return;

  // Build features list
  const featuresList = project.features.map(f =>
    `<li class="flex items-start gap-2.5 text-sm text-slate-300">
      <svg class="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
      </svg>
      <span>${f}</span>
    </li>`
  ).join("");

  // Build tech stack list
  const techStackBadges = project.techStack.map(tech =>
    `<span class="px-3 py-1 rounded-lg text-xs font-mono bg-slate-800 text-cyan-300 border border-slate-700">${tech}</span>`
  ).join("");

  // Action buttons
  let actionButtons = "";
  if (project.demoUrl) {
    actionButtons += `
      <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-all shadow-lg shadow-cyan-500/20">
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
        </svg>
        Buka Live Demo
      </a>
    `;
  }
  if (project.githubUrl) {
    actionButtons += `
      <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-600 font-medium text-sm transition-all">
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
        </svg>
        Repositori GitHub
      </a>
    `;
  }

  modalBody.innerHTML = `
    <!-- Modal Hero Graphic -->
    <div class="relative w-full aspect-[21/9] bg-slate-950 overflow-hidden border-b border-slate-800">
      <img 
        src="${project.image}" 
        alt="${project.title}" 
        class="w-full h-full object-cover"
        onerror="handleImageError(this, '${project.title}', '${project.category}')"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
      <div class="absolute bottom-5 left-6 right-6">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-900/90 text-cyan-300 border border-cyan-500/30 backdrop-blur-md mb-2">
          ${project.category}
        </span>
        <h2 id="modal-title" class="text-2xl sm:text-3xl font-extrabold text-white">${project.title}</h2>
        <p class="text-sm text-slate-300 mt-1">${project.subtitle}</p>
      </div>
    </div>

    <!-- Modal Content Grid -->
    <div class="p-6 sm:p-8 space-y-6">
      <!-- Problem & Solution -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="p-5 rounded-xl bg-slate-900/70 border border-slate-800/80">
          <div class="flex items-center gap-2 text-rose-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
            </svg>
            Latar Belakang &amp; Masalah
          </div>
          <p class="text-sm text-slate-300 leading-relaxed">${project.problem}</p>
        </div>

        <div class="p-5 rounded-xl bg-slate-900/70 border border-slate-800/80">
          <div class="flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            Solusi yang Dibangun
          </div>
          <p class="text-sm text-slate-300 leading-relaxed">${project.solution}</p>
        </div>
      </div>

      <!-- Fitur Utama -->
      <div>
        <h3 class="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-3 flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"/>
          </svg>
          Fitur Utama &amp; Kapabilitas
        </h3>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${featuresList}
        </ul>
      </div>

      <!-- Tech Stack -->
      <div>
        <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Teknologi &amp; Tech Stack</h3>
        <div class="flex flex-wrap gap-2">
          ${techStackBadges}
        </div>
      </div>

      <!-- Action Footer -->
      <div class="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div class="flex flex-wrap gap-3">
          ${actionButtons}
        </div>
        <button type="button" onclick="closeProjectModal()" class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-sm font-medium transition-colors">
          Tutup Modal
        </button>
      </div>
    </div>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // scroll lock
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

function initModalListeners() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close-btn");

  if (closeBtn) {
    closeBtn.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeProjectModal();
      }
    });
  }

  // Escape key support
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
    }
  });
}

// --- THEME TOGGLE (DARK / LIGHT MODE) ---
function initThemeToggle() {
  const desktopBtn = document.getElementById("theme-toggle-desktop");
  const mobileBtn = document.getElementById("theme-toggle-mobile");
  const drawerBtn = document.getElementById("theme-toggle-drawer");
  const drawerLabel = document.getElementById("drawer-theme-label");

  function updateDrawerLabel(theme) {
    if (drawerLabel) {
      drawerLabel.textContent = theme === "light" ? "Mode Terang" : "Mode Gelap";
    }
  }

  function applyTheme(theme) {
    if (theme === "light") {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
    }
    localStorage.setItem("theme", theme);
    updateDrawerLabel(theme);
  }

  // Sync initial label state
  const currentTheme = document.documentElement.classList.contains("light") ? "light" : "dark";
  updateDrawerLabel(currentTheme);

  function toggle() {
    const isDark = document.documentElement.classList.contains("dark");
    const newTheme = isDark ? "light" : "dark";
    applyTheme(newTheme);
    showToast(newTheme === "light" ? "Mode Terang diaktifkan" : "Mode Gelap diaktifkan");
  }

  if (desktopBtn) desktopBtn.addEventListener("click", toggle);
  if (mobileBtn) mobileBtn.addEventListener("click", toggle);
  if (drawerBtn) drawerBtn.addEventListener("click", toggle);
}

// --- NAVBAR BACKGROUND BLUR ON SCROLL ---
function initNavbarScroll() {
  const navbar = document.getElementById("main-navbar");
  if (!navbar) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      navbar.classList.add("navbar-scrolled", "backdrop-blur-md", "border-b", "shadow-lg");
      navbar.classList.remove("bg-transparent");
    } else {
      navbar.classList.remove("navbar-scrolled", "backdrop-blur-md", "border-b", "shadow-lg");
      navbar.classList.add("bg-transparent");
    }
  }, { passive: true });
}

// --- MOBILE NAVIGATION MENU ---
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const menu = document.getElementById("mobile-menu");
  const menuLinks = document.querySelectorAll(".mobile-nav-link");

  if (!toggleBtn || !menu) return;

  toggleBtn.addEventListener("click", () => {
    const isHidden = menu.classList.contains("hidden");
    if (isHidden) {
      menu.classList.remove("hidden");
      toggleBtn.setAttribute("aria-expanded", "true");
    } else {
      menu.classList.add("hidden");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });

  menuLinks.forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.add("hidden");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// --- COPY EMAIL TO CLIPBOARD WITH TOAST ---
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", () => {
    const email = "ida@idacode.my.id";
    navigator.clipboard.writeText(email).then(() => {
      showToast("Email berhasil disalin: " + email);
    }).catch(() => {
      showToast("Gagal menyalin, gunakan ida@idacode.my.id");
    });
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toast-message");
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}

// --- SCROLLSPY ACTIVE NAV HIGHLIGHT ---
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".desktop-nav-link");

  window.addEventListener("scroll", () => {
    let currentId = "";
    const scrollPos = window.scrollY + 140;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute("href");
      if (href === `#${currentId}`) {
        link.classList.add("text-cyan-400", "font-semibold");
        link.classList.remove("text-slate-400");
      } else {
        link.classList.remove("text-cyan-400", "font-semibold");
        link.classList.add("text-slate-400");
      }
    });
  }, { passive: true });
}
