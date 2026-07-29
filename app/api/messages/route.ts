import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// حذف رسالة — متاح للمشرفين الذين يملكون صلاحية إدارة الرسائل
export async function DELETE(request: Request) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'يلزم تسجيل الدخول' }, { status: 401 });
  }

  const { data: profile } = await supabase
    .from('admin_profiles')
    .select('can_manage_messages, role')
    .eq('id', user.id)
    .single();

  const allowed = profile && (profile.role === 'super_admin' || profile.can_manage_messages);
  if (!allowed) {
    return NextResponse.json({ error: 'لا تملك صلاحية حذف الرسائل' }, { status: 403 });
  }

  const { id } = await request.json();
  if (!id) return NextResponse.json({ error: 'معرّف الرسالة مفقود' }, { status: 400 });

  const { error } = await supabase.from('contact_messages').delete().eq('id', id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ success: true });
}
