# Permana Laundry — Modern Laundry Landing Page & Price Calculator

Landing page modern dan responsif untuk **Permana Laundry** (sistem *drop-off* datang langsung ke outlet), dilengkapi **kalkulator estimasi biaya multi-layanan** serta **integrasi konfirmasi pesanan otomatis ke WhatsApp**.

Proyek ini **100% statis (tanpa backend dan tanpa database)**. Seluruh data layanan disimpan langsung di dalam `assets/js/app.js`, dan aset pendukung (Tailwind CSS hasil *compile*, Alpine.js, font, serta gambar) telah disimpan lokal agar website **lebih ringan, optimal, dan tetap bisa dibuka tanpa koneksi internet** (kecuali peta interaktif Google Maps dan tautan menuju WhatsApp).

---

## Fitur Utama

- **17 Layanan Statis (Tanpa Database):** Seluruh data layanan (kode, nama, tarif, tipe hitungan `kilo` / `satuan`, dan estimasi durasi) disimpan langsung pada `PERMANA_CONFIG.services` di `assets/js/app.js`. Untuk mengubah tarif, nama, atau menambah layanan, cukup edit file tersebut tanpa perlu koneksi database atau file `.sql`.
- **Kalkulator Estimasi Multi-Layanan Interaktif:**
  - Menggabungkan layanan kiloan (`kg`), paket bulanan, setrika uap, satuan (`pcs`), dan bedcover dalam satu nota estimasi.
  - Dilengkapi *live subtotal preview* sebelum item ditambahkan, *quick weight/qty preset chips*, penghitung estimasi waktu selesai terlama, paket simulasi cepat 1-klik, dan tombol salin rincian.
- **Validasi Minimal Order Rp 20.000 (Khusus Layanan Kiloan & Baju):**
  - Pesanan yang menyertakan layanan bertipe `kilo` (Cuci Reguler, 2 Day, Express, Kilat, Bulanan, serta Setrika Uap kiloan) wajib mencapai minimal **Rp 20.000** sebelum dapat dikirim ke WhatsApp atau disalin rinciannya.
  - Menampilkan peringatan kekurangan nominal secara *real-time* beserta arahan untuk menambah berat/layanan atau beralih ke Cuci Satuan.
  - Pesanan yang **hanya** berisi layanan `satuan` (Cuci Satuan, Seprai Single, Handuk Express, Blazer Jas, Selimut, dan Bedcover) tetap diperbolehkan di bawah Rp 20.000.
- **Konfirmasi Pesanan Otomatis via WhatsApp:** Rincian layanan, estimasi selesai, catatan khusus, dan total biaya otomatis diformat menjadi pesan WhatsApp yang rapi dan siap kirim.
- **Katalog Layanan dengan Filter Kategori & Pencarian Real-Time:** Filter berdasarkan kategori (*Semua Layanan*, *Laundry Kiloan & Paket*, *Setrika Uap*, *Cuci Satuan & Apparel*, *Bedcover & Linen*) maupun pencarian nama, kode layanan (`#reguler`, `#kilat`, dll.), dan durasi.
- **Animasi & Efek Visual Modern:**
  - Simulasi tabung mesin cuci interaktif otomatis (*Cuci Higienis*, *Kering 100%*, *Setrika Uap*) dengan gelombang air, putaran drum, dan efek uap.
  - Efek gelembung sabun iridesens (*soap bubbles*), kartu interaktif *3D tilt + mouse spotlight*, *staggered hero entrance*, garis progres alur kerja, dan *accordion FAQ* yang mulus.
- **Dark Mode & Light Mode:** Mendukung deteksi otomatis tema perangkat pengguna dan menyimpan preferensi tema di `localStorage`.
- **Aset Statis Lokal (*Offline-Ready*):** Tailwind CSS v3 dikompilasi statis dan di-*minify* (`output.css`), disertai Alpine.js, font lokal (`Inter` & `Plus Jakarta Sans`), dan gambar lokal tanpa ketergantungan CDN.

---

## Daftar Layanan & Tarif

Seluruh data layanan berikut dikelola secara statis di dalam `assets/js/app.js`:

