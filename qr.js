// qr.js — membuat kode QR berwarna maroon dari alamat situs, bisa diunduh sebagai PNG atau dicetak.
const $=s=>document.querySelector(s),MAROON='#6e1423';
const u=$('#u'),c=$('#c'),m=$('#m');
// Bila dibuka dari situs yang sudah di-deploy, alamat terisi otomatis ke halaman login situs itu.
if(/^https?:$/.test(location.protocol))u.value=new URL('index.html',location.href).href;
function draw(){
 const url=u.value.trim(),x=c.getContext('2d');m.textContent='';
 if(!/^https?:\/\/.+\..+/.test(url)){m.textContent='Isi alamat lengkap yang diawali https://';x.clearRect(0,0,c.width,c.height);return}
 let q;try{q=qrcode(0,'H');q.addData(url);q.make()}catch(e){m.textContent='Alamat terlalu panjang untuk dibuat kode QR.';return}
 const n=q.getModuleCount(),px=10,qz=3,S=(n+qz*2)*px,H=S+110;c.width=S;c.height=H;
 x.fillStyle='#fff';x.fillRect(0,0,S,H);x.fillStyle=MAROON;
 for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect((k+qz)*px,(r+qz)*px,px,px);
 x.textAlign='center';x.font='600 34px "Cormorant Garamond",Georgia,serif';x.fillText('RUMAH MAROON',S/2,S+38);
 x.fillStyle='#6b5a5e';x.font='400 20px Jost,system-ui,sans-serif';x.fillText('Pindai untuk memesan',S/2,S+72);
}
u.oninput=draw;
$('#dl').onclick=()=>{if(!c.width||m.textContent)return;c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='barcode-rumah-maroon.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)})};
$('#pr').onclick=()=>print();
(document.fonts?document.fonts.ready:Promise.resolve()).then(draw);
