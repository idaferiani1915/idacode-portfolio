# Portofolio Pribadi — Ida Feriani Nurya (idacode.my.id)

Website portofolio pribadi modern, responsif, dan elegan bertema **Modern Dark Tech** (dengan nuansa estetika tenang terinspirasi dari *marco.fyi*). Dibangun menggunakan **HTML5 semantik, Tailwind CSS, dan Vanilla JavaScript**, siap dideploy langsung ke domain **idacode.my.id**.

---

## 📁 Struktur File & Direktori

```text
idacode-portfolio/
│
├── index.html                   # Halaman utama single-page lengkap dengan OpenGraph & Meta SEO
├── style.css                    # Styling khusus (ambient glow, glassmorphism, scrollbar, micro-animations)
├── script.js                    # Logika interaktif (filter proyek, modal pop-up, scrollspy, copy email, fallback)
├── README.md                    # Dokumentasi & panduan deployment
│
└── assets/
    ├── foto-ida.jpg             # Foto potret resmi Ida Feriani Nurya (tersedia juga format .png)
    ├── CV-Ida-Feriani-Nurya.pdf # Berkas Curriculum Vitae (PDF)
    │
    ├── experience-*.jpg/png     # Dokumentasi foto kegiatan (Asisten Dosen, UKM Intermedia, Robotika, IMAGINE)
    │
    └── projects/                # Ilustrasi & mockup visual proyek (SVG modern dark tech):
        ├── motocare.svg         # MotoCare (Mobile App - Flutter & AI)
        ├── ruangrasa.svg        # Ruang Rasa POS (Web PHP & MySQL)
        ├── ethera-scan.svg      # ETHERA-SCAN (IoT ESP32 Water Detector)
        ├── smart-watering.svg   # Smart Watering & Telegram Bot (IoT)
        ├── sistem-peminjaman.svg# Sistem Peminjaman Alat Lab (Web)
        ├── bantu-in.svg         # bantu-in On-Demand Service (Mobile Flutter)
        └── vsm-ddc.svg          # Mesin Pencari Berita VSM & IndoBERT (AI/NLP)
```

---

## ✨ Fitur & Keunggulan

1. **Vibes Tenang & Modern Dark Tech (Ref. marco.fyi):**
   - Latar belakang dalam (`slate-950` `#060911` / `slate-900`) dengan aksen cyan berpendar halus.
   - Tipografi elegan **Plus Jakarta Sans** dan **JetBrains Mono**.
   - Hairline borders yang lembut, backdrop-blur 12px, serta animasi transisi micro-interactions yang mulus tanpa kesan ramai.
2. **Katalog Proyek Interaktif:**
   - Filter instan kategori: `Semua`, `Web`, `Mobile App`, `IoT`, `AI / NLP`.
   - Modal detail interaktif pop-up lengkap dengan: Latar Belakang & Masalah, Solusi yang Dibangun, Fitur Utama, Tech Stack, dan tautan Live Demo / GitHub.
   - Dukungan aksesibilitas keyboard: Tombol `Escape` untuk menutup modal, backdrop click to close, dan background scroll lock.
3. **Fallback SVG Otomatis:**
   - Semua elemen gambar memiliki penanganan `onerror="handleImageError(...)"` yang secara otomatis menghasilkan gambar ilustrasi SVG bertema dark tech jika gambar asli belum dimuat atau tidak tersedia.
4. **Salin Email Instan & Toast Notification:**
   - Tombol satu klik untuk menyalin email `ida@idacode.my.id` dengan notifikasi toast elegan di pojok kanan bawah.
5. **SEO & Social Share Ready:**
   - Dilengkapi meta tag Open Graph (Facebook, WhatsApp, LinkedIn) dan Twitter Card untuk domain `idacode.my.id`.

---

## 🚀 Cara Menjalankan Secara Lokal

Buka terminal di folder project ini:

```bash
# Menggunakan Python built-in server:
python -m http.server 8080

# Atau menggunakan Node.js npx:
npx serve .
```

Buka peramban di `http://localhost:8080`.

---

## 🌐 Panduan Deployment ke idacode.my.id

Website ini berformat **Static Site** murni (HTML/CSS/JS) sehingga sangat cepat, aman, dan mudah dideploy ke berbagai platform hosting:

### Opsi 1: Cloudflare Pages (Sangat Direkomendasikan)
1. Push folder ini ke repositori GitHub: `https://github.com/idaferiani1915/portfolio`
2. Buka dashboard **Cloudflare Pages** -> **Create application** -> **Connect to Git**.
3. Pilih repositori, atur build command kosong (kosongkan / None) dan output directory `/`.
4. Tambahkan custom domain **idacode.my.id** pada menu Custom Domains di Cloudflare Pages.

### Opsi 2: Vercel / Netlify
1. Masukkan folder project atau koneksikan repository GitHub ke Vercel/Netlify.
2. Hubungkan domain `idacode.my.id` melalui pengaturan DNS CNAME.

### Opsi 3: VPS / Nginx / Apache
1. Salin seluruh isi folder ini ke direktori web server (misal `/var/www/idacode.my.id/public_html`).
2. Pastikan file `index.html` berada di root direktori.
