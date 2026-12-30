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
function jenis(n) { var i = find(n); if (i.c === 'Paket') return 'paket'; if (i.c !== 'Makanan') return 'minum'; return /Mie|Spaghetti|Fettuccine|Penne|Kentang|Wedges/.test(n) ? 'mie' : 'makan'; }

function gelas() {
  var warna = /Jeruk/.test(s.n) ? '#f59a14' : /Lemon/.test(s.n) ? '#d9a21f' : /Air/.test(s.n) ? '#bfe6f7' : /Matcha/.test(s.n) ? '#8fae4f' : /Teh/.test(s.n) ? '#b9713a' : /Latte|Susu/.test(s.n) ? '#b98a5e' : '#4a2413';
  var k = s.besar ? 1 : .8, es = '', gula = '', i;
  for (i = 0; i < s.es; i++) es += '<rect class="jatuh" style="animation-delay:' + i * .07 + 's" x="' + (68 + (i % 3) * 23) + '" y="' + (82 + Math.floor(i / 3) * 24) + '" width="19" height="19" rx="4" fill="#dff4ff" fill-opacity=".75" stroke="#fff"/>';
  for (i = 0; i < s.gula; i++) gula += '<rect class="jatuh" x="' + (66 + i * 14) + '" y="178" width="9" height="9" fill="#fff" style="animation-delay:' + i * .1 + 's"/>';
  var uap = s.es ? '' : '<path class="uap" d="M80 45q-12-14 0-28M102 45q-12-14 0-28M124 45q-12-14 0-28" fill="none" stroke="#d8c6b4" stroke-width="3"/>';
  return '<g style="transform:scale(' + k + ');transform-origin:100px 200px">' + uap + '<path class="tuang" d="M62 72h80l-10 122H72z" fill="' + warna + '"/>' + es + gula + '<path d="M55 55h94l-13 145H68z" fill="none" stroke="#f3e6d3" stroke-width="4"/></g>';
}
function piring() {
  var k = s.besar ? 1 : .8, i;
  var h = '<image class="putar" href="' + photo(s.n) + '" x="12" y="37" width="176" height="176" preserveAspectRatio="xMidYMid slice" style="clip-path:circle(50%)"/>';
  h += '<path class="uap" d="M75 40q-12-14 0-28M100 40q-12-14 0-28M125 40q-12-14 0-28" fill="none" stroke="#d8c6b4" stroke-width="3"/>';
  if (s.telur) h += '<g class="jatuh"><ellipse cx="78" cy="112" rx="20" ry="15" fill="#fff"/><circle cx="78" cy="112" r="7" fill="#f5b014"/></g>';
  if (s.keju) for (i = 0; i < 12; i++) h += '<rect class="jatuh" style="animation-delay:' + i * .05 + 's" x="' + (80 + (i * 29) % 55) + '" y="' + (102 + (i * 17) % 40) + '" width="9" height="3" fill="#ffe27a"/>';
  for (i = 0; i < s.pedas; i++) h += '<path class="jatuh" d="M' + (80 + i * 18) + ' 105q14 2 16 14-12-2-16-14z" fill="#e02b1f"/>';
  return '<g style="transform:scale(' + k + ');transform-origin:100px 130px"><circle cx="100" cy="125" r="88" fill="#f7f0e6"/><circle cx="100" cy="125" r="70" fill="none" stroke="#d9a35a"/>' + h + '</g>';
}
var harga = function () { return find(s.n).p + (s.besar ? 6 : 0) + (s.telur ? 5 : 0) + (s.keju ? 5 : 0); };
function atur(k, label, max) { return '<div class="atur"><span>' + label + '</span><button type="button" data-u="' + k + '" data-d="-1" aria-label="Kurangi ' + label + '">−</button><b>' + s[k] + '</b><button type="button" data-u="' + k + '" data-d="1" data-max="' + max + '" aria-label="Tambah ' + label + '">+</button></div>'; }
function pilih(k, label, v) { return '<button type="button" class="tab" data-set="' + k + '" data-v="' + v + '" aria-pressed="' + (s[k] === v) + '">' + label + '</button>'; }
function render() {
  var j = jenis(s.n), o = '', gambar;
  if (j === 'paket') {
    var p = PAKET.filter(function (x) { return x[0] === s.n; })[0];
    gambar = '<div class="isi">' + p[1].map(function (n, i) { return '<figure class="jatuh" style="animation-delay:' + i * .25 + 's"><img src="' + pic(n) + '" alt=""><figcaption>' + n + '</figcaption></figure>'; }).join('') + '</div>';
  } else {
    gambar = '<svg viewBox="0 0 200 220" role="img" aria-label="Pratinjau ' + s.n + '">' + (j === 'minum' ? gelas() : piring()) + '</svg>';
    o = '<div class="tabs">' + pilih('besar', 'Kecil', false) + pilih('besar', 'Besar +' + rp(6), true) + '</div>';
    if (j === 'minum') {
      if (find(s.n).c === 'Kopi') o += '<div class="tabs"><button type="button" class="tab" data-manis="0" aria-pressed="' + !s.gula + '">Tidak manis</button><button type="button" class="tab" data-manis="1" aria-pressed="' + !!s.gula + '">Manis</button></div>';
      o += atur('es', 'Es batu', 6) + (/Air/.test(s.n) ? '' : atur('gula', 'Sendok gula', 5));
    } else {
      o += atur('pedas', 'Level pedas', 3) + '<div class="tabs">' + pilih('telur', s.telur ? 'Telur ✓' : 'Tambah telur', !s.telur) + pilih('keju', s.keju ? 'Keju ✓' : 'Tambah keju', !s.keju) + '</div>';
    }
  }
  dlg.innerHTML = '<button type="button" class="tutup" data-tutup aria-label="Tutup">×</button><h3>' + s.n + '</h3><p>' + find(s.n).d + '</p>' + gambar + o + '<button type="button" class="btn" data-pesan>Tambah ke pesanan, ' + rp(harga()) + '</button><p class="msg" role="status"></p>';
}
function buka(n) { s = {n:n,besar:false,es:/V60|Espresso/.test(n) ? 0 : 3,gula:/Air/.test(n) ? 0 : 1,pedas:0,telur:false,keju:false}; render(); dlg.showModal(); }
function namaPesanan() {
  var j = jenis(s.n); if (j === 'paket') return s.n;
  var a = [s.besar ? 'Besar' : 'Kecil'];
  if (j === 'minum') a.push('es ' + s.es, 'gula ' + s.gula);
  else { if (s.pedas) a.push('pedas ' + s.pedas); if (s.telur) a.push('+telur'); if (s.keju) a.push('+keju'); }
  return s.n + ' (' + a.join(', ') + ')';
}
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-buka]'); if (b) return buka(b.dataset.buka);
  var ph = e.target.closest('.mgrid .ph'); if (ph) buka(ph.parentElement.querySelector('b').textContent);
});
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
    if (st.step === 2) s2(); else if (st.step === 3) s3();
    m.innerHTML = 'Masuk pesanan. <a href="#pesan" data-tutup-link>Lanjut ke pemesanan</a>';
    m.firstElementChild.onclick = function () { dlg.close(); };
    return;
  }
  render();
};
})();
