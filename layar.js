/* Tombol ke atas, layar penuh (laptop), dan penyesuaian ukuran layar. */
(function () {
function tombol(kelas, teks, label, aksi) {
  var b = document.createElement('button');
  b.type = 'button'; b.className = kelas; b.textContent = teks; b.setAttribute('aria-label', label); b.title = label; b.onclick = aksi;
  document.body.appendChild(b); return b;
}
var atas = tombol('ke-atas', '↑', 'Kembali ke atas', function () { window.scrollTo({top: 0, behavior: 'smooth'}); document.querySelector('main').scrollTo({top: 0, behavior: 'smooth'}); });
document.addEventListener('scroll', function (e) {
  var y = e.target === document ? window.scrollY : e.target.tagName === 'MAIN' ? e.target.scrollTop : null;
  if (y !== null) atas.classList.toggle('muncul', y > 300);
}, true);
var d = document.documentElement;
if (d.requestFullscreen) tombol('penuh', '⛶', 'Layar penuh', function () { document.fullscreenElement ? document.exitFullscreen() : d.requestFullscreen(); });
var css = document.createElement('style');
css.textContent = `
.porsi{border-bottom:1px solid var(--line);padding:6px 0 10px}
.porsi-atur{display:flex;align-items:center;gap:10px}
.porsi-atur button{min-height:40px;min-width:40px;border-radius:99px;border:1px solid #d9a35a;background:none;color:inherit;font:inherit;cursor:pointer;padding:0 14px}
.porsi-atur .tambah{margin-left:auto;background:#d9a35a;color:#2a1217;font-weight:700}
.ke-atas,.penuh{position:fixed;z-index:900;width:48px;height:48px;border-radius:50%;border:0;background:#d9a35a;color:#2a1217;font-size:24px;cursor:pointer;box-shadow:0 6px 18px #0008;right:calc(16px + env(safe-area-inset-right,0px))}
.ke-atas{bottom:calc(20px + env(safe-area-inset-bottom,0px));opacity:0;visibility:hidden;transform:translateY(20px);transition:.25s}
.ke-atas.muncul{opacity:1;visibility:visible;transform:none}
.penuh{display:none;bottom:80px}
/* HP: Android dan iPhone */
@media (max-width:760px){
  html,body{overflow-x:hidden;-webkit-text-size-adjust:100%}
  img,canvas{max-width:100%}
  input,select,textarea{font-size:16px!important}
  .btn,.tab,.stp button{min-height:44px}
  .box{padding:18px;border-radius:20px}
  .ke-atas{bottom:calc(88px + env(safe-area-inset-bottom,0px))}
  #racik{width:calc(100vw - 16px);max-width:none;max-height:92dvh;overflow:auto}
}
@media (max-width:430px){.pay,.pgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.lunas{font-size:14px;padding:10px 16px}}
@media (max-width:340px){.pay,.pgrid{grid-template-columns:1fr}.porsi-atur{flex-wrap:wrap}}
/* Laptop dan desktop: pakai seluruh lebar */
@media (min-width:1101px){
  .penuh{display:block}
  .pwrap{max-width:none}
  .mwrap{grid-template-columns:minmax(0,1fr) 380px}
  .msum{position:sticky;top:16px;max-height:calc(100dvh - 32px);overflow:auto}
}
@media (min-width:1600px){.mgrid{grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}}`;
document.head.appendChild(css);
})();
