/* Animasi pelayan mengantar pesanan.
   Pakai: antarPesanan({ meja: 3, item: "Kopi Susu", selesai: function(){} }); */
(function () {
  var CSS = `
  .aa-lapis{position:fixed;inset:0;z-index:9999;background:rgba(30,8,10,.72);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;font-family:Jost,system-ui,sans-serif}
  .aa-kotak{width:100%;max-width:640px;background:#2a1217;border:1px solid #d9a35a;border-radius:18px;padding:16px;text-align:center;color:#f3e6d3}
  .aa-kotak svg{width:100%;height:auto;display:block}
  .aa-teks{font-weight:700;margin:8px 0 12px;min-height:1.4em}
  .aa-tutup{border:0;border-radius:99px;padding:10px 22px;background:#c8871a;color:#22130a;font-weight:700;cursor:pointer}
  .aa-pelayan{transform:translateX(0);transition:transform 4s linear}
  .aa-jalan .aa-pelayan{transform:translateX(300px)}
  .aa-kaki{transform-box:fill-box;transform-origin:top center}
  .aa-bergerak .aa-kaki{animation:aa-langkah .5s ease-in-out infinite alternate}
  .aa-bergerak .aa-kaki2{animation-delay:-.5s}
  .aa-nampan{transition:transform .8s ease}
  .aa-sampai .aa-nampan{transform:translate(62px,32px)}
  .aa-hati{opacity:0;transition:opacity .5s .8s}
  .aa-sampai .aa-hati{opacity:1}
  .aa-uap{animation:aa-uap 1.2s ease-in-out infinite}
  @keyframes aa-langkah{from{transform:rotate(22deg)}to{transform:rotate(-22deg)}}
  @keyframes aa-uap{50%{opacity:.2;transform:translateY(-4px)}}`;

  var SVG = `<svg viewBox="0 0 600 260" role="img" aria-label="Pelayan mengantar pesanan ke pelanggan">
    <rect width="600" height="260" rx="12" fill="#f3e3cf"/><rect y="220" width="600" height="40" fill="#b98a62"/>
    <rect x="30" y="50" width="90" height="70" rx="6" fill="#7a1f2b"/><text x="75" y="91" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">BAR</text>
    <!-- pelanggan -->
    <g><rect x="530" y="140" width="12" height="80" fill="#6b4226"/><circle cx="510" cy="112" r="22" fill="#e8b48a"/>
      <path d="M488 108q4-30 30-22 20 6 12 30-8-18-42-8z" fill="#2b1a12"/><rect x="490" y="134" width="40" height="56" rx="14" fill="#2f6f6a"/>
      <rect x="470" y="180" width="56" height="14" rx="7" fill="#33415c"/><rect x="470" y="188" width="12" height="32" fill="#33415c"/>
      <circle cx="501" cy="110" r="2.5" fill="#222"/><path d="M498 122q7 6 13 0" stroke="#222" stroke-width="2" fill="none"/></g>
    <!-- meja -->
    <rect x="405" y="166" width="78" height="9" rx="4" fill="#6b4226"/><rect x="440" y="175" width="8" height="45" fill="#6b4226"/>
    <text class="aa-meja" x="444" y="240" text-anchor="middle" font-size="14" font-weight="700" fill="#fff"></text>
    <g class="aa-hati"><path d="M510 70c-22-14-16-32-4-30 3 0 4 3 4 5 0-2 1-5 4-5 12-2 18 16-4 30z" fill="#d6455d"/></g>
    <!-- pelayan -->
    <g class="aa-pelayan">
      <rect class="aa-kaki" x="66" y="176" width="12" height="46" rx="6" fill="#222"/><rect class="aa-kaki aa-kaki2" x="82" y="176" width="12" height="46" rx="6" fill="#333"/>
      <rect x="60" y="116" width="40" height="66" rx="14" fill="#fff"/><path d="M64 140h32v44H64z" fill="#7a1f2b"/>
      <circle cx="80" cy="94" r="21" fill="#e8b48a"/><path d="M59 92q2-28 24-24 20 3 18 20-20-10-42 4z" fill="#3a2315"/>
      <circle cx="90" cy="94" r="2.5" fill="#222"/><path d="M83 104q6 5 11-1" stroke="#222" stroke-width="2" fill="none"/>
      <path d="M86 132l30 12" stroke="#e8b48a" stroke-width="9" stroke-linecap="round"/>
      <g class="aa-nampan"><rect x="100" y="141" width="44" height="6" rx="3" fill="#555"/>
        <path d="M112 123h20l-3 18h-14z" fill="#fff" stroke="#7a1f2b" stroke-width="2"/><path d="M132 127q10 4-1 10" fill="none" stroke="#7a1f2b" stroke-width="2"/>
        <path class="aa-uap" d="M118 118q-5-6 0-11M126 118q-5-6 0-11" fill="none" stroke="#a08a7a" stroke-width="2"/></g>
    </g></svg>`;

  window.antarPesanan = function (o) {
    o = o || {};
    if (!document.getElementById("aa-css")) {
      var s = document.createElement("style"); s.id = "aa-css"; s.textContent = CSS; document.head.appendChild(s);
    }
    var el = document.createElement("div");
    el.className = "aa-lapis";
    el.innerHTML = '<div class="aa-kotak" role="dialog" aria-modal="true">' + SVG +
      '<div class="aa-teks" aria-live="polite"></div><button type="button" class="aa-tutup">Lewati</button></div>';
    document.body.appendChild(el);
    var teks = el.querySelector(".aa-teks"), tombol = el.querySelector(".aa-tutup");
    var tujuan = o.tujuan || ("meja " + (o.meja || 1)), item = o.item || "pesananmu";
    el.querySelector(".aa-meja").textContent = o.tujuan ? o.tujuan : "Meja " + (o.meja || 1);
    teks.textContent = "Pelayan sedang mengantar " + item + " ke " + tujuan + "...";
    el.getBoundingClientRect();
    el.classList.add("aa-jalan", "aa-bergerak");
    var t = setTimeout(function () {
      el.classList.remove("aa-bergerak");
      el.classList.add("aa-sampai");
      teks.textContent = "Pesanan sudah sampai. Selamat menikmati!";
      tombol.textContent = "Terima pesanan";
    }, 4100);
    tombol.onclick = function () { clearTimeout(t); el.remove(); if (o.selesai) o.selesai(); };
  };
})();