| No | Kode | Nama Layanan | Tarif | Tipe | Durasi |
| :-: | :--- | :--- | ---: | :---: | :--- |
| 1 | `reguler` | Cuci Reguler | Rp 7.000/kg | `kilo` | 3 Hari (72 Jam) |
| 2 | `express` | Cuci Express | Rp 10.000/kg | `kilo` | 1 Hari (24 Jam) |
| 3 | `kilat` | Cuci Kilat | Rp 14.000/kg | `kilo` | 6 Jam |
| 4 | `2day` | Cuci 2 Day | Rp 8.000/kg | `kilo` | 2 Hari (48 Jam) |
| 5 | `satuan` | Cuci Satuan | Rp 10.000/pcs | `satuan` | 3 Hari (72 Jam) |
| 6 | `setrika` | Setrika Reguler | Rp 6.000/kg | `kilo` | 3 Hari (72 Jam) |
| 7 | `setrika-e` | Setrika Express | Rp 8.000/kg | `kilo` | 1 Hari (24 Jam) |
| 8 | `setrika-k` | Setrika Kilat | Rp 10.000/kg | `kilo` | 6 Jam |
| 9 | `bulanan` | Bulanan | Rp 250.000/kg | `kilo` | 3 Hari (72 Jam) |
| 10 | `bedcover` | Bedcover 1 Set | Rp 50.000/pcs | `satuan` | 1 Minggu (168 Jam) |
| 11 | `seprai` | Seprai Single | Rp 10.000/pcs | `satuan` | 3 Hari (72 Jam) |
| 12 | `jas` | Blazer Jas | Rp 25.000/pcs | `satuan` | 3 Hari (72 Jam) |
| 13 | `selimut` | Selimut Express | Rp 20.000/pcs | `satuan` | 1 Hari (24 Jam) |
| 14 | `handuk` | Handuk Express | Rp 10.000/pcs | `satuan` | 1 Hari (24 Jam) |
| 15 | `bedcover1` | King Bed | Rp 40.000/pcs | `satuan` | 1 Minggu (168 Jam) |
| 16 | `bedcover2` | Bedcover 2 | Rp 30.000/pcs | `satuan` | 1 Minggu (168 Jam) |
| 17 | `bedcover3` | Queen Bed | Rp 35.000/pcs | `satuan` | 1 Minggu (168 Jam) |

> **Catatan Minimal Order:** Layanan bertipe `kilo` dikenakan minimal order **Rp 20.000**. Layanan bertipe `satuan` tidak terkena batas minimal tersebut jika dipesan tanpa layanan kiloan.

---

## Struktur Proyek

```text
landing-page-laundry/
├── index.html                  # Struktur utama halaman web
├── .gitignore                  # Mengecualikan node_modules & file build lokal
├── README.md                   # Dokumentasi proyek
└── assets/
    ├── css/
    │   ├── fonts.css           # Deklarasi @font-face font lokal
    │   ├── output.css          # Hasil compile & minify Tailwind CSS v3
    │   └── style.css           # Animasi kustom, 3D spotlight card, bubbles, & accordion
    ├── fonts/                  # File .woff2 (Inter & Plus Jakarta Sans)
    ├── img/
    │   ├── hero-laundry.jpg    # Foto latar bagian Hero
    │   └── about-laundry.jpg   # Foto bagian Tentang Kami
    ├── js/
    │   └── app.js              # Data layanan statis, validasi minimal order & state Alpine.js
    └── vendor/
        └── alpine.min.js       # Library Alpine.js v3.14.8 lokal
```

*(File pengembangan lokal seperti `src/input.css`, `tailwind.config.js`, `package.json`, `package-lock.json`, dan `node_modules/` tidak di-commit ke GitHub maupun di-upload ke hosting.)*

---

## Cara Menjalankan di Komputer Lokal

1. **Buka folder proyek:**
   ```bash
   cd landing-page-laundry
   ```
2. **Jalankan melalui server lokal (disarankan agar font & aset termuat sempurna):**
   - Gunakan ekstensi **Live Preview** / **Live Server** di VS Code, **atau**
   - Jalankan server lokal ringan dengan Python:
     ```bash
     python -m http.server 8000
     ```
     Lalu buka `http://localhost:8000` di browser.

### Build Ulang Tailwind CSS (Khusus Pengembangan Lokal)

Jika suatu saat menambah atau mengubah class Tailwind baru di `index.html` atau `assets/js/app.js`, jalankan ulang perintah berikut (membutuhkan Node.js, `tailwindcss@3`, `tailwind.config.js`, dan `src/input.css` di komputer lokal):

```bash
npx tailwindcss -i ./src/input.css -o ./assets/css/output.css --minify
```

---

## Upload ke Hosting / Deployment

Untuk deployment statis (cPanel, GitHub Pages, Netlify, dll.), cukup upload **`index.html`** dan seluruh folder **`assets/`**. Tidak diperlukan database, Node.js, maupun proses *build* di sisi server.

---

## Teknologi yang Digunakan

- **HTML5 Semantic**
- **Tailwind CSS v3 (Compiled & Minified Lokal)** — Styling responsif & dukungan *Dark Mode*
- **CSS3 Custom Animations** — Efek gelembung sabun iridesens, *marquee*, *3D tilt spotlight card*, *hero stagger entrance*, dan *scroll reveal*
- **Alpine.js v3.14.8 (Lokal)** — Manajemen *state* kalkulator, validasi minimal order, filter layanan, simulasi mesin cuci, dan integrasi WhatsApp
- **Self-Hosted Fonts (`Inter` & `Plus Jakarta Sans`)** — Format `.woff2` lokal untuk waktu muat optimal

---

## Lisensi

Proyek ini dirilis menggunakan **MIT License** — bebas digunakan, dimodifikasi, maupun dikembangkan kembali untuk kebutuhan personal maupun komersial.
