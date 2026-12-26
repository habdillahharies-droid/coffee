# Cara menjalankan Rumah Maroon

## 1. Di VS Code (lokal)
1. Buka folder project di VS Code.
2. Pasang ekstensi **Live Server**, klik kanan `index.html` > **Open with Live Server** (atau `npm run dev`, lalu buka http://localhost:5500).

## 2. Tampil di Vercel
- Kirim perubahan ke GitHub (Source Control > Commit > Sync), Vercel otomatis memperbarui situs.
- Atau jalankan `npx vercel` di dalam folder ini.

## 3. Cara pakai
- Situs terbuka tanpa login. Pelanggan langsung memesan.
- Ikon perisai di header = masuk admin (`admin.html`), memakai email dan kata sandi admin dari Firebase Authentication.
- Pesanan dari HP muncul di halaman admin secara realtime.
- `qr.html` menampilkan barcode kafe.

## 4. Pengaturan
- Firebase: isi `config.js` dan pasang `firestore.rules`. Lihat `PANDUAN.md`.
- WhatsApp otomatis (opsional): isi `FONNTE_TOKEN` dan `OWNER_WA` di Vercel. Lihat `README-WA.txt`.
