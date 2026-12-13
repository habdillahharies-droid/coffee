# Mengaktifkan database Rumah Maroon
1. Buat proyek di supabase.com, jalankan seluruh `supabase.sql` di SQL Editor.
2. Authentication: matikan pendaftaran publik, buat user admin dan kasir, lalu isi tabel profil (contoh di akhir SQL).
3. Isi `SB_URL` dan `SB_KEY` (anon) di `config.js`.
4. Di Vercel tambahkan variabel di `.env.example`, lalu deploy.
Tanpa config.js terisi, situs berjalan dalam mode DEMO seperti sebelumnya.

## Uji
- Pesan di `/` , cek muncul di `/staf.html` tanpa refresh.
- Dapur: siapkan lalu siap. Kasir: terima pembayaran, selesaikan.
- Akun kasir tidak melihat tab admin.

## Belum dibuat
Login/daftar pelanggan, halaman pengaturan, pembuatan akun dari dashboard, kelola meja, upload foto menu, payment gateway, suara notifikasi, kustomisasi menu dan catatan pesanan.

## Login admin (mode demo)
- Situs dibuka seperti biasa tanpa login. Pelanggan langsung memesan di `index.html`.
- Di header ada ikon admin. Jika ditekan, diarahkan ke `login.html` dan diminta login admin (`admin` / `admin123`, diatur di `login.js`).
- Setelah login masuk ke `admin.html`: uang masuk, uang menunggu, data pesanan, tombol *Setujui selesai*, dan daftar pelanggan.
- Setelah pelanggan membayar, pesanan berstatus *Diproses* dan menunggu admin. Begitu admin menyetujui, halaman pelanggan otomatis menampilkan pesanan selesai.
- Data demo disimpan di `localStorage` browser yang sama (`demo-store.js`), jadi tidak tersambung antar perangkat.
- Jika `config.js` sudah diisi (Supabase aktif), ikon admin mengarah ke login lalu `staf.html` yang memakai login Supabase sungguhan.
- Login demo hanya pembatas tampilan, bukan keamanan. Untuk produksi pakai Supabase Auth.

## Barcode
- Barcode kafe (file `gambar/barcode-cafe.png`, dari `barcode-cafe.pdf`) tampil di `qr.html` (ada tombol *Barcode* di dashboard admin). Isinya mengarah ke `maroon-coffee.vercel.app`.
- Tombol *Unduh gambar* untuk PNG, *Cetak* untuk ditempel di meja. Pastikan project di Vercel memakai nama `maroon-coffee` agar alamatnya cocok.
