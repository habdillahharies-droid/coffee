// auth.js — sesi login sederhana (MODE DEMO). Akun tetap ada di login.js.
// Catatan: ini hanya pembatas tampilan di browser, bukan keamanan sungguhan.
const AUTH={
 get(){try{return sessionStorage.rm_role||''}catch(e){return window.name.startsWith('rm:')?window.name.slice(3):''}},
 set(r){try{sessionStorage.rm_role=r}catch(e){window.name='rm:'+r}},
 out(){try{sessionStorage.removeItem('rm_role')}catch(e){}window.name='';location.href='login.html'},
 need(r){const g=AUTH.get();if(!g)location.replace('login.html');else if(g!==r)location.replace(g==='admin'?'admin.html':'index.html')}
};
