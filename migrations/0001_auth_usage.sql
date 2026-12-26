-- 0001_auth_usage.sql: Users, Multi-provider OAuth identities (Google <-> LINE), and Usage Events for PDB Workbench

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  provider TEXT NOT NULL CHECK (provider IN ('google', 'line')),
  provider_sub TEXT NOT NULL,
  email TEXT,
  display_name TEXT NOT NULL DEFAULT '',
  avatar_url TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'revoked')),
  revoked_at TEXT,
  revoked_reason TEXT,
  session_version INTEGER NOT NULL DEFAULT 1,
  login_count INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  last_login_at TEXT NOT NULL,
  last_active_at TEXT NOT NULL,
  merged_into TEXT
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_users_provider_sub_active
  ON users (provider, provider_sub)
  WHERE merged_into IS NULL;

CREATE INDEX IF NOT EXISTS idx_users_merged_into
  ON users (merged_into);

CREATE INDEX IF NOT EXISTS idx_users_status_active
  ON users (status, last_active_at DESC);

CREATE INDEX IF NOT EXISTS idx_users_email
  ON users (email);

CREATE TABLE IF NOT EXISTS user_identities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  provider TEXT NOT NULL CHECK (provider IN ('google', 'line')),
  provider_sub TEXT NOT NULL,
  email TEXT,
  display_name TEXT,
  avatar_url TEXT,
  linked_at TEXT NOT NULL,
  last_login_at TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_user_identities_provider_sub
  ON user_identities (provider, provider_sub);

CREATE UNIQUE INDEX IF NOT EXISTS idx_user_identities_user_provider
  ON user_identities (user_id, provider);

CREATE INDEX IF NOT EXISTS idx_user_identities_user_id
  ON user_identities (user_id);

CREATE INDEX IF NOT EXISTS idx_user_identities_email
  ON user_identities (email);

CREATE TABLE IF NOT EXISTS usage_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  target_tab TEXT,
  item_title TEXT,
  lang TEXT,
  query TEXT,
  meta_json TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_usage_events_user_created
  ON usage_events (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_usage_events_created
  ON usage_events (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_usage_events_type_created
  ON usage_events (event_type, created_at DESC);
