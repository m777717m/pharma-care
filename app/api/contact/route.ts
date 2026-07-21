import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  const body = await request.json();
  const { visitor_name, visitor_email, message } = body;

  if (!visitor_name || !visitor_email || !message) {
    return NextResponse.json({ error: 'الحقول المطلوبة ناقصة' }, { status: 400 });
  }

  const supabase = createClient();
  const { error } = await supabase.from('contact_messages').insert({
    visitor_name,
    visitor_email,
    message,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
