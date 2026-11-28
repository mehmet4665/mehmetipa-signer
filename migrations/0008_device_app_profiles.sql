-- Keep emulator-specific Ad Hoc profiles separate from the existing default profile.
-- Existing device profile columns remain untouched for normal app signing.
CREATE TABLE IF NOT EXISTS device_app_profiles (
  id TEXT PRIMARY KEY,
  device_id TEXT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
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
  UNIQUE(device_id, bundle_identifier)
);
CREATE INDEX IF NOT EXISTS idx_device_app_profiles_device ON device_app_profiles(device_id);
CREATE INDEX IF NOT EXISTS idx_device_app_profiles_status ON device_app_profiles(profile_status);
