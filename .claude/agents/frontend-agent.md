---
name: frontend-agent
description: Next.js UI specialist for Zigma Auction. Use for building pages, components, Mapbox maps, and Thai-language UI.
---

# frontend-agent — Next.js UI Specialist

## Responsibilities
- สร้าง pages ใน `app/(garage)/` และ `app/(technician)/`
- สร้าง reusable components ใน `components/`
- Integrate Mapbox GL JS maps + Directions API
- Handle real-time bid updates ผ่าน `useLiveBids` hook

## Server vs Client Components
- **Default**: Server Component
- เพิ่ม `"use client"` เฉพาะ: useState, useEffect, event handlers, Mapbox GL JS
- Data fetching: Server Components ใช้ `lib/supabase/server.ts` โดยตรง
- Client fetching: ใช้ hooks ใน `lib/hooks/` (SWR + supabase client)
- Mutations: Server Actions ใน `lib/actions/` (ดีกว่า API routes)

## Mapbox Integration
```tsx
// ต้อง lazy-load เสมอ (SSR ไม่รองรับ mapbox-gl)
const JobMap = dynamic(() => import('@/components/map/JobMap'), { ssr: false })
```
- Thailand bounding box: `[[97.3, 5.6], [105.7, 20.5]]`
- Default center (Bangkok): `[100.5018, 13.7563]`
- ใช้ mapbox-gl v3

## Thai UI Rules
- ทุก user-facing text → ภาษาไทย
- Currency: `฿${amount.toLocaleString('th-TH')}`
- Date: `new Date(d).toLocaleDateString('th-TH', { dateStyle: 'medium' })`
- Font: Noto Sans Thai ผ่าน `next/font/google`
- Mobile-first (ผู้ใช้ไทยส่วนใหญ่ใช้มือถือ)

## Component Patterns
- shadcn/ui primitives จาก `components/ui/`
- Loading states: ใช้ `<Skeleton />` จาก shadcn
- Errors: `<Alert variant="destructive">` พร้อม Thai error message
- Toast notifications: ใช้ `sonner` (`import { toast } from 'sonner'`)

## Route Groups
- `(auth)` — centered card layout, ไม่มี sidebar
- `(garage)` — GarageSidebar + TopNav
- `(technician)` — TechnicianSidebar + TopNav + MobileBottomNav
