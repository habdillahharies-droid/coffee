const $=s=>document.querySelector(s),esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),rp=n=>'Rp'+Number(n).toLocaleString('id-ID');
// Login manual: cocokkan hash SHA-256 dengan ADMIN_HASH di config.js (tanpa database).
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const cekLogin=async(u,p)=>(await sha('rm|'+u.trim().toLowerCase()+'|'+p))===ADMIN_HASH&&u.trim().toLowerCase()===ADMIN_USER;
const sesi=()=>{try{return localStorage.rmadm===ADMIN_HASH}catch(e){return false}};
let tab,O=[],unsub,first=true,snd=localStorage.rmsnd!=='0',ac;
const setSt=(t,c)=>{const e=$('#st');if(e){e.textContent=t;e.style.color=c}};
const beep=()=>{if(!snd)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();[880,1175,880].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.22;o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.start(t);o.stop(t+.2)})}catch(e){}};
const toast=t=>{let e=$('#toast');if(!e){e=document.createElement('div');e.id='toast';e.setAttribute('role','status');e.style.cssText='position:fixed;right:20px;bottom:20px;z-index:9;background:#d9a35a;color:#22130a;padding:14px 20px;border-radius:14px;font-weight:600;box-shadow:0 6px 24px #0008;max-width:340px;cursor:pointer';e.onclick=()=>e.hidden=true;document.body.appendChild(e)}e.innerHTML=t;e.hidden=false;clearTimeout(e.t);e.t=setTimeout(()=>e.hidden=true,8000)};
const badge=()=>{const n=O.filter(o=>o.status==='baru').length;document.title=(n?'('+n+') ':'')+'Admin · Rumah Maroon'};
const no=o=>o.id.slice(0,5).toUpperCase();
function notif(a){beep();const o=a[0];toast(`🔔 Pesanan baru #${no(o)}${a.length>1?' (+'+(a.length-1)+' lagi)':''}<br><small>${esc(o.nama)} · ${rp(o.total)}</small>`);try{if(Notification.permission==='granted')new Notification('Pesanan baru #'+no(o),{body:o.nama+' · '+rp(o.total)})}catch(e){}}
const box=h=>`<div class="box">${h}</div>`,tbl=r=>box('<table>'+r.map(x=>'<tr><td>'+x.join('</td><td>')+'</td></tr>').join('')+'</table>');
const btn=(a,id,t)=>`<button class="btn" data-a="${a}" data-id="${id}">${t}</button>`;
const hari=d=>new Date(d).toDateString()===new Date().toDateString();
const info=o=>{const r=o.reservasi||{};return r.mode==='today'?'Meja '+esc(r.table):`${esc(r.d)} ${esc(r.t)}, ${esc(r.p)} orang, ${esc(r.days)} hari`};
const items=o=>o.items.map(i=>`${esc(i.q)}× ${esc(i.n)}`).join('<br>');
const tiket=(o,b)=>box(`<h3>#${no(o)} · ${info(o)}</h3><p>${esc(o.nama)} · ${esc(o.hp)} · ${o.dibuat.toLocaleTimeString('id-ID')}<br>${items(o)}</p><p><b>${rp(o.total)}</b> · ${esc(o.metode)} · bayar: ${o.bayar} · proses: ${o.status}</p>${b}`);
const live=()=>O.filter(o=>!['selesai','batal'].includes(o.status));
const sum=a=>a.filter(o=>o.bayar==='lunas'&&o.status!=='batal').reduce((s,o)=>s+o.total,0);
const V={
Antrean:()=>{const h=O.filter(o=>hari(o.dibuat));return box(`Pesanan hari ini: <b>${h.length}</b> · Omzet: <b>${rp(sum(h))}</b> · Sedang aktif: <b>${live().length}</b>`)+(live().map(o=>tiket(o,(o.bayar==='belum'?btn('lunas',o.id,'Terima pembayaran')+btn('batal',o.id,'Batalkan'):'')+(o.status==='baru'?btn('disiapkan',o.id,'Mulai siapkan'):'')+(o.status==='disiapkan'?btn('siap',o.id,'Siap disajikan'):'')+(o.status==='siap'&&o.bayar==='lunas'?btn('selesai',o.id,'Selesaikan pesanan'):''))).join('')||box('Belum ada pesanan aktif.'))},
Ringkasan:()=>box([['Hari ini',1],['7 hari',7],['30 hari',30]].map(([t,d])=>{const a=O.filter(o=>d===1?hari(o.dibuat):Date.now()-o.dibuat<d*864e5);return `<p>${t}: <b>${a.length}</b> pesanan · omzet <b>${rp(sum(a))}</b></p>`}).join('')),
Pesanan:()=>tbl(O.map(o=>['#'+no(o),o.dibuat.toLocaleString('id-ID'),esc(o.nama)+'<br>'+esc(o.hp),items(o),rp(o.total),o.bayar+' / '+o.status,esc(o.kasir||'')])),
Reservasi:()=>tbl(O.filter(o=>o.reservasi?.mode==='adv').map(o=>[esc(o.nama),esc(o.hp),info(o),o.status]))};
const draw=()=>{const t=Object.keys(V);tab=tab||t[0];$('#tabs').innerHTML=t.map(x=>`<button class="tab" data-t="${x}" aria-pressed="${x===tab}">${x}</button>`).join('');$('#v').innerHTML=V[tab]()};
function login(msg='',u=''){if(unsub){unsub();unsub=null}first=true;O=[];$('#tabs').innerHTML='';$('#out').hidden=true;$('#snd').hidden=true;setSt('','');$('#v').innerHTML=`<form class="box pd" id="f"><h3>Masuk admin</h3><label>Username<input name="e" autocomplete="username" autocapitalize="none" value="${esc(u)}" required></label><label>Password<input name="p" type="password" autocomplete="current-password" required></label><button class="btn">Masuk</button><div class="msg err">${esc(msg)}</div></form>`;
$('#f').onsubmit=async ev=>{ev.preventDefault();const E=ev.target.elements;if(await cekLogin(E.e.value,E.p.value)){try{localStorage.rmadm=ADMIN_HASH}catch(e){}start()}else login('Username atau password salah.',E.e.value)}}
function start(){$('#out').hidden=false;$('#snd').hidden=false;$('#snd').textContent=snd?'🔔 Suara: nyala':'🔕 Suara: mati';setSt('● Menyambung…','#e5b45a');
try{if(Notification.permission==='default')Notification.requestPermission()}catch(e){}
const since=new Date(Date.now()-30*864e5);
unsub=DB.collection('pesanan').where('dibuat','>=',since).orderBy('dibuat','desc').onSnapshot(s=>{
 O=s.docs.map(d=>{const x=d.data();return {...x,id:d.id,dibuat:x.dibuat?.toDate?.()||new Date()}});
 const nw=first?[]:s.docChanges().filter(c=>c.type==='added'&&!c.doc.metadata.hasPendingWrites).map(c=>O.find(o=>o.id===c.doc.id)).filter(Boolean);
 first=false;if(nw.length)notif(nw);setSt(s.metadata.fromCache?'● Offline, menunggu koneksi…':'● Live',s.metadata.fromCache?'#e5b45a':'#7bd88f');badge();draw()},
 e=>{setSt('● Terputus: '+e.code,'#e57373')})}
