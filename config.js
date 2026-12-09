// ============================================================
// Konfigurasi Katalog Web SION POS (Tingkat 2 — Supabase)
// ============================================================
// Isi file ini SETELAH proyek Supabase dibuat (lihat README.md).
// Selama nilai di bawah masih kosong, index.html otomatis memakai
// DATA DEMO tertanam supaya katalog tetap bisa dipratinjau.
//
// CATATAN KEAMANAN:
// - SUPABASE_ANON_KEY adalah kunci publik (anon key). Aman tampil
//   di web karena akses data dibatasi Row Level Security (RLS)
//   di schema.sql: publik hanya bisa MEMBACA produk aktif.
// - JANGAN PERNAH menaruh service_role key di file ini / di web.

window.KATALOG_CONFIG = {
  // URL proyek Supabase. Contoh: "https://abcd1234.supabase.co"
  // Diambil dari: Supabase Dashboard > Project Settings > API > Project URL
  SUPABASE_URL: "https://jfqdmdppcboejutrxrah.supabase.co",

  // Anon public key. Diambil dari tempat yang sama (Project API keys > anon public)
  SUPABASE_ANON_KEY: "sb_publishable_27Mb_QEI35eitgX9Jbj2dA_6QaOkM_S",

  // Slug toko persis seperti kolom slug di tabel shops. Contoh: "sionvape"
  SHOP_SLUG: "sionvape",

  // Nomor WhatsApp toko untuk tombol pesan, format internasional TANPA "+"
  // dan tanpa spasi. Contoh: "6281234567890"
  // Bila kosong, katalog memakai wa_number dari tabel shops (data demo: nomor contoh).
  WA_NUMBER: "6285183082955"
};
