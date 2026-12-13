// Isi dari Supabase. Kunci publishable memang publik; JANGAN pakai kunci secret.
const SB_URL='https://vdimfvdbhttbzyficgpd.supabase.co', SB_KEY='sb_publishable_86RCHHQ4htPTBsjwJVJFxw_W6Gw2o7F';
const DB=SB_URL&&window.supabase?supabase.createClient(SB_URL,SB_KEY):null;