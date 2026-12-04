/* =====================================================================
   config.js  —  PUSAT PENGATURAN WEBSITE UNDANGAN YAA'S COFFEE
   =====================================================================
   Cukup edit file ini untuk mengubah isi undangan. Jangan ubah index.html.

   ATURAN PENTING UNTUK PEMULA:
   1. Teks harus berada di dalam tanda kutip, contoh:  "Halo"
   2. Setiap baris pengaturan diakhiri koma (,)
   3. Jangan hapus tanda kurung { } [ ] atau titik dua (:)
   4. Jika ingin mengosongkan sebuah isian, tulis tanda kutip kosong: ""
      Bagian yang kosong tidak akan merusak website; tampilannya otomatis
      menjadi "akan segera diumumkan" atau bagian tersebut disembunyikan.
   5. Setelah menyimpan (Ctrl+S), Live Server otomatis memuat ulang halaman.
   ===================================================================== */

const CONFIG = {

  /* ---------------------------------------------------------------
     1. NAMA ACARA & COFFEE SHOP
     --------------------------------------------------------------- */
  namaAcara: "Grand Opening",        // Nama acara (tampil di cover, animasi pembuka, hero)
  namaToko: "Yaa’s Coffee",          // Nama coffee shop
  jenisUsaha: "Coffee and Eatery",   // Keterangan usaha (tampil di bagian lokasi)

  /* ---------------------------------------------------------------
     2. TANGGAL, JAM & ZONA WAKTU
     Tanggal HARUS format TAHUN-BULAN-TANGGAL (pakai angka dan tanda minus).
        Contoh: "2026-12-20"   artinya 20 Desember 2026
     Jam HARUS format JAM:MENIT 24 jam.
        Contoh: "09:00" atau "14:30" atau "22:00"
     Kosongkan tanggal ("") jika belum ditentukan. Maka website akan menulis
     "Tanggal acara akan segera diumumkan" dan menyembunyikan countdown.
     --------------------------------------------------------------- */
  tanggal: "",            // <-- ISI DI SINI saat tanggal sudah pasti, contoh: "2026-12-20"
  jamMulai: "10:00",      // Jam acara dimulai (dipakai juga untuk countdown)
  jamSelesai: "22:00",    // Jam acara selesai (boleh dikosongkan "")
  zonaWaktu: "WIB",       // Pilihan: "WIB", "WITA", atau "WIT"

  /* ---------------------------------------------------------------
     2b. ALAMAT WEBSITE UNDANGAN (dipakai halaman admin untuk membuat link tamu)
     Isi dengan alamat website setelah dipublikasikan, contoh:
       "https://username.github.io/nama-repo/index.html"
     Boleh dikosongkan; alamat juga bisa diatur langsung di halaman admin.
     --------------------------------------------------------------- */
  urlUndangan: "",

  /* ---------------------------------------------------------------
     3. LOKASI (hanya teks. Tanpa peta, GPS, atau tombol navigasi)
     --------------------------------------------------------------- */
  alamat: "Jln. Tanjung Rambai",           // Alamat lengkap. Tambahkan kota/kecamatan jika perlu
  catatanLokasi: "Depan Yamaha Mataram Sakti", // Catatan letak / patokan lokasi

  /* ---------------------------------------------------------------
     4. TEKS-TEKS UTAMA
     --------------------------------------------------------------- */
  teks: {
    pembukaCover: "You're Invited",                        // Tulisan kecil di atas judul cover
    kepada: "Kepada Yth.",                                 // Tulisan di atas nama tamu
    tombolBuka: "Buka Undangan",                           // Tulisan tombol di cover
    heroPembuka: "A New Beginning",                        // Tulisan kecil di atas judul hero
    tagline: "Good Coffee. Great Moments. New Memories.",  // Kalimat di bawah judul hero
    judulSambutan: "Selamat Datang"                        // Judul bagian sambutan
  },

  // Kalimat sambutan. Satu kalimat/paragraf per baris. Tambah atau hapus baris sesuka Anda.
  sambutan: [
    "Dengan penuh rasa syukur, kami mengundang Anda untuk hadir dan berbagi kehangatan di hari pembukaan Yaa’s Coffee.",
    "Kehadiran Anda akan menjadi awal dari cerita, kopi, dan kenangan baru yang kami ingin rajut bersama."
  ],

  /* ---------------------------------------------------------------
     5. RUNDOWN ACARA
     Satu kegiatan = satu baris { jam: "...", acara: "..." },
     Urutan di website SAMA dengan urutan di sini.
       - Menambah  : salin satu baris, tempel, lalu ubah isinya
       - Menghapus : hapus satu baris utuh
       - Mengubah urutan : pindahkan baris ke atas/bawah (Alt + panah atas/bawah di VS Code)
     Jika daftar dikosongkan ( [] ), bagian rundown otomatis disembunyikan.
     --------------------------------------------------------------- */
  rundown: [
    { jam: "10.00 – 11.00", acara: "Potong tumpeng dan pita" },
    { jam: "12.00 – 13.00", acara: "Makan siang bersama" },
    { jam: "14.00 – 22.00", acara: "Live band + afterparty" }
  ],
  catatanRundown: "Pakai hashtag #grandopeningYAASCOFFEE saat meng-upload foto dan menangkan doorprizenya!", // Boleh dikosongkan ""

  /* ---------------------------------------------------------------
     6. INSTAGRAM (tulis tanpa tanda @). Kosongkan "" untuk menyembunyikan
     --------------------------------------------------------------- */
  instagram: "yaascoffee.id",

  /* ---------------------------------------------------------------
     7. UCAPAN PENUTUP
     --------------------------------------------------------------- */
  penutup: [
    "Terima kasih atas doa dan kehadiran Anda.",
    "Sampai berjumpa di Yaa’s Coffee."
  ],
  penutupTagline: "Good Coffee · Great Moments · New Memories",

  /* ---------------------------------------------------------------
     8. LOGO (jangan ubah bentuk/warna logo. Cukup ganti path jika nama file berubah)
     --------------------------------------------------------------- */
  logo: {
    latar: "assets/base.jpg",     // Latar lingkaran krem
    utuh: "assets/logo.jpeg",     // Logo utuh (cover, hero, penutup)
    layer: [                      // Layer logo untuk animasi pembuka (urutan = urutan muncul)
      "assets/layer0.png", "assets/layer1.png", "assets/layer2.png",
      "assets/layer3.png", "assets/layer4.png", "assets/layer5.png",
      "assets/layer6.png", "assets/layer7.png", "assets/layer8.png"
    ]
  },

  /* ---------------------------------------------------------------
     9. FOTO GALERI
     Taruh file foto di folder assets, lalu tulis path-nya di sini.
     Contoh: "assets/foto1.jpg"
     Jika daftar kosong ( [] ), bagian galeri otomatis disembunyikan.
     --------------------------------------------------------------- */
  foto: [
    // "assets/foto1.jpg",
    // "assets/foto2.jpg",
  ],
  judulGaleri: "Sudut Yaa’s Coffee",

  /* ---------------------------------------------------------------
     9b. RSVP (KONFIRMASI KEHADIRAN)
     Website ini TIDAK punya server/database, jadi RSVP tidak disimpan di website.
     Jika Anda mengisi nomor WhatsApp, tombol RSVP membuka WhatsApp tamu dengan pesan
     siap kirim ke nomor Anda (tamu sendiri yang menekan Kirim).
     Format nomor: kode negara tanpa + dan tanpa spasi, contoh: "628123456789"
     Kosongkan "" jika tidak ingin memakai RSVP via WhatsApp.
     --------------------------------------------------------------- */
  rsvp: {
    nomorWhatsApp: ""
  },

  /* ---------------------------------------------------------------
     9c. PESAN WHATSAPP UNTUK TAMU (dipakai halaman admin)
     Bisa juga diedit langsung di halaman admin. Kode yang otomatis diganti:
       {nama} {link} {acara} {toko} {tanggal} {jam} {alamat}
     \n artinya baris baru.
     --------------------------------------------------------------- */
  pesanWhatsApp:
    "Assalamu’alaikum Wr. Wb.\n\nYth. {nama},\n\nDengan penuh rasa syukur, kami mengundang Anda ke {acara} {toko}.\n\nBuka undangan personal Anda di sini:\n{link}\n\nTerima kasih atas doa dan kehadiran Anda.\n\n{toko}",

  /* ---------------------------------------------------------------
     10. MUSIK
     --------------------------------------------------------------- */
  musik: {
    file: "assets/alex-morgan-jazz-coffee-shop-music-563580.mp3",   // Path file musik. Kosongkan "" jika tanpa musik
    volume: 0.6,                // 0 = hening, 1 = paling keras. Disarankan 0.4 – 0.7
    ulang: true                 // true = diputar berulang, false = sekali saja
  },

  /* ---------------------------------------------------------------
     11. COUNTDOWN
     --------------------------------------------------------------- */
  countdown: {
    judul: "Hitung Mundur",
    pesanMulai: "Acara telah dimulai. Selamat datang di Yaa’s Coffee!",   // Tampil saat waktu acara tiba
    pesanSelesai: "Acara telah selesai. Terima kasih atas kehadiran Anda." // Tampil setelah jam selesai lewat
  },

  /* ---------------------------------------------------------------
     12. TAMPILKAN / SEMBUNYIKAN SETIAP BAGIAN
     true = tampil, false = disembunyikan
     (Countdown otomatis tersembunyi jika tanggal belum diisi)
     --------------------------------------------------------------- */
  tampilkan: {
    hero: true,
    sambutan: true,
    countdown: true,
    detail: true,
    rundown: true,
    galeri: true,
    lokasi: true,
    rsvp: true,
    penutup: true
  }
};
