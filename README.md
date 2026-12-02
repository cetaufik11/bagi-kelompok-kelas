# Bagi Kelompok Kelas

Alat offline bagi guru untuk mengacak kelompok belajar dengan jumlah anggota seimbang. Misalnya, 31 siswa dibagi menjadi lima kelompok berisi enam siswa dan satu kelompok berisi tujuh siswa.

## Pakai di kelas

1. Unduh ZIP dari menu **Code** di GitHub, lalu ekstrak seluruh isinya.
2. Buka **index.html** di browser. Biarkan **app.js** berada di folder yang sama.
3. Tempel satu nama per baris, tentukan jumlah kelompok, lalu pilih **Acak kelompok**.
4. Pilih **Cetak atau simpan PDF** untuk membagikan hasilnya. Mengacak kembali menghasilkan pembagian baru.

Tidak memerlukan akun, instalasi, atau koneksi internet. Nama hanya berada di memori halaman dan hilang saat halaman dimuat ulang. Nama yang sama pada dua baris dihitung sebagai dua siswa. Beri inisial agar keduanya mudah dibedakan.

## Cara kerja

Daftar diacak dengan algoritme Fisher–Yates. Siswa kemudian ditempatkan bergiliran ke kelompok sehingga selisih ukuran maksimal satu orang.

## Lisensi

MIT. Lihat LICENSE.
