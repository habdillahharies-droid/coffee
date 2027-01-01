/* Pesanan dilihat dari atas sambil dimakan, animasi menu, dan efek bintang. */
(function () {
var tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
var cari = function (n) { return ITEMS.find(function (i) { return i.n === n; }); };
window.Makan = function (el, items, bungkus) {
  if (el.innerHTML) return;
  var daftar = [];
  items.forEach(function (it) {
    var m = cari(it.n);
    (m && m.c === 'Paket' ? m.d.split(' + ') : [it.n]).forEach(function (n) { daftar.push({n: n, q: it.q}); });
  });
  el.innerHTML = '<p>' + (bungkus ? 'Dinikmati di rumah' : 'Dinikmati di meja') + '</p><div class="mkn-grid">' + daftar.map(function (x) {
    var m = cari(x.n), minum = m && m.c !== 'Makanan', gigit = '';
    if (minum) gigit = '<i class="surut"></i><i class="sedotan"></i>';
    else for (var k = 0; k < 7; k++) { var a = 1.9 - k * .55; gigit += '<i class="gigit" style="left:' + (50 + Math.cos(a) * 40) + '%;top:' + (50 + Math.sin(a) * 40) + '%;animation-delay:' + (.6 + k * .55) + 's"></i>'; }
    return '<figure><div class="mkn-piring"><img src="' + photo(x.n) + '" alt="' + esc(x.n) + '">' + gigit + '</div>' +
      '<div class="mkn-suap">' + (minum ? '' : '<b>🍴</b>') + '<span></span></div><figcaption>' + esc(x.n) + ' ×' + x.q + '</figcaption></figure>';
  }).join('') + '</div>';
};
var css = document.createElement('style');
css.textContent = `
.aa-kotak{max-height:94dvh;overflow:auto}
.mkn{background:#6e4527;border-radius:14px;padding:10px;color:#fff}.mkn p{margin:0 0 8px}
.mkn-grid{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.mkn figure{margin:0;width:140px;animation:mk-muncul .6s cubic-bezier(.2,1.5,.4,1) both}.mkn figcaption{font-size:13px}
.mkn-piring{position:relative;width:136px;height:136px;border-radius:50%;overflow:hidden;border:7px solid #f7f0e6;box-sizing:border-box;box-shadow:0 8px 16px #0007}
.mkn-piring img{width:100%;height:100%;object-fit:cover}
.gigit{position:absolute;width:44px;height:44px;margin:-22px;border-radius:50%;background:#f7f0e6;transform:scale(0);animation:mk-gigit .3s forwards}
.surut{position:absolute;inset:0;background:#f7f0e6cc;transform-origin:top;transform:scaleY(0);animation:mk-surut 5s .8s forwards}
.sedotan{position:absolute;left:58%;top:-5%;width:10px;height:60%;border-radius:5px;background:#a32642;transform:rotate(30deg)}
.mkn-suap{position:relative;height:58px}
.mkn-suap span{position:absolute;left:50px;bottom:0;width:36px;height:36px;border-radius:50%;background:radial-gradient(#3a2315 55%,#e8b48a 58%);animation:mk-kunyah .55s infinite alternate}
.mkn-suap b{position:absolute;left:86px;top:0;font-size:24px;animation:mk-suap 1.1s infinite ease-in-out}
.mk,.paket,.kotak,.ordp figure,#flow .box,.struk{animation:mk-muncul .6s cubic-bezier(.2,1.3,.4,1) both}
.mk:nth-child(2n),.kotak:nth-child(2n){animation-delay:.1s}.mk:nth-child(3n),.kotak:nth-child(3n){animation-delay:.2s}
.mk img,.mgrid .ph img,.ordp img{animation:mk-napas 4s ease-in-out infinite alternate}
.mk,.kotak{position:relative;overflow:hidden}
.mk::after,.kotak::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 40%,#fff4 50%,transparent 60%);transform:translateX(-120%);animation:mk-kilau 4s infinite}
.sk-uang{animation:mk-muncul .6s .5s both}.sk-kembali{animation:mk-muncul .6s 1.4s both}
.stars button.on{animation:mk-bintang .6s;text-shadow:0 0 14px #ffd34d}
.mk-star{position:fixed;z-index:11000;pointer-events:none;color:#ffd34d;text-shadow:0 0 10px #ffb300;left:0;top:0}
@keyframes mk-muncul{from{opacity:0;transform:translateY(24px) scale(.85)}}
@keyframes mk-napas{to{scale:1.08}}
@keyframes mk-kilau{60%,100%{transform:translateX(120%)}}
@keyframes mk-gigit{to{transform:scale(1)}}
@keyframes mk-surut{to{transform:scaleY(.85)}}
@keyframes mk-kunyah{to{scale:1.12}}
@keyframes mk-suap{50%{transform:translate(-32px,30px) rotate(-40deg)}}
@keyframes mk-bintang{40%{transform:scale(1.7) rotate(72deg)}}
@media (prefers-reduced-motion:reduce){.mk,.kotak,.mkn *,.mk img,.mgrid .ph img,.ordp img,.mk::after,.kotak::after{animation:none!important}}`;
document.head.appendChild(css);
function bintang(x, y, n, jauh) {
  if (tenang) return;
  for (var i = 0; i < n; i++) (function (i) {
    var p = document.createElement('i'), a = i / n * 6.283, r = jauh * (.5 + Math.random() * .7);
    p.className = 'mk-star'; p.textContent = '★'; p.style.fontSize = (14 + Math.random() * 22) + 'px';
    document.body.appendChild(p);
    p.animate([{transform: 'translate(' + x + 'px,' + y + 'px) scale(.3)', opacity: 1}, {transform: 'translate(' + (x + Math.cos(a) * r) + 'px,' + (y + Math.sin(a) * r) + 'px) rotate(300deg) scale(1.3)', opacity: 0}], {duration: 1200, easing: 'cubic-bezier(.2,.8,.4,1)'}).onfinish = function () { p.remove(); };
  })(i);
}
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('.stars button, #rs');
  if (!b) return;
  var r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top;
  if (b.id !== 'rs') return bintang(x, y, 6 + 3 * b.dataset.v, 110);
  if (document.querySelectorAll('.stars button.on').length && [].every.call(document.querySelectorAll('.stars'), function (s) { return s.querySelector('.on'); }))
    [0, 250, 500].forEach(function (d, k) { setTimeout(function () { bintang(innerWidth * (.25 + k * .25), innerHeight * .4, 30, 220); }, d); });
}, true);
})();
