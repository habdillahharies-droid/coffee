// admin.js — dashboard admin MODE DEMO: baca pesanan dari demo-store.js, setujui selesai, lihat uang masuk dan data pelanggan.
const $=s=>document.querySelector(s),esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
let flt='semua';
const wkt=t=>new Date(t).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const bdg=s=>s==='selesai'?'<span class="bdg ok">Selesai</span>':'<span class="bdg wait">Diproses</span>';
const its=o=>o.items.map(i=>esc(i.q)+'× '+esc(i.n)).join('<br>');
function draw(){
 const all=LS.all().sort((a,b)=>b.dibuat-a.dibuat);
 let masuk=0,tunda=0;all.forEach(o=>o.status==='selesai'?masuk+=o.total:tunda+=o.total);
 const proses=all.filter(o=>o.status!=='selesai').length,list=all.filter(o=>flt==='semua'||o.status===flt);
 const cu={};all.forEach(o=>{const k=(o.nama+'|'+o.hp).toLowerCase(),c=cu[k]=cu[k]||{nama:o.nama,hp:o.hp,n:0,w:0,sum:0};c.n++;o.status==='selesai'?c.sum+=o.total:c.w++});
 const f=[['semua','Semua'],['diproses','Diproses'],['selesai','Selesai']];
 $('#v').innerHTML=
 `<div class="astats"><div class="box"><span class="note">Uang masuk (pesanan selesai)</span><b>${rp(masuk)}</b></div>
 <div class="box"><span class="note">Uang menunggu (masih diproses)</span><b>${rp(tunda)}</b></div>
 <div class="box"><span class="note">Pesanan diproses</span><b>${proses} <small style="font-size:18px;color:var(--muted)">dari ${all.length}</small></b></div></div>
 <div class="box wide"><h3>Data pesanan</h3><div class="tabs" id="ft">${f.map(([k,t])=>`<button class="tab" type="button" data-f="${k}" aria-pressed="${flt===k}">${t}</button>`).join('')}</div>
 ${list.length?`<div class="sc"><table class="atbl"><thead><tr><th>No.</th><th>Pelanggan</th><th>Pesanan</th><th>Waktu</th><th class="r">Total</th><th>Status</th><th></th></tr></thead><tbody>${list.map(o=>`<tr><td>${esc(o.id)}</td><td>${esc(o.nama)}<br><span class="note">${esc(o.hp)} · ${esc(o.info)}</span></td><td>${its(o)}</td><td>${wkt(o.dibuat)}</td><td class="r">${rp(o.total)}</td><td>${bdg(o.status)}</td><td>${o.status==='selesai'?'':`<button class="btn" type="button" data-ok="${esc(o.id)}">Setujui selesai</button>`}</td></tr>`).join('')}</tbody></table></div>`
 :'<p class="note">'+(all.length?'Tidak ada pesanan dengan status ini.':'Belum ada pesanan. Pesanan dari pelanggan akan muncul di sini.')+'</p>'}</div>
 <div class="box wide"><h3>Daftar pelanggan</h3>${Object.keys(cu).length?`<div class="sc"><table class="atbl"><thead><tr><th>Nama</th><th>Nomor HP</th><th class="r">Pesanan</th><th class="r">Diproses</th><th class="r">Sudah selesai (Rp)</th></tr></thead><tbody>${Object.values(cu).map(c=>`<tr><td>${esc(c.nama)}</td><td>${esc(c.hp)}</td><td class="r">${c.n}</td><td class="r">${c.w}</td><td class="r">${rp(c.sum)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="note">Belum ada data pelanggan.</p>'}</div>`;
}
$('#v').onclick=e=>{const f=e.target.closest('[data-f]'),k=e.target.closest('[data-ok]');
 if(f){flt=f.dataset.f;draw()}
 if(k&&confirm('Tandai pesanan '+k.dataset.ok+' sudah selesai?')){LS.set(k.dataset.ok,'selesai');draw()}};
$('#out').onclick=AUTH.out;
addEventListener('storage',draw);setInterval(()=>{if(!document.hidden)draw()},4000);
draw();
