# Siteasy — Your Idea, Our Website

Website resmi satu halaman (*one-page static website*) untuk **Siteasy**, layanan jasa pembuatan website yang berfokus membantu mahasiswa dan kreator mewujudkan website untuk proyek kuliah, tugas, portofolio, maupun kebutuhan akademik dengan tampilan modern, kreatif, dan responsif.

---

## Struktur Folder Project

```text
Siteasy/
├── index.html          # Halaman utama website (seluruh section & konten)
├── README.md           # Dokumentasi penggunaan, kustomisasi, dan deployment
├── assets/
│   └── favicon.svg     # Ikon favicon brand Siteasy
├── css/
│   └── style.css       # Styling utama, palet warna, layout grid, dan responsivitas
└── js/
    └── script.js       # Konfigurasi WhatsApp/Email, navigasi mobile, FAQ accordion, & scroll reveal
```

---

## 1. Cara Menjalankan Website Secara Lokal

Karena project ini merupakan **static website** murni (HTML5, CSS3, dan Vanilla JavaScript) tanpa membutuhkan PHP, MySQL, atau XAMPP, kamu dapat menjalankannya dengan salah satu cara berikut:

1. **Langsung melalui Browser:**
   - Ekstrak folder `Siteasy/`.
   - Klik dua kali file `index.html` untuk membukanya langsung di Chrome, Edge, Firefox, atau Safari.
2. **Menggunakan VS Code Live Server (Direkomendasikan saat mengedit):**
   - Buka folder `Siteasy/` di Visual Studio Code.
   - Install ekstensi **Live Server** (oleh Ritwick Dey).
   - Klik kanan pada `index.html` &rarr; pilih **Open with Live Server**.

---

## 2. Cara Mengganti Nomor WhatsApp dan Email

Seluruh konfigurasi kontak dipusatkan di satu tempat agar mudah diubah tanpa perlu mengedit banyak bagian di HTML:

1. Buka file `js/script.js`.
2. Cari objek `Siteasy_CONFIG` di bagian paling atas file:
   ```javascript
   const Siteasy_CONFIG = {
     whatsappNumber: '6281234567890', // <-- GANTI DENGAN NOMOR WHATSAPP AKTIF Siteasy
     emailAddress: 'hellositeasy@gmail.com', // <-- GANTI DENGAN EMAIL AKTIF Siteasy
     messages: {
       start: 'Halo Siteasy! Saya tertarik untuk mulai membuat website...',
       general: 'Halo Siteasy! Saya ingin bertanya mengenai ketersediaan slot...'
     }
   };
   ```
3. Ganti `'6281234567890'` dengan nomor WhatsApp tujuan (gunakan kode negara `62` tanpa tanda `+` atau spasi).
4. Ganti `'hellositeasy@gmail.com'` dengan email resmi Siteasy.
5. Simpan file (`Ctrl + S` / `Cmd + S`). Seluruh tombol konsultasi WhatsApp, tombol pemilihan paket, dan tautan email di halaman akan otomatis diperbarui.

---

## 3. Cara Mengubah Konten dan Warna

### Mengubah Konten Teks
- Buka file `index.html`.
- Setiap bagian sudah ditandai dengan komentar yang jelas (`A. Announcement Bar`, `B. Navbar`, `C. Hero Section`, `D. Services`, `E. Packages`, `F. How It Works`, `G. Source Code & Handover`, `H. FAQ`, `I. Contact Section`, dan `J. Footer`).
- Ubah teks di dalam tag HTML sesuai kebutuhan tanpa menghapus atribut `data-wa-intent` atau `data-wa-package` pada tombol CTA.

### Mengubah Palet Warna & Tipografi
- Buka file `css/style.css`.
- Edit variabel CSS pada blok `:root` di bagian paling atas file:
  ```css
  :root {
    --color-purple: #6c5ce7;
    --color-blue: #3b82f6;
    --color-lavender: #ede9fe;
    --color-peach: #ff9a8b;
    --color-mint: #10b981;
    --color-bg: #faf9ff;
    --color-text: #181826;
  }
  ```

---

## 4. Cara Upload Project ke GitHub

1. Buat akun atau login ke [GitHub](https://github.com).
2. Klik tombol **+** di pojok kanan atas &rarr; pilih **New repository**.
3. Isi nama repository (misalnya: `Siteasy-website`), pilih **Public**, lalu klik **Create repository**.
4. Buka terminal/Command Prompt di dalam folder `Siteasy/` dan jalankan perintah berikut:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Siteasy landing page"
   git branch -M main
   git remote add origin https://github.com/USERNAME_KAMU/Siteasy-website.git
   git push -u origin main
   ```
   *(Ganti `USERNAME_KAMU` dengan username GitHub milikmu).*

---

## 5. Cara Deploy ke Vercel

1. Buka [Vercel](https://vercel.com) dan login menggunakan akun GitHub kamu.
2. Klik tombol **Add New...** &rarr; pilih **Project**.
3. Pilih repository `Siteasy-website` yang sudah di-upload ke GitHub, lalu klik **Import**.
4. Pada pengaturan konfigurasi:
   - **Framework Preset:** pilih `Other`
   - **Root Directory:** `./`
   - **Build Command:** biarkan kosong
   - **Output Directory:** biarkan kosong
5. Klik **Deploy** dan tunggu beberapa detik hingga website Siteasy mendapatkan domain publik `.vercel.app` yang siap dibagikan!

*(Alternatif: Project ini juga dapat langsung di-deploy secara gratis ke **Netlify** atau **GitHub Pages** tanpa konfigurasi tambahan).*
