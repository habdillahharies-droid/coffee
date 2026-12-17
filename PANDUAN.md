# Mengaktifkan database Rumah Maroon (hanya admin)
1. Buat proyek di supabase.com, jalankan seluruh `supabase.sql` di SQL Editor.
2. Authentication > Users: buat satu pengguna admin (centang Auto Confirm), lalu jalankan di SQL Editor:
   `insert into profil(id,nama,peran) select id,'Admin','admin' from auth.users where email='EMAIL_ADMIN';`
3. Isi `SB_URL` dan `SB_KEY` (kunci publishable) di `config.js`.
4. Deploy ke Vercel (project bernama `maroon-coffee` agar cocok dengan barcode).
Tanpa `config.js` terisi, situs berjalan dalam mode DEMO (pesanan selesai otomatis) dan halaman admin tidak aktif.

## Membuat akun admin manual (aman)
Tidak ada pendaftaran publik; akun admin hanya dibuat oleh kamu di Supabase:
1. Supabase > Authentication > Users > **Add user** > isi email + password kuat, centang **Auto Confirm User**.
   (Di halaman login boleh mengetik username saja, mis. `haries`; otomatis menjadi `haries@rumahmaroon.id`, jadi buat user dengan email itu.)
2. SQL Editor: `insert into profil(id,nama,peran) select id,'Admin','admin' from auth.users where email='EMAIL_ADMIN';`
3. Buka `/admin.html` di laptop dan masuk. Biarkan tab terbuka: pesanan pelanggan dari HP mana pun muncul otomatis.
Catatan: pastikan `supabase.sql` sudah dijalankan (baris `alter publication supabase_realtime add table pesanan;` yang mengaktifkan realtime).

## Admin
- Saat pesanan baru masuk: bunyi bip, kotak notifikasi, angka di judul tab `(n)`, dan notifikasi browser (izinkan saat diminta). Tombol 🔔 mengatur suara.
- Indikator `● Live` di header = terhubung realtime. Jika terputus, otomatis menyambung ulang dan data tetap disegarkan tiap 15 detik.
- Pelanggan memesan di `/` tanpa login. Ikon perisai di header membuka `admin.html`.
- Login admin memakai email dan kata sandi dari Supabase. Hanya akun berperan `admin` yang bisa masuk.
- Tab **Antrean**: terima pembayaran, mulai siapkan, siap disajikan, selesaikan pesanan. Pesanan baru muncul realtime tanpa refresh.
- Tab **Ringkasan**, **Pesanan**, **Reservasi**, **Menu** (tambah, ubah harga, aktif/nonaktif).

## Barcode
- Barcode kafe (`gambar/barcode-cafe.png`) tampil di `qr.html` (tombol *Barcode* di halaman admin). Isinya mengarah ke `maroon-coffee.vercel.app`.

## Belum dibuat
Login/daftar pelanggan, kelola meja, upload foto menu, payment gateway.
