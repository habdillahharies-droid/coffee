/* Sajian beranimasi: ketuk kemasan/gelas untuk melihat isinya dari atas. */
var Sajian = (function () {
var TAU = 6.283, logo = new Image(), raf = 0; logo.src = 'gambar/logo-ikon.jpg';
var seed, R = function (a, b) { seed = (seed * 16807) % 2147483647; return a + (b - a) * seed / 2147483647; };
function titik(g, x, y, r, f) { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function oval(g, x, y, a, b, rot, f) { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, a, b, rot, 0, TAU); g.fill(); }
function garis(g, p, w, c) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(p[0], p[1]); g.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]); g.stroke(); }
function acak(r) { var a = R(0, TAU), d = Math.sqrt(R(0, 1)) * r; return [300 + Math.cos(a) * d, 300 + Math.sin(a) * d]; }
function bulatLogo(g, x, y, r) { titik(g, x, y, r + 5, '#f6eee2'); if (logo.complete && logo.naturalWidth) { g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); g.drawImage(logo, x - r, y - r, r * 2, r * 2); g.restore(); } else titik(g, x, y, r, '#6e0f24'); }
function warna(n) { return /Jeruk/.test(n) ? '#f59a14' : /Lemon/.test(n) ? '#d9a21f' : /Air/.test(n) ? '#cdeaf6' : /Matcha/.test(n) ? '#8fae4f' : /Teh Tarik/.test(n) ? '#c98f55' : /Teh/.test(n) ? '#a9521a' : /Latte|Susu/.test(n) ? '#b98a5e' : '#3a1c0e'; }

