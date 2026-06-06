-- Shared updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- profiles: extends auth.users (one-to-one)
CREATE TABLE IF NOT EXISTS profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role        user_role NOT NULL,
  full_name   TEXT NOT NULL,
  phone       TEXT,
  avatar_url  TEXT,
  line_id     TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS profiles_updated_at ON profiles;
CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- garage_profiles: garage-specific info
CREATE TABLE IF NOT EXISTS garage_profiles (
  id              UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  business_name   TEXT NOT NULL,
  tax_id          TEXT,
  address_text    TEXT,
  province        TEXT NOT NULL,
  district        TEXT,
  subdistrict     TEXT,
  location        GEOGRAPHY(POINT, 4326) NOT NULL,
  location_name   TEXT,
  is_verified     BOOLEAN DEFAULT FALSE,
  rating_avg      NUMERIC(3,2) DEFAULT 0,
  rating_count    INT DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS garage_profiles_location_idx
  ON garage_profiles USING GIST (location);

-- technician_profiles: technician-specific info
CREATE TABLE IF NOT EXISTS technician_profiles (
  id                  UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  bio                 TEXT,
  years_experience    SMALLINT DEFAULT 0,
  province            TEXT NOT NULL,
  location            GEOGRAPHY(POINT, 4326),
  location_updated_at TIMESTAMPTZ,
  service_radius_km   NUMERIC(5,1) DEFAULT 30,
  categories          job_category[] NOT NULL DEFAULT '{}',
  id_card_verified    BOOLEAN DEFAULT FALSE,
  is_available        BOOLEAN DEFAULT TRUE,
  rating_avg          NUMERIC(3,2) DEFAULT 0,
  rating_count        INT DEFAULT 0,
  total_jobs_won      INT DEFAULT 0,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS technician_profiles_location_idx
  ON technician_profiles USING GIST (location);
