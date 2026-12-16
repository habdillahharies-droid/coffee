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
let st={step:1,max:1,res:null,cart:{},pay:'cash',paid:null,id:'',t0:0,done:false,rated:false,rate:{food:0,svc:0}},timer=null;
const sub=()=>Object.entries(st.cart).reduce((s,[n,q])=>s+q*ITEMS.find(i=>i.n===n).p,0);
const total=()=>Math.round(sub()*(1+PPN)*1000)/1000;
async function kirimWA(event){const r=st.res;
try{const x=await fetch('/api/wa',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({event,res:r,items:Object.entries(st.cart).map(([n,q])=>({n,q})),paid:st.paid,id:st.id})});
const j=await x.json().catch(()=>({}));return !!(x.ok&&j.ok)}catch(e){return false}}
const waTxt=v=>v===true?'✓ Terkirim ke WhatsApp.':v===false?'Notifikasi WhatsApp belum terkirim.':'Mengirim ke WhatsApp…';
const showWA=()=>{const a=$('#wast'),b=$('#wast2');if(a)a.textContent=waTxt(st.wa);if(b)b.textContent=waTxt(st.wa2)};
const sendWA=(ev,k)=>{st[k]=null;kirimWA(ev).then(ok=>{st[k]=ok;showWA()})};
function go(n){st.step=n;st.max=Math.max(st.max,n);draw();document.getElementById('pesan').scrollIntoView({block:'start'})}
function renderSteps(){$('#steps').innerHTML=STEPS.map((x,i)=>{const n=i+1,c=n===st.step?'on':n<=st.max?'done':'lock';
return `<li><button type="button" data-s="${n}" class="${c}"${n===st.step?' aria-current="step"':''}>${c==='done'?'✓ ':n+'. '}${x}</button></li>`}).join('')}
function nav(n){if(n<=st.max){go(n);return}
clearInterval(timer);$('#flow').innerHTML=`<div class="box"><h3>${STEPS[n-1]} belum terbuka</h3><p>Selesaikan langkah <b>${STEPS[st.max-1]}</b> terlebih dahulu.</p><button class="btn" id="bk2">Ke langkah ${STEPS[st.max-1]}</button></div>`;$('#bk2').onclick=()=>go(st.max)}
function draw(){clearInterval(timer);renderSteps();[0,s1,s2,s3,s4,s5][st.step]()}
const lines=()=>Object.entries(st.cart).map(([n,q])=>`<div class="tot"><span>${q}× ${n}</span><span>${rp(q*ITEMS.find(i=>i.n===n).p)}</span></div>`).join('')+`<div class="tot"><span>Subtotal</span><span>${rp(sub())}</span></div><div class="tot"><span>Pajak restoran 10%</span><span>${rp(sub()*PPN)}</span></div><div class="tot g"><span>Total</span><span>${rp(total())}</span></div>`;
const receipt=()=>{const r=st.res,row=(a,b)=>`<div class="sk-r"><span>${a}</span><b>${b}</b></div>`;
return `<div class="struk"><div class="sk-h"><b>RUMAH MAROON</b>Jl. Kopi No. 12, Medan</div>${row('No. struk',st.id)}${row('Pembeli',esc(r.n))}
${r.mode==='today'?row('Meja',padz(r.table)):row('Reservasi',r.days+' hari mulai '+tgl(r.d))}${row('Waktu',new Date(st.at||Date.now()).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'}))}<hr>
${Object.entries(st.cart).map(([n,q])=>`<div class="sk-r"><span>${q}× ${n}</span><span>${rp(q*ITEMS.find(i=>i.n===n).p)}</span></div>`).join('')}<hr>
<div class="sk-r"><span>Subtotal</span><span>${rp(sub())}</span></div><div class="sk-r"><span>Pajak 10%</span><span>${rp(sub()*PPN)}</span></div><div class="sk-r sk-t"><span>TOTAL</span><span>${rp(total())}</span></div><hr>
${row('Bayar',esc(st.paid))}<div class="sk-h" style="margin:12px 0 0">Terima kasih, ${esc(r.n)}!</div></div>`};
$('#steps').onclick=e=>{const b=e.target.closest('[data-s]');if(b)nav(+b.dataset.s)};
const SLOTS=['08.00','10.00','12.00','14.00','16.00','18.00','20.00'],MAXDAYS=30,LASTSLOT='20.00';
const iso=d=>{const t=new Date(d);t.setMinutes(t.getMinutes()-t.getTimezoneOffset());return t.toISOString().slice(0,10)};
const tgl=d=>new Date(d+'T00:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const TABLES=30,MAXPAX=20,MAXRES=10,CLOSE=22;
const addD=(d,n)=>{const t=new Date(d+'T00:00');t.setDate(t.getDate()+n);return iso(t)};
const padz=n=>String(n).padStart(2,'0');

// ==========================================
// STATUS MEJA DARI SUPABASE
// ==========================================
let mejaStatus = {};
let mejaChannel = null;

async function muatMeja() {
    if (!DB) return;

    const { data, error } = await DB
        .from('meja')
        .select('nomor,status');

    if (error) {
        console.error('Gagal mengambil status meja:', error);
        return;
    }

    mejaStatus = {};
    (data || []).forEach(m => {
        mejaStatus[m.nomor] = m.status;
    });

    gambarMeja();
}

function gambarMeja() {
    const tb = $('#tb');
    if (!tb) return;

    if (mejaStatus[st.table] === 'terisi') {
        st.table = null;
    }

    tb.innerHTML = Array.from({ length: TABLES }, (_, i) => {
        const nomor = i + 1;
        const terisi = mejaStatus[nomor] === 'terisi';

        return `
            <button
                class="tab"
                type="button"
                data-t="${nomor}"
                aria-pressed="${st.table === nomor}"
                aria-label="Meja ${padz(nomor)} ${terisi ? 'terisi' : 'tersedia'}"
                ${terisi ? 'disabled' : ''}
            >${padz(nomor)}</button>
        `;
    }).join('');
}

function pantauMeja() {
    if (!DB || mejaChannel) return;

    mejaChannel = DB
        .channel('pantau-status-meja')
        .on(
            'postgres_changes',
            {
                event: '*',
                schema: 'public',
                table: 'meja'
            },
            payload => {
                const m = payload.new;

                if (m && m.nomor) {
                    mejaStatus[m.nomor] = m.status;
                    gambarMeja();
                }
            }
        )
        .subscribe(status => {
            if (status === 'SUBSCRIBED') {
                muatMeja();
            }
        });
}

const who=()=>st.res.mode==='today'?st.res.n+' · Meja '+padz(st.res.table):st.res.n;
const resText=r=>r.mode==='today'?`${esc(r.n)} · Meja ${padz(r.table)} · pesan hari ini`:`Reservasi ${esc(r.n)} · ${r.days>1?tgl(r.d)+' sampai '+tgl(addD(r.d,r.days-1))+' ('+r.days+' hari)':tgl(r.d)} · ${r.t}–${padz(parseInt(r.t)+r.dur)}.00 · ${r.p} orang`;
const modeTabs=m=>`<div class="tabs" id="md"><button class="tab" type="button" data-m="today" aria-pressed="${m==='today'}">Pesan hari ini</button><button class="tab" type="button" data-m="adv" aria-pressed="${m==='adv'}">Pesan jauh hari</button></div>`;
function bindModes(){$('#md').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;const f=$('#res');
if(f&&f.elements.w)st.draft={n:f.elements.n.value,w:f.elements.w.value};st.mode=b.dataset.m;s1()}}
function s1(){
if(st.paid){$('#flow').innerHTML=`<div class="box"><h3>Reservasi meja</h3><p>${resText(st.res)}</p><p class="note">Reservasi sudah tercatat dan pesanan sudah dibayar, jadi tidak bisa diubah.</p></div>`;return}
const today=iso(new Date()),tom=addD(today,1),last=addD(today,MAXDAYS),mode=st.mode||'today',dr=st.draft||(st.res&&st.res.mode===mode?st.res:{});
if(mode==='today'){
$('#flow').innerHTML=`<form class="box" id="res" novalidate><h3>Reservasi meja</h3>${modeTabs(mode)}
<div class="info"><b>Hari ini</b> · ${tgl(today)}<br>Isi data dirimu dan pilih nomor meja yang kamu tempati, lalu lanjut memilih menu.</div>
<div class="pd">
<label>Nama pelanggan<input name="n" autocomplete="name" value="${esc(dr.n||'')}" required></label>
<label>Nomor HP<input name="w" type="tel" inputmode="tel" autocomplete="tel" value="${esc(dr.w||'')}" required></label>
<div style="color:var(--gold-soft);font-size:15px">Nomor meja</div>
<div class="tbl" id="tb">
    <span class="note">Memuat status meja...</span>
</div>
<p class="note">Meja tersedia bisa dipilih. Meja yang terisi tidak bisa dipilih.</p>
<button class="btn" type="submit">Lanjut pilih menu</button><div class="msg err" id="rmsg" role="status"></div></div></form>`;
bindModes();
pantauMeja();

$('#tb').onclick=e=>{
    const b=e.target.closest('[data-t]');
    if(!b || b.disabled) return;

    const nomor=+b.dataset.t;

    if(mejaStatus[nomor] !== 'tersedia') {
        return;
    }

    st.table=nomor;
    gambarMeja();
};
$('#tb').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;st.table=+b.dataset.t;[...$('#tb').children].forEach(x=>x.setAttribute('aria-pressed',x===b))};
$('#res').onsubmit=e=>{e.preventDefault();const E=e.target.elements,m=$('#rmsg');
if(!E.n.value.trim()||!E.w.value.trim()){m.textContent='Isi nama pelanggan dan nomor HP.';return}
if(!st.table){m.textContent='Pilih nomor meja dulu.';return}
st.res={mode:'today',n:E.n.value.trim(),w:E.w.value.trim(),table:st.table};st.draft=null;sendWA('reservasi','wa');go(2)};
return}
$('#flow').innerHTML=`<form class="box" id="res" novalidate><h3>Reservasi jauh hari</h3>${modeTabs(mode)}
<div class="info"><b>Pemesanan jauh hari</b><br>Tanggal pesan bisa dipilih <b>mulai ${tgl(tom)}</b> sampai <b>${tgl(last)}</b>. Pemesanan terakhir pada tanggal <b>${tgl(last)}</b> pukul <b>${LASTSLOT}</b>. Reservasi berturut-turut maksimal <b>${MAXRES} hari</b>.</div>
<div class="pd">
<label>Nama<input name="n" autocomplete="name" value="${esc(dr.n||'')}" required></label>
<label>Nomor telepon<input name="w" type="tel" inputmode="tel" autocomplete="tel" value="${esc(dr.w||'')}" required></label>
<div class="two"><label>Tanggal pesan (hari pertama)<input name="d" type="date" min="${tom}" max="${last}" value="${esc(dr.d||'')}" required></label>
<label>Jam datang<select name="t">${SLOTS.map(x=>`<option>${x}</option>`).join('')}</select></label></div>
<div class="two"><label>Jumlah orang<select name="p">${Array.from({length:MAXPAX},(_,i)=>`<option value="${i+1}">${i+1} orang</option>`).join('')}</select></label>
<label>Lama per hari<select name="dur"></select></label></div>
<label>Berapa kali reservasi (hari berturut-turut)<select name="days">${Array.from({length:MAXRES},(_,i)=>`<option value="${i+1}">${i+1} hari</option>`).join('')}</select></label>
<div class="info" id="dl"></div>
<button class="btn" type="submit">Lanjut pilih menu</button><div class="msg err" id="rmsg" role="status"></div></div></form>`;
bindModes();
const f=$('#res'),E=f.elements;
const fillDur=()=>{const mx=Math.min(8,CLOSE-parseInt(E.t.value)),cur=+E.dur.value||2;E.dur.innerHTML=Array.from({length:mx},(_,i)=>`<option value="${i+1}">${i+1} jam</option>`).join('');E.dur.value=Math.min(cur,mx)};
const upd=()=>{const d=E.d.value,n=+E.days.value;
if(!d){$('#dl').textContent='Pilih tanggal untuk melihat jadwal reservasimu.';return}
$('#dl').innerHTML='<b>Jadwal:</b> '+(n>1?tgl(d)+' sampai '+tgl(addD(d,n-1))+' ('+n+' hari)':tgl(d))+'<br>Setiap hari pukul '+E.t.value+'–'+padz(parseInt(E.t.value)+ +E.dur.value)+'.00 · '+E.p.value+' orang'};
fillDur();upd();
E.t.onchange=()=>{fillDur();upd()};['d','days','dur','p'].forEach(k=>E[k].onchange=upd);
f.onsubmit=e=>{e.preventDefault();const m=$('#rmsg'),d=E.d.value;
if(!E.n.value.trim()||!E.w.value.trim()||!d){m.textContent='Lengkapi nama, nomor telepon, dan tanggal.';return}
if(d<tom||d>last){m.textContent='Tanggal pesan harus antara '+tgl(tom)+' dan '+tgl(last)+'.';return}
st.res={mode:'adv',n:E.n.value.trim(),w:E.w.value.trim(),d,days:+E.days.value,t:E.t.value,dur:+E.dur.value,p:+E.p.value};st.draft=null;sendWA('reservasi','wa');go(2)}}
ITEMS.forEach((i,k)=>i.c=k<4?'Kopi':k<6?'Non-kopi':'Makanan');
const IMG={'Espresso':'espresso','V60 Mandailing':'v60','Cafe Latte':'lattee','Kopi Susu Maroon':'kopsu','Matcha Latte':'matcha','Teh Tarik':'teh_tarik','Croissant Mentega':'croissant','Nasi Goreng Maroon':'nasgor','Kentang Goreng':'kentang_goreng'};
const LEAF='<svg viewBox="0 0 200 260" fill="none" stroke="currentColor" stroke-width="6" aria-hidden="true"><path d="M100 250V40M100 70c-30-4-50-24-52-52 30 0 50 22 52 52zM100 70c30-4 50-24 52-52-30 0-50 22-52 52zM100 140c-36 0-58-20-62-48 36 0 58 20 62 48zM100 140c36 0 58-20 62-48-36 0-58 20-62 48z"/></svg>';
let mcat='Semua';
function s2(){if(st.paid){$('#flow').innerHTML=`<div class="box"><h3>Pesanan kamu</h3><p class="note" style="margin:0 0 10px">${resText(st.res)}</p>${lines()}<p class="note">Pesanan sudah dikirim sehingga tidak bisa diubah.</p></div>`;return}
const r=st.res,cats=['Semua','Kopi','Non-kopi','Makanan'],id=n=>'q-'+n.replace(/\W/g,'');
$('#flow').innerHTML=`<div class="mwrap"><div><h3 style="font:500 30px var(--serif);margin:0 0 6px">Pilih menu</h3><p class="note" style="margin:0 0 16px">${resText(r)} sudah dicatat. <span id="wast">${waTxt(st.wa)}</span></p>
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
function s3(){if(st.paid){$('#flow').innerHTML=`<div class="box"><h3>${DB?'Pesanan terkirim':'Pembayaran lunas ✓'}</h3><p class="note" style="margin:0 0 10px">Struk ${st.id} · ${esc(st.paid)}</p>${lines()}<p class="note">Pesanan sudah dikirim dan tidak bisa diubah.</p></div>`;return}
const t=total(),tax=sub()*PPN;
$('#flow').innerHTML=`<div class="box"><h3>Pembayaran</h3>
${Object.entries(st.cart).map(([n,q])=>`<div class="tot"><span>${q}× ${n}</span><span>${rp(q*ITEMS.find(i=>i.n===n).p)}</span></div>`).join('')}
<div class="tot"><span>Subtotal</span><span>${rp(sub())}</span></div><div class="tot"><span>Pajak restoran 10%</span><span>${rp(tax)}</span></div><div class="tot g"><span>Total</span><span>${rp(t)}</span></div>
<div class="pay" id="pm">${PAYS.map(([k,n,d])=>`<button type="button" data-k="${k}" aria-pressed="${k===st.pay}">${n}<small>${d}</small></button>`).join('')}</div>
<div class="pd" id="pd"></div><div class="msg err" id="pmsg" role="status"></div>
<div class="bar"><button class="btn ghost" id="bk">← Ubah menu</button><button class="btn" id="pb">Bayar ${rp(t)}</button></div>
${DB?'':'<p class="note">DEMO: pembayaran hanya simulasi.</p>'}</div>`;
const detail=()=>{const k=st.pay,pd=$('#pd');
if(DB){pd.innerHTML='<p class="note">Bayar di kasir. Kasir akan mengonfirmasi pembayaranmu.</p>';$('#pb').textContent='Kirim pesanan'}
else if(k==='cash')pd.innerHTML=`<label>Uang diterima (Rp)<input id="cash" type="number" inputmode="numeric" min="0" step="1000"></label><div class="row">${[t,50,100,200].filter((v,i)=>i==0||v>t).map((v,i)=>`<button type="button" class="tab" data-c="${Math.ceil(v*1000)}">${i?rp(v):'Uang pas'}</button>`).join('')}</div><div id="chg" class="note"></div>`;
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
if(DB)txt=PAYS.find(p=>p[0]===k)[1];
else if(k==='cash'){const v=+$('#cash').value;if(v<Math.round(t*1000)){ok=false;txt='Uang yang diterima kurang dari total.'}else txt='Tunai · kembalian '+rp((v-Math.round(t*1000))/1000)}
else if(k==='debit'){if($('#cn').value.replace(/\s/g,'').length<16||!/^\d{6}$/.test($('#pin').value)){ok=false;txt='Isi 16 digit kartu dan PIN 6 digit.'}else txt='Debit '+$('#bank').value}
else if(k==='qris')txt='QRIS';
else{if(!/^08\d{8,11}$/.test($('#ph').value.replace(/\D/g,''))){ok=false;txt='Masukkan nomor HP yang valid (08xxxxxxxxxx).'}else txt=PAYS.find(p=>p[0]===k)[1]}
if(!ok){m.textContent=txt;return}
m.className='msg';m.textContent='Memproses pembayaran…';$('#pb').disabled=true;
if(DB){DB.rpc('buat_pesanan',{p:{res:st.res,metode:txt,items:Object.entries(st.cart).map(([n,q])=>({n,q}))}}).then(({data,error})=>{if(error){m.className='msg err';m.textContent='Pesanan gagal: '+error.message;$('#pb').disabled=false;return}
st.dbid=data;st.paid=txt+' (menunggu konfirmasi kasir)';st.id='RM-'+data.slice(0,6).toUpperCase();st.at=Date.now();st.max=4;sendWA('pesanan','wa2');st.step=4;localStorage.rm=JSON.stringify(st);go(4)});return}
setTimeout(()=>{st.paid=txt;st.id='RM-'+Date.now().toString().slice(-6);st.t0=st.at=Date.now();st.to=setTimeout(()=>{st.done=true;st.max=5;renderSteps()},DUR*1000);sendWA('pesanan','wa2');go(4)},1600)}}
const DUR=60;
const photo=n=>IMG[n]?`gambar/${IMG[n]}.jpg`:'';
const orderPhotos=()=>`<div class="ordp"><b>Menu yang kamu pesan</b><div class="og">${Object.entries(st.cart).map(([n,q])=>`<figure><div class="ph">${IMG[n]?`<img src="${photo(n)}" alt="${esc(n)}">`:LEAF}</div><figcaption>${esc(n)} <span>×${q}</span></figcaption></figure>`).join('')}</div></div>`;
function s4(){
$('#flow').innerHTML=`<div class="pwrap"><div class="box"><h3 id="ph">Pesanan sedang diproses</h3><p class="note" style="margin:0">Struk ${st.id} · ${esc(st.paid)} · ${rp(total())} · ${esc(who())}</p>
<div class="clock" id="ck">1:00</div><div class="prog"><i id="pg"></i></div>
<ul class="stg" id="sg"><li>Pesanan diterima dapur</li><li>Barista dan koki menyiapkan</li><li>Plating dan siap diantar</li></ul><div id="pgo"></div><p class="note" id="wast2">${waTxt(st.wa2)}</p></div><aside id="rc"></aside></div>`;
const finish=()=>{$('#ph').textContent='Pesanan sudah selesai';$('#ck').textContent='0:00';$('#pg').style.width='100%';[...$('#sg').children].forEach(li=>li.className='ok');
$('#pgo').innerHTML='<div class="msg" style="margin:6px 0 14px">Pesananmu siap diantar. Selamat menikmati!</div><button class="btn" id="rt">Beri penilaian →</button>';$('#rt').onclick=()=>go(5);$('#rc').innerHTML=receipt()+orderPhotos()};
if(st.done){finish();return}
if(st.dbid){$('#ck').hidden=true;const L={baru:'Pesanan diterima',disiapkan:'Sedang disiapkan',siap:'Siap disajikan',selesai:'Selesai',batal:'Pesanan dibatalkan'};
const cek=async()=>{if(!$('#ck')){clearInterval(timer);return}const {data}=await DB.rpc('cek_pesanan',{p_id:st.dbid});if(!data||!$('#ck'))return;
const k=['baru','disiapkan','siap'].indexOf(data.status);$('#ph').textContent=L[data.status];[...$('#sg').children].forEach((li,i)=>li.className=i<k?'ok':i===k?'on':'');$('#pg').style.width=(Math.max(k,0)*50)+'%';
$('#rc').innerHTML=`<div class="struk wait">Pembayaran: ${data.bayar==='lunas'?'Lunas':'Belum dibayar'}</div>`+orderPhotos();
if(data.status==='siap'||data.status==='selesai'){clearInterval(timer);if(data.bayar==='lunas')st.paid=st.paid.replace(' (menunggu konfirmasi kasir)','');st.done=true;st.max=5;localStorage.rm=JSON.stringify(st);renderSteps();finish()}};cek();timer=setInterval(cek,5000);return}
$('#rc').innerHTML='<div class="struk wait">Struk, rincian pesanan, dan nama pembeli akan muncul di sini setelah makanan selesai dibuat.</div>';
const tick=()=>{if(!$('#ck')){clearInterval(timer);return}const e=Math.min(DUR,(Date.now()-st.t0)/1000),l=Math.ceil(DUR-e);
$('#ck').textContent=Math.floor(l/60)+':'+String(l%60).padStart(2,'0');$('#pg').style.width=(e/DUR*100)+'%';
const a=e<10?0:e<45?1:2;[...$('#sg').children].forEach((li,i)=>li.className=e>=DUR||i<a?'ok':i===a?'on':'');
if(e>=DUR){clearInterval(timer);st.done=true;st.max=Math.max(st.max,5);renderSteps();finish()}};tick();timer=setInterval(tick,500)}
function resetAll(){localStorage.removeItem('rm');clearTimeout(st.to);clearInterval(timer);st={step:1,max:1,res:null,cart:{},pay:'cash',paid:null,id:'',t0:0,done:false,rated:false,rate:{food:0,svc:0}};draw()}
function s5(){if(st.rated){$('#flow').innerHTML=`<div class="box"><h3>Terima kasih!</h3><p>Penilaianmu (rasa ${st.rate.food}/5, pelayanan ${st.rate.svc}/5) sudah kami terima. Sampai jumpa di Rumah Maroon.</p><button class="btn" id="again">Pesan lagi</button></div>`;$('#again').onclick=resetAll;return}
st.rate={food:0,svc:0};
const stars=k=>`<div class="stars" data-k="${k}">${[1,2,3,4,5].map(n=>`<button type="button" data-v="${n}" aria-label="${n} bintang">★</button>`).join('')}</div>`;
$('#flow').innerHTML=`<div class="box" id="rb"><h3>Pesananmu sudah siap!</h3><p class="note" style="margin:0 0 16px">Selamat menikmati, ${esc(st.res.n)}${st.res.mode==='today'?' di Meja '+padz(st.res.table):''}. Bagaimana pengalamanmu?</p>
<div class="pd"><div>Rasa makanan dan minuman${stars('food')}</div><div>Pelayanan${stars('svc')}</div><label>Komentar<textarea id="cm" rows="3" placeholder="Opsional"></textarea></label>
<button class="btn" id="rs">Kirim penilaian</button><div class="msg err" id="rmg" role="status"></div></div></div>`;
$('#rb').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const w=b.parentElement,v=+b.dataset.v;st.rate[w.dataset.k]=v;[...w.children].forEach((x,i)=>x.classList.toggle('on',i<v))};
$('#rs').onclick=()=>{if(!st.rate.food||!st.rate.svc){$('#rmg').textContent='Beri bintang untuk kedua penilaian.';return}
st.rated=true;s5()}}
try{if(DB&&localStorage.rm)st=JSON.parse(localStorage.rm)}catch(e){}
(async()=>{if(DB){const {data}=await DB.from('menu').select('*').eq('aktif',true).order('id');if(data?.length)ITEMS.splice(0,ITEMS.length,...data.map(m=>({n:esc(m.nama),d:esc(m.deskripsi||''),p:m.harga,c:m.kategori})));for(const n in st.cart)if(!ITEMS.some(i=>i.n===n))delete st.cart[n]}draw()})();
