-- PonPon Shop rider schema starter (SQLite / Cloudflare D1)
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS riders (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0,1)),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS rider_sessions (
  id TEXT PRIMARY KEY,
  rider_id TEXT NOT NULL REFERENCES riders(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS rider_deliveries (
  id TEXT PRIMARY KEY,
  order_number TEXT NOT NULL UNIQUE,
  rider_id TEXT REFERENCES riders(id),
  status TEXT NOT NULL DEFAULT 'unassigned' CHECK (status IN ('unassigned','assigned','accepted','picked_up','delivering','delivered','failed','cancelled')),
  assigned_at TEXT,
  accepted_at TEXT,
  picked_up_at TEXT,
  delivering_at TEXT,
  delivered_at TEXT,
  failure_note TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_delivery_rider_status ON rider_deliveries(rider_id,status);
CREATE INDEX IF NOT EXISTS idx_delivery_status ON rider_deliveries(status);
