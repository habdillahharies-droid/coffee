// ==========================================
// Konfigurasi & Utilitas Dasar
// ==========================================
const $ = s => document.querySelector(s);

const esc = t => String(t ?? '').replace(
  /[&<>"']/g,
  c => '&#' + c.charCodeAt(0) + ';'
);

const rp = n => 'Rp' + Number(n).toLocaleString('id-ID');

// Username diubah menjadi alamat internal untuk Supabase (huruf besar/kecil tidak berpengaruh).
const uname = v => {
  v = v.trim().toLowerCase();
  return v.includes('@') ? v : v + '@rumahmaroon.id';
};

// Teks contoh login di bawah formulir. Kosongkan ('') untuk menyembunyikannya.
const CONTOH_LOGIN = 'Username: <b>haries</b><br>Password: <b>haries173018</b>';

// ==========================================
// State Aplikasi
// ==========================================
let me;
let tab;
let O = []; // Pesanan
let M = []; // Menu
let P = []; // Profil
let ch;     // Channel realtime Supabase

// ==========================================
// Helper Komponen & Data
// ==========================================
const box = h => `<div class="box">${h}</div>`;

const tbl = r => box(
  '<table>' +
    r.map(x => '<tr><td>' + x.join('</td><td>') + '</td></tr>').join('') +
  '</table>'
);

const btn = (a, id, t) =>
  `<button class="btn" data-a="${a}" data-id="${id}">${t}</button>`;

const hari = d =>
  new Date(d).toDateString() === new Date().toDateString();

const info = o => {
  const r = o.reservasi || {};
  return r.mode === 'today'
    ? 'Meja ' + esc(r.table)
    : `${esc(r.d)} ${esc(r.t)}, ${esc(r.p)} orang, ${esc(r.days)} hari`;
};

const items = o =>
  o.items.map(i => `${esc(i.q)}× ${esc(i.n)}`).join('<br>');

const tiket = (o, b) => box(
  `<h3>#${o.no} · ${info(o)}</h3>` +
  `<p>${esc(o.nama)} · ${new Date(o.dibuat).toLocaleTimeString('id-ID')}<br>${items(o)}</p>` +
  `<p><b>${rp(o.total)}</b> · ${esc(o.metode)} · bayar: ${o.bayar} · proses: ${o.status}</p>` +
  b
);

const live = () =>
  O.filter(o => !['selesai', 'batal'].includes(o.status));

const sum = a =>
  a
    .filter(o => o.bayar === 'lunas' && o.status !== 'batal')
    .reduce((s, o) => s + o.total, 0);

// ==========================================
// Tampilan Tiap Tab (Views)
// ==========================================
const V = {
  Antrean: () => {
    const h = O.filter(o => hari(o.dibuat));
    const ringkasanHariIni = box(
      `Pesanan hari ini: <b>${h.length}</b> · ` +
      `Omzet: <b>${rp(sum(h))}</b> · ` +
      `Sedang aktif: <b>${live().length}</b>`
    );

    const daftarAktif = live().map(o => {
      let aksi = '';
      if (o.bayar === 'belum') {
        aksi += btn('lunas', o.id, 'Terima pembayaran');
        aksi += btn('batal', o.id, 'Batalkan');
      }
      if (o.status === 'baru') {
        aksi += btn('disiapkan', o.id, 'Mulai siapkan');
      }
      if (o.status === 'disiapkan') {
        aksi += btn('siap', o.id, 'Siap disajikan');
      }
      if (o.status === 'siap' && o.bayar === 'lunas') {
        aksi += btn('selesai', o.id, 'Selesaikan pesanan');
      }
      return tiket(o, aksi);
    }).join('');

    return ringkasanHariIni + (daftarAktif || box('Belum ada pesanan aktif.'));
  },

  Ringkasan: () => box(
    [['Hari ini', 1], ['7 hari', 7], ['30 hari', 30]].map(([t, d]) => {
      const a = O.filter(o =>
        d === 1
          ? hari(o.dibuat)
          : Date.now() - new Date(o.dibuat) < d * 864e5
      );
      return `<p>${t}: <b>${a.length}</b> pesanan · omzet <b>${rp(sum(a))}</b></p>`;
    }).join('')
  ),

  Pesanan: () => tbl(
    O.map(o => [
      '#' + o.no,
      new Date(o.dibuat).toLocaleString('id-ID'),
      esc(o.nama) + '<br>' + esc(o.hp),
      items(o),
      rp(o.total),
      o.bayar + ' / ' + o.status,
      esc(P.find(p => p.id === o.kasir)?.nama || '')
    ])
  ),

  Reservasi: () => tbl(
    O
      .filter(o => o.reservasi?.mode === 'adv')
      .map(o => [esc(o.nama), esc(o.hp), info(o), o.status])
  ),

  Menu: () =>
    btn('baru', '', 'Tambah menu') +
    tbl(
      M.map(m => [
        esc(m.nama),
        m.kategori,
        rp(m.harga * 1000),
        m.aktif ? 'Tersedia' : 'Nonaktif',
        btn('harga', m.id, 'Ubah harga') +
        btn('aktif', m.id, m.aktif ? 'Nonaktifkan' : 'Aktifkan')
      ])
    )
};

// ==========================================
// Render & Pengambilan Data
// ==========================================
const draw = () => {
  const t = Object.keys(V);
  tab = tab || t[0];

  $('#tabs').innerHTML = t
    .map(x => `<button class="tab" data-t="${x}" aria-pressed="${x === tab}">${x}</button>`)
    .join('');

  $('#v').innerHTML = V[tab]();
};

async function load() {
  const tigaPuluhHariLalu = new Date(Date.now() - 30 * 864e5).toISOString();

  const r = await Promise.all([
    DB.from('pesanan')
      .select('*')
      .gte('dibuat', tigaPuluhHariLalu)
      .order('no', { ascending: false }),
    DB.from('menu')
      .select('*')
      .order('id'),
    DB.from('profil')
      .select('*')
  ]);

  const e = r.find(x => x.error);
  if (e) return alert(e.error.message);

  [O, M, P] = r.map(x => x.data);
  draw();
}

// ==========================================
// Autentikasi & Inisialisasi
// ==========================================
function login(msg = '') {
  $('#tabs').innerHTML = '';
  $('#out').hidden = true;
  $('#v').innerHTML = `
    <form class="box pd" id="f">
      <h3>Masuk admin</h3>
      <label>
        Username
        <input name="e" autocomplete="username" autocapitalize="none" required>
      </label>
      <label>
        Password
        <input name="p" type="password" autocomplete="current-password" required>
      </label>
      <button class="btn">Masuk</button>
      <div class="msg err">${esc(msg)}</div>
      ${CONTOH_LOGIN ? `<div class="info" style="margin-top:12px">Contoh login:<br>${CONTOH_LOGIN}</div>` : ''}
    </form>
  `;

  $('#f').onsubmit = async ev => {
    ev.preventDefault();
    const E = ev.target.elements;
    const { error } = await DB.auth.signInWithPassword({
      email: uname(E.e.value),
      password: E.p.value
    });
    error ? login('Username atau password salah.') : start();
  };
}

async function start() {
  const { data: { user } } = await DB.auth.getUser();
  if (!user) return login();

  const { data } = await DB
    .from('profil')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (!data?.aktif || data.peran !== 'admin') {
    await DB.auth.signOut();
    return login('Akun ini bukan admin.');
  }

  me = data;
  $('#out').hidden = false;
  await load();

  ch = ch || DB
    .channel('p')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'pesanan' },
      load
    )
    .subscribe();
}

