# موقع الرعاية الصيدلانية

مبني بـ Next.js 14 (App Router) + Tailwind CSS + Supabase، جاهز للرفع على Netlify.

## 1) إعداد Supabase

1. أنشئ مشروعاً جديداً على [supabase.com](https://supabase.com).
2. من **SQL Editor**، نفّذ محتوى الملف `supabase/schema.sql` كاملاً. هذا ينشئ كل الجداول، الأدوار، وسياسات RLS.
3. من **Authentication > Providers**، تأكد أن "Email" مفعّل (مع أو بدون تأكيد بريد، حسب رغبتك).
4. أنشئ أول Super Admin:
   - من **Authentication > Users > Add User**، أنشئ مستخدماً ببريد وكلمة مرور.
   - انسخ الـ `UUID` الخاص به.
   - في SQL Editor نفّذ:
     ```sql
     insert into public.admin_profiles (id, full_name, role, can_manage_admins)
     values ('UUID-الذي-نسخته', 'اسمك', 'super_admin', true);
     ```
5. (اختياري) أنشئ Storage bucket باسم `public-media` إن رغبت برفع الصور مباشرة بدل استخدام روابط خارجية.

## 2) متغيرات البيئة

انسخ `.env.example` إلى `.env.local` واملأ القيم من **Project Settings > API** في Supabase:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

⚠️ `SUPABASE_SERVICE_ROLE_KEY` سرّي جداً؛ يُستخدم فقط داخل مسارات API على الخادم (لإنشاء/حذف حسابات المشرفين)، ولا يجب أبداً وضعه كمتغير `NEXT_PUBLIC_`.

## 3) التشغيل محلياً

```bash
npm install
npm run dev
```

الموقع على `http://localhost:3000`، ولوحة التحكم على `http://localhost:3000/admin/login`.

## 4) الرفع على Netlify

1. ادفع المشروع إلى مستودع GitHub.
2. من Netlify: **Add new site > Import an existing project**، واختر المستودع.
3. Netlify سيكتشف `netlify.toml` تلقائياً (يستخدم `@netlify/plugin-nextjs`).
4. أضف متغيرات البيئة الثلاثة نفسها من **Site settings > Environment variables**.
5. Deploy. بعد النشر، أضف نطاق الموقع (Netlify URL) إلى **Authentication > URL Configuration** في Supabase (Site URL + Redirect URLs) لضمان عمل تسجيل الدخول بشكل صحيح.

## هيكل الصلاحيات

- **Super Admin**: يدير كل شيء، بما في ذلك إضافة/حذف/تعديل صلاحيات المشرفين الآخرين (صفحة `/admin/admins`).
- **Admin**: يدير المحتوى (فيديوهات، صور، PDF، روابط، التعريف بالقسم) والرسائل الواردة، حسب الصلاحيات الممنوحة له.

## قسم الرسائل (Read By Track)

عند فتح أي مشرف لرسالة زائر، يُسجَّل اسمه وتاريخ الفتح في جدول `message_reads`، ويظهر ذلك لجميع المشرفين الآخرين أسفل الرسالة، وتتحول حالتها تلقائياً إلى "مقروءة".

## ملاحظات

- قسم "الفيديو" يستخرج معرّف يوتيوب تلقائياً من الرابط ويجلب الصورة المصغرة من `i.ytimg.com` دون الحاجة لمفتاح YouTube API.
- روابط الصور وملفات PDF يمكن أن تكون روابط خارجية (Google Drive، الخ) أو روابط ملفات مرفوعة على Supabase Storage.
- التصميم بالكامل RTL بخط Tajawal العربي، بألوان خضراء/زرقاء هادئة تناسب القطاع الصحي.
