-- Enable RLS on all tables
ALTER TABLE profiles             ENABLE ROW LEVEL SECURITY;
ALTER TABLE garage_profiles      ENABLE ROW LEVEL SECURITY;
ALTER TABLE technician_profiles  ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE bids                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications        ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_category_meta    ENABLE ROW LEVEL SECURITY;

-- Helper: get current user role
CREATE OR REPLACE FUNCTION current_user_role()
RETURNS user_role AS $$
  SELECT role FROM profiles WHERE id = auth.uid();
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- job_category_meta: public read
DROP POLICY IF EXISTS "category_meta_public_read" ON job_category_meta;
CREATE POLICY "category_meta_public_read"
  ON job_category_meta FOR SELECT USING (true);

-- profiles: anyone can read; only own user can insert/update
DROP POLICY IF EXISTS "profiles_select_all"  ON profiles;
DROP POLICY IF EXISTS "profiles_insert_own"  ON profiles;
DROP POLICY IF EXISTS "profiles_update_own"  ON profiles;
CREATE POLICY "profiles_select_all"  ON profiles FOR SELECT USING (true);
CREATE POLICY "profiles_insert_own"  ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own"  ON profiles FOR UPDATE USING (auth.uid() = id);

-- garage_profiles
DROP POLICY IF EXISTS "garage_profiles_select_all" ON garage_profiles;
DROP POLICY IF EXISTS "garage_profiles_insert_own" ON garage_profiles;
DROP POLICY IF EXISTS "garage_profiles_update_own" ON garage_profiles;
CREATE POLICY "garage_profiles_select_all" ON garage_profiles FOR SELECT USING (true);
CREATE POLICY "garage_profiles_insert_own" ON garage_profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "garage_profiles_update_own" ON garage_profiles FOR UPDATE USING (auth.uid() = id);

-- technician_profiles
DROP POLICY IF EXISTS "tech_profiles_select_all" ON technician_profiles;
DROP POLICY IF EXISTS "tech_profiles_insert_own" ON technician_profiles;
DROP POLICY IF EXISTS "tech_profiles_update_own" ON technician_profiles;
CREATE POLICY "tech_profiles_select_all" ON technician_profiles FOR SELECT USING (true);
CREATE POLICY "tech_profiles_insert_own" ON technician_profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "tech_profiles_update_own" ON technician_profiles FOR UPDATE USING (auth.uid() = id);

-- jobs: open jobs readable by all; garages can CRUD own jobs
DROP POLICY IF EXISTS "jobs_select_open"    ON jobs;
DROP POLICY IF EXISTS "jobs_insert_garage"  ON jobs;
DROP POLICY IF EXISTS "jobs_update_own"     ON jobs;
DROP POLICY IF EXISTS "jobs_delete_own"     ON jobs;
CREATE POLICY "jobs_select_open"   ON jobs FOR SELECT
  USING (status = 'open' OR garage_id = auth.uid());
CREATE POLICY "jobs_insert_garage" ON jobs FOR INSERT
  WITH CHECK (auth.uid() = garage_id AND current_user_role() = 'garage');
CREATE POLICY "jobs_update_own"    ON jobs FOR UPDATE
  USING (auth.uid() = garage_id AND current_user_role() = 'garage');
CREATE POLICY "jobs_delete_own"    ON jobs FOR DELETE
  USING (auth.uid() = garage_id AND status IN ('draft', 'open'));

-- bids: technicians see own bids; garages see bids on own jobs
DROP POLICY IF EXISTS "bids_read_technician"  ON bids;
DROP POLICY IF EXISTS "bids_read_garage"      ON bids;
DROP POLICY IF EXISTS "bids_insert_tech"      ON bids;
DROP POLICY IF EXISTS "bids_update_own"       ON bids;
CREATE POLICY "bids_read_technician" ON bids FOR SELECT
  USING (technician_id = auth.uid());
CREATE POLICY "bids_read_garage" ON bids FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM jobs
      WHERE jobs.id = bids.job_id AND jobs.garage_id = auth.uid()
    )
  );
CREATE POLICY "bids_insert_tech" ON bids FOR INSERT
  WITH CHECK (technician_id = auth.uid() AND current_user_role() = 'technician');
CREATE POLICY "bids_update_own" ON bids FOR UPDATE
  USING (technician_id = auth.uid() AND status = 'pending');

-- notifications: users only see own
DROP POLICY IF EXISTS "notifications_own" ON notifications;
CREATE POLICY "notifications_own" ON notifications FOR ALL
  USING (user_id = auth.uid());
