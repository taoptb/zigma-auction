-- Jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  garage_id           UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  category            job_category NOT NULL,
  title               TEXT NOT NULL,
  description         TEXT,
  vehicle_make        TEXT,
  vehicle_model       TEXT,
  vehicle_year        SMALLINT,
  vehicle_color       TEXT,

  budget_max          NUMERIC(10,2) NOT NULL,
  budget_min          NUMERIC(10,2),

  location            GEOGRAPHY(POINT, 4326) NOT NULL,
  location_name       TEXT NOT NULL,
  province            TEXT NOT NULL,

  preferred_date      DATE,
  preferred_time_start TIME,
  preferred_time_end   TIME,
  bid_deadline        TIMESTAMPTZ NOT NULL,

  status              job_status NOT NULL DEFAULT 'open',
  accepted_bid_id     UUID,

  image_urls          TEXT[] DEFAULT '{}',
  view_count          INT DEFAULT 0,
  bid_count           INT DEFAULT 0,

  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS jobs_garage_id_idx    ON jobs (garage_id);
CREATE INDEX IF NOT EXISTS jobs_status_idx       ON jobs (status);
CREATE INDEX IF NOT EXISTS jobs_category_idx     ON jobs (category);
CREATE INDEX IF NOT EXISTS jobs_location_idx     ON jobs USING GIST (location);
CREATE INDEX IF NOT EXISTS jobs_bid_deadline_idx ON jobs (bid_deadline);
CREATE INDEX IF NOT EXISTS jobs_province_idx     ON jobs (province);
CREATE INDEX IF NOT EXISTS jobs_fts_idx          ON jobs
  USING GIN (to_tsvector('simple', coalesce(title,'') || ' ' || coalesce(description,'')));

DROP TRIGGER IF EXISTS jobs_updated_at ON jobs;
CREATE TRIGGER jobs_updated_at
  BEFORE UPDATE ON jobs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Auto-close jobs past deadline
CREATE OR REPLACE FUNCTION close_expired_jobs()
RETURNS void AS $$
  UPDATE jobs
  SET status = 'bidding_closed'
  WHERE status = 'open' AND bid_deadline < NOW();
$$ LANGUAGE sql;
