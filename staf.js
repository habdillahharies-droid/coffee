const $=s=>document.querySelector(s),esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),rp=n=>'Rp'+Number(n).toLocaleString('id-ID');
let me,tab,O=[],M=[],P=[],ch;
const box=h=>`<div class="box">${h}</div>`,tbl=r=>box('<table>'+r.map(x=>'<tr><td>'+x.join('</td><td>')+'</td></tr>').join('')+'</table>');
const btn=(a,id,t)=>`<button class="btn" data-a="${a}" data-id="${id}">${t}</button>`;
const hari=d=>new Date(d).toDateString()===new Date().toDateString();
const info=o=>{const r=o.reservasi||{};return r.mode==='today'?'Meja '+esc(r.table):`${esc(r.d)} ${esc(r.t)}, ${esc(r.p)} orang, ${esc(r.days)} hari`};
const items=o=>o.items.map(i=>`${esc(i.q)}× ${esc(i.n)}`).join('<br>');
const tiket=(o,b)=>box(`<h3>#${o.no} · ${info(o)}</h3><p>${esc(o.nama)} · ${new Date(o.dibuat).toLocaleTimeString('id-ID')}<br>${items(o)}</p><p><b>${rp(o.total)}</b> · ${esc(o.metode)} · bayar: ${o.bayar} · proses: ${o.status}</p>${b}`);
const live=()=>O.filter(o=>!['selesai','batal'].includes(o.status));
const sum=a=>a.filter(o=>o.bayar==='lunas'&&o.status!=='batal').reduce((s,o)=>s+o.total,0);
const V={
Kasir:()=>{const h=O.filter(o=>hari(o.dibuat));return box(`Pesanan hari ini: <b>${h.length}</b> · Omzet: <b>${rp(sum(h))}</b>`)+(live().map(o=>tiket(o,(o.bayar==='belum'?btn('lunas',o.id,'Terima pembayaran')+btn('batal',o.id,'Batalkan'):'')+(o.status==='siap'?btn('selesai',o.id,'Selesaikan pesanan'):''))).join('')||box('Belum ada pesanan aktif.'))},
Dapur:()=>{const a=live().filter(o=>o.status!=='siap').reverse();return box(`Antrean: <b>${a.length}</b> tiket · Rata-rata menunggu: <b>${a.length?Math.round(a.reduce((s,o)=>s+(Date.now()-new Date(o.dibuat))/6e4,0)/a.length):0} menit</b> · Selesai hari ini: <b>${O.filter(o=>o.status==='selesai'&&hari(o.dibuat)).length}</b>`)+a.map(o=>tiket(o,o.status==='baru'?btn('disiapkan',o.id,'Mulai siapkan'):btn('siap',o.id,'Siap disajikan'))).join('')},
Ringkasan:()=>box([['Hari ini',1],['7 hari',7],['30 hari',30]].map(([t,d])=>{const a=O.filter(o=>d===1?hari(o.dibuat):Date.now()-new Date(o.dibuat)<d*864e5);return `<p>${t}: <b>${a.length}</b> pesanan · omzet <b>${rp(sum(a))}</b></p>`}).join('')),
Pesanan:()=>tbl(O.map(o=>['#'+o.no,new Date(o.dibuat).toLocaleString('id-ID'),esc(o.nama)+'<br>'+esc(o.hp),items(o),rp(o.total),o.bayar+' / '+o.status,esc(P.find(p=>p.id===o.kasir)?.nama||'')])),
Reservasi:()=>tbl(O.filter(o=>o.reservasi?.mode==='adv').map(o=>[esc(o.nama),esc(o.hp),info(o),o.status])),
Menu:()=>btn('baru','','Tambah menu')+tbl(M.map(m=>[esc(m.nama),m.kategori,rp(m.harga*1000),m.aktif?'Tersedia':'Nonaktif',btn('harga',m.id,'Ubah harga')+btn('aktif',m.id,m.aktif?'Nonaktifkan':'Aktifkan')])),
Akun:()=>tbl(P.map(p=>[esc(p.nama),p.peran,p.aktif?'Aktif':'Nonaktif',p.id===me.id?'':btn('akun',p.id,p.aktif?'Nonaktifkan':'Aktifkan')]))};
const draw=()=>{const t=me.peran==='admin'?Object.keys(V):['Kasir','Dapur'];tab=tab||t[0];$('#tabs').innerHTML=t.map(x=>`<button class="tab" data-t="${x}" aria-pressed="${x===tab}">${x}</button>`).join('');$('#v').innerHTML=V[tab]()};
async function load(){const r=await Promise.all([DB.from('pesanan').select('*').gte('dibuat',new Date(Date.now()-30*864e5).toISOString()).order('no',{ascending:false}),DB.from('menu').select('*').order('id'),DB.from('profil').select('*')]);
const e=r.find(x=>x.error);if(e)return alert(e.error.message);[O,M,P]=r.map(x=>x.data);draw()}
function login(msg=''){$('#tabs').innerHTML='';$('#out').hidden=true;$('#v').innerHTML=`<form class="box pd" id="f"><h3>Masuk staf</h3><label>Email<input name="e" type="email" required></label><label>Kata sandi<input name="p" type="password" required></label><button class="btn">Masuk</button><div class="msg err">${esc(msg)}</div></form>`;
$('#f').onsubmit=async ev=>{ev.preventDefault();const E=ev.target.elements,{error}=await DB.auth.signInWithPassword({email:E.e.value,password:E.p.value});error?login('Email atau kata sandi salah.'):start()}}
async function start(){const {data:{user}}=await DB.auth.getUser();if(!user)return login();
const {data}=await DB.from('profil').select('*').eq('id',user.id).maybeSingle();if(!data?.aktif){await DB.auth.signOut();return login('Akun ini tidak punya akses staf.')}
me=data;$('#out').hidden=false;await load();ch=ch||DB.channel('p').on('postgres_changes',{event:'*',schema:'public',table:'pesanan'},load).subscribe();}
$('#tabs').onclick=e=>{const t=e.target.dataset.t;if(t){tab=t;draw()}};
$('#out').onclick=async()=>{await DB.auth.signOut();location.reload()};
$('#v').onclick=async e=>{const {a,id}=e.target.dataset;if(!a)return;let q;const m=M.find(x=>x.id==id);
if(a==='baru'){const nama=(prompt('Nama menu')||'').replace(/[&<>"']/g,'').trim(),harga=parseInt(prompt('Harga dalam ribuan, mis. 25')),kategori=prompt('Kategori: Kopi / Non-kopi / Makanan','Kopi');if(!nama||!(harga>0))return;q=DB.from('menu').insert({nama,harga,kategori})}
else if(a==='harga'){const harga=parseInt(prompt('Harga baru (ribuan)',m.harga));if(!(harga>0))return;q=DB.from('menu').update({harga}).eq('id',id)}
else if(a==='aktif')q=DB.from('menu').update({aktif:!m.aktif}).eq('id',id);
else if(a==='akun')q=DB.from('profil').update({aktif:!P.find(p=>p.id===id).aktif}).eq('id',id);
else{if(a==='batal'&&!confirm('Batalkan pesanan ini?'))return;if(a==='lunas'&&!confirm('Pembayaran sudah diterima?'))return;q=DB.rpc('aksi',{p_id:id,a})}
const {error}=await q;if(error)alert(error.message);load()};
DB?start():$('#v').innerHTML=box('Supabase belum diatur. Isi config.js (lihat PANDUAN.md).');
