CREATE TABLE crew(id TEXT PRIMARY KEY,email TEXT UNIQUE NOT NULL,uid TEXT UNIQUE,profile TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE entries(id TEXT PRIMARY KEY,kind TEXT NOT NULL,owner TEXT NOT NULL,team TEXT NOT NULL,data TEXT NOT NULL,created INTEGER NOT NULL,updated INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX by_kind ON entries(kind,team);
--> statement-breakpoint
CREATE TABLE audit(id INTEGER PRIMARY KEY,actor TEXT NOT NULL,action TEXT NOT NULL,subject TEXT NOT NULL,at INTEGER NOT NULL);
