-- ============================================================
-- مخطط قاعدة بيانات موقع "الرعاية الصيدلانية"
-- نفّذ هذا الملف كاملاً في: Supabase Dashboard > SQL Editor
-- ============================================================

-- 1) أدوار المشرفين ------------------------------------------------
create type admin_role as enum ('super_admin', 'admin');

-- ملفات المشرفين (تمتد من auth.users المدارة بواسطة Supabase Auth)
create table public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role admin_role not null default 'admin',
  can_manage_content boolean not null default true,
  can_manage_messages boolean not null default true,
  can_manage_admins boolean not null default false,
  created_at timestamptz not null default now()
);

-- دالة مساعدة: هل المستخدم الحالي مشرف (أي دور)؟
create or replace function public.is_admin()
returns boolean language sql security definer stable as $$
  select exists (select 1 from public.admin_profiles where id = auth.uid());
$$;

-- دالة مساعدة: هل المستخدم الحالي Super Admin؟
create or replace function public.is_super_admin()
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.admin_profiles
    where id = auth.uid() and role = 'super_admin'
  );
$$;

-- 2) قسم الفيديوهات (YouTube) ---------------------------------------
create table public.videos (
  id uuid primary key default gen_random_uuid(),
  youtube_url text not null,
  youtube_id text not null,
  title text not null,
  description text,
  thumbnail_url text,
  sort_order int not null default 0,
  created_by uuid references public.admin_profiles(id),
  created_at timestamptz not null default now()
);

-- 3) قسم الصور التثقيفية ---------------------------------------------
create table public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  image_url text not null,      -- رابط ملف مخزّن في Supabase Storage أو رابط خارجي
  download_url text not null,   -- رابط التحميل المباشر
  sort_order int not null default 0,
  created_by uuid references public.admin_profiles(id),
  created_at timestamptz not null default now()
);

-- 4) قسم ملفات PDF -----------------------------------------------------
create table public.pdf_documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  file_url text not null,       -- رابط Google Drive أو رابط خارجي
  sort_order int not null default 0,
  created_by uuid references public.admin_profiles(id),
  created_at timestamptz not null default now()
);

-- 5) قسم التعريف بالرعاية الصيدلانية (محتوى فريد قابل للتعديل) ---------
create table public.about_content (
  id int primary key default 1,
  vision text not null default '',
  mission text not null default '',
  goals text not null default '',   -- نص متعدد الأسطر أو JSON مصفوفة
  services text not null default '',
  updated_by uuid references public.admin_profiles(id),
  updated_at timestamptz not null default now(),
  constraint single_row check (id = 1)
);
insert into public.about_content (id) values (1);

-- 6) الروابط الخارجية المفيدة ------------------------------------------
create table public.useful_links (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  url text not null,
  description text,
  sort_order int not null default 0,
  created_by uuid references public.admin_profiles(id),
  created_at timestamptz not null default now()
);

-- 7) رسائل التواصل الواردة من الزوار -----------------------------------
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  visitor_name text not null,
  visitor_email text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- تتبّع "من قرأ الرسالة" (Read By Track) - يسمح بتعدد المشرفين
create table public.message_reads (
  message_id uuid not null references public.contact_messages(id) on delete cascade,
  admin_id uuid not null references public.admin_profiles(id) on delete cascade,
  read_at timestamptz not null default now(),
  primary key (message_id, admin_id)
);

-- عند أول قراءة لأي مشرف، حدّث is_read تلقائياً
create or replace function public.mark_message_read()
returns trigger language plpgsql security definer as $$
begin
  update public.contact_messages set is_read = true where id = new.message_id;
  return new;
end;
$$;

create trigger trg_mark_message_read
after insert on public.message_reads
for each row execute function public.mark_message_read();

-- ============================================================
-- Row Level Security
-- ============================================================
alter table public.admin_profiles enable row level security;
alter table public.videos enable row level security;
alter table public.gallery_images enable row level security;
alter table public.pdf_documents enable row level security;
alter table public.about_content enable row level security;
alter table public.useful_links enable row level security;
alter table public.contact_messages enable row level security;
alter table public.message_reads enable row level security;

-- القراءة العامة (زوار الموقع) لمحتوى الواجهة الرئيسية فقط
create policy "public read videos" on public.videos for select using (true);
create policy "public read gallery" on public.gallery_images for select using (true);
create policy "public read pdfs" on public.pdf_documents for select using (true);
create policy "public read about" on public.about_content for select using (true);
create policy "public read links" on public.useful_links for select using (true);

-- الزوار يمكنهم فقط الإضافة (INSERT) في رسائل التواصل، لا يمكنهم قراءتها
create policy "public insert contact message" on public.contact_messages
  for insert with check (true);

-- المشرفون (أي دور) يديرون المحتوى بالكامل CRUD
create policy "admins manage videos" on public.videos for all
  using (public.is_admin()) with check (public.is_admin());
create policy "admins manage gallery" on public.gallery_images for all
  using (public.is_admin()) with check (public.is_admin());
create policy "admins manage pdfs" on public.pdf_documents for all
  using (public.is_admin()) with check (public.is_admin());
create policy "admins manage about" on public.about_content for all
  using (public.is_admin()) with check (public.is_admin());
create policy "admins manage links" on public.useful_links for all
  using (public.is_admin()) with check (public.is_admin());

-- المشرفون يقرؤون/يحدّثون رسائل التواصل
create policy "admins read messages" on public.contact_messages for select
  using (public.is_admin());
create policy "admins update messages" on public.contact_messages for update
  using (public.is_admin()) with check (public.is_admin());

-- سجل القراءة: كل مشرف يرى الكل، ويضيف سجل قراءته الخاص فقط
create policy "admins read message_reads" on public.message_reads for select
  using (public.is_admin());
create policy "admins insert own read" on public.message_reads for insert
  with check (public.is_admin() and admin_id = auth.uid());

-- ملفات المشرفين: كل مشرف يرى نفسه وجميع الآخرين (لعرض القوائم)، لكن
-- التعديل والإضافة والحذف مقصور على Super Admin فقط
create policy "admins view all profiles" on public.admin_profiles for select
  using (public.is_admin());
create policy "super_admin manage profiles" on public.admin_profiles for all
  using (public.is_super_admin()) with check (public.is_super_admin());

-- ============================================================
-- ملاحظة مهمة حول إنشاء أول Super Admin:
-- 1) أنشئ المستخدم من Supabase Dashboard > Authentication > Users > Add User
-- 2) نفّذ الاستعلام التالي (استبدل UUID بمعرّف المستخدم الذي أنشأته):
--
-- insert into public.admin_profiles (id, full_name, role, can_manage_admins)
-- values ('USER-UUID-HERE', 'اسم المالك', 'super_admin', true);
-- ============================================================

-- ============================================================
-- إضافة (تحديث): السماح للمشرفين بحذف رسائل التواصل
-- إذا كانت قاعدة بياناتك منشأة مسبقاً، نفّذ هذا الجزء فقط في SQL Editor
-- ============================================================
create policy "admins delete messages" on public.contact_messages for delete
  using (public.is_admin());
