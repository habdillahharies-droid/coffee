
// ==========================================
// RUMAH MAROON - ADMIN DASHBOARD
// Versi perbaikan autentikasi Supabase
// ==========================================

// Konfigurasi dasar
const $ = s => document.querySelector(s);

const esc = t => String(t ?? '').replace(
  /[&<>"']/g,
  c => '&#' + c.charCodeAt(0) + ';'
);

const rp = n => 'Rp' + Number(n).toLocaleString('id-ID');

// Username menjadi email internal Supabase
const uname = v => {
  v = v.trim().toLowerCase();
  return v.includes('@') ? v : v + '@rumahmaroon.id';
};

// Kosongkan agar password contoh tidak ditampilkan
const CONTOH_LOGIN = '';

// ==========================================
// STATE APLIKASI
// ==========================================
let me;
let tab;
let O = [];
let M = [];
let P = [];
let ch;

// ==========================================
// KOMPONEN DASAR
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
  (o.items || [])
    .map(i => `${esc(i.q)}× ${esc(i.n)}`)
    .join('<br>');

const tiket = (o, b) => box(
  `<h3>#${o.no} · ${info(o)}</h3>` +
  `<p>${esc(o.nama)} · ${new Date(o.dibuat).toLocaleTimeString('id-ID')}<br>${items(o)}</p>` +
  `<p><b>${rp(o.total)}</b> · ${esc(o.metode)} · bayar: ${esc(o.bayar)} · proses: ${esc(o.status)}</p>` +
  b
);

const live = () =>
  O.filter(o => !['selesai', 'batal'].includes(o.status));

const sum = a =>
  a
    .filter(o => o.bayar === 'lunas' && o.status !== 'batal')
    .reduce((s, o) => s + Number(o.total || 0), 0);

// ==========================================
// TAMPILAN DASHBOARD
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

    return ringkasanHariIni +
      (daftarAktif || box('Belum ada pesanan aktif.'));
  },

  Ringkasan: () => box(
    [['Hari ini', 1], ['7 hari', 7], ['30 hari', 30]]
      .map(([t, d]) => {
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
      esc(o.bayar) + ' / ' + esc(o.status),
      esc(P.find(p => p.id === o.kasir)?.nama || '')
    ])
  ),

  Reservasi: () => tbl(
    O
      .filter(o => o.reservasi?.mode === 'adv')
      .map(o => [
        esc(o.nama),
        esc(o.hp),
        info(o),
        esc(o.status)
      ])
  ),

  Menu: () =>
    btn('baru', '', 'Tambah menu') +
    tbl(
      M.map(m => [
        esc(m.nama),
        esc(m.kategori),
        rp(m.harga * 1000),
        m.aktif ? 'Tersedia' : 'Nonaktif',
        btn('harga', m.id, 'Ubah harga') +
        btn('aktif', m.id, m.aktif ? 'Nonaktifkan' : 'Aktifkan')
      ])
    )
};

// ==========================================
// RENDER DASHBOARD
// ==========================================
const draw = () => {
  const t = Object.keys(V);
  tab = tab || t[0];

  $('#tabs').innerHTML = t
    .map(x =>
      `<button class="tab" data-t="${x}" aria-pressed="${x === tab}">${x}</button>`
    )
    .join('');

  $('#v').innerHTML = V[tab]();
};

// ==========================================
// MENGAMBIL DATA WEBSITE
// ==========================================
async function load() {
  const tigaPuluhHariLalu =
    new Date(Date.now() - 30 * 864e5).toISOString();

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

  if (e) {
    console.error('GAGAL MEMUAT DATA:', e.error);
    alert('Gagal memuat data: ' + e.error.message);
    return;
  }

  [O, M, P] = r.map(x => x.data || []);

  draw();
}

// ==========================================
// FORM LOGIN
// ==========================================
function login(msg = '') {
  $('#tabs').innerHTML = '';
  $('#out').hidden = true;

  $('#v').innerHTML = `
    <form class="box pd" id="f">
      <h3>Masuk admin</h3>

      <label>
        Username atau Email
        <input
          name="e"
          autocomplete="username"
          autocapitalize="none"
          required
        >
      </label>

      <label>
        Password
        <input
          name="p"
          type="password"
          autocomplete="current-password"
          required
        >
      </label>

      <button class="btn">Masuk</button>

      <div class="msg err">${esc(msg)}</div>

      ${CONTOH_LOGIN
        ? `<div class="info">${CONTOH_LOGIN}</div>`
        : ''
      }
    </form>
  `;

  $('#f').onsubmit = async ev => {
    ev.preventDefault();

    const E = ev.target.elements;

    const email = uname(E.e.value);
    const password = E.p.value;

    const { data, error } = await DB.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      console.error('LOGIN ERROR:', error);
      return login('Login gagal: ' + error.message);
    }

    console.log('LOGIN BERHASIL:', {
      id: data.user?.id,
      email: data.user?.email
    });

    await start();
  };
}

