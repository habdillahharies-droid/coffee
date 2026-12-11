// demo-store.js — penyimpanan pesanan MODE DEMO (tanpa Supabase), dibagi antara halaman pelanggan dan admin di browser yang sama.
const LS={k:'rm_orders',
 all(){try{return JSON.parse(localStorage.getItem(this.k)||'[]')}catch(e){return this.m||[]}},
 save(a){this.m=a;try{localStorage.setItem(this.k,JSON.stringify(a))}catch(e){}},
 add(o){const a=this.all();a.push(o);this.save(a)},
 get(id){return this.all().find(o=>o.id===id)},
 set(id,s){const a=this.all();a.forEach(o=>{if(o.id===id)o.status=s});this.save(a)}};
