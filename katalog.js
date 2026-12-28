/* SEMUA YANG BISA LO GANTI ADA DI FILE INI.
   Nama toko, produk, harga, kontak, sama link pembayaran. File lain nggak usah disentuh. */
const TOKO = {
  nama: "Lembar Beres",
  modeContoh: true,                   // ubah jadi false kalau semua isinya udah final
  judul: "Coba templatenya dulu, baru beli",
  kalimat: "Template spreadsheet buat ngatur uang sehari-hari. Ganti angkanya di sini, lihat hitungannya jalan, terus putusin.",

  kontak: {
    whatsapp: "",                     // isi pakai 62 di depan, contoh: 6281200000000
    email: ""                         // email khusus toko
  },

  // Urutan di sini = urutan di toko. Produk paling atas tampil di halaman depan.
  produk: [
    {
      id: "budget-gaji",              // jadi alamat produknya: #budget-gaji (huruf kecil, pakai strip)
      nama: "Budget gaji bulanan",    // CONTOH
      harga: 49000,                   // CONTOH, angka saja tanpa titik
      linkBayar: "",                  // TEMPEL LINK PEMBAYARAN MAYAR DI SINI (https://...). Kosong = belum bisa dibeli
      coba: "budget",                 // demo yang dipasang: "budget", "acara", "jualan", atau "" kalau nggak ada
      ringkas: "Bagi gaji ke tiap pos dan lihat sisanya sebelum uangnya kepakai.",
      isi: [
        "Rencana pengeluaran per pos",
        "Catatan pengeluaran harian",
        "Perbandingan rencana dan kenyataan",
        "Ringkasan 12 bulan"
      ],
      cocok: "Karyawan yang gajian sebulan sekali dan pengin tahu uangnya lari ke mana."
    },
    {
      id: "pembukuan-acara",
      nama: "Pembukuan acara",        // CONTOH
      harga: 59000,                   // CONTOH
      linkBayar: "",
      coba: "acara",
      ringkas: "Catat iuran peserta dan pengeluaran, saldo kasnya kehitung sendiri.",
      isi: [
        "Daftar peserta dan status bayar",
        "Catatan uang masuk dan keluar",
        "Daftar yang belum lunas",
        "Laporan akhir buat dibagiin ke panitia"
      ],
      cocok: "Bendahara acara, komunitas, kelas, atau arisan."
    },
    {
      id: "catatan-jualan",
      nama: "Catatan jualan harian",  // CONTOH
      harga: 49000,                   // CONTOH
      linkBayar: "",
      coba: "jualan",
      ringkas: "Isi jumlah yang laku, omzet dan untungnya langsung kelihatan.",
      isi: [
        "Daftar barang, harga jual, dan modal",
        "Catatan barang laku per hari",
        "Omzet dan untung per hari",
        "Rekap bulanan"
      ],
      cocok: "Usaha kecil yang selama ini nyatet jualan di buku."
    }
  ],

  // Tanya jawab, tambah atau hapus sesukanya
  tanya: [
    ["Dibukanya pakai apa?", "Filenya format .xlsx. Bisa dibuka di Microsoft Excel atau diunggah ke Google Sheets."],
    ["Habis bayar, filenya datang dari mana?", "Pembayaran dan pengiriman file lewat Mayar. Begitu pembayarannya terkonfirmasi, Mayar otomatis ngasih link unduhannya."],
    ["Angka yang aku ketik di halaman coba disimpan di mana?", "Cuma di browser kamu sendiri, nggak dikirim ke siapa pun. Tombol “Reset angka” menghapusnya."],
    ["Kalau filenya bermasalah?", "Hubungi kontak di bagian bawah halaman dan sertakan bukti bayarnya."]
  ]
};
