CREATE TABLE users (
  id TEXT PRIMARY KEY NOT NULL CHECK(length(id)>0),
  created_at INTEGER NOT NULL
) STRICT;
CREATE TABLE projects (
  id TEXT PRIMARY KEY NOT NULL CHECK(length(id)>0),
  name TEXT NOT NULL CHECK(length(trim(name))>0),
  owner_user_id TEXT NOT NULL REFERENCES users(id),
  owner_role TEXT NOT NULL DEFAULT 'owner' CHECK(owner_role='owner'),
  created_at INTEGER NOT NULL,
  FOREIGN KEY(id,owner_user_id,owner_role)
    REFERENCES project_members(project_id,user_id,role)
    DEFERRABLE INITIALLY DEFERRED
) STRICT;
CREATE TABLE project_members (
  project_id TEXT NOT NULL REFERENCES projects(id),
  user_id TEXT NOT NULL REFERENCES users(id),
  role TEXT NOT NULL CHECK(role IN ('owner','editor','viewer')),
  PRIMARY KEY(project_id,user_id),
  UNIQUE(project_id,user_id,role)
) STRICT;
CREATE UNIQUE INDEX one_owner ON project_members(project_id) WHERE role='owner';
CREATE INDEX memberships ON project_members(user_id,project_id);
CREATE TABLE scopes (
  id TEXT PRIMARY KEY NOT NULL CHECK(length(id)>0),
  user_id TEXT UNIQUE REFERENCES users(id),
  project_id TEXT UNIQUE REFERENCES projects(id),
  CHECK((user_id IS NULL) <> (project_id IS NULL))
) STRICT;
