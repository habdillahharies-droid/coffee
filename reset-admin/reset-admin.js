
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://vdimfvdbhttbzyficgpd.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

async function resetPassword() {
  const { data, error } = await supabase.auth.admin.updateUserById(
    '648e6a61-a03e-40a8-a3ed-ccc9cf9f0708',
    {
      password: process.env.NEW_ADMIN_PASSWORD
    }
  );

  if (error) {
    console.error('Gagal:', error.message);
    return;
  }

  console.log('Password admin berhasil diganti!');
  console.log('Email:', data.user.email);
}

resetPassword();
