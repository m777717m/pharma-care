import { NextResponse } from 'next/server';
import { createClient, createServiceRoleClient } from '@/lib/supabase/server';

// يتحقق أن المستخدم الحالي هو Super Admin قبل تنفيذ أي عملية
async function requireSuperAdmin() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase.from('admin_profiles').select('role').eq('id', user.id).single();
  if (profile?.role !== 'super_admin') return null;

  return user;
}

// إنشاء مشرف جديد (حساب Auth + سجل صلاحيات)
export async function POST(request: Request) {
  const caller = await requireSuperAdmin();
  if (!caller) {
    return NextResponse.json({ error: 'غير مصرح لك بهذا الإجراء' }, { status: 403 });
  }

  const { email, password, full_name, role, can_manage_content, can_manage_messages, can_manage_admins } =
    await request.json();

  if (!email || !password || !full_name) {
    return NextResponse.json({ error: 'الحقول المطلوبة ناقصة' }, { status: 400 });
  }

  const admin = createServiceRoleClient();

  const { data: created, error: createError } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });

  if (createError || !created.user) {
    return NextResponse.json({ error: createError?.message ?? 'فشل إنشاء الحساب' }, { status: 500 });
  }

  const { error: profileError } = await admin.from('admin_profiles').insert({
    id: created.user.id,
    full_name,
    role: role === 'super_admin' ? 'super_admin' : 'admin',
    can_manage_content: can_manage_content ?? true,
    can_manage_messages: can_manage_messages ?? true,
    can_manage_admins: can_manage_admins ?? false,
  });

  if (profileError) {
    return NextResponse.json({ error: profileError.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

// تعديل صلاحيات مشرف موجود
export async function PATCH(request: Request) {
  const caller = await requireSuperAdmin();
  if (!caller) {
    return NextResponse.json({ error: 'غير مصرح لك بهذا الإجراء' }, { status: 403 });
  }

  const { id, role, can_manage_content, can_manage_messages, can_manage_admins } = await request.json();
  const admin = createServiceRoleClient();

  const { error } = await admin
    .from('admin_profiles')
    .update({ role, can_manage_content, can_manage_messages, can_manage_admins })
    .eq('id', id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}

// حذف مشرف (يحذف حساب Auth بالكامل)
export async function DELETE(request: Request) {
  const caller = await requireSuperAdmin();
  if (!caller) {
    return NextResponse.json({ error: 'غير مصرح لك بهذا الإجراء' }, { status: 403 });
  }

  const { id } = await request.json();
  if (id === caller.id) {
    return NextResponse.json({ error: 'لا يمكنك حذف حسابك الخاص' }, { status: 400 });
  }

  const admin = createServiceRoleClient();
  const { error } = await admin.auth.admin.deleteUser(id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ success: true });
}
