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

## Login (mode demo)
- Halaman pertama sekarang `login.html`. Akun contoh: `pelanggan` / `pelanggan123` dan `admin` / `admin123` (diatur di `login.js`).
- Pelanggan masuk ke `index.html` (alur pesan seperti biasa). Setelah bayar, pesanan berstatus *Diproses* dan menunggu admin.
- Admin masuk ke `admin.html`: uang masuk, uang menunggu, data pesanan, tombol *Setujui selesai*, dan daftar pelanggan. Setelah disetujui, halaman pelanggan otomatis menampilkan pesanan selesai.
- Data demo disimpan di `localStorage` browser yang sama (`demo-store.js`), jadi tidak tersambung antar perangkat.
- Jika `config.js` sudah diisi (Supabase aktif), tombol admin mengarah ke `staf.html` yang memakai login Supabase sungguhan.
- Login demo hanya pembatas tampilan, bukan keamanan. Untuk produksi pakai Supabase Auth.
