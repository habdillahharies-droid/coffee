# Cara menjalankan Rumah Maroon

## 1. Di VS Code (lokal)
1. Ekstrak zip, lalu buka foldernya di VS Code (File > Open Folder).
2. Pasang ekstensi **Live Server** (Ritwick Dey), klik kanan `index.html` > **Open with Live Server**.
   Alternatif lewat terminal VS Code: `npm run dev`, lalu buka http://localhost:5500
3. Jangan klik dua kali `index.html` langsung dari folder. Buka lewat alamat `http://`, supaya data pesanan demo bisa dibaca halaman admin.

## 2. Tampil di Vercel
Pilih salah satu:
- **Lewat GitHub:** upload folder ini ke repo GitHub, di vercel.com pilih *Add New > Project*, impor repo-nya, lalu *Deploy*. Tanpa pengaturan tambahan (Framework: Other).
- **Lewat terminal:** `npx vercel` di dalam folder ini, ikuti pertanyaannya, lalu `npx vercel --prod`.

Setelah deploy, buka alamat `.vercel.app` yang diberikan. Folder `api/wa.js` otomatis menjadi fungsi server.

## 3. Cara pakai
- Situs terbuka seperti biasa tanpa login. Pelanggan langsung memesan.
- Ikon perisai di header = login admin. Username `admin`, kata sandi `admin123` (ganti di `login.js`).
- Dashboard admin: uang masuk, uang menunggu, data pesanan, tombol **Setujui selesai**, dan daftar pelanggan.
- Halaman `qr.html` menampilkan barcode kafe milikmu (`gambar/barcode-cafe.png`) yang mengarah ke `maroon-coffee.vercel.app`. Beri nama project di Vercel `maroon-coffee` agar cocok.

## 4. Opsional
- **Supabase** (data tersimpan di database, bukan di browser): isi `config.js` dan jalankan `supabase.sql`. Lihat `PANDUAN.md`.
- **WhatsApp otomatis:** di Vercel > Settings > Environment Variables isi `FONNTE_TOKEN` dan `OWNER_WA`. Lihat `README-WA.txt`.

## Catatan
Tanpa Supabase, data pesanan tersimpan di `localStorage`, jadi pelanggan dan admin harus memakai browser yang sama. Untuk dipakai sungguhan oleh banyak perangkat, aktifkan Supabase. Login admin ini hanya pembatas tampilan, bukan keamanan.
