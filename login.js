// Akun contoh (MODE DEMO). Untuk produksi, ganti dengan login sungguhan (Supabase Auth).
const USERS={pelanggan:{pw:'pelanggan123',to:'index.html'},admin:{pw:'admin123',to:DB?'staf.html':'admin.html'}};
const go=r=>{AUTH.set(r);location.href=USERS[r].to};
const cur=AUTH.get();if(USERS[cur]&&cur!=='admin'||cur==='admin'&&!DB)go(cur);
document.getElementById('lf').onsubmit=e=>{e.preventDefault();
 const E=e.target.elements,u=E.u.value.trim().toLowerCase(),m=document.getElementById('lm');
 if(USERS[u]&&USERS[u].pw===E.p.value)go(u);
 else m.textContent='Username atau kata sandi salah. Periksa lagi lalu coba masuk.'};
