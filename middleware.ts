import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();

  // If the user is trying to access the admin page
  if (req.nextUrl.pathname.startsWith('/admin')) {
    
    // We need to create a Supabase client that can read cookies
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name) { return req.cookies.get(name)?.value; },
          set(name, value, options) { res.cookies.set({ name, value, ...options }); },
          remove(name, options) { res.cookies.set({ name, value: '', ...options }); },
        },
      }
    );

    // Check if there is a valid session
    const { data: { session } } = await supabase.auth.getSession();

    // If no session exists, redirect to the login page
    if (!session) {
      // If they are just visiting /admin, they need to log in.
      // We'll redirect them to /admin (which shows the login form) but you can also make a dedicated /login page.
      const url = req.nextUrl.clone();
      url.pathname = '/login';
      return NextResponse.redirect(url);
    }
  }

  return res;
}

export const config = {
  matcher: ['/admin/:path*'],
};