/* isi makanan: daftar langkah gambar, dimunculkan satu per satu */
function makanan(s) {
  var L = [], n = s.n, i;
  function tambah(k, f) { for (var j = 0; j < k; j++) L.push(f); }
  function potong(k, w, a, b) { tambah(k, function (g) { var p = acak(150); oval(g, p[0], p[1] + 3, a, b, R(0, 3), '#0004'); var r = R(0, 3); oval(g, p[0], p[1], a, b, r, w); oval(g, p[0] - 2, p[1] - 2, a * .5, b * .3, r, '#fff5'); }); }
  if (/Nasi/.test(n)) {
    tambah(1500, function (g) { var p = acak(175), r = R(0, 3); oval(g, p[0], p[1] + 2, 8, 4, r, '#7a3d0a66'); oval(g, p[0], p[1], 8, 3.6, r, ['#e59a2e', '#d4821f', '#f0b04a', '#c26d18'][R(0, 4) | 0]); });
    potong(9, '#ef7a4a', 20, 12); potong(26, '#3f8f2c', 7, 4); potong(16, '#c9231a', 9, 4);
    for (i = 0; i < 4; i++) L.push((function (k) { return function (g) { var x = 110 + k * 26, y = 405 + k * 18; titik(g, x, y, 34, '#3d7a2a'); titik(g, x, y, 28, '#d8efb0'); for (var j = 0; j < 7; j++) oval(g, x + Math.cos(j) * 11, y + Math.sin(j) * 11, 4, 2, j, '#f6ffe0'); }; })(i));
    telur(L, 345, 250);
  } else if (/Mie|Spaghetti|Fettuccine|Penne/.test(n)) {
    var w = /Mie Goreng/.test(n) ? ['#d98a1c', '#eeaa38', '#b96a10'] : /Kuah/.test(n) ? ['#f2cf6a', '#e8bc4c', '#fbe08f'] : /Carbonara/.test(n) ? ['#f6e3ac', '#fff0c4', '#e9cf86'] : ['#eac25c', '#f5d57a', '#d6a843'];
    if (/Kuah/.test(n)) L.push(function (g) { titik(g, 300, 300, 212, '#c98a2ccc'); });
    if (/Penne/.test(n)) tambah(110, function (g) { var p = acak(160), r = R(0, 3); g.save(); g.translate(p[0], p[1]); g.rotate(r); g.fillStyle = '#0004'; g.fillRect(-24, -7, 50, 22); g.fillStyle = '#d6542a'; g.fillRect(-25, -11, 50, 20); oval(g, 25, -1, 5, 10, 0, '#8e2a12'); g.fillStyle = '#ffffff44'; g.fillRect(-22, -8, 42, 4); g.restore(); });
    else tambah(190, function (g) { var p = acak(135), a = R(0, TAU), q = [p[0], p[1]], kr = /Mie/.test(n) ? 75 : 45; for (var j = 1; j < 4; j++) { q.push(p[0] + Math.cos(a) * j * 28 + R(-kr, kr), p[1] + Math.sin(a) * j * 28 + R(-kr, kr)); } q = q.map(function (v) { return 300 + Math.max(-175, Math.min(175, v - 300)); }); var lb = /Fettuccine/.test(n) ? 13 : /Mie/.test(n) ? 7 : 5; garis(g, q.map(function (v, k) { return k % 2 ? v + 3 : v; }), lb + 2, '#5a300855'); garis(g, q, lb, w[R(0, 3) | 0]); garis(g, q, 1.5, '#fff6'); });
    if (/Bolognese|Arrabbiata/.test(n)) { tambah(240, function (g) { var p = acak(90); titik(g, p[0], p[1], R(5, 12), ['#a5261a', '#c0391f', '#7d2412'][R(0, 3) | 0]); }); }
    if (/Aglio/.test(n)) { potong(16, '#f8edc4', 11, 6); potong(14, '#c9231a', 10, 4); }
    if (/Carbonara/.test(n)) { potong(22, '#c25a48', 14, 9); potong(40, '#33241c', 2, 2); }
    if (/Mie/.test(n)) { potong(9, '#ef7a4a', 20, 12); potong(15, '#3f8f2c', 24, 10); potong(12, '#e8862a', 14, 5); potong(20, '#a8683a', 13, 9); telur(L, 370, 235); }
    if (/Spaghetti|Fettuccine|Penne/.test(n)) { potong(7, '#3f8f2c', 22, 12); tambah(60, function (g) { var p = acak(100); oval(g, p[0], p[1], 5, 1.6, R(0, 3), '#fff3c0'); }); }
  } else if (/Croissant/.test(n)) {
    for (i = -4; i <= 4; i++) L.push((function (k) { return function (g) { var x = 300 + k * 38, y = 300 + k * k * 7, a = 70 - Math.abs(k) * 11; oval(g, x, y + 8, a * .55, a * 1.25, k * .22, '#0004'); oval(g, x, y, a * .55, a * 1.2, k * .22, '#a85f16'); oval(g, x - 4, y - 6, a * .4, a, k * .22, '#d98f2b'); oval(g, x - 8, y - 14, a * .15, a * .6, k * .22, '#f6c566'); }; })(i));
  } else {
    var tebal = /Wedges/.test(n);
    tambah(tebal ? 28 : 75, function (g) { var p = acak(130), r = R(0, TAU); g.save(); g.translate(p[0], p[1]); g.rotate(r); if (tebal) { oval(g, 0, 5, 58, 25, 0, '#0004'); oval(g, 0, 0, 58, 24, 0, '#b8741f'); oval(g, -3, -3, 48, 16, 0, '#edb64e'); } else { g.fillStyle = '#0004'; g.fillRect(-55, -4, 112, 17); g.fillStyle = '#eeb23c'; g.fillRect(-56, -8, 112, 16); g.fillStyle = '#ffdc77'; g.fillRect(-52, -6, 104, 5); } g.restore(); });
    if (/Sosis/.test(n)) potong(9, '#b34a2c', 30, 17);
    if (/Keju/.test(n)) tambah(10, function (g) { var p = acak(110); garis(g, [p[0] - 60, p[1], p[0] - 20, p[1] - 50, p[0] + 20, p[1] + 50, p[0] + 60, p[1]], 11, '#ffc61a'); });
  }
  if (s.telur && !/Nasi|Mie Goreng/.test(n)) telur(L, 250, 330);
  if (s.keju) tambah(90, function (g) { var p = acak(120); oval(g, p[0], p[1], 10, 2.5, R(0, 3), '#ffe27a'); });
  for (i = 0; i < s.pedas * 7; i++) L.push(function (g) { var p = acak(140); oval(g, p[0], p[1], 13, 5, R(0, 3), '#d91e12'); });
  return L;
}
function telur(L, x, y) { L.push(function (g) { oval(g, x, y + 7, 78, 66, .3, '#0004'); oval(g, x, y, 78, 66, .3, '#d9a24a'); oval(g, x, y, 71, 59, .3, '#fffdf4'); titik(g, x + 6, y + 2, 29, '#f59a00'); titik(g, x + 4, y, 25, '#ffc21a'); oval(g, x - 5, y - 10, 9, 5, -.5, '#fff9'); }); }

