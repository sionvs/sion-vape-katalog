# Katalog Web SION POS — Tingkat 2

Katalog online untuk toko (contoh: **Sion Vape Squad**) yang tersambung
dua arah lewat cloud: produk yang dikelola di aplikasi SION POS tampil
di web, dan perubahan stok/harga di aplikasi mengalir ke katalog.

## Arsitektur

```
Aplikasi SION POS (Android)
  |  tulis produk/stok/foto (login pemilik toko, Supabase Auth)
  v
Supabase (PostgreSQL + Storage + REST API)   <-- satu-satunya sumber data
  |  baca produk aktif saja (anon key + RLS)
  v
Web katalog (index.html statis, mis. GitHub Pages)
  |  tombol "Pesan via WA"
  v
WhatsApp toko (pesanan masuk sebagai chat)
```

- **Arah aplikasi → web:** aplikasi menulis ke tabel `products`;
  web membaca lewat REST (`/rest/v1/...`) memakai *anon key*.
- **Keamanan:** Row Level Security di `schema.sql` — publik hanya
  bisa SELECT produk `aktif = true` dan data toko; menulis hanya
  boleh user login yang `auth.uid()`-nya cocok dengan `shops.owner_id`.
  Anon key aman dipajang di web; **service_role key tidak boleh**
  pernah masuk file web/aplikasi.
- **Foto produk:** bucket Storage `product-photos` (publik-baca),
  URL-nya disimpan di kolom `products.foto_url`.
- **Pemesanan:** katalog tidak memproses pembayaran; tombol produk
  membuka `wa.me` dengan teks pesan terisi (nama produk + varian).

## Isi folder

| File          | Fungsi                                                        |
|---------------|---------------------------------------------------------------|
| `index.html`  | Katalog web satu file (HTML+CSS+JS inline). Config kosong → mode demo. |
| `config.js`   | `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SHOP_SLUG`, `WA_NUMBER`. |
| `schema.sql`  | Skema Supabase lengkap: tabel, bucket, RLS — tempel di SQL Editor. |
| `README.md`   | Dokumen ini.                                                  |

Selama `config.js` kosong, `index.html` menampilkan **data demo**
(21 produk contoh dari katalog tokoa.id toko, kategori ditebak dari
nama, stok karangan) dengan spanduk "Mode demo". Format data demo
sama persis dengan skema tabel `products`.

## Langkah aktivasi (berurutan)

1. **Buat akun + proyek Supabase** di https://supabase.com
   (free tier). Catat *Project URL* dan *anon public key* dari
   Project Settings → API.
2. **Tempel `schema.sql`** di SQL Editor proyek → Run sampai sukses.
3. **Buat user login toko** di Authentication → Users (email +
   password pemilik toko), lalu buat baris toko di tabel `shops`
   dengan `owner_id` = UUID user itu — contoh perintah INSERT ada
   di komentar bawah `schema.sql`. Isi `slug` (mis. `sionvape`),
   `nama`, dan `wa_number` toko.
4. **Isi `config.js`**: `SUPABASE_URL`, `SUPABASE_ANON_KEY`,
   `SHOP_SLUG` (sama dengan kolom slug), `WA_NUMBER` (boleh kosong
   bila sudah diisi di tabel shops).
5. **Terbitkan web ke GitHub Pages**: unggah `index.html` +
   `config.js` ke repo publik, aktifkan Pages (branch main, root).
   Uji: produk aktif tampil, produk nonaktif tidak tampil.
6. **Atur akun login toko di aplikasi SION POS** *(tahap berikutnya,
   belum dibangun)*: aplikasi login ke Supabase Auth dengan user
   langkah 3, lalu menyinkronkan produk/stok/foto lokal ke tabel
   `products` + bucket `product-photos`.

## Catatan batas free tier (Supabase)

- Database ±500 MB, Storage ±1 GB, bandwidth ±5 GB/bulan — sangat
  cukup untuk satu katalog toko.
- Proyek free **jeda otomatis (pause) setelah ±7 hari tanpa
  aktivitas**; katalog akan gagal memuat sampai proyek diaktifkan
  lagi dari dashboard (dalam praktiknya, aktivitas katalog harian
  biasanya menjaga proyek tetap hidup, tetapi jangan kaget bila
  ini terjadi — `index.html` otomatis menampilkan data demo saat
  API tidak terjangkau).
- GitHub Pages gratis untuk repo publik; tidak ada biaya server lain.
- Bila toko berkembang (banyak cabang / trafik tinggi), naik ke
  paket berbayar Supabase tanpa mengubah skema maupun kode web.
