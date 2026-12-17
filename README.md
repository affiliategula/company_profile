# Website UMKM Modern & Profesional

Website landing page dan katalog produk UMKM yang dibangun menggunakan **HTML5**, **CSS3**, dan **JavaScript Vanilla (ES6+)** tanpa framework frontend tambahan.

## Struktur Folder

```text
umkm-website/
├── index.html          # Struktur halaman utama semantik
├── css/
│   └── style.css       # Styling modern, responsif, dan animasi
├── js/
│   ├── config.js       # Konfigurasi nama UMKM, kontak, dan nomor WhatsApp
│   ├── products.js     # Data produk, testimoni demonstrasi, dan galeri
│   └── script.js       # Logika interaktif (filter, search, modal, slider, lightbox, form)
├── assets/
│   ├── images/         # Foto produk, hero, dan proses produksi
│   ├── icons/          # Favicon
│   └── logo/           # Logo brand UMKM
└── README.md           # Dokumentasi proyek
```

## Cara Kustomisasi

1. **Identitas Brand & Kontak (`js/config.js`)**
   - Ubah `brandName` dari `[NAMA UMKM]` ke nama usaha Anda.
   - Ganti `whatsappNumber` (saat ini menggunakan nomor placeholder `6281234567890`) dengan nomor WhatsApp bisnis asli.
   - Sesuaikan `email`, `address`, `operationalHours`, dan tautan media sosial.

2. **Katalog Produk, Testimoni, dan Galeri (`js/products.js`)**
   - Tambahkan atau ubah objek pada array `PRODUCTS_DATA`.
   - Testimoni pada `TESTIMONIALS_DATA` merupakan data demonstrasi; ganti dengan ulasan pelanggan asli saat siap dipublikasikan.

3. **Menjalankan Secara Lokal**
   - Buka `index.html` langsung di browser atau jalankan server statis lokal (misalnya `npx serve umkm-website` atau `python -m http.server`).