function uap(g, t) { g.save(); g.filter = 'blur(6px)'; for (var i = 0; i < 4; i++) { var p = (t * .3 + i / 4) % 1, x = 210 + i * 60, y = 330 - p * 210; g.globalAlpha = .5 * Math.sin(p * 3.14); garis(g, [x, y + 60, x - 40, y + 30, x + 40, y, x, y - 40], 14, '#fff'); } g.restore(); }
function meja(g) { g.fillStyle = '#4a2c1a'; g.fillRect(0, 0, 600, 600); for (var i = 0; i < 600; i += 75) { g.fillStyle = '#0003'; g.fillRect(0, i, 600, 3); } }

function gelasAtas(g, s, t) {
  var k = s.besar ? 1 : .82, isi = Math.min(1, t / 1.2), w = warna(s.n), i;
  meja(g); g.save(); g.translate(300, 300);
  if (!s.bawa) { titik(g, 4, 12, 272, '#0006'); titik(g, 0, 0, 268, '#d9b583'); titik(g, 0, 0, 250, '#6e0f24'); titik(g, 0, 0, 234, '#efe0c4'); }
  g.scale(k, k);
  if (s.panas) { g.strokeStyle = '#6e0f24'; g.lineWidth = 34; g.beginPath(); g.arc(205, 0, 52, -1.4, 1.4); g.stroke(); }
  titik(g, 6, 12, 205, '#0005'); titik(g, 0, 0, 202, s.panas ? '#6e0f24' : '#dfeef5'); titik(g, 0, 0, 184, '#f6eee2'); titik(g, 0, 0, 170, '#0002');
  titik(g, 0, 0, 168 * isi, w);
  if (/Latte|Susu|Matcha|Tarik/.test(s.n) && isi === 1) for (i = 0; i < 5; i++) { g.strokeStyle = '#fff4dfaa'; g.lineWidth = 13 - i * 2; g.beginPath(); g.arc(0, 30 - i * 16, 78 - i * 13, .3 + Math.sin(t) * .1, 2.8); g.stroke(); }
  if (!s.panas) {
    for (i = 0; i < s.es; i++) { var p = Math.min(1, Math.max(0, (t - 1 - i * .2) * 2)); if (!p) continue; g.save(); g.globalAlpha = p; var a = i * 2.4; g.translate(Math.cos(a) * 82, Math.sin(a) * 82 + Math.sin(t * 2 + i) * 4); g.rotate(i + Math.sin(t + i) * .1); g.scale(2 - p, 2 - p); g.fillStyle = '#ffffff55'; g.strokeStyle = '#ffffffcc'; g.lineWidth = 3; g.beginPath(); g.roundRect(-34, -34, 68, 68, 14); g.fill(); g.stroke(); g.fillStyle = '#fff9'; g.fillRect(-23, -23, 26, 6); g.restore(); }
    if (/Jeruk|Lemon/.test(s.n) && t > 2) { g.save(); g.translate(-95, -90); g.rotate(t * .1); titik(g, 0, 0, 55, '#f7c21a'); titik(g, 0, 0, 48, '#fff4bd'); for (i = 0; i < 8; i++) { g.fillStyle = w; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 43, i * .785 + .07, i * .785 + .71); g.fill(); } g.restore(); }
    if (t > 2.3) { garis(g, [10, 20, 60, -30, 120, -100, 185, -175], 22, '#6e0f24'); garis(g, [10, 20, 60, -30, 120, -100, 185, -175], 5, '#e3899b'); }
  }
  g.restore();
  if (!s.bawa) bulatLogo(g, 92, 505, 48);
  if (s.panas) uap(g, t);
}
function gelasDepan(g, s) {
  var k = s.besar ? 1 : .82;
  g.clearRect(0, 0, 600, 600); g.save(); g.translate(300, 560); g.scale(k, k); g.translate(-300, -560);
  oval(g, 300, 555, 170, 22, 0, '#0005');
  function badan() { g.beginPath(); g.moveTo(150, 120); g.lineTo(450, 120); g.lineTo(405, 550); g.quadraticCurveTo(300, 570, 195, 550); g.closePath(); }
  if (!s.panas) garis(g, [310, 200, 330, 130, 360, 60, 385, 10], 20, '#6e0f24');
  g.save(); badan(); g.clip();
  g.fillStyle = s.panas ? '#d7ae7a' : warna(s.n); g.fillRect(140, 110, 320, 470);
  if (!s.panas) for (var i = 0; i < s.es; i++) { g.fillStyle = '#ffffff55'; g.beginPath(); g.roundRect(180 + (i % 3) * 85, 140 + (i / 3 | 0) * 55, 60, 50, 10); g.fill(); }
  g.fillStyle = '#e4c699'; g.fillRect(140, 215, 320, 270);
  g.fillStyle = '#6e0f24'; g.beginPath(); g.moveTo(140, 490); g.bezierCurveTo(240, 400, 340, 500, 460, 410); g.lineTo(460, 580); g.lineTo(140, 580); g.fill();
  g.beginPath(); g.moveTo(140, 215); g.lineTo(270, 215); g.quadraticCurveTo(190, 240, 140, 320); g.fill();
  [[188, 430, -.7], [405, 250, .7]].forEach(function (d) { for (var j = 0; j < 6; j++) oval(g, d[0] + (j % 2 ? 14 : -14), d[1] + j * 13, 13, 5, j % 2 ? -.7 : .7, '#c9946a'); });
  var sh = g.createLinearGradient(150, 0, 450, 0); sh.addColorStop(0, '#0004'); sh.addColorStop(.3, '#fff3'); sh.addColorStop(1, '#0005'); g.fillStyle = sh; g.fillRect(140, 110, 320, 470);
  g.restore();
  bulatLogo(g, 300, 315, 68);
  g.fillStyle = '#6e0f24'; g.textAlign = 'center'; g.font = 'bold 30px Georgia, serif'; g.fillText('RUMAH MAROON', 300, 425);
  oval(g, 300, 120, 160, 24, 0, s.panas ? '#6e0f24' : '#eaf6fbcc');
  if (s.panas) { g.fillStyle = '#6e0f24'; g.beginPath(); g.roundRect(170, 82, 260, 40, 18); g.fill(); oval(g, 300, 84, 125, 14, 0, '#8a2038'); }
  g.restore();
}
function pasang(el, s) {
  cancelAnimationFrame(raf);
  var minum = s.jenis === 'minum', buka = !!s.t0;
  el.innerHTML = '<button type="button" class="saji" aria-label="' + (buka ? 'Tutup' : 'Buka') + ' ' + s.n + '"></button><small>' + (buka ? 'Dilihat dari atas. Ketuk untuk menutup.' : 'Ketuk ' + (minum ? 'gelasnya' : 'kemasannya') + ' untuk membuka.') + '</small>';
  var b = el.firstChild;
  b.onclick = function () { s.t0 = buka ? 0 : performance.now(); pasang(el, s); el.firstChild.focus(); };
  if (!buka && !minum) { b.innerHTML = '<img class="' + (s.besar ? '' : 'kecil') + '" src="gambar/wadah/' + (/Kentang|Wedges/.test(s.n) ? 'kentang' : /Croissant/.test(s.n) ? 'croissant' : 'box_mie') + '.png" alt="">'; return; }
  var c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 600; b.appendChild(c);
  if (!buka) { gelasDepan(g, s); if (!logo.complete) logo.addEventListener('load', function () { if (c.isConnected) gelasDepan(g, s); }); return; }
  var diam = matchMedia('(prefers-reduced-motion: reduce)').matches, L, alas, ag, n = 0;
  if (!minum) { seed = 7; L = makanan(s); alas = document.createElement('canvas'); alas.width = alas.height = 600; ag = alas.getContext('2d'); }
  (function f() {
    if (!c.isConnected) return;
    var t = diam ? 9 : (performance.now() - s.t0) / 1000;
    if (minum) gelasAtas(g, s, t);
    else {
      var target = Math.min(L.length, Math.ceil(L.length * t / 2.5));
      while (n < target) L[n++](ag);
      var k = s.besar ? 1 : .84;
      meja(g); g.save(); g.translate(300, 300); g.scale(k, k); g.translate(-300, -300);
      titik(g, 306, 314, 262, '#0006'); titik(g, 300, 300, 260, '#f7f0e6'); titik(g, 300, 300, 232, '#6e0f24'); titik(g, 300, 300, 222, '#fbf6ee');
      g.drawImage(alas, 0, 0); g.restore(); bulatLogo(g, 70, 530, 42); uap(g, t);
    }
    if (!diam) raf = requestAnimationFrame(f);
  })();
}
return { pasang: pasang };
})();
