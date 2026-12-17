# Permana Laundry — Modern Laundry Landing Page & Price Calculator

Template landing page modern dan responsif untuk **Permana Laundry** (sistem *drop-off* datang langsung ke outlet), dilengkapi dengan **kalkulator estimasi biaya multi-layanan** yang disinkronkan 100% dengan tabel database kasir (`layanan.sql`) serta **integrasi pemesanan otomatis ke WhatsApp**.

Proyek ini tetap murni statis (tanpa proses *build* rumit) sehingga bisa langsung dibuka di browser maupun di-*deploy* gratis, dengan seluruh data tarif layanan yang selaras dengan database kasir `usi8f6j1_dbkasirlaundry1`.

---

## Fitur Utama

- **Sinkronisasi Penuh dengan `layanan.sql` (17 Layanan Aktif):** Seluruh kode layanan (`kode`), nama (`nama`), tarif (`harga_per_kg`), tipe hitungan (`kilo` / `satuan`), dan estimasi durasi (`durasi_jam` & `label_durasi`) pada katalog dan kalkulator telah disesuaikan persis dengan data SQL kasir.
- **Kalkulator Estimasi Multi-Layanan Interaktif:**
  - Menggabungkan layanan kiloan (`kg`), paket bulanan, setrika uap, satuan (`pcs`), dan bedcover dalam satu nota estimasi.
  - Dilengkapi *live subtotal preview* sebelum item ditambahkan, *quick weight/qty preset chips*, penghitung estimasi waktu selesai terlama, paket simulasi cepat 1-klik, dan tombol salin rincian.
- **Konfirmasi Pesanan Otomatis via WhatsApp:** Rincian layanan, estimasi selesai, pilihan aroma parfum, catatan khusus, dan total biaya otomatis diformat menjadi pesan WhatsApp yang rapi dan siap kirim.
- **Katalog Layanan dengan Filter Kategori & Pencarian Real-Time:** Filter berdasarkan kategori (*Semua Layanan*, *Laundry Kiloan & Paket*, *Setrika Uap*, *Cuci Satuan & Apparel*, *Bedcover & Linen*) maupun pencarian nama, kode layanan (`#reguler`, `#kilat`, dll.), dan durasi.
- **Animasi & Efek Visual Modern:**
  - Simulasi tabung mesin cuci interaktif otomatis (*Cuci Higienis*, *Kering 100%*, *Setrika Uap*) dengan gelombang air, putaran drum, dan efek uap.
  - Efek gelembung sabun iridesens (*soap bubbles*), kartu interaktif *3D tilt + mouse spotlight*, *staggered hero entrance*, garis progres alur kerja, dan *accordion FAQ* yang mulus.
- **Dark Mode & Light Mode:** Mendukung deteksi otomatis tema perangkat pengguna dan menyimpan preferensi tema di `localStorage`.

---

## Daftar Layanan Tersinkron (`layanan.sql`)

| ID | Kode | Nama Layanan | Tarif | Tipe | Durasi |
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

---

## Struktur Proyek

```text
landing-page-laundry/
├── index.html              # Struktur utama halaman web
├── layanan.sql             # Referensi dump SQL tabel layanan kasir
├── README.md               # Dokumentasi proyek
└── assets/
    ├── css/
    │   └── style.css       # Animasi kustom, 3D spotlight card, bubbles, & accordion
    └── js/
        └── app.js          # Konfigurasi data outlet (sinkron SQL) & logika Alpine.js
```

---

## Cara Menjalankan di Komputer Lokal

1. **Buka folder proyek:**
   ```bash
   cd landing-page-laundry
   ```
2. **Jalankan di browser:**
   - Klik dua kali file `index.html` untuk membukanya langsung di browser, **atau**
   - Gunakan ekstensi **Live Server** di VS Code, **atau**
   - Jalankan server lokal ringan menggunakan Python:
     ```bash
     python -m http.server 8000
     ```
     Lalu buka `http://localhost:8000` di browser.

---

## Teknologi yang Digunakan

- **HTML5 Semantic**
- **Tailwind CSS (via CDN)** — Styling responsif & dukungan *Dark Mode*
- **CSS3 Custom Animations** — Efek gelembung sabun iridesens, *marquee*, *3D tilt spotlight card*, *hero stagger entrance*, dan *scroll reveal*
- **Alpine.js v3 (via CDN)** — Manajemen *state* kalkulator, filter layanan, simulasi mesin cuci, dan integrasi WhatsApp

---

## Lisensi

Proyek ini dirilis menggunakan **MIT License** — bebas digunakan, dimodifikasi, maupun dikembangkan kembali untuk kebutuhan personal maupun komersial.
