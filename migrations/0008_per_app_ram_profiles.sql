-- Keep per-app Ad Hoc profiles separate from the existing default device profile.
-- This lets emulator IPAs use their own explicit App IDs and entitlements without
-- changing the normal signing profile or other member/device records.
CREATE TABLE IF NOT EXISTS device_app_profiles (
  id TEXT PRIMARY KEY,
  device_id TEXT NOT NULL,
  bundle_identifier TEXT NOT NULL,
  apple_profile_id TEXT,
  profile_key TEXT,
  profile_iv TEXT,
  profile_name TEXT,
  profile_expires_at TEXT,
  profile_certificate_serial TEXT,
  profile_status TEXT NOT NULL DEFAULT 'pending',
  profile_last_error TEXT,
  profile_last_attempt_at TEXT,
  profile_updated_at TEXT,
  created_at TEXT NOT NULL,
  UNIQUE(device_id, bundle_identifier)
);

CREATE INDEX IF NOT EXISTS idx_device_app_profiles_device
  ON device_app_profiles(device_id);

CREATE INDEX IF NOT EXISTS idx_device_app_profiles_status
  ON device_app_profiles(profile_status);

CREATE INDEX IF NOT EXISTS idx_device_app_profiles_apple_id
  ON device_app_profiles(apple_profile_id);