// ==========================================
// Event Listener
// ==========================================
$('#tabs').onclick = e => {
  const t = e.target.dataset.t;
  if (t) {
    tab = t;
    draw();
  }
};

$('#out').onclick = async () => {
  await DB.auth.signOut();
  location.reload();
};

$('#v').onclick = async e => {
  const { a, id } = e.target.dataset;
  if (!a) return;

  let q;
  const m = M.find(x => x.id == id);

  if (a === 'baru') {
    const nama = (prompt('Nama menu') || '').replace(/[&<>"']/g, '').trim();
    const harga = parseInt(prompt('Harga dalam ribuan, mis. 25'));
    const kategori = prompt('Kategori: Kopi / Non-kopi / Makanan', 'Kopi');
    if (!nama || !(harga > 0)) return;
    q = DB.from('menu').insert({ nama, harga, kategori });
  } else if (a === 'harga') {
    const harga = parseInt(prompt('Harga baru (ribuan)', m.harga));
    if (!(harga > 0)) return;
    q = DB.from('menu').update({ harga }).eq('id', id);
  } else if (a === 'aktif') {
    q = DB.from('menu').update({ aktif: !m.aktif }).eq('id', id);
  } else {
    if (a === 'batal' && !confirm('Batalkan pesanan ini?')) return;
    if (a === 'lunas' && !confirm('Pembayaran sudah diterima?')) return;
    q = DB.rpc('aksi', { p_id: id, a });
  }

  const { error } = await q;
  if (error) alert(error.message);
  load();
};

// ==========================================
// Jalankan Aplikasi
// ==========================================
DB
  ? start()
  : $('#v').innerHTML = box('Supabase belum diatur. Isi config.js (lihat PANDUAN.md).');