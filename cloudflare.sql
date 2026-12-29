CREATE TABLE IF NOT EXISTS file_parts(name TEXT, part INTEGER, bytes BLOB, PRIMARY KEY(name,part));
CREATE TABLE IF NOT EXISTS devices(endpoint TEXT PRIMARY KEY,person TEXT,session TEXT);
