import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';

export function createClient() {
  const cookieStore = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value, ...options });
          } catch {
            // يُتجاهل عند الاستدعاء من Server Component بدون إمكانية الكتابة
          }
        },
        remove(name: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value: '', ...options });
          } catch {
            // يُتجاهل عند الاستدعاء من Server Component بدون إمكانية الكتابة
          }
        },
      },
    }
  );
}

// عميل مميّز بصلاحيات كاملة (Service Role) - يُستخدم فقط داخل Route Handlers
// موثوقة على الخادم، ولا يجب أبداً تمريره أو استخدامه في الواجهة.
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
export function createServiceRoleClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}
