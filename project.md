# Zigma Auction — Project Documentation

## ภาพรวม (Overview)
Reverse-auction marketplace ช่างยานยนต์ไทย อู่โพสต์งาน ช่าง freelance แข่ง bid ราคา ใครต่ำสุด + อยู่ใกล้ = ได้งาน

## Architecture

### User Roles
| Role | Thai | สิทธิ์ |
|------|------|--------|
| `garage` | อู่/ร้าน | โพสต์งาน, ดู bids, accept bid, confirm งานเสร็จ |
| `technician` | ช่าง | ดูงานใกล้เคียง, bid งาน, ไปทำงาน, รับเงิน |

### Job Categories
| Category | ชื่อภาษาไทย | Icon |
|----------|------------|------|
| `auto_glass_install` | ติดตั้งกระจกรถยนต์ | car-front |
| `auto_glass_repair` | ซ่อมกระจกรถยนต์ | wrench |
| `car_window_film` | ฟิล์มกระจกรถยนต์ | layers |
| `building_film` | ฟิล์มอาคาร | building-2 |
| `wrap_ppf` | ฟิล์มกันรอย / Wrap PPF | shield-check |

### Job Status Machine
```
draft ──► open ──► bidding_closed ──► accepted ──► in_progress ──► completed
                                          │
                                          └──► cancelled / disputed
```

### Bid Flow
```
Garage: POST job (budget_max, location, bid_deadline)
         ↓
Tech:   Browse nearby jobs (PostGIS DWithin radius)
         ↓
Tech:   Place bid (amount ≤ budget_max, GPS verified server-side)
         ↓
Garage: See live bids sorted lowest → highest (Supabase Realtime)
         ↓
Garage: Accept lowest bid
         ↓
Tech:   Receive notification "ได้รับงาน" + navigation link
         ↓
Both:   Confirm completion
```

## Database Schema (ERD)

```
auth.users
    │ (1:1)
    ▼
profiles (id, role, full_name, phone, avatar_url, line_id)
    │
    ├── (1:1) garage_profiles (business_name, location, province, is_verified)
    │              │
    │              └── jobs (category, budget_max, location, bid_deadline, status)
    │                         │
    │                         └── bids (amount, bid_location, distance_km, status)
    │
    └── (1:1) technician_profiles (categories[], service_radius_km, location)
                        │
                        └── bids (amount, bid_location, distance_km, status)

notifications (user_id, type, title, body, data JSONB, is_read)
job_category_meta (id, name_th, name_en, icon_name)
```

## Key Tables

### `jobs`
- `location GEOGRAPHY(POINT, 4326)` — PostGIS indexed
- `budget_max NUMERIC(10,2)` — เพดานราคา THB
- `bid_deadline TIMESTAMPTZ` — วันปิดรับ bid
- `status job_status` — state machine
- `bid_count INT` — auto-incremented by trigger
- Full-text search index บน title + description

### `bids`
- `UNIQUE(job_id, technician_id)` — ช่างละ 1 bid ต่องาน
- `amount` enforced ≤ `jobs.budget_max` by DB trigger
- `bid_location GEOGRAPHY(POINT, 4326)` — snapshot ณ เวลา bid
- `distance_km` — computed at insert

### `technician_profiles`
- `location GEOGRAPHY(POINT, 4326)` — อัพเดทจาก GPS ทุกครั้ง browse jobs
- `service_radius_km NUMERIC(5,1)` — รัศมีที่ยินดีไป (default 30 km)
- `categories job_category[]` — ทักษะของช่าง

## API Structure

### Public Endpoints
- `GET /` — Landing page

### Garage Endpoints (role: garage)
- `POST /api/jobs` — สร้างงานใหม่
- `GET /api/jobs?garage_id=` — งานของตัวเอง
- `GET /api/jobs/[jobId]/bids` — รายการ bids ของงาน
- `POST /api/bids/[bidId]/accept` — accept bid
- `POST /api/bids/[bidId]/complete` — confirm งานเสร็จ

### Technician Endpoints (role: technician)
- `GET /api/jobs/nearby?lat=&lng=&radius=` — งานใกล้เคียง (PostGIS)
- `POST /api/jobs/[jobId]/bids` — place bid
- `PATCH /api/profile/location` — อัพเดท GPS location

### Cron
- `GET /api/cron/close-expired-jobs` — Vercel cron ทุก 5 นาที

## Real-time Architecture
```
Supabase Realtime (WebSocket)
├── channel: job-bids:{jobId}     → garage ดู live bids
├── channel: notifications:{uid}  → แจ้งเตือน
└── channel: job-status:{jobId}   → status updates
```

## Tech Decisions

| Decision | เหตุผล |
|----------|--------|
| Mapbox ไม่ใช่ Google Maps | PostGIS integration ดีกว่า, Free tier 50k loads, Thailand vector tiles |
| `GEOGRAPHY` ไม่ใช่ `GEOMETRY` | คำนวณ distance บน sphere (accurate สำหรับ long 100°E) |
| Vercel region `sin1` (Singapore) | ใกล้ไทยที่สุด ~30ms vs ~200ms US-East |
| Server Actions สำหรับ mutations | CSRF protection built-in, colocate validation+DB |
| Supabase Realtime สำหรับ bids | <2s latency, ไม่ต้อง polling 30 req/min |

## File Structure
```
zigma-auction/
├── .claude/agents/          — db, frontend, api, auth agent skills
├── CLAUDE.md                — project context สำหรับ Claude
├── project.md               — สถาปัตยกรรม (ไฟล์นี้)
├── task.md                  — task tracking
├── supabase/migrations/     — 9 migration files
├── app/
│   ├── (auth)/              — login, register
│   ├── (garage)/            — dashboard, post job, view bids
│   ├── (technician)/        — browse map, bid, navigate
│   └── api/                 — Route Handlers
├── components/
│   ├── ui/                  — shadcn primitives
│   ├── layout/              — sidebars, nav
│   ├── jobs/                — job cards, forms
│   ├── bids/                — bid list (live), bid form
│   ├── map/                 — Mapbox components
│   └── providers/           — Supabase, Realtime contexts
├── lib/
│   ├── supabase/            — client, server, middleware, admin
│   ├── hooks/               — useNearbyJobs, useLiveBids, useGeolocation
│   ├── actions/             — Server Actions
│   └── validations/         — Zod schemas
└── types/                   — domain.ts, database.ts (generated)
```
