const $=s=>document.querySelector(s),esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),rp=n=>'Rp'+Number(n).toLocaleString('id-ID');
// Username diubah menjadi alamat internal untuk Supabase (huruf besar/kecil tidak berpengaruh).
const uname=v=>{v=v.trim().toLowerCase();return v.includes('@')?v:v+'@rumahmaroon.id'};
// Teks contoh login di bawah formulir. Kosongkan ('') untuk menyembunyikannya.
const CONTOH_LOGIN='';
let me,tab,O=[],M=[],P=[],ch,seen=new Set(),first=true,poll,snd=localStorage.rmsnd!=='0',ac;
const setSt=(t,c)=>{const e=$('#st');if(e){e.textContent=t;e.style.color=c}};
const beep=()=>{if(!snd)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();[880,1175,880].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.22;o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.start(t);o.stop(t+.2)})}catch(e){}};
const toast=t=>{let e=$('#toast');if(!e){e=document.createElement('div');e.id='toast';e.setAttribute('role','status');e.style.cssText='position:fixed;right:20px;bottom:20px;z-index:9;background:#d9a35a;color:#22130a;padding:14px 20px;border-radius:14px;font-weight:600;box-shadow:0 6px 24px #0008;max-width:340px;cursor:pointer';e.onclick=()=>e.hidden=true;document.body.appendChild(e)}e.innerHTML=t;e.hidden=false;clearTimeout(e.t);e.t=setTimeout(()=>e.hidden=true,8000)};
const badge=()=>{const n=O.filter(o=>o.status==='baru').length;document.title=(n?'('+n+') ':'')+'Admin · Rumah Maroon'};
function notif(a){beep();const o=a[0];toast(`🔔 Pesanan baru #${o.no}${a.length>1?' (+'+(a.length-1)+' lagi)':''}<br><small>${esc(o.nama)} · ${rp(o.total)}</small>`);try{if(Notification.permission==='granted')new Notification('Pesanan baru #'+o.no,{body:o.nama+' · '+rp(o.total)})}catch(e){}}
const box=h=>`<div class="box">${h}</div>`,tbl=r=>box('<table>'+r.map(x=>'<tr><td>'+x.join('</td><td>')+'</td></tr>').join('')+'</table>');
const btn=(a,id,t)=>`<button class="btn" data-a="${a}" data-id="${id}">${t}</button>`;
const hari=d=>new Date(d).toDateString()===new Date().toDateString();
const info=o=>{const r=o.reservasi||{};return r.mode==='today'?'Meja '+esc(r.table):`${esc(r.d)} ${esc(r.t)}, ${esc(r.p)} orang, ${esc(r.days)} hari`};
const items=o=>o.items.map(i=>`${esc(i.q)}× ${esc(i.n)}`).join('<br>');
const tiket=(o,b)=>box(`<h3>#${o.no} · ${info(o)}</h3><p>${esc(o.nama)} · ${new Date(o.dibuat).toLocaleTimeString('id-ID')}<br>${items(o)}</p><p><b>${rp(o.total)}</b> · ${esc(o.metode)} · bayar: ${o.bayar} · proses: ${o.status}</p>${b}`);
const live=()=>O.filter(o=>!['selesai','batal'].includes(o.status));
const sum=a=>a.filter(o=>o.bayar==='lunas'&&o.status!=='batal').reduce((s,o)=>s+o.total,0);
const V={
Antrean:()=>{const h=O.filter(o=>hari(o.dibuat));return box(`Pesanan hari ini: <b>${h.length}</b> · Omzet: <b>${rp(sum(h))}</b> · Sedang aktif: <b>${live().length}</b>`)+(live().map(o=>tiket(o,(o.bayar==='belum'?btn('lunas',o.id,'Terima pembayaran')+btn('batal',o.id,'Batalkan'):'')+(o.status==='baru'?btn('disiapkan',o.id,'Mulai siapkan'):'')+(o.status==='disiapkan'?btn('siap',o.id,'Siap disajikan'):'')+(o.status==='siap'&&o.bayar==='lunas'?btn('selesai',o.id,'Selesaikan pesanan'):''))).join('')||box('Belum ada pesanan aktif.'))},
Ringkasan:()=>box([['Hari ini',1],['7 hari',7],['30 hari',30]].map(([t,d])=>{const a=O.filter(o=>d===1?hari(o.dibuat):Date.now()-new Date(o.dibuat)<d*864e5);return `<p>${t}: <b>${a.length}</b> pesanan · omzet <b>${rp(sum(a))}</b></p>`}).join('')),
Pesanan:()=>tbl(O.map(o=>['#'+o.no,new Date(o.dibuat).toLocaleString('id-ID'),esc(o.nama)+'<br>'+esc(o.hp),items(o),rp(o.total),o.bayar+' / '+o.status,esc(P.find(p=>p.id===o.kasir)?.nama||'')])),
Reservasi:()=>tbl(O.filter(o=>o.reservasi?.mode==='adv').map(o=>[esc(o.nama),esc(o.hp),info(o),o.status])),
Menu:()=>btn('baru','','Tambah menu')+tbl(M.map(m=>[esc(m.nama),m.kategori,rp(m.harga*1000),m.aktif?'Tersedia':'Nonaktif',btn('harga',m.id,'Ubah harga')+btn('aktif',m.id,m.aktif?'Nonaktifkan':'Aktifkan')]))};
const draw=()=>{const t=Object.keys(V);tab=tab||t[0];$('#tabs').innerHTML=t.map(x=>`<button class="tab" data-t="${x}" aria-pressed="${x===tab}">${x}</button>`).join('');$('#v').innerHTML=V[tab]()};
async function load(quiet){const r=await Promise.all([DB.from('pesanan').select('*').gte('dibuat',new Date(Date.now()-30*864e5).toISOString()).order('no',{ascending:false}),DB.from('menu').select('*').order('id'),DB.from('profil').select('*')]);
const e=r.find(x=>x.error);if(e){setSt('● Gagal memuat','#e57373');return quiet||alert(e.error.message)}[O,M,P]=r.map(x=>x.data);
const nw=O.filter(o=>!seen.has(o.id));O.forEach(o=>seen.add(o.id));if(!first&&nw.length)notif(nw);first=false;badge();draw()}
function login(msg=''){$('#tabs').innerHTML='';$('#out').hidden=true;$('#v').innerHTML=`<form class="box pd" id="f"><h3>Masuk admin</h3><label>Username<input name="e" autocomplete="username" autocapitalize="none" required></label><label>Password<input name="p" type="password" autocomplete="current-password" required></label><button class="btn">Masuk</button><div class="msg err">${esc(msg)}</div>${CONTOH_LOGIN?`<div class="info" style="margin-top:12px">Contoh login:<br>${CONTOH_LOGIN}</div>`:''}</form>`;
$('#f').onsubmit=async ev=>{ev.preventDefault();const E=ev.target.elements,{error}=await DB.auth.signInWithPassword({email:uname(E.e.value),password:E.p.value});error?login('Username atau password salah.'):start()}}
async function start(){const {data:{user}}=await DB.auth.getUser();if(!user)return login();
const {data}=await DB.from('profil').select('*').eq('id',user.id).maybeSingle();if(!data?.aktif||data.peran!=='admin'){await DB.auth.signOut();return login('Akun ini bukan admin.')}
me=data;$('#out').hidden=false;await load();
try{if(Notification.permission==='default')Notification.requestPermission()}catch(e){}
ch=ch||DB.channel('pesanan-live').on('postgres_changes',{event:'*',schema:'public',table:'pesanan'},()=>load(true)).subscribe(s=>{if(s==='SUBSCRIBED'){setSt('● Live','#7bd88f');load(true)}else if(['CLOSED','CHANNEL_ERROR','TIMED_OUT'].includes(s))setSt('● Terputus, menyambung ulang…','#e5b45a')});
clearInterval(poll);poll=setInterval(()=>load(true),15000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&me)load(true)});
$('#snd').hidden=false;$('#snd').textContent=snd?'🔔 Suara: nyala':'🔕 Suara: mati';}
$('#tabs').onclick=e=>{const t=e.target.dataset.t;if(t){tab=t;draw()}};
$('#snd').onclick=()=>{snd=!snd;localStorage.rmsnd=snd?'1':'0';$('#snd').textContent=snd?'🔔 Suara: nyala':'🔕 Suara: mati';beep()};
$('#out').onclick=async()=>{await DB.auth.signOut();location.reload()};
$('#v').onclick=async e=>{const {a,id}=e.target.dataset;if(!a)return;let q;const m=M.find(x=>x.id==id);
if(a==='baru'){const nama=(prompt('Nama menu')||'').replace(/[&<>"']/g,'').trim(),harga=parseInt(prompt('Harga dalam ribuan, mis. 25')),kategori=prompt('Kategori: Kopi / Non-kopi / Makanan','Kopi');if(!nama||!(harga>0))return;q=DB.from('menu').insert({nama,harga,kategori})}
else if(a==='harga'){const harga=parseInt(prompt('Harga baru (ribuan)',m.harga));if(!(harga>0))return;q=DB.from('menu').update({harga}).eq('id',id)}
else if(a==='aktif')q=DB.from('menu').update({aktif:!m.aktif}).eq('id',id);
else{if(a==='batal'&&!confirm('Batalkan pesanan ini?'))return;if(a==='lunas'&&!confirm('Pembayaran sudah diterima?'))return;q=DB.rpc('aksi',{p_id:id,a})}
const {error}=await q;if(error)alert(error.message);load()};
DB?start():$('#v').innerHTML=box('Supabase belum diatur. Isi config.js (lihat PANDUAN.md).');
