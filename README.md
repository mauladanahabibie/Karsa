# KARSA (Kelola Arus dan Administrasi Kas)

KARSA adalah aplikasi web mobile untuk mencatat arus kas masuk dan keluar, memantau saldo rekening bank maupun kas tunai, serta menyusun Laporan Pertanggungjawaban (LPJ) keuangan organisasi. Dibangun dengan HTML5, CSS3, dan Vanilla JavaScript tanpa framework tambahan, dengan penyimpanan lokal menggunakan `localStorage`.

## Alur Penggunaan Aplikasi

```text
Splash Screen
     │
     ▼
Ringkasan Kas (Beranda)
     ├──► Catat Transaksi Kas ──► Validasi Nota (<= 5 MB) ──► Bukti Transaksi ──► Bagikan (WA / Share)
     ├──► Buku Kas (Mutasi Harian, Cari & Filter) ──► Detail Bukti Transaksi
     ├──► Analitik & LPJ Kas ──► Pilih / Buka Bulan Baru ──► Unduh LPJ (PDF / CSV) & Kirim WA
     └──► Profil & Pengaturan ──► Edit Bank & QRIS | Kelola Pos Anggaran | Kelola Periode
```

1. **Masuk Aplikasi**: Saat dibuka, aplikasi menampilkan layar pembuka (`Splash Screen`) lalu otomatis masuk ke halaman **Ringkasan Kas** (atau langsung masuk saat layar diketuk).
2. **Memantau Saldo**: Di **Ringkasan Kas**, pengguna dapat memperluas kartu saldo untuk melihat rincian **Rekening Bank Utama** dan **Kas Tunai Sekretariat**, serta menyembunyikan atau menampilkan nominal saldo menggunakan tombol ikon mata.
3. **Mencatat Transaksi**: Dari tombol aksi cepat (`Kas Masuk` / `Kas Keluar`) atau tombol `+` di Buku Kas, pengguna memilih jenis transaksi, mengisi nominal (ketik manual atau pakai chip cepat), memilih **Pos Anggaran** dan **Rekening Kas** lewat dropdown, lalu melampirkan foto nota (`<= 5 MB`).
4. **Bukti & Mutasi**: Setelah disimpan, saldo dan daftar mutasi langsung diperbarui dan pengguna diarahkan ke **Bukti Transaksi** yang dapat dibagikan langsung ke WhatsApp. Seluruh riwayat transaksi dapat dicari dan difilter pada tab **Buku Kas**.
5. **Laporan & LPJ**: Pada tab **Laporan**, pengguna dapat melihat ringkasan surplus, grafik pemasukan mingguan interaktif, alokasi pengeluaran per pos, mengganti atau membuka bulan baru, mengunduh **LPJ (PDF siap cetak & Excel `.CSV`)**, serta mengirim ringkasan ke WhatsApp.
6. **Pengaturan Kas**: Pada tab **Profil**, pengguna dapat mengubah data **Rekening Bank & QRIS**, menambah atau menghapus **Pos Anggaran**, mengelola **Periode Kepengurusan** (termasuk opsi meneruskan saldo akhir ke periode baru), dan mengatur notifikasi harian.

## Fitur Utama

- **Ringkasan Kas & Privasi Saldo**: Kartu saldo bertumpuk yang dapat diperluas (*expand/collapse*) serta tombol **Hide / Unhide Saldo** yang sinkron antara Beranda dan Profil.
- **Input Nominal Pintar**: Format pemisah ribuan otomatis (`id-ID`) yang menjaga posisi kursor saat mengedit angka di tengah, mendukung `Backspace`/`Delete` melewati titik pemisah, dan dilengkapi 4 chip tambah cepat (`+50 rb`, `+100 rb`, `+500 rb`, `+1 jt`).
- **Validasi Lampiran Nota**: Mendukung unggah file asli (`image/*`, `.pdf`) dengan pemeriksaan ukuran maksimal **5 MB** dan pesan peringatan otomatis jika tidak valid.
- **Buku Kas Real-Time**: Pengelompokan transaksi harian dengan perhitungan Net Cashflow, pencarian instan, filter (`Semua`, `Masuk`, `Keluar`, `Tanpa Nota`), dan tampilan kosong (*Empty State*) dengan tombol reset.
- **Analitik & Ekspor LPJ**: Dropdown periode bulanan + tombol **+ Buka Bulan Berikutnya** (meneruskan saldo akhir otomatis), cetak/simpan **LPJ PDF** format A4 bertanda tangan, unduh rekap **`.CSV`** (UTF-8 BOM), dan kirim ringkasan ke WhatsApp.
- **Kustomisasi Rekening, Pos & Periode**: Edit nama bank, nomor rekening, atas nama, dan status QRIS; tambah/hapus Pos Anggaran; serta kelola Periode Kepengurusan dengan penyimpanan otomatis di `localStorage`.

## Struktur File

```text
Karsa/
├── index.html          # Struktur 7 layar utama, navigasi bawah, dan panel modal
├── styles.css          # Styling responsif (390x844 px mobile & desktop) dan transisi
├── app.js              # Logika state, validasi form, ekspor LPJ PDF/CSV, dan localStorage
├── assets/
│   ├── karsa-logo.svg  # Logo KARSA
│   └── avatar.png      # Foto profil pengguna
└── README.md           # Dokumentasi aplikasi
```

## Cara Menjalankan

Aplikasi berjalan langsung di browser tanpa proses build atau instalasi dependensi:

1. **Buka langsung**: buka file `index.html` menggunakan browser modern (Chrome, Edge, Firefox, atau Safari).
2. **Atau jalankan server lokal**:
   ```bash
   python -m http.server 8080
   ```
   Lalu akses `http://localhost:8080` di browser.
