// Vercel Serverless Function: kirim notifikasi WhatsApp otomatis lewat Fonnte.
// Env di Vercel: FONNTE_TOKEN (token device Fonnte), OWNER_WA (nomor penerima pesanan: pemilik/kasir/dapur,
// boleh banyak nomor dipisah koma, mis. 6281234567890,6285234567890)
const MENU = { 'Espresso': 22, 'Cafe Latte': 32, 'Kopi Susu Maroon': 30, 'V60 Mandailing': 35, 'Matcha Latte': 34, 'Teh Tarik': 24, 'Croissant Mentega': 28, 'Nasi Goreng Maroon': 38, 'Kentang Goreng': 25, 'Mie Goreng Maroon': 32, 'Mie Kuah Ayam': 30, 'Spaghetti Bolognese': 40, 'Spaghetti Aglio Olio': 36, 'Fettuccine Carbonara': 42, 'Penne Arrabbiata': 38, 'Paket Ngopi Pagi': 55, 'Paket Kenyang': 56, 'Paket Santai': 54, 'Kentang Keju': 30, 'Kentang Sosis': 33, 'Potato Wedges': 28, 'Es Teh Manis': 8, 'Es Jeruk': 15, 'Lemon Tea': 18, 'Air Mineral': 7, 'Paket Mie Segar': 37, 'Paket Pasta': 53, 'Paket Nyemil': 41, 'Paket Carbonara': 45 };
const FOTO = {"Espresso": "espresso", "Cafe Latte": "lattee", "Kopi Susu Maroon": "kopsu", "V60 Mandailing": "v60", "Matcha Latte": "matcha", "Teh Tarik": "teh_tarik", "Croissant Mentega": "croissant", "Nasi Goreng Maroon": "nasgor", "Kentang Goreng": "kentang_goreng", "Mie Goreng Maroon": "mie_goreng", "Mie Kuah Ayam": "mie_kuah", "Spaghetti Bolognese": "bolognese", "Spaghetti Aglio Olio": "aglio", "Fettuccine Carbonara": "carbonara", "Penne Arrabbiata": "penne", "Kentang Keju": "kentang_keju", "Kentang Sosis": "kentang_sosis", "Potato Wedges": "wedges", "Es Teh Manis": "es_teh", "Es Jeruk": "es_jeruk", "Lemon Tea": "lemon_tea", "Air Mineral": "air_mineral", "Paket Ngopi Pagi": "lattee", "Paket Kenyang": "nasgor", "Paket Santai": "matcha", "Paket Mie Segar": "mie_goreng", "Paket Pasta": "bolognese", "Paket Nyemil": "kentang_keju", "Paket Carbonara": "carbonara"};
const harga = (n) => MENU[n.split(' (')[0]] + (/\(Besar/.test(n) ? 6 : 0) + (n.includes('+telur') ? 5 : 0) + (n.includes('+keju') ? 5 : 0);
// paket tambahan (sama dengan menu.js): hemat 10%
[['Duo Segar','Es Jeruk+Lemon Tea'],['Duo Teh','Es Teh Manis+Teh Tarik'],['Duo Kopi','Cafe Latte+Kopi Susu Maroon'],['Kopi Hitam Berdua','Espresso+V60 Mandailing'],['Duo Creamy','Matcha Latte+Teh Tarik'],['Trio Nongkrong','Kopi Susu Maroon+Matcha Latte+Lemon Tea'],['Nasi Goreng Hemat','Nasi Goreng Maroon+Es Teh Manis'],['Mie Kuah Hangat','Mie Kuah Ayam+Teh Tarik'],['Aglio Segar','Spaghetti Aglio Olio+Es Jeruk'],['Penne Pedas','Penne Arrabbiata+Air Mineral'],['Wedges Latte','Potato Wedges+Cafe Latte'],['Sosis Ceria','Kentang Sosis+Es Jeruk'],['Sarapan Maroon','Croissant Mentega+Espresso'],['Makan Berdua','Nasi Goreng Maroon+Mie Goreng Maroon+Es Teh Manis+Es Jeruk'],['Pesta Pasta','Spaghetti Bolognese+Fettuccine Carbonara+Lemon Tea+Lemon Tea'],['Cemilan Rame','Kentang Goreng+Kentang Keju+Potato Wedges']]
  .forEach(([n, d]) => { MENU['Paket ' + n] = Math.round(d.split('+').reduce((s, x) => s + MENU[x], 0) * 0.9); FOTO['Paket ' + n] = FOTO[d.split('+')[0]]; });
const PPN = 0.1;
const status = (paid) => /^Tunai/.test(paid) ? 'BELUM BAYAR (tunai, tagih di kasir)' : 'MENUNGGU CEK (cek uang masuk dulu)';
const hits = new Map();

const clean = (s, n = 60) => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f*_~`]/g, ' ').trim().slice(0, n);
const phone = (p) => {
  let d = String(p || '').replace(/\D/g, '');
  if (d.startsWith('0')) d = '62' + d.slice(1); else if (d.startsWith('8')) d = '62' + d;
  return /^628\d{8,12}$/.test(d) ? d : null;
};
const rp = (k) => 'Rp' + Math.round(k * 1000).toLocaleString('id-ID');
const pad = (n) => String(n).padStart(2, '0');
const num = (v, min, max, def) => { const n = parseInt(v, 10); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : def; };
const tgl = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(d + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' }) : '-';

function detail(r) {
  if (r.mode === 'take') return 'Bawa pulang (dibungkus)';
  if (r.mode === 'today') return `Meja: ${pad(num(r.table, 1, 99, 1))} (pesan hari ini)\nJumlah orang: ${num(r.p, 1, 20, 1)}`;
  const days = num(r.days, 1, 10, 1), t = /^\d\d\.\d\d$/.test(r.t) ? r.t : '08.00', dur = num(r.dur, 1, 8, 1);
  return `Tanggal: ${tgl(r.d)}${days > 1 ? ` (${days} hari berturut-turut)` : ''}\nJam: ${t}–${pad(parseInt(t, 10) + dur)}.00 (${dur} jam/hari)\nJumlah orang: ${num(r.p, 1, 20, 1)}`;
}

function build(b, r, toOwner) {
  const head = toOwner ? '*[RUMAH MAROON] ' + (b.event === 'pesanan' ? 'PESANAN BARU*' : (r.mode === 'take' ? 'PELANGGAN BAWA PULANG*' : 'RESERVASI BARU*')) : '*RUMAH MAROON*';
  const now = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', dateStyle: 'medium', timeStyle: 'short' });
  let m = `${head}\n`;
  if (b.event === 'reservasi') {
    m += toOwner ? '' : `Halo ${r.n}, ${r.mode === 'take' ? 'datamu' : 'reservasimu'} sudah kami terima.\n`;
    m += `\nNama: ${r.n}\nNo. HP: ${r.w}\n${detail(r)}\n\nDicatat: ${now}`;
    if (!toOwner) m += '\n\nSilakan lanjut memilih menu di website. Terima kasih!';
    return m;
  }
  const items = (Array.isArray(b.items) ? b.items : []).slice(0, 30).map((i) => ({ n: clean(i.n, 90), q: num(i.q, 1, 99, 1) })).filter((i) => MENU[i.n.split(' (')[0]]);
  if (!items.length) return null;
  const sub = items.reduce((s, i) => s + i.q * harga(i.n), 0);
  m += toOwner ? '' : `Terima kasih, ${r.n}! ${/^Tunai/.test(b.paid) ? 'Pesananmu sudah kami terima, silakan bayar di kasir.' : 'Pesananmu sudah kami terima, pembayaran sedang kami cek.'}\n`;
  m += `\nNo. struk: ${clean(b.id, 20)}\nPembeli: ${r.n}\nNo. HP: ${r.w}\n${detail(r)}\n\n`;
  m += items.map((i) => `${i.q}x ${i.n} — ${rp(i.q * harga(i.n))}`).join('\n');
  m += `\n\nSubtotal: ${rp(sub)}\nPajak 10%: ${rp(sub * PPN)}\n*Total: ${rp(sub * (1 + PPN))}*\nMetode bayar: ${clean(b.paid, 50)}\n*Status: ${status(clean(b.paid, 50))}*\nWaktu: ${now}`;
  if (!toOwner) m += '\n\nPesananmu sedang diproses. Selamat menikmati!';
  return m;
}

async function send(token, target, message, url) {
  const r = await fetch('https://api.fonnte.com/send', {
    method: 'POST',
    headers: { Authorization: token, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(Object.assign({ target, message, countryCode: '62' }, url ? { url } : {})).toString(),
  });
  const j = await r.json().catch(() => ({}));
  return r.ok && j.status !== false;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });
  const ip = String((req.headers['x-forwarded-for'] || '').split(',')[0] || 'x'), now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (list.length >= 8) return res.status(429).json({ ok: false, error: 'Terlalu banyak permintaan' });
  list.push(now); hits.set(ip, list);

  const token = process.env.FONNTE_TOKEN;
  const owners = [...new Set(String(process.env.OWNER_WA || '081511525876').split(/[,;\s]+/).map(phone).filter(Boolean))].slice(0, 10);
  if (!token || !owners.length) return res.status(500).json({ ok: false, error: 'Server belum dikonfigurasi' });
  let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  b = b || {};
  if (b.event !== 'reservasi' && b.event !== 'pesanan') return res.status(400).json({ ok: false, error: 'Event tidak valid' });
  const rr = b.res || {}, cust = phone(rr.w);
  if (!cust || !clean(rr.n)) return res.status(400).json({ ok: false, error: 'Nama atau nomor HP tidak valid' });
  const r = { mode: ['adv', 'take'].includes(rr.mode) ? rr.mode : 'today', n: clean(rr.n, 40), w: '0' + cust.slice(2), table: rr.table, d: rr.d, days: rr.days, t: rr.t, dur: rr.dur, p: rr.p };
  const mOwner = build(b, r, true), mCust = build(b, r, false);
  if (!mOwner) return res.status(400).json({ ok: false, error: 'Pesanan kosong' });
  try {
    const [a, c] = await Promise.all([send(token, owners.join(','), mOwner), owners.includes(cust) ? true : send(token, cust, mCust)]);
    // foto tiap menu ke pemilik (butuh paket Fonnte yang mendukung media)
    const host = String(req.headers['x-forwarded-host'] || req.headers.host || '');
    if (a && b.event === 'pesanan' && /^[\w.-]+$/.test(host)) {
      await Promise.all((Array.isArray(b.items) ? b.items : []).slice(0, 10).map((i) => {
        const n = clean(i.n, 90), f = FOTO[n.split(' (')[0]];
        return f && send(token, owners.join(','), `${num(i.q, 1, 99, 1)}x ${n} (struk ${clean(b.id, 20)})`, `https://${host}/gambar/${f}.jpg`).catch(() => false);
      }));
    }
    return res.status(a || c ? 200 : 502).json({ ok: a || c, owner: a, customer: c });
  } catch (e) {
    return res.status(502).json({ ok: false, error: 'Gagal menghubungi layanan WhatsApp' });
  }
};
