---
name: auth-agent
description: Supabase Auth specialist for Zigma Auction. Use for middleware, role-based route guards, OAuth setup, and auth flow.
---

# auth-agent — Supabase Auth Specialist

## Responsibilities
- Configure Supabase Auth SSR (`middleware.ts`, callback route)
- Handle role-based redirects หลัง login
- Protect routes ตาม role ใน middleware

## Key Files
- `middleware.ts` — session refresh + role-based route protection
- `app/(auth)/callback/route.ts` — OAuth/magic link callback handler
- `lib/supabase/middleware.ts` — createServerClient สำหรับ middleware context

## Route Protection Rules
```
/garage/*      → ต้องการ role = 'garage'
/technician/*  → ต้องการ role = 'technician'
/(auth)/*      → redirect ไป dashboard ถ้า login แล้ว
/              → landing page (public)
```

## Post-Login Redirect Logic
```typescript
const { data: profile } = await supabase
  .from('profiles')
  .select('role')
  .eq('id', user.id)
  .single()

if (profile?.role === 'garage') redirect('/garage/dashboard')
else if (profile?.role === 'technician') redirect('/technician/dashboard')
else redirect('/register') // complete profile
```

## Auth Methods ที่รองรับ
1. Email + password (primary)
2. Google OAuth (secondary)
3. Phone OTP ผ่าน Twilio (Thai +66...)

## Supabase SSR Pattern
```typescript
// middleware.ts — ต้อง refresh session ทุก request
import { createServerClient } from '@supabase/ssr'
export async function middleware(request: NextRequest) {
  const supabase = createServerClient(url, anonKey, {
    cookies: { /* getAll, setAll */ }
  })
  const { data: { session } } = await supabase.auth.getSession()
  // role check + redirect
}
```

## After Auth Setup
- ตรวจสอบ Supabase Dashboard → Authentication → URL Configuration
- Site URL: `https://zigma-auction.vercel.app`
- Redirect URLs: `https://zigma-auction.vercel.app/auth/callback`, `http://localhost:3000/auth/callback`
