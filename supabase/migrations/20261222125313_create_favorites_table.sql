/*
# Create favorites table (single-tenant, no auth)

1. Plain-English explanation
- The panel lets users star assets/exchanges to follow them in a "Favorites" tab.
- The app has no sign-in, so favorites are stored in one shared table and the
  client keeps a local "device key" (random id stored in localStorage) to
  partition rows per browser/device.

2. New Tables
- `favorites`
  - `id` (uuid, primary key)
  - `device_key` (text, not null) - local random key identifying the browser
  - `symbol` (text, not null) - asset symbol, e.g. "AAPL", "B3SA3", "EURUSD"
  - `created_at` (timestamptz, default now)
  - unique(device_key, symbol)

3. Security
- RLS enabled on `favorites`.
- Full CRUD granted to `anon` + `authenticated` (intentionally shared single-tenant app).
- Policies scoped by `device_key` so each device only touches its own rows.
*/

CREATE TABLE IF NOT EXISTS favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  device_key text NOT NULL,
  symbol text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS favorites_device_key_idx ON favorites (device_key);
CREATE UNIQUE INDEX IF NOT EXISTS favorites_device_symbol_uniq ON favorites (device_key, symbol);

ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON favorites TO anon, authenticated;

DROP POLICY IF EXISTS "read own favorites" ON favorites;
CREATE POLICY "read own favorites"
ON favorites FOR SELECT
TO anon, authenticated
USING (device_key = current_setting('request.headers', true)::json->>'x-device-key');

DROP POLICY IF EXISTS "insert own favorites" ON favorites;
CREATE POLICY "insert own favorites"
ON favorites FOR INSERT
TO anon, authenticated
WITH CHECK (device_key = current_setting('request.headers', true)::json->>'x-device-key');

DROP POLICY IF EXISTS "update own favorites" ON favorites;
CREATE POLICY "update own favorites"
ON favorites FOR UPDATE
TO anon, authenticated
USING (device_key = current_setting('request.headers', true)::json->>'x-device-key')
WITH CHECK (device_key = current_setting('request.headers', true)::json->>'x-device-key');

DROP POLICY IF EXISTS "delete own favorites" ON favorites;
CREATE POLICY "delete own favorites"
ON favorites FOR DELETE
TO anon, authenticated
USING (device_key = current_setting('request.headers', true)::json->>'x-device-key');