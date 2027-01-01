/* Ikon metode bayar, animasi, dan bunyi pembayaran berhasil.
   Punya file logo resmi? Simpan sebagai gambar/bayar/<cash|debit|qris|gopay|ovo|dana|shopeepay>.png */
(function () {
var svg = function (d) { return '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' + d + '</svg>'; };
var IKON = {
  cash: svg('<rect x="4" y="12" width="40" height="24" rx="4"/><circle cx="24" cy="24" r="6"/><path d="M10 18v0M38 30v0"/>'),
  debit: svg('<rect x="4" y="10" width="40" height="28" rx="5"/><path d="M4 18h40M11 30h10"/>'),
  qris: svg('<path d="M6 6h14v14H6zM28 6h14v14H28zM6 28h14v14H6zM28 28h5v5h-5zM38 38h4v4h-4zM42 28v3M28 42h3"/>'),
  ewallet: svg('<rect x="12" y="4" width="24" height="40" rx="6"/><path d="M18 22h12v10H18zM18 22l9-6 3 6M21 39h6"/>')
};
var ada = {};
['cash', 'debit', 'qris', 'gopay', 'ovo', 'dana', 'shopeepay'].forEach(function (k) {
  var im = new Image(); im.onload = function () { ada[k] = im.src; }; im.src = 'gambar/bayar/' + k + '.png';
});
function hias() {
  document.querySelectorAll('#pm [data-k]').forEach(function (b, i) {
    if (b.querySelector('.pi')) return;
    var k = b.dataset.k, s = document.createElement('span');
    s.className = 'pi'; s.style.animationDelay = i * .08 + 's';
    s.innerHTML = ada[k] ? '<img src="' + ada[k] + '" alt="">' : IKON[k] || IKON.ewallet;
    b.prepend(s);
  });
}
new MutationObserver(hias).observe(document.getElementById('flow'), {childList: true, subtree: true});
var audio;
window.addEventListener('click', function (e) {
  if (!e.target.closest || !e.target.closest('#pb')) return;
  var A = window.AudioContext || window.webkitAudioContext;
  if (A) { audio = audio || new A(); audio.resume(); }
}, true);
window.notifBayar = function () {
  if (audio) [660, 880, 1320].forEach(function (f, i) {
    var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .14;
    o.frequency.value = f; g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(.35, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + .45);
    o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + .5);
  });
  if (navigator.vibrate) navigator.vibrate([100, 60, 100]);
  var n = document.createElement('div');
  n.className = 'lunas'; n.setAttribute('role', 'status');
  n.innerHTML = svg('<circle cx="24" cy="24" r="20"/><path class="cek" pathLength="1" d="M14 25l7 7 14-15"/>') + '<b>Pembayaran berhasil</b>';
  document.body.appendChild(n); setTimeout(function () { n.remove(); }, 3200);
};
var css = document.createElement('style');
css.textContent = `
#pm .pi{display:block;width:46px;height:46px;margin:0 auto 6px;color:#e8b96a;animation:pi-masuk .5s cubic-bezier(.3,1.6,.5,1) both}
#pm .pi svg,#pm .pi img{width:100%;height:100%;object-fit:contain}
#pm [aria-pressed=true] .pi{color:inherit;animation:pi-goyang 1.1s ease-in-out infinite}
.lunas{position:fixed;z-index:12000;left:50%;top:18px;transform:translateX(-50%);display:flex;align-items:center;gap:12px;padding:14px 22px;border-radius:99px;background:#1f6b43;color:#fff;box-shadow:0 10px 30px #000a;white-space:nowrap;animation:lunas .5s cubic-bezier(.3,1.5,.5,1)}
.lunas svg{width:36px;height:36px}.lunas .cek{stroke-dasharray:1;stroke-dashoffset:1;animation:cek .6s .35s forwards}
@keyframes pi-masuk{from{opacity:0;transform:rotateY(90deg) scale(.5)}}
@keyframes pi-goyang{50%{transform:translateY(-6px) scale(1.12) rotate(-6deg)}}
@keyframes lunas{from{opacity:0;translate:0 -80px}}
@keyframes cek{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){#pm .pi,.lunas{animation:none!important}.lunas .cek{animation:none;stroke-dashoffset:0}}`;
document.head.appendChild(css);
})();
