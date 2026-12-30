/* Animasi pelayan mengantar pesanan.
   antarPesanan({ nama:"Siti", jenis:"", orang:4, tujuan:"", meja:"03", items:[{n:"Espresso",q:2}], selesai:fn })
   jenis: "p" (perempuan), "l" (laki-laki), atau kosong = ditebak dari nama. */
(function () {
  var CEWEK = "siti sri dewi putri ayu ani rina rini wati ratna indah lestari fitri fitriani nur nurul aisyah aisha annisa anisa nisa dina dinda dian intan maya mega mila nadia nabila bunga citra eka yuni yanti lia lina linda sari novi wulan tiara salsa salsabila zahra aulia amel amelia bella clara cindy desi diana elsa feby gita hana icha ika jessica kartika laras melati nia puspita rahma ratih rosa shinta sinta tika vina widya yulia sarah maria angel grace michelle stephanie vivi lusi susi tuti endang".split(" ");
  var COWOK = "budi andi agus adi ahmad muhammad muhamad mohammad rizki rizky rudi dedi deni doni eko joko bambang hendra heri hadi iwan irfan arif arief fajar bayu dimas dwi yoga reza aldi aldo rio ryan kevin david daniel michael john yusuf ibrahim ali umar hasan husein fauzi faisal ferry gilang galih ilham indra surya wahyu yudi zaki raka rafi farhan bagas bagus putra pratama saputra setiawan ridho rendi roni toni tono anton herman robert joshua aditya angga arya asep ujang dodi hamdani".split(" ");

  function tebak(nama) {
    var kata = String(nama || "").toLowerCase().replace(/[^a-z\s]/g, "").split(/\s+/).filter(Boolean);
    if (/^(ibu|bu|mbak|kak siti|nona|ny)$/.test(kata[0])) return "p";
    if (/^(pak|bapak|bang|mas|tuan)$/.test(kata[0])) return "l";
    for (var i = 0; i < kata.length; i++) {
      if (CEWEK.indexOf(kata[i]) >= 0) return "p";
      if (COWOK.indexOf(kata[i]) >= 0) return "l";
    }
    return /(a|ah|ti|ni|wi|ri)$/.test(kata[0] || "") ? "p" : "l";
  }

  function orang(x, y, g, i) {
    var baju = ["#2f6f6a", "#3f5c99", "#b0566f", "#c8871a", "#6b4a8c"][i % 5];
    var rambut = g === "p"
      ? '<path d="M-17 -48q0-22 17-22t17 22v30h-9v-30h-16v30h-9z" fill="#2b1a12"/>'
      : "";
    var poni = g === "p"
      ? '<path d="M-14 -50q2-18 16-16 12 2 12 16-16-2-28 0z" fill="#2b1a12"/><circle cx="10" cy="-62" r="4" fill="#d6455d"/>'
      : '<path d="M-14 -51q-1-17 15-17 15 0 13 17-6-9-28 0z" fill="#3a2315"/>';
    var badan = g === "p"
      ? '<path d="M-11 -32h22l11 40h-44z" fill="' + baju + '"/>'
      : '<rect x="-18" y="-32" width="36" height="40" rx="8" fill="' + baju + '"/>';
    return '<g transform="translate(' + x + " " + y + ')" data-jenis="' + g + '">' + rambut + badan +
      '<circle cy="-48" r="14" fill="#e8b48a"/>' + poni +
      '<circle cx="-5" cy="-48" r="1.8" fill="#222"/><circle cx="5" cy="-48" r="1.8" fill="#222"/>' +
      '<path d="M-5 -41q5 4 10 0" stroke="#222" stroke-width="1.5" fill="none"/></g>';
  }

  var PIRING = '<ellipse cy="-2" rx="12" ry="3.5" fill="#fff" stroke="#999"/>';
  function gelas(isi) {
    return '<path d="M-6 -20h12l-2 20h-8z" fill="#fff" stroke="#777"/><path d="M-5 -15h10l-1.5 14h-7z" fill="' + isi + '"/><path d="M2 -18l5-9" stroke="#c0392b" stroke-width="2"/>';
  }
  function cangkir(isi, lebar) {
    return PIRING + '<path d="M-' + lebar + " -14h" + lebar * 2 + 'l-3 11h-' + (lebar * 2 - 6) + 'z" fill="#fff" stroke="#7a1f2b" stroke-width="1.5"/><ellipse cy="-14" rx="' + lebar + '" ry="2" fill="' + isi + '"/><path class="aa-uap" d="M-2 -18q-4-5 0-9M4 -18q-4-5 0-9" fill="none" stroke="#a08a7a" stroke-width="1.5"/>';
  }
  function gambarItem(n) {
    if (/mie|spag|pasta|carbonara/i.test(n)) return PIRING + '<path d="M-11 -3q1-11 11-11t11 11z" fill="#efc65a"/><path d="M-8 -5q4-8 8 0t8 0M-5 -10q4-4 9 0" fill="none" stroke="#a5651c"/>';
    if (/espresso/i.test(n)) return cangkir("#3b1d0e", 6);
    if (/latte/i.test(n) && /matcha/i.test(n)) return gelas("#8fbf5a");
    if (/kopi susu/i.test(n)) return gelas("#b9844f");
    if (/teh/i.test(n)) return gelas("#d98c3f");
    if (/latte|v60|cappuccino|americano|kopi/i.test(n)) return cangkir(/latte|cappuccino/i.test(n) ? "#c99a6b" : "#3b1d0e", 9);
    if (/croissant/i.test(n)) return PIRING + '<path d="M-10 -3q2-13 10-12t10 12q-5-5-10-5t-10 5z" fill="#d9942f" stroke="#9a5f17"/>';
    if (/nasi/i.test(n)) return PIRING + '<path d="M-10 -3q0-12 10-12t10 12z" fill="#c9702c"/><ellipse cy="-13" rx="6" ry="3" fill="#fff"/><circle cy="-14" r="2.2" fill="#f5b800"/>';
    if (/kentang/i.test(n)) return '<path d="M-7 -12l-2-12M-2 -12v-15M3 -12l1-14M7 -12l3-11" stroke="#f0c14b" stroke-width="3"/><path d="M-10 -14h20l-4 14h-12z" fill="#c0392b"/>';
    return PIRING + '<circle cy="-8" r="6" fill="#c99a6b"/>';
  }

  function adalahMinuman(n) { return /espresso|latte|v60|kopi|teh|cappuccino|americano/i.test(n); }
  function tas(x, y) {
    return '<g transform="translate(' + x + " " + y + ')" data-tas="1"><path d="M-12 -52q0-18 12-18t12 18" fill="none" stroke="#7a5230" stroke-width="3"/><path d="M-27 0l3-54h48l3 54z" fill="#c89b6a" stroke="#8d6440"/><path d="M-24 -54l6 7 6-7 6 7 6-7 6 7 6-7 6 7 6-7" fill="none" stroke="#8d6440"/>' + logo(0, -27, 16) + '</g>';
  }
  function kotak(x, y, n) {
    var label = /nasi/i.test(n) ? "NASI" : /croissant/i.test(n) ? "ROTI" : /kentang/i.test(n) ? "KENTANG" : "MENU";
    return '<g transform="translate(' + x + " " + y + ')" data-kotak="1"><path d="M-16 -26l4-7h24l4 7z" fill="#e0bd8f" stroke="#8d6440"/><path d="M-16 -26h32l-2 26h-28z" fill="#c89b6a" stroke="#8d6440"/><rect x="-14" y="-18" width="28" height="10" fill="#fff"/><text y="-10.5" text-anchor="middle" font-size="6.5" font-weight="700" fill="#7a1f2b">' + label + "</text></g>";
  }
  function gelasBungkus(x, y, n) {
    return '<g transform="translate(' + x + " " + y + ')" data-gelas="1"><path d="M-8 -34h16l-2 34h-12z" fill="#fff" stroke="#999"/><rect x="-10" y="-39" width="20" height="6" rx="2" fill="#3a2315"/><rect x="-7.5" y="-26" width="15" height="10" fill="' + (/teh/i.test(n) ? "#d98c3f" : "#7a1f2b") + '"/></g>';
  }

  // ---- tampilan meja dari atas ----
  function acak(i) { var v = Math.sin(i * 91.7 + 3) * 43758.5; return v - Math.floor(v); }
  function lingkar(r, isi, x, y, extra) { return '<circle cx="' + (x || 0) + '" cy="' + (y || 0) + '" r="' + r + '" fill="' + isi + '" ' + (extra || "") + "/>"; }
  function sebar(n, r, buat, benih) {
    var h = "";
    for (var i = 0; i < n; i++) {
      var a = acak(i + benih) * 6.283, d = Math.sqrt(acak(i + benih + 50)) * r;
      h += '<g transform="translate(' + (Math.cos(a) * d).toFixed(1) + " " + (Math.sin(a) * d).toFixed(1) + ") rotate(" + Math.round(acak(i + benih + 9) * 360) + ')">' + buat(i) + "</g>";
    }
    return h;
  }
  function uap() { return '<g class="aa-uap" fill="none" stroke="#fff" stroke-width="3" opacity=".75" stroke-linecap="round"><path d="M-10 -8q-8-10 0-20t0-18"/><path d="M10 -6q-8-10 0-20t0-18"/></g>'; }
  var daun = function () { return '<path d="M-7 0q7-7 14 0q-7 7-14 0z" fill="#4f8a3c"/>'; };
  function atasItem(n) {
    var piring = lingkar(47, "#f7f2ea") + lingkar(37, "#fffdf8", 0, 0, 'stroke="#ddd3c4" stroke-width="2"');
    if (/mie|spag|pasta|carbonara/i.test(n)) return piring + lingkar(27, "#efc65a") + '<path d="M-22 -4q11-18 22 0t22 0M-20 8q10-16 20 0t20 0M-14 18q8-10 15 0t13-3" fill="none" stroke="#a5651c" stroke-width="3"/>' + lingkar(9, /carbonara/i.test(n) ? "#d9756a" : "#b5331f");
    var gelas = function (isi) {
      return lingkar(29, "#e8eef0", 0, 0, 'stroke="#fff" stroke-width="3"') + lingkar(24, isi) +
        sebar(4, 14, function () { return '<rect x="-6" y="-6" width="12" height="12" rx="3" fill="#fff" opacity=".55"/>'; }, 7) +
        '<path d="M6 -4L34 -40" stroke="#22282b" stroke-width="5" stroke-linecap="round"/>';
    };
    var cangkir = function (r, isi, motif) {
      return lingkar(40, "#f7f2ea") + '<rect x="' + (r - 4) + '" y="-6" width="18" height="12" rx="6" fill="#fff" stroke="#c9bfb0"/>' +
        lingkar(r, "#fff", 0, 0, 'stroke="#7a1f2b" stroke-width="3"') + lingkar(r - 6, isi) + motif + uap();
    };
    if (/matcha/i.test(n)) return gelas("#8fbf5a");
    if (/kopi susu/i.test(n)) return gelas("#b9844f");
    if (/teh/i.test(n)) return gelas("#cf8136");
    if (/espresso/i.test(n)) return cangkir(22, "#4a2512", lingkar(8, "#a8682f"));
    if (/latte|cappuccino/i.test(n)) return cangkir(31, "#c28f5c", '<path d="M0 16C-22 0-12-18 0-7C12-18 22 0 0 16z" fill="#f6e7d2"/>');
    if (/v60|americano|kopi/i.test(n)) return cangkir(29, "#3b1d0e", lingkar(5, "#7a4a2a", -8, -8));
    if (/nasi/i.test(n)) return piring + sebar(46, 22, function (i) { return '<ellipse rx="6" ry="3.5" fill="' + (i % 3 ? "#c9702c" : "#e08f3c") + '"/>'; }, 1) +
      lingkar(13, "#fff", -4, -3) + lingkar(6, "#f5b800", -4, -3) + '<g transform="translate(24 10)">' + lingkar(8, "#8cc56b") + lingkar(4, "#d8efc4") + "</g>" +
      '<g transform="translate(14 24)">' + lingkar(7, "#d9483b") + "</g>" + sebar(5, 26, daun, 4) + uap();
    if (/croissant/i.test(n)) return piring + '<g transform="rotate(-18)"><path d="M-32 12Q-24-24 0-24T32 12Q16-2 0-2T-32 12z" fill="#d9942f" stroke="#9a5f17" stroke-width="2"/><path d="M-16-16l5 16M0-23v20M16-16l-5 16" stroke="#9a5f17" stroke-width="2"/></g><g transform="translate(16 22)">' + lingkar(9, "#f3d36b") + "</g>";
    if (/kentang/i.test(n)) return lingkar(46, "#3a2a24") + sebar(22, 22, function () { return '<rect x="-18" y="-3.5" width="36" height="7" rx="2" fill="#f0c14b" stroke="#c9912a"/>'; }, 2) +
      '<g transform="translate(24 24)">' + lingkar(14, "#fff") + lingkar(10, "#c0392b") + "</g>";
    return piring;
  }

  function orangAtas(x, y, g, i, bawah, s) {
    var baju = ["#2f6f6a", "#3f5c99", "#b0566f", "#c8871a", "#6b4a8c"][i % 5];
    return '<g transform="translate(' + x.toFixed(1) + " " + y + ") scale(" + (bawah ? 1 : -1) * s + " " + (bawah ? 1 : -1) * s + ')" data-tamu="' + (bawah ? "depan" : "belakang") + '">' +
      '<rect x="-24" y="2" width="48" height="34" rx="10" fill="#3a2315"/>' +
      '<ellipse cy="8" rx="34" ry="18" fill="' + baju + '"/>' +
      '<path d="M-28 4Q-30-18-16-28M28 4Q30-18 16-28" fill="none" stroke="#e8b48a" stroke-width="8" stroke-linecap="round"/>' +
      (g === "p" ? '<ellipse cy="12" rx="17" ry="23" fill="#2b1a12"/>' + lingkar(18, "#2b1a12") + lingkar(5, "#d6455d", 11, -8) : lingkar(5, "#e8b48a", -16, 0) + lingkar(5, "#e8b48a", 16, 0) + lingkar(17, "#3a2315")) +
      "</g>";
  }

  function mejaAtas(daftar, jml, g1) {
    var atasN = Math.ceil(jml / 2), sisi = Math.max(atasN, 1), lebar = Math.min(96, 520 / sisi);
    var lm = Math.max(230, sisi * lebar + 36), lebihAda = 0;
    var d = Math.min(66, lebar * 0.68), sk = d / 94, so = Math.min(1, lebar / 76);
    var makan = daftar.filter(function (n) { return !adalahMinuman(n); }), minum = daftar.filter(adalahMinuman);
    var h = '<rect width="600" height="360" rx="14" fill="#f3e3cf"/><rect x="' + (300 - lm / 2) + '" y="66" width="' + lm + '" height="228" rx="20" fill="#6e4527"/>';
    for (var p = 1; p < 4; p++) h += '<path d="M' + (302 - lm / 2) + " " + (66 + p * 57) + "h" + (lm - 4) + '" stroke="#54331c" stroke-width="2"/>';
    var urut = 0;
    function hidang(x, y, skala, nama) {
      return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + skala.toFixed(2) + ')"><g class="aa-hidang" data-hidang="1" style="animation-delay:' + (urut++ * 0.12).toFixed(2) + 's">' + atasItem(nama) + "</g></g>";
    }
    for (var i = 0; i < jml; i++) {
      var bawah = i >= atasN, ke = bawah ? i - atasN : i, isi = bawah ? jml - atasN : atasN;
      var x = 300 + (ke - (isi - 1) / 2) * lebar, arah = bawah ? -1 : 1;
      var yp = bawah ? 252 : 108;
      h += orangAtas(x, bawah ? 316 : 44, i % 2 === 0 ? g1 : (g1 === "p" ? "l" : "p"), i, bawah, so);
      if (makan[i]) h += hidang(x, yp, sk, makan[i]);
      if (minum[i]) h += makan[i] ? hidang(x + d * 0.3, yp + arah * d * 0.65, sk * 0.7, minum[i]) : hidang(x, yp, sk * 0.85, minum[i]);
    }
    // pesanan lebih dari jumlah orang: ditaruh di tengah meja untuk dinikmati bersama
    var lebihan = makan.slice(jml).concat(minum.slice(jml)), muat = Math.min(lebihan.length, Math.max(1, Math.floor((lm - 50) / 46))), lw = (lm - 30) / Math.max(muat, 1);
    for (var k = 0; k < muat; k++) h += hidang(300 + (k - (muat - 1) / 2) * Math.min(lw, 60), 180, Math.min(0.45, lw / 110), lebihan[k]);
    if (lebihan.length > muat) h += '<text x="' + (292 + lm / 2) + '" y="185" text-anchor="end" font-size="14" font-weight="700" fill="#fff">+' + (lebihan.length - muat) + "</text>";
    return '<svg class="aa-atas" viewBox="0 0 600 360" role="img" aria-label="Meja dilihat dari atas dengan ' + jml + ' orang" style="display:none">' + h + "</svg>";
  }

  // ---- paket bawa pulang berlogo (foto kemasan + logo Rumah Maroon) ----
  function logo(x, y, r) {
    return '<image data-logo="1" href="gambar/logo-stiker.png" x="' + (x - r) + '" y="' + (y - r) + '" width="' + r * 2 + '" height="' + r * 2 + '"/>';
  }
  // jenis kemasan ditentukan dari nama menu yang dipesan
  function jenisKemasan(n) {
    if (adalahMinuman(n)) return "minum";
    if (/mie|spag|pasta|carbonara/i.test(n)) return "mie";
    if (/croissant|roti/i.test(n)) return "roti";
    return "kantong";
  }
  var UKURAN = {"kantong": [443, 523], "mie": [400, 313], "minum": [220, 471], "roti": [360, 428]};
  // hanya kemasan untuk menu yang dipesan yang ditampilkan, disusun di tengah
  function paketLogo(daftar) {
    var ada = ["minum", "kantong", "roti", "mie"].map(function (j) {
      return { j: j, q: daftar.filter(function (n) { return jenisKemasan(n) === j; }).length };
    }).filter(function (x) { return x.q; });
    var jarak = 14, lebar = ada.reduce(function (t, x) { return t + UKURAN[x.j][0] + jarak; }, -jarak);
    var tinggi = Math.max.apply(null, ada.map(function (x) { return UKURAN[x.j][1]; }));
    var s = Math.min(340 / lebar, 240 / tinggi), px = 180 - lebar * s / 2;
    return ada.map(function (x) {
      var w = UKURAN[x.j][0] * s, t = UKURAN[x.j][1] * s;
      var h = '<image data-logo="1" data-kemasan="' + x.j + '" href="gambar/bungkus-' + x.j + '.png" x="' + px.toFixed(1) + '" y="' + (290 - t).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + t.toFixed(1) + '"/>';
      if (x.q > 1) h += '<text x="' + (px + w / 2).toFixed(1) + '" y="318" text-anchor="middle" font-size="22" font-weight="700" fill="#7a1f2b">×' + x.q + "</text>";
      px += w + jarak * s;
      return h;
    }).join("");
  }

  var CSS = `
  .aa-lapis{overflow:hidden;position:fixed;inset:0;z-index:9999;background:rgba(20,6,8,.82);display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;font-family:Jost,system-ui,sans-serif}
  .aa-kotak{width:100%;max-width:560px;max-height:100%;display:flex;flex-direction:column;background:#2a1217;border:1px solid #d9a35a;border-radius:18px;padding:12px;text-align:center;color:#f3e6d3;box-sizing:border-box}
  .aa-kotak svg{width:100%;height:auto;min-height:0;flex:1 1 auto;display:block}
  .aa-teks{font-weight:700;margin:8px 0;min-height:1.4em}
  .aa-tutup{align-self:center;border:0;border-radius:99px;padding:10px 22px;background:#c8871a;color:#22130a;font-weight:700;cursor:pointer}
  .aa-pelayan{transform:translateX(-30px);transition:transform 3.5s linear}
  .aa-jalan .aa-pelayan{transform:translateX(62px)}
  .aa-kaki{transform-box:fill-box;transform-origin:top center}
  .aa-bergerak .aa-kaki{animation:aa-langkah .5s ease-in-out infinite alternate}
  .aa-bergerak .aa-kaki2{animation-delay:-.5s}
  .aa-item{opacity:0;transition:transform .7s ease,opacity .2s}
  .aa-sampai .aa-item{opacity:1;transform:translate(0,0)!important}
  .aa-bawaan{transition:opacity .4s .6s}.aa-sampai .aa-bawaan{opacity:0}
  .aa-suap{opacity:0}
  .aa-sampai .aa-suap{animation:aa-suap 1.8s ease-in-out 1.6s infinite both}
  @keyframes aa-suap{0%{opacity:1;transform:translate(0,0)}45%,60%{opacity:1;transform:translate(8px,-42px)}100%{opacity:1;transform:translate(0,0)}}
  .aa-hidang{animation:aa-turun .6s cubic-bezier(.3,1.4,.6,1) both}
  @keyframes aa-turun{from{opacity:0;transform:translateY(-40px) scale(1.4)}}
  .aa-ganti{align-self:center;margin:0 0 8px;border:1px solid #d9a35a;border-radius:99px;padding:8px 18px;background:none;color:#f3e6d3;font-weight:700;cursor:pointer}
  .aa-hp{padding:0}
  .aa-hp .aa-kotak{max-width:none;height:100%;height:100dvh;border:0;border-radius:0;justify-content:center;padding:12px 10px calc(12px + env(safe-area-inset-bottom,0px))}
  .aa-hp .aa-tutup,.aa-hp .aa-ganti{width:100%;min-height:48px}
  .aa-selesai{align-self:center;margin-bottom:10px;padding:10px 22px;border-radius:99px;background:#9fd6a8;color:#12351c;font-weight:700;font-size:20px;animation:aa-muncul .6s cubic-bezier(.2,1.8,.4,1) both}
  .aa-konfeti{position:absolute;top:-14px;width:9px;height:14px;pointer-events:none;animation:aa-gugur 2.4s linear both}
  @keyframes aa-muncul{from{transform:scale(0)}}
  @keyframes aa-gugur{to{transform:translateY(105vh) rotate(720deg)}}
  .aa-uap{animation:aa-uap 1.2s ease-in-out infinite}
  @keyframes aa-langkah{from{transform:rotate(22deg)}to{transform:rotate(-22deg)}}
  @keyframes aa-uap{50%{opacity:.2}}`;

  // khusus HP: tanda selesai dan konfeti
  function rayakan(el) {
    var j = document.createElement("div");
    j.className = "aa-selesai"; j.textContent = "✓ Pesanan selesai";
    el.querySelector(".aa-kotak").prepend(j);
    if (navigator.vibrate) navigator.vibrate(120);
    for (var i = 0; i < 40; i++) {
      var k = document.createElement("i");
      k.className = "aa-konfeti";
      k.style.cssText = "left:" + (i * 37) % 100 + "%;background:" + ["#e8b96a", "#d6455d", "#9fd6a8", "#f3e6d3"][i % 4] + ";animation-delay:" + (i % 10) * 0.08 + "s";
      el.appendChild(k);
    }
  }

  window.antarPesanan = function (o) {
    o = o || {};
    if (!document.getElementById("aa-css")) {
      var s = document.createElement("style"); s.id = "aa-css"; s.textContent = CSS; document.head.appendChild(s);
    }
    var jml = Math.max(1, Math.min(20, parseInt(o.orang, 10) || 1));
    var g1 = o.jenis === "p" || o.jenis === "l" ? o.jenis : tebak(o.nama);
    var daftar = [];
    (o.items || []).forEach(function (it) { for (var k = 0; k < it.q; k++) daftar.push(it.n); });

    var bungkus = !!o.bungkus;
    var minum = daftar.filter(adalahMinuman), makan = daftar.filter(function (n) { return !adalahMinuman(n); });
    var baris = bungkus ? 1 : Math.ceil(jml / 5), tinggi = Math.max(260, 30 + baris * 112);
    var atas = (tinggi - baris * 112) / 2, lantai = tinggi - 34, t = lantai - 220;
    var isiAdegan = "", nampan = "";

    if (bungkus) {
      var yc = 176;
      isiAdegan = orang(530, yc - 4, g1, 0) + '<rect x="190" y="' + yc + '" width="400" height="16" rx="5" fill="#8a5a34"/><rect x="200" y="' + (yc + 16) + '" width="380" height="' + (lantai - yc - 16) + '" fill="#6b4226"/>';
      isiAdegan += '<g class="aa-item" data-paket="1" style="transform:translateY(-30px)"><g transform="translate(232 55) scale(.42)">' + paketLogo(daftar) + "</g></g>";
      nampan = '<g transform="translate(88 83) scale(.2)">' + paketLogo(daftar) + "</g>";
    } else {
      var urut = 0;
      for (var b = 0; b < baris; b++) {
        var y = atas + b * 112 + 74, isi = Math.min(5, jml - b * 5), depan = "";
        var orangnya = "";
        for (var i = 0; i < isi; i++) {
          var idx = b * 5 + i, x = 230 + i * 80 + (5 - isi) * 40;
          // orang pertama = pemesan; teman-temannya bergantian
          orangnya += orang(x, y, idx % 2 === 0 ? g1 : (g1 === "p" ? "l" : "p"), idx);
          var f = makan.filter(function (_, k) { return k % jml === idx; }), d = minum.filter(function (_, k) { return k % jml === idx; });
          var isiPiring = "", lain = Math.max(0, f.length - 1) + Math.max(0, d.length - 1);
          var tunda = ' style="transform:translateY(-22px);transition-delay:' + Math.min(urut++ * 0.1, 1.5).toFixed(1) + 's"';
          if (f[0]) isiPiring += '<g transform="translate(' + (x - 8) + " " + (y + 20) + ')"><g class="aa-item" data-item="1"' + tunda + ">" + gambarItem(f[0]) + "</g></g>";
          if (d[0]) isiPiring += '<g transform="translate(' + (x + 19) + " " + (y + 21) + ')"><g class="aa-item" data-item="1"' + tunda + ">" + gambarItem(d[0]) + "</g></g>";
          if (lain) isiPiring += '<text class="aa-item" x="' + (x + 33) + '" y="' + (y + 8) + '" font-size="11" font-weight="700" fill="#7a1f2b">+' + lain + "</text>";
          if (f[0]) depan += '<ellipse data-piring="1" cx="' + (x - 8) + '" cy="' + (y + 19) + '" rx="19" ry="6" fill="#fff" stroke="#b9a58f" stroke-width="1.5"/>';
          depan += isiPiring;
          if (f[0] || d[0]) depan += '<g class="aa-suap" style="animation-delay:' + (idx % 5) * 0.23 + 's"><g transform="translate(' + (x - 19) + " " + (y + 6) + ')"><path d="M-7 14L0 0" stroke="#e8b48a" stroke-width="6" stroke-linecap="round"/>' +
            (f[0] ? '<path d="M0 0l9-5" stroke="#777" stroke-width="2"/><circle cx="10" cy="-6" r="2.6" fill="#c9702c"/>' : '<g transform="translate(5 2) scale(.7)">' + gambarItem(d[0]) + "</g>") + "</g></g>";
        }
        var mw = Math.max(170, isi * 80), mx = 390 - mw / 2;
        isiAdegan += orangnya + '<rect x="' + mx + '" y="' + y + '" width="' + mw + '" height="30" rx="6" fill="#8a5a34"/><rect x="' + mx + '" y="' + (y + 30) + '" width="' + mw + '" height="5" fill="#6b4226"/>' + depan;
      }
    }

    var pelayan = '<g class="aa-pelayan"><g transform="translate(0 ' + t + ')">' +
      '<rect class="aa-kaki" x="66" y="176" width="12" height="46" rx="6" fill="#222"/><rect class="aa-kaki aa-kaki2" x="82" y="176" width="12" height="46" rx="6" fill="#333"/>' +
      '<rect x="60" y="116" width="40" height="66" rx="14" fill="#fff"/><path d="M64 140h32v44H64z" fill="#7a1f2b"/>' +
      '<circle cx="80" cy="94" r="21" fill="#e8b48a"/><path d="M59 92q2-28 24-24 20 3 18 20-20-10-42 4z" fill="#3a2315"/>' +
      '<circle cx="90" cy="94" r="2.5" fill="#222"/><path d="M83 104q6 5 11-1" stroke="#222" stroke-width="2" fill="none"/>' +
      '<path d="M86 132l30 12" stroke="#e8b48a" stroke-width="9" stroke-linecap="round"/>' +
      '<g class="aa-bawaan">' + (bungkus ? nampan : '<rect x="100" y="141" width="48" height="6" rx="3" fill="#777"/>' + daftar.slice(0, 2).map(function (n, k) { return '<g transform="translate(' + (113 + k * 23) + ' 142)">' + gambarItem(n) + "</g>"; }).join("")) + "</g></g></g>";

    var el = document.createElement("div");
    el.className = "aa-lapis";
    el.innerHTML = '<div class="aa-kotak" role="dialog" aria-modal="true">' +
      '<svg viewBox="0 0 600 ' + tinggi + '" role="img" aria-label="Pelayan mengantar pesanan untuk ' + jml + ' orang">' +
      '<rect width="600" height="' + tinggi + '" rx="12" fill="#f3e3cf"/><rect y="' + lantai + '" width="600" height="34" fill="#b98a62"/>' +
      '<rect x="14" y="20" width="84" height="56" rx="6" fill="#7a1f2b"/><text x="56" y="54" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">BAR</text>' +
      isiAdegan + pelayan +
      '<text class="aa-label" x="390" y="' + (tinggi - 12) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#fff"></text></svg>' +
      '<div class="aa-teks" aria-live="polite"></div><button type="button" class="aa-ganti" hidden></button><button type="button" class="aa-tutup">Lewati</button></div>';
    el.querySelector("svg").insertAdjacentHTML("afterend", bungkus
      ? '<svg class="aa-atas" viewBox="0 0 360 340" role="img" aria-label="Paket bawa pulang Rumah Maroon" style="display:none"><rect width="360" height="340" rx="14" fill="#f3e3cf"/><ellipse cx="180" cy="290" rx="150" ry="14" fill="#d9c2a3"/><g class="aa-hidang">' + paketLogo(daftar) + "</g></svg>"
      : mejaAtas(daftar, jml, g1));
    var hp = window.innerWidth < 600;
    if (hp) {
      el.classList.add("aa-hp");
      var sv = el.querySelectorAll("svg");
      sv[0].setAttribute("viewBox", "40 0 560 " + tinggi);
      if (!bungkus) {
        var g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        g.setAttribute("transform", "translate(360 0) rotate(90)");
        while (sv[1].firstChild) g.appendChild(sv[1].firstChild);
        sv[1].appendChild(g);
        sv[1].setAttribute("viewBox", "0 0 360 600");
      }
    }
    document.body.appendChild(el);

    var teks = el.querySelector(".aa-teks"), tombol = el.querySelector(".aa-tutup");
    var tujuan = bungkus ? "Bawa pulang" : o.meja ? "Meja " + o.meja : "Reservasi " + (o.nama || "");
    el.querySelector(".aa-label").textContent = bungkus ? tujuan : tujuan + " · " + jml + " orang";
    teks.textContent = "Pelayan sedang mengantar pesanan untuk " + (o.nama || "pelanggan") + "...";
    el.getBoundingClientRect();
    el.classList.add("aa-jalan", "aa-bergerak");
    var ganti = el.querySelector(".aa-ganti"), tm2;
    function lihat(atasKah) {
      var s = el.querySelectorAll("svg");
      s[0].style.display = atasKah ? "none" : ""; s[1].style.display = atasKah ? "" : "none";
      ganti.textContent = atasKah ? "Lihat pelanggan" : bungkus ? "Lihat paket" : "Lihat meja dari atas";
      ganti.onclick = function () { lihat(!atasKah); };
    }
    var tm = setTimeout(function () {
      el.classList.remove("aa-bergerak");
      el.classList.add("aa-sampai");
      teks.textContent = bungkus ? "Paketmu sudah siap dibawa pulang. Terima kasih, " + (o.nama || "") + "!" : "Pesanan sudah ada di meja. Selamat menikmati, " + (o.nama || "") + "!";
      tombol.textContent = bungkus ? "Ambil paket" : "Terima pesanan";
      ganti.hidden = false; lihat(false); tm2 = setTimeout(function () { lihat(true); }, hp || bungkus ? 2000 : 3000); ganti.onclick = function () { clearTimeout(tm2); lihat(true); };
      if (hp) rayakan(el);
    }, 3600);
    tombol.onclick = function () { clearTimeout(tm); clearTimeout(tm2); el.remove(); if (o.selesai) o.selesai(); };
  };
})();
