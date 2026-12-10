create table menu(id serial primary key, nama text unique not null, deskripsi text default '', harga int not null check(harga>0), kategori text default 'Kopi', aktif boolean default true);
create table profil(id uuid primary key references auth.users on delete cascade, nama text, peran text not null check(peran in('kasir','admin')), aktif boolean default true);
create table pesanan(id uuid primary key default gen_random_uuid(), no bigserial, dibuat timestamptz default now(), nama text, hp text, reservasi jsonb, items jsonb, total int, metode text,
 bayar text default 'belum', status text default 'baru', kasir uuid, selesai_at timestamptz);
create function peran() returns text language sql security definer set search_path=public stable as $$select peran from profil where id=auth.uid() and aktif$$;
alter table menu enable row level security; alter table profil enable row level security; alter table pesanan enable row level security;
create policy m1 on menu for select using(aktif or peran() is not null);
create policy m2 on menu for all using(peran()='admin') with check(peran()='admin');
create policy p1 on profil for select using(id=auth.uid() or peran()='admin');
create policy p2 on profil for update using(peran()='admin' and id<>auth.uid());
create policy o1 on pesanan for select using(peran() is not null);

create function buat_pesanan(p jsonb) returns uuid language plpgsql security definer set search_path=public as $$
declare i jsonb; m menu; q int; s int:=0; l jsonb:='[]'; v uuid; h text:=regexp_replace(coalesce(p->'res'->>'w',''),'\D','','g');
begin
 if length(h)<9 or coalesce(trim(p->'res'->>'n'),'')='' then raise 'Nama atau nomor HP tidak valid'; end if;
 if (select count(*) from pesanan where hp=h and dibuat>now()-interval '10 minutes')>=5 then raise 'Terlalu banyak pesanan, coba lagi nanti'; end if;
 if jsonb_array_length(p->'items') not between 1 and 30 then raise 'Pesanan tidak valid'; end if;
 for i in select * from jsonb_array_elements(p->'items') loop
  select * into m from menu where nama=i->>'n' and aktif; q:=(i->>'q')::int;
  if m.id is null or q is null or q not between 1 and 99 then raise 'Menu tidak tersedia'; end if;
  s:=s+m.harga*q; l:=l||jsonb_build_object('n',m.nama,'q',q,'p',m.harga);
 end loop;
 insert into pesanan(nama,hp,reservasi,items,total,metode) values(left(p->'res'->>'n',40),h,p->'res',l,round(s*1100),left(p->>'metode',30)) returning id into v;
 return v;
end$$;
create function cek_pesanan(p_id uuid) returns json language sql security definer set search_path=public as $$select json_build_object('status',status,'bayar',bayar) from pesanan where id=p_id$$;
create function aksi(p_id uuid,a text) returns void language plpgsql security definer set search_path=public as $$
begin
 if peran() is null then raise 'Tidak berwenang'; end if;
 if a='lunas' then update pesanan set bayar='lunas',kasir=auth.uid() where id=p_id and status<>'batal';
 elsif a='disiapkan' then update pesanan set status=a where id=p_id and status='baru';
 elsif a='siap' then update pesanan set status=a where id=p_id and status='disiapkan';
 elsif a='selesai' then update pesanan set status=a,selesai_at=now(),kasir=auth.uid() where id=p_id and status='siap' and bayar='lunas';
 elsif a='batal' then update pesanan set status=a where id=p_id and status<>'selesai' and bayar='belum';
 end if;
 if not found then raise 'Aksi tidak bisa dilakukan (cek status/pembayaran)'; end if;
end$$;
alter publication supabase_realtime add table pesanan;
insert into menu(nama,deskripsi,harga,kategori) values
('Espresso','Double shot, krema tebal',22,'Kopi'),('Cafe Latte','Espresso dan susu steam lembut',32,'Kopi'),('Kopi Susu Maroon','Gula aren, susu segar, es',30,'Kopi'),('V60 Mandailing','Seduh manual, cokelat gelap',35,'Kopi'),
('Matcha Latte','Matcha pekat dengan susu dingin',34,'Non-kopi'),('Teh Tarik','Teh pekat, susu, busa tebal',24,'Non-kopi'),('Croissant Mentega','Dipanggang setiap pagi',28,'Makanan'),('Nasi Goreng Maroon','Telur mata sapi, acar segar',38,'Makanan'),('Kentang Goreng','Bumbu paprika, saus tomat',25,'Makanan');
-- Akun: buat user di Authentication > Users, lalu:
-- insert into profil(id,nama,peran) select id,'Admin','admin' from auth.users where email='EMAIL_ADMIN';
