CREATE TABLE IF NOT EXISTS project_scores (
  slug TEXT NOT NULL,
  day TEXT NOT NULL, -- 'YYYY-MM-DD'
  score INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (slug, day)
);

CREATE TABLE IF NOT EXISTS project_events (
  slug TEXT NOT NULL,
  day TEXT NOT NULL, -- 'YYYY-MM-DD'
  event_type TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (slug, day, event_type)
);
