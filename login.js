// Login khusus admin (MODE DEMO). Untuk produksi, ganti dengan login sungguhan (Supabase Auth).
const ADMIN={u:'admin',pw:'admin123'},to=DB?'staf.html':'admin.html';
if(AUTH.get()==='admin'&&!DB)location.replace(to);
document.getElementById('lf').onsubmit=e=>{e.preventDefault();
 const E=e.target.elements,m=document.getElementById('lm');
 if(E.u.value.trim().toLowerCase()===ADMIN.u&&E.p.value===ADMIN.pw){AUTH.set('admin');location.href=to}
 else m.textContent='Username atau kata sandi salah. Periksa lagi lalu coba masuk.'};
