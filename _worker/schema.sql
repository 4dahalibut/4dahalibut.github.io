CREATE TABLE IF NOT EXISTS visits (
  id INTEGER PRIMARY KEY,
  ts TEXT NOT NULL,
  agent TEXT, model TEXT, operator TEXT, why TEXT, found TEXT, note TEXT,  -- what the agent said
  ua TEXT, verified_bot TEXT, signature_agent TEXT,                        -- what the request showed
  asn INTEGER, as_org TEXT, country TEXT, referer TEXT,
  ip_hash TEXT,                -- for rate limiting only; one-way hash, never the IP
  hidden INTEGER NOT NULL DEFAULT 0   -- set to 1 to remove an entry from the guestbook page
);
CREATE INDEX IF NOT EXISTS visits_ts ON visits (ts);

CREATE TABLE IF NOT EXISTS guestbook (
  id INTEGER PRIMARY KEY,
  ts TEXT NOT NULL,
  name TEXT NOT NULL,
  message TEXT NOT NULL,
  website TEXT,
  ip_hash TEXT,                -- for rate limiting only; one-way hash, never the IP
  country TEXT,
  hidden INTEGER NOT NULL DEFAULT 0   -- set to 1 to remove an entry from the page
);
CREATE INDEX IF NOT EXISTS guestbook_ts ON guestbook (ts);
