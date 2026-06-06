-- Enum types
DO $$ BEGIN
  CREATE TYPE user_role AS ENUM ('garage', 'technician');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE job_status AS ENUM (
    'draft',
    'open',
    'bidding_closed',
    'accepted',
    'in_progress',
    'completed',
    'cancelled',
    'disputed'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE bid_status AS ENUM (
    'pending',
    'accepted',
    'rejected',
    'withdrawn',
    'expired'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE job_category AS ENUM (
    'auto_glass_install',
    'auto_glass_repair',
    'car_window_film',
    'building_film',
    'wrap_ppf'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE notification_type AS ENUM (
    'new_bid',
    'bid_accepted',
    'bid_rejected',
    'job_assigned',
    'job_completed',
    'job_cancelled',
    'bid_outbid'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
