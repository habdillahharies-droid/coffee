# Pasang Rumah Maroon dengan Firebase (dari nol)

Butuh akun Google. Semua gratis. Kerjakan berurutan; tiap langkah singkat.

## 1. Buat project
1. Buka https://console.firebase.google.com lalu **Add project** (Tambahkan project), beri nama `rumah-maroon`.
2. Google Analytics: matikan saja, lalu **Create project**.

## 2. Aktifkan database (Firestore)
1. Menu kiri **Build > Firestore Database > Create database**.
2. Pilih lokasi `asia-southeast2 (Jakarta)`, mode **Production**, lalu **Enable**.
3. Buka tab **Rules**, hapus semua isinya, tempel seluruh isi file `firestore.rules`.
4. Klik **Publish**.

## 3. Login admin (manual, tanpa database)
Tidak perlu membuat akun apa pun. Username dan password ada di `config.js` (hanya berupa hash).
Untuk menggantinya, buka `buat-password.html` di browser, isi username dan password baru, lalu tempel hasilnya ke `config.js`.

## 4. Sambungkan ke situs
1. Klik ikon roda gigi di kiri atas > **Project settings** > bagian **Your apps** > ikon web `</>`.
2. Beri nama, **Register app** (tidak perlu Hosting).
3. Salin 4 nilai `apiKey`, `authDomain`, `projectId`, `appId` ke dalam `config.js`.

## 5. Deploy
Commit dan Sync di VS Code. Vercel memperbarui situs otomatis (tunggu status *Ready*).

## Cara pakai
- Pelanggan memesan di `/` tanpa login.
- Admin buka `/admin.html` di laptop dan login. Pesanan baru muncul realtime: bunyi bip, kotak notifikasi, angka di judul tab, notifikasi browser. Indikator `● Live` di header menandakan terhubung. Tombol 🔔 mengatur suara.
- Tab: Antrean, Ringkasan, Pesanan, Reservasi.
- Daftar menu dan harga diubah di `app.js` (bagian `ITEMS`) dan `api/wa.js` (bagian `MENU`).
- `qr.html` menampilkan barcode kafe. WhatsApp otomatis: lihat `README-WA.txt`.

## Jika bermasalah
- "Username atau password salah": cek username/password di `config.js` atau buat ulang dengan `buat-password.html`.
- "Firebase belum diatur": `config.js` belum terisi.
- Pesanan gagal terkirim: rules belum di-Publish.
