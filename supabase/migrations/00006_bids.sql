-- Bids table
CREATE TABLE IF NOT EXISTS bids (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_id          UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  technician_id   UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,

  amount          NUMERIC(10,2) NOT NULL,
  message         TEXT,
  estimated_hours NUMERIC(4,1),
  can_start_date  DATE,

  bid_location    GEOGRAPHY(POINT, 4326) NOT NULL,
  distance_km     NUMERIC(6,2),

  status          bid_status NOT NULL DEFAULT 'pending',

  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT unique_technician_job_bid UNIQUE (job_id, technician_id)
);

CREATE INDEX IF NOT EXISTS bids_job_id_idx        ON bids (job_id);
CREATE INDEX IF NOT EXISTS bids_technician_id_idx ON bids (technician_id);
CREATE INDEX IF NOT EXISTS bids_amount_idx        ON bids (job_id, amount ASC);
CREATE INDEX IF NOT EXISTS bids_status_idx        ON bids (status);

-- Add FK back to jobs for accepted_bid_id
ALTER TABLE jobs
  DROP CONSTRAINT IF EXISTS jobs_accepted_bid_fk;
ALTER TABLE jobs
  ADD CONSTRAINT jobs_accepted_bid_fk
  FOREIGN KEY (accepted_bid_id) REFERENCES bids(id) DEFERRABLE INITIALLY DEFERRED;

DROP TRIGGER IF EXISTS bids_updated_at ON bids;
CREATE TRIGGER bids_updated_at
  BEFORE UPDATE ON bids
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Auto-increment bid_count on jobs
CREATE OR REPLACE FUNCTION increment_job_bid_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE jobs SET bid_count = bid_count + 1 WHERE id = NEW.job_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS bids_increment_count ON bids;
CREATE TRIGGER bids_increment_count
  AFTER INSERT ON bids
  FOR EACH ROW EXECUTE FUNCTION increment_job_bid_count();

-- Enforce: bid amount <= job budget_max AND job must be open
CREATE OR REPLACE FUNCTION validate_bid_amount()
RETURNS TRIGGER AS $$
DECLARE
  job_max       NUMERIC;
  job_status_val job_status;
BEGIN
  SELECT budget_max, status INTO job_max, job_status_val
  FROM jobs WHERE id = NEW.job_id;

  IF job_status_val != 'open' THEN
    RAISE EXCEPTION 'งานนี้ไม่เปิดรับ bid แล้ว';
  END IF;

  IF NEW.amount > job_max THEN
    RAISE EXCEPTION 'ราคา bid % เกินงบสูงสุด %', NEW.amount, job_max;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS bids_validate_amount ON bids;
CREATE TRIGGER bids_validate_amount
  BEFORE INSERT OR UPDATE ON bids
  FOR EACH ROW EXECUTE FUNCTION validate_bid_amount();
