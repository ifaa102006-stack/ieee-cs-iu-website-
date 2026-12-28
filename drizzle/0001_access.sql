CREATE TABLE local_auth(person TEXT PRIMARY KEY,hash TEXT,invite TEXT,expires INTEGER,otp TEXT,step INTEGER DEFAULT 0,revision INTEGER NOT NULL DEFAULT 0);
--> statement-breakpoint
CREATE TABLE local_sessions(token TEXT PRIMARY KEY,person TEXT NOT NULL,expires INTEGER NOT NULL,created INTEGER NOT NULL,agent TEXT NOT NULL,revision INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX sessions_person ON local_sessions(person);
--> statement-breakpoint
CREATE TABLE attempts(bucket TEXT PRIMARY KEY,until_at INTEGER NOT NULL,n INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE flags(name TEXT PRIMARY KEY,data TEXT NOT NULL);
