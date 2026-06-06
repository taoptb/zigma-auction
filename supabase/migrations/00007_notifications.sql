-- Notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  type       notification_type NOT NULL,
  title      TEXT NOT NULL,
  body       TEXT,
  data       JSONB DEFAULT '{}',
  is_read    BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS notifications_user_id_idx
  ON notifications (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS notifications_unread_idx
  ON notifications (user_id) WHERE is_read = FALSE;

-- Helper function to create a notification
CREATE OR REPLACE FUNCTION create_notification(
  p_user_id UUID,
  p_type    notification_type,
  p_title   TEXT,
  p_body    TEXT DEFAULT NULL,
  p_data    JSONB DEFAULT '{}'
) RETURNS UUID AS $$
DECLARE
  notification_id UUID;
BEGIN
  INSERT INTO notifications (user_id, type, title, body, data)
  VALUES (p_user_id, p_type, p_title, p_body, p_data)
  RETURNING id INTO notification_id;
  RETURN notification_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger: notify garage when new bid arrives
CREATE OR REPLACE FUNCTION notify_garage_new_bid()
RETURNS TRIGGER AS $$
DECLARE
  garage_id_val UUID;
  job_title_val TEXT;
BEGIN
  SELECT garage_id, title INTO garage_id_val, job_title_val
  FROM jobs WHERE id = NEW.job_id;

  PERFORM create_notification(
    garage_id_val,
    'new_bid',
    'มีการเสนอราคาใหม่',
    'งาน: ' || job_title_val || ' — ราคา ฿' || NEW.amount::TEXT,
    jsonb_build_object('job_id', NEW.job_id, 'bid_id', NEW.id)
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS bids_notify_garage ON bids;
CREATE TRIGGER bids_notify_garage
  AFTER INSERT ON bids
  FOR EACH ROW EXECUTE FUNCTION notify_garage_new_bid();

-- Trigger: notify technician when bid is accepted
CREATE OR REPLACE FUNCTION notify_technician_bid_accepted()
RETURNS TRIGGER AS $$
DECLARE
  bid_rec RECORD;
BEGIN
  IF OLD.status != 'accepted' AND NEW.status = 'accepted' THEN
    SELECT b.technician_id, b.amount, j.title, j.location_name
    INTO bid_rec
    FROM bids b JOIN jobs j ON j.id = b.job_id
    WHERE b.id = NEW.id;

    PERFORM create_notification(
      bid_rec.technician_id,
      'bid_accepted',
      'ยินดีด้วย! คุณได้รับงาน',
      'งาน: ' || bid_rec.title || ' — ราคา ฿' || bid_rec.amount::TEXT,
      jsonb_build_object('job_id', NEW.job_id, 'bid_id', NEW.id)
    );
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS bids_notify_accepted ON bids;
CREATE TRIGGER bids_notify_accepted
  AFTER UPDATE ON bids
  FOR EACH ROW EXECUTE FUNCTION notify_technician_bid_accepted();
