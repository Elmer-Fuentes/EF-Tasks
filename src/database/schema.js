export const SCHEMA = `CREATE TABLE IF NOT EXISTS tasks (
 id TEXT PRIMARY KEY NOT NULL,
 name TEXT NOT NULL CHECK(length(trim(name)) BETWEEN 1 AND 100),
 description TEXT NOT NULL CHECK(length(trim(description)) BETWEEN 1 AND 1000),
 type TEXT NOT NULL CHECK(type IN ('Trabajo','Casa','Negocios')),
 completed INTEGER NOT NULL DEFAULT 0 CHECK(completed IN (0,1)),
 created_at TEXT NOT NULL
); CREATE INDEX IF NOT EXISTS idx_tasks_status_type ON tasks(completed,type);`;
export const SQL = Object.freeze({
 list: 'SELECT id,name,description,type,completed,created_at AS createdAt FROM tasks ORDER BY created_at DESC,id DESC',
 hasTasks: 'SELECT 1 FROM tasks LIMIT 1',
 insert: 'INSERT INTO tasks(id,name,description,type,completed,created_at) VALUES (?,?,?,?,?,?)',
 toggle: 'UPDATE tasks SET completed=1-completed WHERE id=?',
 remove: 'DELETE FROM tasks WHERE id=?'
});
