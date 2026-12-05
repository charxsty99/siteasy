# Siteasy — Your Idea, Our Website

Website resmi Siteasy berupa *website statis satu halaman (one-page static website)*. Siteasy merupakan layanan pembuatan website yang membantu mahasiswa dan kreator mewujudkan website untuk proyek kuliah, tugas, portofolio, maupun kebutuhan akademik dengan tampilan modern, kreatif, dan responsif.

---

## Struktur Folder Project

```text
Siteasy/
├── index.html          # Halaman utama website (seluruh bagian dan konten)
├── README.md           # Panduan penggunaan, penyesuaian, dan publikasi website
├── assets/
│   └── favicon.svg     # Ikon favicon brand Siteasy
├── css/
│   └── style.css       # Pengaturan tampilan utama, palet warna, grid, dan responsivitas
└── js/
    └── script.js       # Pengaturan WhatsApp/Email, navigasi mobile, akordeon FAQ, dan animasi kemunculan saat halaman digulir
```

---

## 1. Cara Menjalankan Website Secara Lokal

Karena project ini merupakan **website statis** yang menggunakan HTML5, CSS3, dan Vanilla JavaScript, tanpa PHP, MySQL, atau XAMPP, kamu bisa menjalankannya dengan salah satu cara berikut:

1. **Langsung melalui Browser:**
   - Ekstrak folder `Siteasy/`.
   - Klik dua kali file `index.html` untuk membukanya melalui Chrome, Edge, Firefox, atau Safari.
2. **Menggunakan VS Code Live Server (disarankan saat mengedit):**
   - Buka folder `Siteasy/` di Visual Studio Code.
   - Pasang ekstensi **Live Server** (oleh Ritwick Dey).
   - Klik kanan pada `index.html`, lalu pilih **Open with Live Server**.

---

## 2. Cara Mengganti Nomor WhatsApp dan Email

Seluruh pengaturan kontak dipusatkan di satu tempat agar mudah diubah tanpa perlu mengedit banyak bagian HTML:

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
3. Ganti `'6281234567890'` dengan nomor WhatsApp tujuan. Gunakan kode negara `62` tanpa tanda `+` atau spasi.
4. Ganti `'hellositeasy@gmail.com'` dengan email resmi Siteasy.
5. Simpan file (`Ctrl + S` / `Cmd + S`). Seluruh tombol konsultasi WhatsApp, tombol pemilihan paket, dan tautan email di halaman akan otomatis diperbarui.

---

## 3. Cara Mengubah Konten dan Warna

### Mengubah Konten Teks
- Buka file `index.html`.
- Setiap bagian sudah ditandai dengan komentar yang jelas (`A. Bilah Pengumuman`, `B. Navigasi`, `C. Bagian Utama`, `D. Layanan`, `E. Paket`, `F. Cara Kerja`, `G. Kode Sumber dan Serah Terima`, `H. FAQ`, `I. Bagian Kontak`, dan `J. Bagian Bawah Halaman`).
- Ubah teks di dalam tag HTML sesuai kebutuhan tanpa menghapus atribut `data-wa-intent` atau `data-wa-package` pada tombol CTA.

### Mengubah Palet Warna dan Tipografi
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

## 4. Cara Mengunggah Project ke GitHub

1. Buat akun atau masuk ke [GitHub](https://github.com).
2. Klik tombol **+** di pojok kanan atas, lalu pilih **New repository**.
3. Isi nama repository (misalnya: `Siteasy-website`), pilih **Public**, lalu klik **Create repository**.
4. Buka terminal atau Command Prompt di dalam folder `Siteasy/`, lalu jalankan perintah berikut:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Siteasy landing page"
   git branch -M main
   git remote add origin https://github.com/USERNAME_KAMU/Siteasy-website.git
   git push -u origin main
   ```
   *(Ganti `USERNAME_KAMU` dengan username GitHub milikmu.)*

---

## 5. Cara Mempublikasikan Project ke Vercel

1. Buka [Vercel](https://vercel.com) dan masuk menggunakan akun GitHub kamu.
2. Klik tombol **Add New...**, lalu pilih **Project**.
3. Pilih repository `Siteasy-website` yang sudah diunggah ke GitHub, lalu klik **Import**.
4. Pada pengaturan konfigurasi:
   - **Framework Preset:** pilih `Other`
   - **Root Directory:** `./`
   - **Build Command:** biarkan kosong
   - **Output Directory:** biarkan kosong
5. Klik **Deploy** dan tunggu hingga website Siteasy mendapatkan domain publik `.vercel.app` yang siap dibagikan.

*(Alternatif: Project ini juga dapat dipublikasikan secara gratis melalui **Netlify** atau **GitHub Pages** tanpa konfigurasi tambahan.)*