// ==========================================
// AUTENTIKASI DAN PEMERIKSAAN ADMIN
// ==========================================
async function start() {
  try {
    const {
      data: { user },
      error: authError
    } = await DB.auth.getUser();

    if (authError) {
      console.error('AUTH ERROR:', authError);
      return login('Gagal memeriksa akun: ' + authError.message);
    }

    if (!user) {
      return login('Silakan login terlebih dahulu.');
    }

    // Periksa identitas pengguna
    console.log('USER LOGIN:', {
      id: user.id,
      email: user.email
    });

    // Ambil profil berdasarkan UID
    const {
      data,
      error
    } = await DB
      .from('profil')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    // DIAGNOSIS SUPABASE
    console.log('PROFIL:', data);
    console.log('ERROR PROFIL:', error);

    if (error) {
      console.error('GAGAL MEMBACA PROFIL:', error);

      return login(
        'Gagal membaca profil: ' + error.message
      );
    }

    // Profil tidak ditemukan
    if (!data) {
      console.error(
        'PROFIL TIDAK DITEMUKAN. UID:',
        user.id
      );

      await DB.auth.signOut();

      return login(
        'Profil akun tidak ditemukan. Periksa tabel profil.'
      );
    }

    // Pemeriksaan hak akses
    console.log('PEMERIKSAAN HAK AKSES:', {
      nama: data.nama,
      peran: data.peran,
      aktif: data.aktif,
      uid: data.id
    });

    if (data.aktif !== true || data.peran !== 'admin') {
      console.warn('AKSES ADMIN DITOLAK:', data);

      await DB.auth.signOut();

      return login(
        'Akun tidak memiliki hak akses admin atau belum aktif.'
      );
    }

    // Login admin berhasil
    me = data;

    console.log(
      'AKSES ADMIN BERHASIL:',
      data.nama,
      data.peran
    );

    $('#out').hidden = false;

    await load();

    // Realtime pesanan
    if (!ch) {
      ch = DB
        .channel('p')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'pesanan'
          },
          load
        )
        .subscribe();
    }

  } catch (err) {
    console.error('START ERROR:', err);

    login(
      'Terjadi kesalahan sistem: ' + err.message
    );
  }
}

// ==========================================
// EVENT TAB
// ==========================================
$('#tabs').onclick = e => {
  const t = e.target.dataset.t;

  if (t) {
    tab = t;
    draw();
  }
};

// ==========================================
// LOGOUT
// ==========================================
$('#out').onclick = async () => {
  await DB.auth.signOut();
  location.reload();
};

// ==========================================
// AKSI MENU DAN PESANAN
// ==========================================
$('#v').onclick = async e => {
  const { a, id } = e.target.dataset;

  if (!a) return;

  let q;
  const m = M.find(x => x.id == id);

  if (a === 'baru') {
    const nama = (prompt('Nama menu') || '')
      .replace(/[&<>"']/g, '')
      .trim();

    const harga = parseInt(
      prompt('Harga dalam ribuan, mis. 25')
    );

    const kategori = prompt(
      'Kategori: Kopi / Non-kopi / Makanan',
      'Kopi'
    );

    if (!nama || !(harga > 0)) return;

    q = DB.from('menu').insert({
      nama,
      harga,
      kategori
    });

  } else if (a === 'harga') {
    if (!m) return;

    const harga = parseInt(
      prompt('Harga baru (ribuan)', m.harga)
    );

    if (!(harga > 0)) return;

    q = DB.from('menu')
      .update({ harga })
      .eq('id', id);

  } else if (a === 'aktif') {
    if (!m) return;

    q = DB.from('menu')
      .update({ aktif: !m.aktif })
      .eq('id', id);

  } else {
    if (a === 'batal' &&
        !confirm('Batalkan pesanan ini?')) return;

    if (a === 'lunas' &&
        !confirm('Pembayaran sudah diterima?')) return;

    q = DB.rpc('aksi', {
      p_id: id,
      a
    });
  }

  const { error } = await q;

  if (error) {
    console.error('AKSI ERROR:', error);
    alert(error.message);
  }

  await load();
};

// ==========================================
// JALANKAN APLIKASI
// ==========================================
if (typeof DB !== 'undefined' && DB) {
  start();
} else {
  $('#v').innerHTML = box(
    'Supabase belum diatur. Isi config.js (lihat PANDUAN.md).'
  );
}
