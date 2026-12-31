/**
 * Database migrations, in order. Never edit a released migration: add a new one.
 * Every migration has a tested `down`, so a release can be rolled back.
 */
export const migrations = [
  {
    id: 1,
    name: "initial",
    up: `
      CREATE TABLE users (
        id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE COLLATE NOCASE, name TEXT NOT NULL,
        role TEXT NOT NULL CHECK (role IN ('admin','staff')), password_hash TEXT NOT NULL,
        active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL
      ) STRICT;
      CREATE TABLE sessions (
        token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        created_at TEXT NOT NULL, expires_at TEXT NOT NULL
      ) STRICT;
      CREATE TABLE rate_events (bucket TEXT NOT NULL, at INTEGER NOT NULL) STRICT;
      CREATE INDEX rate_events_bucket ON rate_events(bucket, at);
      CREATE TABLE customers (
        id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE COLLATE NOCASE,
        phone TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL, updated_at TEXT NOT NULL
      ) STRICT;
      CREATE TABLE enquiries (
        id INTEGER PRIMARY KEY, reference TEXT NOT NULL UNIQUE,
        customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
        kind TEXT NOT NULL CHECK (kind IN ('quote','career')),
        name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL DEFAULT '',
        service TEXT NOT NULL DEFAULT '', location TEXT NOT NULL DEFAULT '', budget TEXT NOT NULL DEFAULT '',
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','quoted','won','lost','spam')),
        notified INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL, updated_at TEXT NOT NULL
      ) STRICT;
      CREATE INDEX enquiries_status ON enquiries(status, created_at);
      CREATE INDEX enquiries_customer ON enquiries(customer_id);
      CREATE TABLE enquiry_files (
        id INTEGER PRIMARY KEY, enquiry_id INTEGER NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
        stored_name TEXT NOT NULL UNIQUE, original_name TEXT NOT NULL, mime TEXT NOT NULL, size INTEGER NOT NULL
      ) STRICT;
      CREATE TABLE enquiry_notes (
        id INTEGER PRIMARY KEY, enquiry_id INTEGER NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
        author TEXT NOT NULL, body TEXT NOT NULL, created_at TEXT NOT NULL
      ) STRICT;
      CREATE TABLE quotations (
        id INTEGER PRIMARY KEY, number TEXT NOT NULL UNIQUE,
        enquiry_id INTEGER NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
        title TEXT NOT NULL, items TEXT NOT NULL, notes TEXT NOT NULL DEFAULT '', valid_until TEXT NOT NULL DEFAULT '',
        status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','sent','accepted','declined')),
        created_at TEXT NOT NULL, updated_at TEXT NOT NULL
      ) STRICT;
      CREATE TABLE projects (
        id INTEGER PRIMARY KEY, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL, service TEXT NOT NULL,
        location TEXT NOT NULL DEFAULT '', stage TEXT NOT NULL DEFAULT '' CHECK (stage IN ('','in-progress','completed')),
        description TEXT NOT NULL DEFAULT '', scope TEXT NOT NULL DEFAULT '', completed_on TEXT NOT NULL DEFAULT '',
        verified INTEGER NOT NULL DEFAULT 0, published INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL, updated_at TEXT NOT NULL
      ) STRICT;
      CREATE TABLE project_images (
        id INTEGER PRIMARY KEY, project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        stored_name TEXT NOT NULL UNIQUE, alt TEXT NOT NULL, width INTEGER NOT NULL, height INTEGER NOT NULL,
        position INTEGER NOT NULL DEFAULT 0
      ) STRICT;
      CREATE TABLE testimonials (
        id INTEGER PRIMARY KEY, quote TEXT NOT NULL, byline TEXT NOT NULL, source TEXT NOT NULL,
        permission INTEGER NOT NULL DEFAULT 0, published INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL
      ) STRICT;
      CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL) STRICT;
      CREATE TABLE audit_log (
        id INTEGER PRIMARY KEY, at TEXT NOT NULL, actor TEXT NOT NULL, action TEXT NOT NULL, detail TEXT NOT NULL DEFAULT ''
      ) STRICT;
    `,
    down: `
      DROP TABLE audit_log; DROP TABLE settings; DROP TABLE testimonials; DROP TABLE project_images; DROP TABLE projects;
      DROP TABLE quotations; DROP TABLE enquiry_notes; DROP TABLE enquiry_files; DROP TABLE enquiries; DROP TABLE customers;
      DROP TABLE rate_events; DROP TABLE sessions; DROP TABLE users;
    `,
  },
  {
    id: 2,
    name: "google posts",
    up: `
      CREATE TABLE google_posts (
        id INTEGER PRIMARY KEY, topic TEXT NOT NULL, body TEXT NOT NULL DEFAULT '',
        button TEXT NOT NULL DEFAULT '' CHECK (button IN ('','learn','book','call')), link TEXT NOT NULL DEFAULT '',
        photo TEXT NOT NULL DEFAULT '', planned_for TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','ready','scheduled','posted')),
        posted_on TEXT NOT NULL DEFAULT '', idea TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL, updated_at TEXT NOT NULL
      ) STRICT;
      CREATE UNIQUE INDEX google_posts_idea ON google_posts(idea) WHERE idea <> '';
    `,
    down: "DROP TABLE google_posts;",
  },
];

/** Brings a database to `target` (default: the newest), one transaction per step. */
export function migrate(db, target = migrations.at(-1).id) {
  db.exec("CREATE TABLE IF NOT EXISTS schema_migrations (id INTEGER PRIMARY KEY, name TEXT NOT NULL, applied_at TEXT NOT NULL) STRICT");
  const current = () => db.prepare("SELECT COALESCE(MAX(id), 0) AS v FROM schema_migrations").get().v;
  const step = (sql, record) => {
    db.exec("BEGIN IMMEDIATE");
    try { if (record.check()) { db.exec(sql); record.save(); } db.exec("COMMIT"); }
    catch (error) { db.exec("ROLLBACK"); throw error; }
  };
  for (const m of migrations) if (m.id <= target) step(m.up, {
    check: () => current() < m.id,
    save: () => db.prepare("INSERT INTO schema_migrations VALUES (?, ?, ?)").run(m.id, m.name, new Date().toISOString()),
  });
  for (const m of [...migrations].reverse()) if (m.id > target) step(m.down, {
    check: () => current() === m.id,
    save: () => db.prepare("DELETE FROM schema_migrations WHERE id = ?").run(m.id),
  });
  return current();
}
