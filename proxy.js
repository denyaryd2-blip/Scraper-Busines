import { NextResponse } from 'next/server';
import { validToken } from './lib/session';
export function proxy(req) {
  const p = req.nextUrl.pathname;
  if (p === '/login' || p === '/api/auth' || validToken(req.cookies.get('session')?.value)) return NextResponse.next();
  return p.startsWith('/api/') ? Response.json({ error: 'غير مصرح' }, { status: 401 }) : NextResponse.redirect(new URL('/login', req.url));
}
export const config = { matcher: ['/((?!_next|favicon.ico).*)'] };
