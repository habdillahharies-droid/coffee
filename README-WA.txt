NOTIFIKASI WHATSAPP OTOMATIS (Rumah Maroon)
===========================================
Setelah pelanggan reservasi dan setelah pembayaran lunas, website mengirim pesan WhatsApp
otomatis ke (1) nomor WA kafe dan (2) nomor HP yang diisi pelanggan.
Tidak perlu login WhatsApp Web setiap kali. Pengiriman dilakukan server lewat layanan Fonnte.

Cara mengaktifkan
1. Daftar di fonnte.com, buat "device", lalu scan QR SEKALI dengan WhatsApp nomor PENGIRIM (nomor kafe, sebaiknya bukan nomor penerima).
   Device harus tetap berstatus "connected".
2. Salin token device dari dashboard Fonnte.
3. Di Vercel: Project > Settings > Environment Variables, tambahkan:
     FONNTE_TOKEN = token device
     OWNER_WA     = nomor penerima pesanan (pemilik, kasir, dapur), format 628xxxxxxxxxx.
                    Banyak nomor dipisah koma, mis. 6281234567890,6285234567890 (maks. 10)
4. Deploy ulang. Folder api/ (berisi wa.js) harus ikut ter-upload.

Catatan
- Fitur ini hanya jalan setelah di-deploy ke Vercel dengan dua variabel di atas.
  Membuka index.html langsung dari komputer tidak bisa mengirim WhatsApp.
- Token jangan ditaruh di app.js; simpan hanya di Environment Variables Vercel.
- Cek paket dan batas kirim di Fonnte. Alternatif resmi: WhatsApp Cloud API milik Meta.
- Server memakai daftar harga menu di api/wa.js. Jika kamu mengubah menu/harga di app.js,
  ubah juga daftar MENU di api/wa.js.
