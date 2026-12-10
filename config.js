// Isi dari Supabase > Project Settings > API. Anon key memang publik; JANGAN pakai service_role.
const SB_URL='', SB_KEY='';
const DB=SB_URL&&window.supabase?supabase.createClient(SB_URL,SB_KEY):null;
