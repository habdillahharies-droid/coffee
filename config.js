// Isi dengan konfigurasi web app Firebase milikmu (lihat PANDUAN.md langkah 4).
// Nilai ini memang boleh publik; keamanan diatur oleh aturan Firestore (firestore.rules).
const FB_CONFIG={apiKey:'',authDomain:'',projectId:'',appId:''};
let DB=null;
if(FB_CONFIG.apiKey&&window.firebase){firebase.initializeApp(FB_CONFIG);DB=firebase.firestore()}

// LOGIN ADMIN MANUAL (tanpa database). Yang disimpan hanya hash, bukan password.
// Untuk mengganti username/password: buka file buat-password.html di browser, ikuti petunjuknya, tempel hasilnya di sini.
const ADMIN_USER='admin',ADMIN_HASH='314e57cfd6246a84049ab0b2374c067a8cb676268971947e42eb3f8e64b3cb51';
