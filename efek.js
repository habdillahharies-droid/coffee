/* Efek: animasi masuk dan animasi saat memilih menu. */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var css = document.createElement("style");
  css.textContent = `
  .in-lapis{position:fixed;inset:0;z-index:10000;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 45%,#6e1423,#1a0f12 70%);cursor:pointer;clip-path:circle(150% at 50% 50%);transition:clip-path .8s cubic-bezier(.7,0,.3,1)}
  .in-lapis.tutup{clip-path:circle(0 at 50% 50%);pointer-events:none}
  .in-lapis svg{width:min(240px,60vw);overflow:visible}
  .in-garis{fill:none;stroke:#e8b96a;stroke-width:5;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;animation:in-gambar 1s ease forwards}
  .in-isi{transform:translateY(90px);animation:in-tuang 1.1s .7s ease-out forwards}
  .in-uap{opacity:0;animation:in-uap 1.4s ease-in-out infinite}
  .in-nama{display:flex;flex-wrap:wrap;justify-content:center;font:500 clamp(28px,7vw,52px) "Cormorant Garamond",Georgia,serif;letter-spacing:.12em;color:#f3e6d3;margin-top:22px}
  .in-nama span{white-space:pre;opacity:0;animation:in-huruf .6s cubic-bezier(.2,1.6,.4,1) forwards}
  .in-biji{position:absolute;top:-30px;width:12px;height:18px;border-radius:50%;background:linear-gradient(100deg,#8a5a34 45%,#2a160c 50%,#8a5a34 55%);animation:in-jatuh linear forwards}
  @keyframes in-gambar{to{stroke-dashoffset:0}}
  @keyframes in-tuang{to{transform:translateY(0)}}
  @keyframes in-uap{0%{opacity:0;transform:translateY(8px)}50%{opacity:.9}100%{opacity:0;transform:translateY(-16px)}}
  @keyframes in-huruf{from{opacity:0;transform:translateY(-40px) rotate(-25deg)}to{opacity:1;transform:none}}
  @keyframes in-jatuh{to{transform:translateY(110vh) rotate(540deg)}}
  .mgrid .card{animation:ef-kartu .6s cubic-bezier(.2,1.2,.4,1) both;transition:transform .25s,box-shadow .25s}
  .mgrid .card:nth-child(2n){animation-delay:.08s}.mgrid .card:nth-child(3n){animation-delay:.16s}
  .mgrid .card:hover{transform:translateY(-6px) rotate(-.6deg);box-shadow:0 16px 34px #000a}
  .mgrid .card .ph img{transition:transform .6s}.mgrid .card:hover .ph img{transform:scale(1.12) rotate(1.5deg)}
  @keyframes ef-kartu{from{opacity:0;transform:perspective(700px) rotateY(75deg) translateY(30px)}}
  .ef{position:fixed;z-index:9000;pointer-events:none;left:0;top:0}
  .ef-foto{width:90px;height:90px;border-radius:50%;object-fit:cover;border:3px solid #e8b96a;box-shadow:0 0 26px #e8b96a}
  .ef-teks{font:700 18px Jost,system-ui,sans-serif;color:#fff;text-shadow:0 2px 6px #000;white-space:nowrap}
  .ef-cangkir{position:fixed;right:16px;bottom:16px;z-index:8000;width:72px;height:72px;border-radius:50%;border:2px solid #e8b96a;background:#4a1a26;color:#f3e6d3;cursor:pointer;font-size:30px;box-shadow:0 8px 24px #000b}
  .ef-cangkir b{position:absolute;top:-6px;right:-4px;min-width:26px;border-radius:99px;background:#c8871a;color:#22130a;font:700 14px/26px Jost,system-ui,sans-serif}`;
  document.head.appendChild(css);

  // ---- animasi masuk ----
  var intro = document.createElement("div");
  intro.className = "in-lapis";
  intro.setAttribute("role", "img");
  intro.setAttribute("aria-label", "Selamat datang di Rumah Maroon");
  var huruf = "RUMAH MAROON".split("").map(function (c, i) { return '<span style="animation-delay:' + (1 + i * 0.07) + 's">' + c + "</span>"; }).join("");
  var biji = "";
  for (var i = 0; i < 22; i++) biji += '<i class="in-biji" style="left:' + (i * 4.6 + 1) + "%;animation-duration:" + (1.8 + (i % 5) * 0.3) + "s;animation-delay:" + ((i * 7) % 11) * 0.12 + 's"></i>';
  intro.innerHTML = biji + '<svg viewBox="0 0 200 180" aria-hidden="true"><defs><clipPath id="in-c"><path d="M45 70h100v38q0 46-50 46t-50-46z"/></clipPath></defs>' +
    '<g clip-path="url(#in-c)"><rect class="in-isi" x="40" y="80" width="112" height="90" fill="#c8871a"/></g>' +
    '<path class="in-garis" pathLength="1" d="M45 70h100v38q0 46-50 46t-50-46zM145 82q32-2 28 22t-35 24M30 168h132"/>' +
    '<path class="in-garis in-uap" pathLength="1" style="stroke-dashoffset:0;animation:in-uap 1.4s .9s ease-in-out infinite" d="M70 55q-14-14 0-28t0-24M95 55q-14-14 0-28t0-24M120 55q-14-14 0-28t0-24"/></svg>' +
    '<div class="in-nama">' + huruf + "</div>";
  document.body.appendChild(intro);
  function buka() { intro.classList.add("tutup"); setTimeout(function () { intro.remove(); }, 850); }
  intro.onclick = buka;
  setTimeout(buka, 3200);

  // ---- animasi memilih menu ----
  var cangkir = document.createElement("button");
  cangkir.type = "button"; cangkir.className = "ef-cangkir"; cangkir.hidden = true;
  cangkir.setAttribute("aria-label", "Lihat pesanan");
  cangkir.innerHTML = "☕<b>0</b>";
  cangkir.onclick = function () { var s = document.querySelector(".msum"); if (s) s.scrollIntoView({ behavior: "smooth", block: "center" }); };
  document.body.appendChild(cangkir);
  var flow = document.getElementById("flow");
  function hitung() {
    var n = 0;
    document.querySelectorAll("#ml .tot span:first-child").forEach(function (s) { n += parseInt(s.textContent, 10) || 0; });
    cangkir.querySelector("b").textContent = n;
    cangkir.hidden = !document.getElementById("mg") || !n;
  }
  new MutationObserver(hitung).observe(flow, { childList: true, subtree: true });
  hitung();

  function terbang(el, x0, y0, dx, dy, lama, akhir) {
    el.classList.add("ef");
    document.body.appendChild(el);
    el.animate([
      { transform: "translate(" + x0 + "px," + y0 + "px) scale(1) rotate(0deg)", opacity: 1 },
      { transform: "translate(" + (x0 + dx * 0.4) + "px," + (y0 + Math.min(dy, 0) - 110) + "px) scale(1.35) rotate(360deg)", opacity: 1, offset: 0.45 },
      { transform: "translate(" + (x0 + dx) + "px," + (y0 + dy) + "px) scale(.25) rotate(900deg)", opacity: 0.7 }
    ], { duration: lama, easing: "cubic-bezier(.45,.05,.4,1)" }).onfinish = function () { el.remove(); if (akhir) akhir(); };
  }
  function ledakan(x, y, jenis) {
    for (var i = 0; i < 16; i++) {
      var p = document.createElement("i"), a = i / 16 * 6.283, r = 60 + (i % 3) * 28;
      p.className = "ef";
      p.style.cssText = jenis === "Kopi" ? "width:10px;height:15px;border-radius:50%;background:linear-gradient(100deg,#c28f5c 44%,#2a160c 50%,#c28f5c 56%)"
        : jenis === "Non-kopi" ? "width:14px;height:14px;border-radius:50%;border:2px solid #9fd6a8;background:#ffffff33"
        : "width:12px;height:12px;background:#f0c14b;clip-path:polygon(50% 0,63% 37%,100% 50%,63% 63%,50% 100%,37% 63%,0 50%,37% 37%)";
      document.body.appendChild(p);
      p.animate([
        { transform: "translate(" + x + "px," + y + "px) scale(1.4)", opacity: 1 },
        { transform: "translate(" + (x + Math.cos(a) * r) + "px," + (y + Math.sin(a) * r + (jenis === "Non-kopi" ? -60 : 30)) + "px) scale(.4) rotate(400deg)", opacity: 0 }
      ], { duration: 900, easing: "cubic-bezier(.2,.8,.4,1)" }).onfinish = (function (q) { return function () { q.remove(); }; })(p);
    }
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest('.mgrid [data-d="1"]');
    if (!b) return;
    var kartu = b.closest(".card"), img = kartu.querySelector("img"), r = b.getBoundingClientRect();
    var jenis = kartu.querySelector(".tag").textContent;
    ledakan(r.left, r.top, jenis);
    var teks = document.createElement("div");
    teks.className = "ef ef-teks"; teks.textContent = "+1 " + b.dataset.n;
    document.body.appendChild(teks);
    teks.animate([{ transform: "translate(" + (Math.max(8, r.left - 170)) + "px," + (r.top - 20) + "px)", opacity: 1 }, { transform: "translate(" + (Math.max(8, r.left - 170)) + "px," + (r.top - 100) + "px)", opacity: 0 }], { duration: 1100 }).onfinish = function () { teks.remove(); };
    kartu.animate([{ transform: "scale(1)" }, { transform: "scale(.94) rotate(-2deg)" }, { transform: "scale(1.05) rotate(2deg)" }, { transform: "scale(1)" }], { duration: 450 });
    if (!img) return;
    var k = img.getBoundingClientRect(), foto = document.createElement("img");
    foto.src = img.src; foto.alt = ""; foto.className = "ef-foto";
    var x0 = k.left + k.width / 2 - 45, y0 = k.top + k.height / 2 - 45;
    var tx = innerWidth - 97, ty = innerHeight - 97;
    terbang(foto, x0, y0, tx - x0, ty - y0, 950, function () {
      cangkir.animate([{ transform: "scale(1)" }, { transform: "scale(1.4) rotate(-15deg)" }, { transform: "scale(.9) rotate(10deg)" }, { transform: "scale(1)" }], { duration: 500 });
    });
  }, true);
})();
