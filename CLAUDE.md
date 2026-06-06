# Zigma Auction — ระบบ Bidding งานช่างอัตโนมัติ

## ภาพรวมโปรเจ็ค
Reverse-auction marketplace สำหรับตลาดช่างยานยนต์ไทย
- **อู่ (Garage)**: post งานพร้อมราคาสูงสุด (budget_max)
- **ช่าง (Technician)**: bid ราคา — ต่ำสุด + อยู่ใกล้งาน = ได้งาน
- ประเภทงาน: ติดตั้งกระจกรถ, ซ่อมกระจก, ฟิล์มรถ, ฟิล์มอาคาร, Wrap/PPF

## Tech Stack
- **Framework**: Next.js 14 App Router + TypeScript strict
- **Database**: Supabase (PostgreSQL + PostGIS + Auth + Realtime + Storage)
- **Styling**: Tailwind CSS + shadcn/ui
- **Maps**: Mapbox GL JS (lazy-loaded, ssr:false)
- **Validation**: Zod + react-hook-form
- **Deployment**: Vercel (region: sin1 — Singapore)

## Commands
```bash
npm run dev          # dev server port 3000
npm run build        # production build
npm run type-check   # tsc --noEmit
npm run lint         # eslint
```

## Business Rules (สำคัญมาก)
1. ช่างต้องอยู่ใน `service_radius_km` ของงาน ถึง bid ได้
2. `bid.amount` ต้อง ≤ `job.budget_max` (enforced by DB trigger)
3. ช่าง 1 คนต่อ 1 งาน = bid ได้แค่ครั้งเดียว (UNIQUE constraint)
4. Job status flow: `draft → open → bidding_closed → accepted → in_progress → completed`
5. Proximity verify ทั้งใน DB query AND API route (ไม่ trust client-only)

## File Conventions
- Server Components by default — `"use client"` เฉพาะ useState/useEffect/event/Mapbox
- Server Actions ใน `lib/actions/` (preferred over API routes สำหรับ mutations)
- API Routes ใน `app/api/` (สำหรับ external access, cron, webhooks)
- Zod schemas ใน `lib/validations/`
- ใช้ `lib/supabase/server.ts` ใน Server Components
- ใช้ `lib/supabase/client.ts` ใน Client Components
- ใช้ `lib/supabase/admin.ts` เฉพาะ API routes ที่ต้องการ service role

## Thai UI Rules
- Text ทุกอย่างที่ user เห็น → ภาษาไทย
- Variable names, code comments → ภาษาอังกฤษ
- Currency: `฿${amount.toLocaleString('th-TH')}`
- Font: Noto Sans Thai (next/font/google)
- Timezone: Asia/Bangkok (UTC+7)

## Environment Variables
ดู `.env.example` — ห้าม commit `.env.local`

## Database
- ทุกตารางเปิด RLS
- Geography columns ใช้ `GEOGRAPHY(POINT, 4326)` (ไม่ใช่ GEOMETRY)
- Distance query: `ST_DWithin(::geography, ::geography, meters)` — หน่วย meters

## Agents
- `@db-agent` — migrations, PostGIS queries, RLS policies
- `@frontend-agent` — Next.js components, Mapbox, Thai UI
- `@api-agent` — Route Handlers, Server Actions, Zod validation
- `@auth-agent` — Supabase Auth, middleware, role guards