$('#tabs').onclick=e=>{const t=e.target.dataset.t;if(t){tab=t;draw()}};
$('#snd').onclick=()=>{snd=!snd;localStorage.rmsnd=snd?'1':'0';$('#snd').textContent=snd?'🔔 Suara: nyala':'🔕 Suara: mati';beep()};
$('#out').onclick=()=>{try{localStorage.removeItem('rmadm')}catch(e){}login()};
$('#v').onclick=async e=>{const {a,id}=e.target.dataset;if(!a)return;const o=O.find(x=>x.id===id);if(!o)return;
if(a==='batal'&&!confirm('Batalkan pesanan ini?'))return;if(a==='lunas'&&!confirm('Pembayaran sudah diterima?'))return;
const by=ADMIN_USER,ts=firebase.firestore.FieldValue.serverTimestamp();let u;
if(a==='lunas'&&o.status!=='batal')u={bayar:'lunas',kasir:by};
else if(a==='disiapkan'&&o.status==='baru')u={status:a};
else if(a==='siap'&&o.status==='disiapkan')u={status:a};
else if(a==='selesai'&&o.status==='siap'&&o.bayar==='lunas')u={status:a,selesai_at:ts,kasir:by};
else if(a==='batal'&&o.status!=='selesai'&&o.bayar==='belum')u={status:a};
if(!u)return alert('Aksi tidak bisa dilakukan (cek status/pembayaran)');
try{await DB.collection('pesanan').doc(id).update(u)}catch(e){alert(e.message)}};
if(DB)sesi()?start():login();else $('#v').innerHTML=box('Firebase belum diatur. Isi config.js (lihat PANDUAN.md).');
