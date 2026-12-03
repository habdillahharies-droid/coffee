const WA='6281200000000',PPN=0.1;
const ITEMS=[
{n:'Espresso',d:'Double shot, krema tebal',p:22},{n:'Cafe Latte',d:'Espresso dan susu steam lembut',p:32},
{n:'Kopi Susu Maroon',d:'Gula aren, susu segar, es',p:30},{n:'V60 Mandailing',d:'Seduh manual, cokelat gelap',p:35},
{n:'Matcha Latte',d:'Matcha pekat dengan susu dingin',p:34},{n:'Teh Tarik',d:'Teh pekat, susu, busa tebal',p:24},
{n:'Croissant Mentega',d:'Dipanggang setiap pagi',p:28},{n:'Nasi Goreng Maroon',d:'Telur mata sapi, acar segar',p:38},
{n:'Kentang Goreng',d:'Bumbu paprika, saus tomat',p:25}];
const PAYS=[['cash','Tunai','Bayar di kasir'],['debit','Kartu Debit','BCA, Mandiri, BRI, BNI'],['qris','QRIS','Semua e-wallet & m-banking'],['gopay','GoPay','Tagihan ke aplikasi'],['ovo','OVO','Tagihan ke aplikasi'],['dana','DANA','Tagihan ke aplikasi'],['shopeepay','ShopeePay','Tagihan ke aplikasi']];
const STEPS=['Reservasi','Menu','Pembayaran','Proses','Rating'];
const $=s=>document.querySelector(s),rp=k=>'Rp'+Math.round(k*1000).toLocaleString('id-ID');
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let st={step:1,res:null,cart:{},pay:'cash',paid:null,id:'',t0:0,rate:{food:0,svc:0}},timer=null;
const sub=()=>Object.entries(st.cart).reduce((s,[n,q])=>s+q*ITEMS.find(i=>i.n===n).p,0);
const total=()=>Math.round(sub()*(1+PPN)*1000)/1000;
function go(n){st.step=n;draw();document.getElementById('pesan').scrollIntoView({block:'start'})}
function draw(){clearInterval(timer);
$('#steps').innerHTML=STEPS.map((x,i)=>`<li class="${i+1===st.step?'on':i+1<st.step?'done':''}">${i+1<st.step?'✓ ':(i+1)+'. '}${x}</li>`).join('');
[0,s1,s2,s3,s4,s5][st.step]()}
const SLOTS=['08.00','10.00','12.00','14.00','16.00','18.00','20.00'],MAXDAYS=30,LASTSLOT='20.00';
const iso=d=>{const t=new Date(d);t.setMinutes(t.getMinutes()-t.getTimezoneOffset());return t.toISOString().slice(0,10)};
const tgl=d=>new Date(d+'T00:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
function s1(){
const now=new Date(),today=iso(now),tom=iso(new Date(now.getTime()+864e5)),last=iso(new Date(now.getTime()+MAXDAYS*864e5));
const mode=st.mode||'today',dr=st.draft||{};
const left=SLOTS.filter(x=>parseInt(x)>=now.getHours()+now.getMinutes()/60+1),slots=mode==='today'?left:SLOTS;
const full=mode==='today'&&!left.length;
$('#flow').innerHTML=`<form class="box" id="res" novalidate><h3>Reservasi meja</h3>
<div class="tabs" id="md"><button class="tab" type="button" data-m="today" aria-pressed="${mode==='today'}">Pesan hari ini</button><button class="tab" type="button" data-m="adv" aria-pressed="${mode==='adv'}">Pesan jauh hari</button></div>
<div class="pd">
<label>Nama<input name="n" autocomplete="name" value="${esc(dr.n||'')}" required></label><label>Nomor HP<input name="w" type="tel" inputmode="tel" autocomplete="tel" value="${esc(dr.w||'')}" required></label>
${mode==='today'
?`<div class="info"><b>Hari ini</b> · ${tgl(today)}<br>${full?'Jam pemesanan hari ini sudah habis. Silakan pilih "Pesan jauh hari".':'Slot tersedia mulai 1 jam dari sekarang sampai pukul '+LASTSLOT+'.'}</div><input type="hidden" name="d" value="${today}">`
:`<div class="info"><b>Pemesanan jauh hari</b><br>Bisa dipesan <b>mulai ${tgl(tom)}</b> sampai <b>${tgl(last)}</b>.<br>Pemesanan terakhir pada tanggal <b>${tgl(last)}</b> pukul <b>${LASTSLOT}</b>.</div>
<label>Pilih tanggal<input name="d" type="date" min="${tom}" max="${last}" value="${esc(dr.d||'')}" required></label><div class="note" id="dl" style="margin:0"></div>`}
<div class="two"><label>Jam<select name="t" ${full?'disabled':''}>${slots.map(x=>`<option>${x}</option>`).join('')}</select></label>
<label>Jumlah orang<select name="p">${Array.from({length:12},(_,i)=>`<option>${i+1} orang</option>`).join('')}</select></label></div>
<button class="btn" type="submit" ${full?'disabled style="opacity:.5"':''}>Lanjut pilih menu</button><div class="msg err" id="rmsg" role="status"></div></div>
<p class="note">Setelah reservasi dicatat, kamu langsung lanjut memilih menu.</p></form>`;
const f=$('#res');
$('#md').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;st.draft={n:f.elements.n.value,w:f.elements.w.value};st.mode=b.dataset.m;s1()};
if(f.elements.d.type==='date')f.elements.d.onchange=()=>{$('#dl').textContent=f.elements.d.value?'Dipilih: '+tgl(f.elements.d.value):''};
f.onsubmit=e=>{e.preventDefault();const m=$('#rmsg');
if(!f.elements.n.value.trim()||!f.elements.w.value.trim()||!f.elements.d.value){m.textContent='Lengkapi nama, nomor HP, dan tanggal.';return}
if(mode==='adv'&&(f.elements.d.value<tom||f.elements.d.value>last)){m.textContent='Tanggal harus antara '+tgl(tom)+' dan '+tgl(last)+'.';return}
st.res={n:f.elements.n.value.trim(),w:f.elements.w.value.trim(),d:f.elements.d.value,t:f.elements.t.value,p:f.elements.p.value,mode};st.draft=null;go(2)}}
ITEMS.forEach((i,k)=>i.c=k<4?'Kopi':k<6?'Non-kopi':'Makanan');
const IMG={'Espresso':'espresso','V60 Mandailing':'v60','Cafe Latte':'lattee','Kopi Susu Maroon':'kopsu','Matcha Latte':'matcha','Teh Tarik':'teh_tarik','Croissant Mentega':'croissant','Nasi Goreng Maroon':'nasgor','Kentang Goreng':'kentang_goreng'};
const LEAF='<svg viewBox="0 0 200 260" fill="none" stroke="currentColor" stroke-width="6" aria-hidden="true"><path d="M100 250V40M100 70c-30-4-50-24-52-52 30 0 50 22 52 52zM100 70c30-4 50-24 52-52-30 0-50 22-52 52zM100 140c-36 0-58-20-62-48 36 0 58 20 62 48zM100 140c36 0 58-20 62-48-36 0-58 20-62 48z"/></svg>';
let mcat='Semua';
function s2(){const r=st.res,cats=['Semua','Kopi','Non-kopi','Makanan'],id=n=>'q-'+n.replace(/\W/g,'');
$('#flow').innerHTML=`<div class="mwrap"><div><h3 style="font:500 30px var(--serif);margin:0 0 6px">Pilih menu</h3><p class="note" style="margin:0 0 16px">Reservasi ${esc(r.n)} · ${tgl(r.d)} · ${r.t} · ${r.p} sudah dicatat.</p>
<div class="tabs" id="mt">${cats.map(c=>`<button class="tab" type="button" data-t="${c}" aria-pressed="${c===mcat}">${c}</button>`).join('')}</div>
<div class="mgrid" id="mg"></div></div><aside class="box msum"><h3>Pesanan</h3><div id="ml"></div><div id="mt2"></div><button class="btn" id="nx" style="width:100%;margin-top:16px">Lanjut ke pembayaran</button></aside></div>`;
const grid=()=>{$('#mg').innerHTML=ITEMS.filter(i=>mcat==='Semua'||i.c===mcat).map(i=>`<div class="card"><div class="ph">${IMG[i.n]?`<img src="gambar/${IMG[i.n]}.jpg" alt="${i.n}" loading="lazy">`:LEAF}</div><div class="cb"><span class="tag">${i.c}</span><b>${i.n}</b><span class="d">${i.d}</span><div class="foot"><span class="price">${rp(i.p)}</span><div class="qty"><button type="button" data-n="${i.n}" data-d="-1" aria-label="Kurangi ${i.n}">−</button><span id="${id(i.n)}">${st.cart[i.n]||0}</span><button type="button" data-n="${i.n}" data-d="1" aria-label="Tambah ${i.n}">+</button></div></div></div></div>`).join('')};
const sum=()=>{const t=sub(),rows=Object.entries(st.cart);
$('#ml').innerHTML=rows.length?rows.map(([n,q])=>`<div class="tot"><span>${q}× ${n}</span><span>${rp(q*ITEMS.find(i=>i.n===n).p)}</span></div>`).join(''):'<p class="note">Belum ada menu dipilih.</p>';
$('#mt2').innerHTML=t?`<div class="tot"><span>Subtotal</span><span>${rp(t)}</span></div><div class="tot"><span>Pajak 10%</span><span>${rp(t*PPN)}</span></div><div class="tot g"><span>Total</span><span>${rp(total())}</span></div>`:'';
$('#nx').disabled=!t;$('#nx').style.opacity=t?1:.5};
grid();sum();
$('#flow').onclick=e=>{const t=e.target.closest('[data-t]');if(t){mcat=t.dataset.t;[...$('#mt').children].forEach(x=>x.setAttribute('aria-pressed',x===t));grid();return}
const b=e.target.closest('[data-d]');if(!b)return;const n=b.dataset.n,q=Math.max(0,(st.cart[n]||0)+ +b.dataset.d);q?st.cart[n]=q:delete st.cart[n];$('#'+id(n)).textContent=q;sum()};
$('#nx').onclick=()=>sub()&&go(3)}
function qr(seed){let h=0;for(const c of seed)h=(h*31+c.charCodeAt(0))>>>0;let o='';const N=25;
for(let y=0;y<N;y++)for(let x=0;x<N;x++){const f=(x<7&&y<7)||(x>N-8&&y<7)||(x<7&&y>N-8);let on;
if(f){const a=x<7?x:x-(N-7),b=y<7?y:y-(N-7);on=a==0||a==6||b==0||b==6||(a>1&&a<5&&b>1&&b<5)}else{h=(h*1103515245+12345)>>>0;on=(h>>16)&1}
if(on)o+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}
return `<div class="qr"><svg viewBox="0 0 25 25" shape-rendering="crispEdges" role="img" aria-label="Kode QR pembayaran">${o}</svg></div>`}
function s3(){const t=total(),tax=sub()*PPN;
$('#flow').innerHTML=`<div class="box"><h3>Pembayaran</h3>
${Object.entries(st.cart).map(([n,q])=>`<div class="tot"><span>${q}× ${n}</span><span>${rp(q*ITEMS.find(i=>i.n===n).p)}</span></div>`).join('')}
<div class="tot"><span>Subtotal</span><span>${rp(sub())}</span></div><div class="tot"><span>Pajak restoran 10%</span><span>${rp(tax)}</span></div><div class="tot g"><span>Total</span><span>${rp(t)}</span></div>
<div class="pay" id="pm">${PAYS.map(([k,n,d])=>`<button type="button" data-k="${k}" aria-pressed="${k===st.pay}">${n}<small>${d}</small></button>`).join('')}</div>
<div class="pd" id="pd"></div><div class="msg err" id="pmsg" role="status"></div>
<div class="bar"><button class="btn ghost" id="bk">← Ubah menu</button><button class="btn" id="pb">Bayar ${rp(t)}</button></div>
<p class="note">Ini simulasi pembayaran untuk demo. Untuk transaksi sungguhan, hubungkan ke payment gateway seperti Midtrans atau Xendit.</p></div>`;
const detail=()=>{const k=st.pay,pd=$('#pd');
if(k==='cash')pd.innerHTML=`<label>Uang diterima (Rp)<input id="cash" type="number" inputmode="numeric" min="0" step="1000"></label><div class="row">${[t,50,100,200].filter((v,i)=>i==0||v>t).map((v,i)=>`<button type="button" class="tab" data-c="${Math.ceil(v*1000)}">${i?rp(v):'Uang pas'}</button>`).join('')}</div><div id="chg" class="note"></div>`;
else if(k==='debit')pd.innerHTML=`<label>Bank<select id="bank"><option>BCA</option><option>Mandiri</option><option>BRI</option><option>BNI</option></select></label><label>Nomor kartu<input id="cn" inputmode="numeric" maxlength="19" placeholder="0000 0000 0000 0000" autocomplete="cc-number"></label><label>PIN (6 digit)<input id="pin" type="password" inputmode="numeric" maxlength="6"></label>`;
else if(k==='qris')pd.innerHTML=qr('QRIS'+t)+`<p class="note">Pindai dengan aplikasi e-wallet atau m-banking, lalu tekan Bayar setelah selesai.</p>`;
else pd.innerHTML=`<label>Nomor HP ${PAYS.find(p=>p[0]===k)[1]}<input id="ph" type="tel" inputmode="tel" placeholder="08xxxxxxxxxx"></label><p class="note">Tagihan dikirim ke aplikasi. Setujui di HP, lalu tekan Bayar.</p>`};
detail();
$('#pm').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;st.pay=b.dataset.k;$('#pmsg').textContent='';s3()};
$('#pd').onclick=e=>{const b=e.target.closest('[data-c]');if(b){$('#cash').value=b.dataset.c;$('#cash').dispatchEvent(new Event('input'))}};
$('#pd').oninput=e=>{if(e.target.id==='cash'){const v=+e.target.value,c=v-Math.round(t*1000);$('#chg').textContent=v?(c>=0?'Kembalian '+rp(c/1000):'Kurang '+rp(-c/1000)):''}
if(e.target.id==='cn')e.target.value=e.target.value.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim()};
$('#bk').onclick=()=>go(2);
$('#pb').onclick=()=>{const k=st.pay,m=$('#pmsg');let ok=true,txt='';
if(k==='cash'){const v=+$('#cash').value;if(v<Math.round(t*1000)){ok=false;txt='Uang yang diterima kurang dari total.'}else txt='Tunai · kembalian '+rp((v-Math.round(t*1000))/1000)}
else if(k==='debit'){if($('#cn').value.replace(/\s/g,'').length<16||!/^\d{6}$/.test($('#pin').value)){ok=false;txt='Isi 16 digit kartu dan PIN 6 digit.'}else txt='Debit '+$('#bank').value}
else if(k==='qris')txt='QRIS';
else{if(!/^08\d{8,11}$/.test($('#ph').value.replace(/\D/g,''))){ok=false;txt='Masukkan nomor HP yang valid (08xxxxxxxxxx).'}else txt=PAYS.find(p=>p[0]===k)[1]}
if(!ok){m.textContent=txt;return}
m.className='msg';m.textContent='Memproses pembayaran…';$('#pb').disabled=true;
setTimeout(()=>{st.paid=txt;st.id='RM-'+Date.now().toString().slice(-6);st.t0=Date.now();go(4)},1600)}}
const DUR=60;
function s4(){
$('#flow').innerHTML=`<div class="box"><h3>Pesanan sedang diproses</h3><p class="note" style="margin:0">Struk ${st.id} · ${esc(st.paid)} · ${rp(total())} · ${esc(st.res.n)}</p>
<div class="clock" id="ck">1:00</div><div class="prog"><i id="pg"></i></div>
<ul class="stg" id="sg"><li>Pesanan diterima dapur</li><li>Barista dan koki menyiapkan</li><li>Plating dan siap diantar</li></ul></div>`;
const tick=()=>{const e=Math.min(DUR,(Date.now()-st.t0)/1000),l=Math.ceil(DUR-e);
$('#ck').textContent=Math.floor(l/60)+':'+String(l%60).padStart(2,'0');$('#pg').style.width=(e/DUR*100)+'%';
const a=e<10?0:e<45?1:2;[...$('#sg').children].forEach((li,i)=>li.className=e>=DUR||i<a?'ok':i===a?'on':'');
if(e>=DUR){clearInterval(timer);setTimeout(()=>go(5),900)}};tick();timer=setInterval(tick,500)}
function s5(){st.rate={food:0,svc:0};
const stars=k=>`<div class="stars" data-k="${k}">${[1,2,3,4,5].map(n=>`<button type="button" data-v="${n}" aria-label="${n} bintang">★</button>`).join('')}</div>`;
$('#flow').innerHTML=`<div class="box" id="rb"><h3>Pesananmu sudah siap!</h3><p class="note" style="margin:0 0 16px">Selamat menikmati, ${esc(st.res.n)}. Bagaimana pengalamanmu?</p>
<div class="pd"><div>Rasa makanan dan minuman${stars('food')}</div><div>Pelayanan${stars('svc')}</div><label>Komentar<textarea id="cm" rows="3" placeholder="Opsional"></textarea></label>
<button class="btn" id="rs">Kirim penilaian</button><div class="msg err" id="rmg" role="status"></div></div></div>`;
$('#rb').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const w=b.parentElement,v=+b.dataset.v;st.rate[w.dataset.k]=v;[...w.children].forEach((x,i)=>x.classList.toggle('on',i<v))};
$('#rs').onclick=()=>{if(!st.rate.food||!st.rate.svc){$('#rmg').textContent='Beri bintang untuk kedua penilaian.';return}
$('#rb').innerHTML=`<h3>Terima kasih!</h3><p>Penilaianmu (rasa ${st.rate.food}/5, pelayanan ${st.rate.svc}/5) sudah kami terima. Sampai jumpa di Rumah Maroon.</p><button class="btn" id="again">Pesan lagi</button>`;
$('#again').onclick=()=>{st={step:1,res:null,cart:{},pay:'cash',paid:null,id:'',t0:0,rate:{food:0,svc:0}};draw()}}}
draw();
