# Task Tracker — Zigma Auction

## Phase 1 — Foundation
- [x] Create Next.js project (zigma-auction)
- [x] Install dependencies: supabase, mapbox-gl, zod, swr, shadcn/ui, lucide-react
- [x] Create CLAUDE.md + .claude/agents/ (db, frontend, api, auth)
- [x] Create project.md + task.md
- [ ] Create .env.example, .gitignore (update), vercel.json, next.config.ts
- [ ] Create supabase/migrations/ — 9 files
- [ ] Create lib/supabase/ (client.ts, server.ts, middleware.ts, admin.ts)
- [ ] Create middleware.ts (auth session + role guards)
- [ ] Create types/domain.ts
- [ ] Apply migrations via Supabase MCP
- [ ] Generate types/database.ts from Supabase

## Phase 2 — Auth Flow
- [ ] app/(auth)/layout.tsx — centered card layout
- [ ] app/(auth)/login/page.tsx + components/auth/LoginForm.tsx
- [ ] app/(auth)/register/page.tsx — role selection
- [ ] app/(auth)/register/garage/page.tsx + RegisterGarageForm.tsx
- [ ] app/(auth)/register/technician/page.tsx + RegisterTechnicianForm.tsx
- [ ] app/api/auth/callback/route.ts
- [ ] Test full auth flow (email + Google OAuth)

## Phase 3 — Garage Core
- [ ] app/(garage)/layout.tsx + GarageSidebar.tsx
- [ ] app/(garage)/dashboard/page.tsx
- [ ] app/(garage)/jobs/page.tsx — รายการงาน
- [ ] app/(garage)/jobs/new/page.tsx + PostJobForm.tsx (multi-step)
  - Step 1: Category + vehicle info
  - Step 2: Budget + deadline
  - Step 3: Location (LocationPicker map)
  - Step 4: Preview + submit
- [ ] app/(garage)/jobs/[jobId]/page.tsx — job detail + live bid list
- [ ] components/bids/BidList.tsx (Realtime)
- [ ] components/bids/AcceptBidButton.tsx
- [ ] lib/actions/job.actions.ts (createJob, updateJob)
- [ ] lib/actions/bid.actions.ts (acceptBid, confirmComplete)

## Phase 4 — Technician Core
- [ ] app/(technician)/layout.tsx + TechnicianSidebar.tsx + MobileBottomNav.tsx
- [ ] app/(technician)/dashboard/page.tsx
- [ ] lib/hooks/useGeolocation.ts
- [ ] app/api/profile/location/route.ts — อัพเดท GPS
- [ ] app/api/jobs/nearby/route.ts — PostGIS DWithin query
- [ ] app/(technician)/jobs/page.tsx — split view: map + list
- [ ] components/map/JobMap.tsx — Mapbox pins (lazy-loaded)
- [ ] components/map/RadiusSelector.tsx — slider ปรับ radius
- [ ] app/(technician)/jobs/[jobId]/page.tsx
- [ ] components/bids/PlaceBidForm.tsx
- [ ] app/api/jobs/[jobId]/bids/route.ts — POST with proximity verify
- [ ] app/(technician)/jobs/[jobId]/navigate/page.tsx — Mapbox Directions

## Phase 5 — Realtime + Notifications
- [ ] lib/hooks/useLiveBids.ts — Supabase channel subscription
- [ ] lib/hooks/useNotifications.ts
- [ ] components/layout/NotificationBell.tsx — live badge
- [ ] components/notifications/NotificationList.tsx
- [ ] app/api/cron/close-expired-jobs/route.ts
- [ ] providers/RealtimeProvider.tsx

## Phase 6 — Deploy
- [ ] git init + GitHub private repo + push
- [ ] Vercel: connect GitHub → add env vars → first deploy
- [ ] Supabase: Auth URL config (site URL + redirect URLs)
- [ ] Smoke test: post job → bid → accept → complete flow
- [ ] Test proximity gate (reject bid from outside radius)

## Bugs / Notes
<!-- Track issues here during development -->
