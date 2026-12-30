// Vercel Serverless Function: kirim notifikasi WhatsApp otomatis lewat Fonnte.
// Env di Vercel: FONNTE_TOKEN (token device Fonnte), OWNER_WA (nomor penerima pesanan: pemilik/kasir/dapur,
// boleh banyak nomor dipisah koma, mis. 6281234567890,6285234567890)
const MENU = { 'Espresso': 22, 'Cafe Latte': 32, 'Kopi Susu Maroon': 30, 'V60 Mandailing': 35, 'Matcha Latte': 34, 'Teh Tarik': 24, 'Croissant Mentega': 28, 'Nasi Goreng Maroon': 38, 'Kentang Goreng': 25, 'Mie Goreng Maroon': 32, 'Mie Kuah Ayam': 30, 'Spaghetti Bolognese': 40, 'Spaghetti Aglio Olio': 36, 'Fettuccine Carbonara': 42, 'Penne Arrabbiata': 38, 'Paket Ngopi Pagi': 55, 'Paket Kenyang': 56, 'Paket Santai': 54, 'Kentang Keju': 30, 'Kentang Sosis': 33, 'Potato Wedges': 28, 'Es Teh Manis': 8, 'Es Jeruk': 15, 'Lemon Tea': 18, 'Air Mineral': 7, 'Paket Mie Segar': 37, 'Paket Pasta': 53, 'Paket Nyemil': 41, 'Paket Carbonara': 45 };
const harga = (n) => MENU[n.split(' (')[0]] + (/\(Besar/.test(n) ? 6 : 0) + (n.includes('+telur') ? 5 : 0) + (n.includes('+keju') ? 5 : 0);
const PPN = 0.1;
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
  m += toOwner ? '' : `Terima kasih, ${r.n}! ${/menunggu/.test(b.paid) ? 'Pesananmu sudah kami terima, silakan bayar di kasir.' : 'Pembayaranmu sudah kami terima.'}\n`;
  m += `\nNo. struk: ${clean(b.id, 20)}\nPembeli: ${r.n}\nNo. HP: ${r.w}\n${detail(r)}\n\n`;
  m += items.map((i) => `${i.q}x ${i.n} — ${rp(i.q * harga(i.n))}`).join('\n');
  m += `\n\nSubtotal: ${rp(sub)}\nPajak 10%: ${rp(sub * PPN)}\n*Total: ${rp(sub * (1 + PPN))}*\nMetode bayar: ${clean(b.paid, 50)}\nWaktu: ${now}`;
  if (!toOwner) m += '\n\nPesananmu sedang diproses. Selamat menikmati!';
  return m;
}

async function send(token, target, message) {
  const r = await fetch('https://api.fonnte.com/send', {
    method: 'POST',
    headers: { Authorization: token, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ target, message, countryCode: '62' }).toString(),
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
  const owners = [...new Set(String(process.env.OWNER_WA || '').split(/[,;\s]+/).map(phone).filter(Boolean))].slice(0, 10);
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
    return res.status(a || c ? 200 : 502).json({ ok: a || c, owner: a, customer: c });
  } catch (e) {
    return res.status(502).json({ ok: false, error: 'Gagal menghubungi layanan WhatsApp' });
  }
};
