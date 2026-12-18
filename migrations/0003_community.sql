CREATE TABLE community_members (
 user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
 nickname TEXT NOT NULL COLLATE NOCASE UNIQUE,
 accepted_at INTEGER NOT NULL
);
CREATE TABLE community_posts (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 body TEXT NOT NULL, tag TEXT NOT NULL DEFAULT 'General',
 status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','hidden')),
 created_at INTEGER NOT NULL
);
CREATE INDEX community_feed ON community_posts(status,created_at DESC);
CREATE TABLE community_comments (
 id TEXT PRIMARY KEY, post_id TEXT NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
 user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 body TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','hidden')),
 created_at INTEGER NOT NULL
);
CREATE TABLE community_reactions (
 user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 post_id TEXT NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
 kind TEXT NOT NULL CHECK(kind IN ('support','bookmark','report')),
 PRIMARY KEY(user_id,post_id,kind)
);
