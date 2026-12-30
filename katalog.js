/* SEMUA YANG BISA LO GANTI ADA DI FILE INI.
   Lisensi atau refund yang ditandai usulan: true muncul dengan catatan "belum final" di halaman. */
const TOKO = {
  nama: "Lembar Beres",
  pita: "Pembayarannya lagi disiapin, jadi belum bisa beli dulu. Hitungannya udah bisa dicoba.",   // tulisan di pita atas, kosongin kalau nggak perlu
  kalimat: "Template spreadsheet buat urusan uang yang biasanya cuma diingat-ingat. Hitungannya bisa kamu coba di sini sebelum beli.",
  caraBeli: "Pilih template, coba hitungannya, terus bayar di Mayar pakai QRIS, transfer bank, atau dompet digital. Begitu pembayarannya terkonfirmasi, Mayar otomatis ngirim link unduhannya. Satu pembayaran buat satu template.",

  kontak: {
    whatsapp: "",                     // isi pakai 62 di depan, contoh: 6281200000000
    email: "rmagung@astacala.org"     // email buat pembeli
  },

  produk: [
    {
      id: "budget-gaji",              // jadi alamat produknya: #budget-gaji
      siap: true,                     // false = filenya belum ada, nggak ditawarin buat dibeli
      warna: "kuning",                // warna map: kuning, pink, biru, hijau
      nama: "Budget gaji bulanan",
      harga: 49000,                   // angka saja tanpa titik, samain sama harga di Mayar
      linkBayar: "",                  // TEMPEL LINK PEMBAYARAN MAYAR DI SINI (https://...). Kosong = belum bisa dibeli
      coba: "budget",
      ringkas: "Bagi gaji ke tiap pos, catat yang kepakai, lihat jatah mana yang mau habis.",
      sampul: [["Buat", "yang gajian sebulan sekali"], ["Isi", "6 sheet, muat 12 pos"], ["Format", ".xlsx"]],

      cerita: "Di contohnya, jatah hiburan sebulan Rp350.000. Tanggal 23 ada tiket konser Rp150.000, dan jatahnya langsung kebaca lewat Rp45.000. Ketahuannya hari itu juga, bukan pas saldo tinggal sedikit.",

      // Urutan pakainya. Isi terakhir = nama sheet yang kebuka kalau langkahnya dipencet
      langkah: [
        ["Sekali di awal", "Isi gaji, nama pos, dan jatahnya. Bulan yang gajinya beda atau ada THR punya kolom sendiri.", "Rencana"],
        ["Tiap keluar uang", "Tambah satu baris: tanggal, pos, keterangan, jumlah. Posnya tinggal dipilih dari daftar.", "Catatan"],
        ["Kapan pun mau ngecek", "Pilih bulannya. Tiap pos nunjukin sisa jatah dan statusnya.", "Bulan ini"],
        ["Akhir bulan", "Lihat bulan mana yang boros. Tabel dan grafiknya keisi sendiri.", "Setahun"]
      ],

      // Keterangan di bawah tiap sheet
      lembar: {
        "Cara pakai": "Petunjuk singkat, ikut di dalam filenya.",
        "Rencana": "Sel biru muda kamu yang isi. Persen, total, dan sisa gaji dihitung rumus.",
        "Catatan": "Ini 14 baris pertama dari 1.500. Kolom Cek ngasih tahu kalau ada tanggal, pos, atau jumlah yang salah isi.",
        "Bulan ini": "Statusnya berubah sendiri: Aman, Hampir habis, Pas, Lewat jatah, sampai Di luar rencana.",
        "Setahun": "Di file aslinya ada grafik rencana dan yang terpakai di bawah tabel ini. Bulan tanpa catatan dibiarkan kosong.",
        "Per pos": "Rincian tiap pos dari Januari sampai Desember. Geser ke samping buat lihat semuanya."
      },

      // Lembar keterangan: [judul, isi]. Isi berupa teks, atau daftar kalau pakai [ ]
      rincian: [
        ["Pas buat kamu kalau", ["Gajian sebulan sekali dan pengin tahu uangnya lari ke mana.", "Mau nyatet sendiri tiap ada pengeluaran.", "Lebih nyaman datanya ada di file sendiri daripada di aplikasi."]],
        ["Kurang pas kalau", ["Kamu pengin transaksi bank masuk otomatis. Di sini semua dicatat tangan.", "Jatah tiap pos berubah-ubah tiap bulan. Rencananya satu buat setahun.", "Kamu mau misahin beberapa sumber penghasilan di satu file."]],
        ["Muatnya", "12 pos, 1.500 catatan, satu tahun per file. Buat tahun berikutnya, simpan salinan filenya dan ganti tahunnya."],
        ["Yang kamu butuhin", "Aplikasi yang bisa buka dan ngedit file .xlsx, misalnya Microsoft Excel atau Google Sheets. Nggak ada makro di dalamnya. Kalau Excel nampilin Protected View, pencet Enable Editing dulu."]
      ],

      // Udah disetujui 30 Des 2026
      lisensi: {
        usulan: false,
        boleh: "Dipakai sendiri atau serumah, di semua perangkatmu, dan diubah sesukamu. Salinan buat tahun berikutnya juga boleh.",
        jangan: "Dijual lagi, dibagiin ke orang lain, atau dijadiin bahan template yang kamu jual."
      },
      refund: {
        usulan: false,
        teks: "Kalau filenya nggak bisa dibuka atau isinya beda dari halaman ini, kabari dalam 7 hari sejak beli. Filenya diperbaiki, atau uangmu dikembalikan."
      },

      tanya: [
        ["Rumusnya bisa rusak nggak kalau salah pencet?", "Sheet yang isinya rumus dikunci, jadi yang bisa diketik cuma sel biru muda. Kuncinya tanpa kata sandi, bisa kamu buka kalau mau ngubah. Di sheet Catatan yang nggak dikunci, jangan hapus kolom Cek."],
        ["Kenapa tabungan dihitung sebagai pengeluaran?", "Supaya sisa uang yang kelihatan cuma yang bebas dipakai. Uang yang udah dipindah ke tabungan nggak ikut kehitung sisa."],
        ["Kalau nama posnya aku ganti di tengah tahun?", "Catatan lama yang pakai nama sebelumnya harus diganti juga. Kolom Cek bakal nandain baris yang posnya nggak ketemu."],
        ["Contoh angkanya gimana?", "Filenya datang dengan 12 catatan contoh supaya kelihatan cara kerjanya. Hapus dulu sebelum mulai nyatet."]
      ]
    },

    /* Dua ini belum ada filenya. Kalau udah jadi: siap: true, isi harga, terus lengkapi bagiannya kayak budget-gaji. */
    {
      id: "pembukuan-acara", siap: false, warna: "pink",
      nama: "Pembukuan acara", harga: 0, linkBayar: "", coba: "acara",
      ringkas: "Centang siapa yang udah bayar iuran, saldo kasnya kehitung sendiri."
    },
    {
      id: "catatan-jualan", siap: false, warna: "biru",
      nama: "Catatan jualan harian", harga: 0, linkBayar: "", coba: "jualan",
      ringkas: "Isi jumlah yang laku, omzet dan untungnya langsung kelihatan."
    }
  ]
};
