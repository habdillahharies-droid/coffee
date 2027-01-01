/* Menu baru, 4 kotak menu, dan layar racik pesanan beranimasi.
   Ubah LARIS dan PAKET sesuai data penjualan asli. */
(function () {
var BARU = [['Mie Goreng Maroon','Telur, ayam suwir, sayur',32,'mie_goreng','#c8761a'],
['Mie Kuah Ayam','Kuah kaldu hangat, ayam',30,'mie_kuah','#e3b34c'],
['Spaghetti Bolognese','Saus daging dan tomat',40,'bolognese','#b5321f'],
['Spaghetti Aglio Olio','Bawang putih, cabai, minyak zaitun',36,'aglio','#e8c55a'],
['Fettuccine Carbonara','Saus krim, keju, daging asap',42,'carbonara','#f0dca0'],
['Penne Arrabbiata','Saus tomat pedas',38,'penne','#d6452a']];
BARU.push(['Kentang Keju','Kentang goreng saus keju',30,'kentang_keju'],['Kentang Sosis','Kentang goreng dan sosis',33,'kentang_sosis'],['Potato Wedges','Kentang potong tebal berbumbu',28,'wedges']);
[['Es Teh Manis','Teh seduh dingin',8,'es_teh'],['Es Jeruk','Jeruk peras segar',15,'es_jeruk'],['Lemon Tea','Teh dengan perasan lemon',18,'lemon_tea'],['Air Mineral','Botol 600 ml',7,'air_mineral']].forEach(function (m) { ITEMS.push({n:m[0],d:m[1],p:m[2],c:'Minuman'}); IMG[m[0]] = m[3]; });
BARU.forEach(function (m) { ITEMS.push({n:m[0],d:m[1],p:m[2],c:'Makanan'}); IMG[m[0]] = m[3]; });

var LARIS = ['Kopi Susu Maroon','Nasi Goreng Maroon','Cafe Latte','Spaghetti Bolognese'];
var PAKET = [['Paket Ngopi Pagi',['Cafe Latte','Croissant Mentega'],55],
['Paket Kenyang',['Nasi Goreng Maroon','Teh Tarik'],56],
['Paket Santai',['Matcha Latte','Kentang Goreng'],54],
['Paket Mie Segar',['Mie Goreng Maroon','Es Teh Manis'],37],
['Paket Pasta',['Spaghetti Bolognese','Lemon Tea'],53],
['Paket Nyemil',['Kentang Keju','Es Jeruk'],41],
['Paket Carbonara',['Fettuccine Carbonara','Air Mineral'],45]];
/* paket tambahan: harga = jumlah harga satuan, hemat 10% */
[['Duo Segar',['Es Jeruk','Lemon Tea']],['Duo Teh',['Es Teh Manis','Teh Tarik']],['Duo Kopi',['Cafe Latte','Kopi Susu Maroon']],
['Kopi Hitam Berdua',['Espresso','V60 Mandailing']],['Duo Creamy',['Matcha Latte','Teh Tarik']],['Trio Nongkrong',['Kopi Susu Maroon','Matcha Latte','Lemon Tea']],
['Nasi Goreng Hemat',['Nasi Goreng Maroon','Es Teh Manis']],['Mie Kuah Hangat',['Mie Kuah Ayam','Teh Tarik']],['Aglio Segar',['Spaghetti Aglio Olio','Es Jeruk']],
['Penne Pedas',['Penne Arrabbiata','Air Mineral']],['Wedges Latte',['Potato Wedges','Cafe Latte']],['Sosis Ceria',['Kentang Sosis','Es Jeruk']],
['Sarapan Maroon',['Croissant Mentega','Espresso']],['Makan Berdua',['Nasi Goreng Maroon','Mie Goreng Maroon','Es Teh Manis','Es Jeruk']],
['Pesta Pasta',['Spaghetti Bolognese','Fettuccine Carbonara','Lemon Tea','Lemon Tea']],['Cemilan Rame',['Kentang Goreng','Kentang Keju','Potato Wedges']]
].forEach(function (p) { var j = p[1].reduce(function (a, n) { return a + ITEMS.find(function (i) { return i.n === n; }).p; }, 0); PAKET.push(['Paket ' + p[0], p[1], Math.round(j * .9)]); });
PAKET.forEach(function (p) { ITEMS.push({n:p[0],d:p[1].join(' + '),p:p[2],c:'Paket',v:true}); IMG[p[0]] = IMG[p[1][0]]; });
var WD = {'Espresso':'espresso','Cafe Latte':'kopi_latte','Kopi Susu Maroon':'kopi_susu','V60 Mandailing':'v60','Matcha Latte':'matcha','Teh Tarik':'teh_tarik','Croissant Mentega':'croissant','Nasi Goreng Maroon':'nasi'};
['Mie Goreng Maroon','Mie Kuah Ayam','Spaghetti Bolognese','Spaghetti Aglio Olio','Fettuccine Carbonara','Penne Arrabbiata'].forEach(function (n) { WD[n] = 'box_mie'; });
['Kentang Goreng','Kentang Keju','Kentang Sosis','Potato Wedges'].forEach(function (n) { WD[n] = 'kentang'; });
['Matcha Latte','Teh Tarik','Es Teh Manis','Es Jeruk','Lemon Tea','Air Mineral'].forEach(function (n) { WD[n] = 'gelas'; });
var find = function (n) { return ITEMS.find(function (i) { return i.n === n; }); };
var pic = function (n) { return WD[n] ? 'gambar/wadah/' + WD[n] + '.png' : photo(n); };

var sec = document.getElementById('profil'), work = sec.querySelector('.work');
var KOTAK = [['laris','Paling banyak dipesan','Favorit pembeli di Rumah Maroon.'],['semua','Menu yang tersedia','Kopi, non-kopi, minuman biasa, dan makanan.'],['paket','Paket & wadahnya','Lihat paket beserta tempat sajinya.'],['intip','Intip & racik satu-satu','Buka wadahnya, atur isinya.']];
work.innerHTML = KOTAK.map(function (k) { return '<button type="button" class="kotak" data-k="' + k[0] + '" aria-pressed="false"><h3>' + k[1] + '</h3><p>' + k[2] + '</p></button>'; }).join('');
var panel = document.createElement('div'); panel.id = 'panel'; work.after(panel);
function kartu(n, ket, src) { return '<button type="button" class="mk" data-buka="' + n + '"><img src="' + src + '" alt="" loading="lazy"><b>' + n + '</b><span>' + ket + '</span></button>'; }
function isi(k) {
  [].forEach.call(work.children, function (b) { b.setAttribute('aria-pressed', b.dataset.k === k); });
  var dasar = ITEMS.filter(function (i) { return !i.v; }), h;
  if (k === 'laris') h = LARIS.map(function (n, x) { return kartu(n, 'Peringkat ' + (x + 1) + ', ' + rp(find(n).p), photo(n)); }).join('');
  else if (k === 'semua') h = dasar.map(function (i) { return kartu(i.n, i.c + ', ' + rp(i.p), photo(i.n)); }).join('');
  else if (k === 'paket') h = PAKET.map(function (p) { return '<div class="paket"><div>' + p[1].map(function (n) { return '<img src="' + pic(n) + '" alt="' + n + '">'; }).join('') + '</div>' + '<button type="button" class="btn" data-buka="' + p[0] + '">' + p[0] + ', ' + rp(p[2]) + '</button><p>' + p[1].join(' + ') + '</p></div>'; }).join('');
  else h = dasar.map(function (i) { return kartu(i.n, 'Ketuk untuk membuka', pic(i.n)); }).join('');
  panel.innerHTML = '<div class="pgrid">' + h + '</div>';
}
work.onclick = function (e) { var b = e.target.closest('[data-k]'); if (b) isi(b.dataset.k); };

var dlg = document.createElement('dialog'); dlg.id = 'racik'; document.body.appendChild(dlg);
var s;
function jenis(n) { var i = find(n); if (i.c === 'Paket') return 'paket'; if (i.c !== 'Makanan') return 'minum'; return 'makan'; }

var harga = function () { return find(s.n).p + (s.besar ? 6 : 0) + (s.telur ? 5 : 0) + (s.keju ? 5 : 0); };
function atur(k, label, max) { return '<div class="atur"><span>' + label + '</span><button type="button" data-u="' + k + '" data-d="-1" aria-label="Kurangi ' + label + '">−</button><b>' + s[k] + '</b><button type="button" data-u="' + k + '" data-d="1" data-max="' + max + '" aria-label="Tambah ' + label + '">+</button></div>'; }
function pilih(k, label, v) { return '<button type="button" class="tab" data-set="' + k + '" data-v="' + v + '" aria-pressed="' + (s[k] === v) + '">' + label + '</button>'; }
function render() {
  var j = jenis(s.n), o = '', gambar;
  if (j === 'paket') {
    var p = PAKET.filter(function (x) { return x[0] === s.n; })[0];
    gambar = '<div class="isi">' + p[1].map(function (n, i) { return '<figure class="jatuh" style="animation-delay:' + i * .25 + 's"><img src="' + pic(n) + '" alt=""><figcaption>' + n + '</figcaption></figure>'; }).join('') + '</div>';
  } else {
    gambar = '<div class="sajian"></div>';
    o = '<div class="tabs">' + pilih('besar', 'Kecil', false) + pilih('besar', 'Besar +' + rp(6), true) + '</div>';
    if (j === 'minum') {
      o += '<div class="tabs">' + pilih('panas', /Air/.test(s.n) ? 'Biasa' : 'Panas', true) + pilih('panas', 'Dingin', false) + '</div>';
      if (find(s.n).c === 'Kopi') o += '<div class="tabs"><button type="button" class="tab" data-manis="0" aria-pressed="' + !s.gula + '">Tidak manis</button><button type="button" class="tab" data-manis="1" aria-pressed="' + !!s.gula + '">Manis</button></div>';
      o += (s.panas ? '' : atur('es', 'Es batu', 6)) + (/Air/.test(s.n) ? '' : atur('gula', 'Sendok gula', 5));
    } else {
      o += atur('pedas', 'Level pedas', 3) + '<div class="tabs">' + pilih('telur', s.telur ? 'Telur ✓' : 'Tambah telur', !s.telur) + pilih('keju', s.keju ? 'Keju ✓' : 'Tambah keju', !s.keju) + '</div>';
    }
  }
  dlg.innerHTML = '<button type="button" class="tutup" data-tutup aria-label="Tutup">×</button><h3>' + s.n + '</h3><p>' + find(s.n).d + '</p>' + gambar + o + (s.coba ? '' : '<button type="button" class="btn" data-pesan>Tambah ke pesanan, ' + rp(harga()) + '</button><p class="msg" role="status"></p>');
  var el = dlg.querySelector('.sajian');
  if (el) { s.jenis = j; s.bawa = !!(st.res && st.res.mode === 'take'); Sajian.pasang(el, s); }
}
function buka(n, coba) { s = {coba:!!coba,n:n,besar:false,t0:0,panas:/V60|Espresso/.test(n),es:3,gula:/Air/.test(n) ? 0 : 1,pedas:0,telur:false,keju:false}; render(); dlg.showModal(); }
function namaPesanan() {
  var j = jenis(s.n); if (j === 'paket') return s.n;
  var a = [s.besar ? 'Besar' : 'Kecil'];
  if (j === 'minum') a.push(s.panas ? (/Air/.test(s.n) ? 'Biasa' : 'Panas') : 'Dingin, es ' + s.es, 'gula ' + s.gula);
  else { if (s.pedas) a.push('pedas ' + s.pedas); if (s.telur) a.push('+telur'); if (s.keju) a.push('+keju'); }
  return s.n + ' (' + a.join(', ') + ')';
}
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-buka]'); if (b) { var intip = !!(b.closest('#panel') && work.querySelector('[data-k="intip"][aria-pressed="true"]')); return buka(b.dataset.buka, intip); }
  var ph = e.target.closest('.mgrid .ph'); if (ph) buka(ph.parentElement.querySelector('b').textContent);
});
/* tombol + di daftar menu membuka pilihan ukuran dan panas/dingin */
var punya = function (n) { return Object.keys(st.cart).filter(function (k) { return k === n || k.indexOf(n + ' (') === 0; }); };
function hitungKartu() { document.querySelectorAll('#mg [data-d="1"]').forEach(function (b) { var v = String(punya(b.dataset.n).reduce(function (a, k) { return a + st.cart[k]; }, 0)), el = b.previousElementSibling; if (el.textContent !== v) el.textContent = v; }); }
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('#mg [data-d]'); if (!b) return;
  e.stopImmediatePropagation();
  if (b.dataset.d === '1') return buka(b.dataset.n);
  var k = punya(b.dataset.n).pop(); if (!k) return;
  if (!--st.cart[k]) delete st.cart[k];
  s2(); hitungKartu();
}, true);
new MutationObserver(function () { if (document.getElementById('mg')) hitungKartu(); }).observe(document.getElementById('flow'), {childList:true, subtree:true});
dlg.onclick = function (e) {
  var b = e.target.closest('button'); if (!b) return;
  if (b.hasAttribute('data-tutup')) return dlg.close();
  if (b.dataset.u) { var k = b.dataset.u; s[k] = Math.max(0, Math.min(+(b.dataset.max || 9), s[k] + +b.dataset.d)); }
  else if (b.dataset.set) s[b.dataset.set] = b.dataset.v === 'true';
  else if (b.dataset.manis) s.gula = +b.dataset.manis;
  else if (b.hasAttribute('data-pesan')) {
    var m = dlg.querySelector('.msg');
    if (st.paid) { m.textContent = 'Pesananmu sudah dibayar. Selesaikan dulu, lalu pesan lagi.'; return; }
    var n = namaPesanan();
    if (!find(n)) { var d = find(s.n); ITEMS.push({n:n,d:d.d,p:harga(),c:d.c,v:true}); IMG[n] = IMG[s.n]; }
    st.cart[n] = (st.cart[n] || 0) + 1;
    if (st.step === 2) { s2(); hitungKartu(); } else if (st.step === 3) s3();
    m.innerHTML = 'Masuk pesanan. <a href="#pesan" data-tutup-link>Lanjut ke pemesanan</a>';
    m.firstElementChild.onclick = function () { dlg.close(); };
    return;
  }
  render();
};
})();
