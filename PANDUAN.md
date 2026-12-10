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
