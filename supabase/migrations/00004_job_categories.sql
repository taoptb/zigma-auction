-- Job category metadata (lookup table with Thai labels)
CREATE TABLE IF NOT EXISTS job_category_meta (
  id          job_category PRIMARY KEY,
  name_th     TEXT NOT NULL,
  name_en     TEXT NOT NULL,
  description TEXT,
  icon_name   TEXT
);

INSERT INTO job_category_meta (id, name_th, name_en, description, icon_name) VALUES
  ('auto_glass_install', 'ติดตั้งกระจกรถยนต์', 'Auto Glass Installation', 'ติดตั้งกระจกหน้า กระจกหลัง กระจกข้างรถยนต์', 'car-front'),
  ('auto_glass_repair',  'ซ่อมกระจกรถยนต์',   'Auto Glass Repair',       'ซ่อมรอยแตกร้าว เติมน้ำยากระจก',                'wrench'),
  ('car_window_film',    'ฟิล์มกระจกรถยนต์',  'Car Window Film',         'ติดฟิล์มกรองแสงรถยนต์ทุกประเภท',               'layers'),
  ('building_film',      'ฟิล์มอาคาร',         'Building Film',           'ติดฟิล์มกระจกอาคาร บ้าน คอนโด',               'building-2'),
  ('wrap_ppf',           'ฟิล์มกันรอย / Wrap', 'Wrap / PPF',              'ฟิล์ม PPF, Full Wrap, Partial Wrap',           'shield-check')
ON CONFLICT (id) DO NOTHING;
