CREATE TABLE attachments(id TEXT PRIMARY KEY,parent TEXT NOT NULL,name TEXT NOT NULL,size INTEGER NOT NULL,owner TEXT NOT NULL,created INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX attachments_parent ON attachments(parent);
--> statement-breakpoint
CREATE TABLE history(id TEXT PRIMARY KEY,parent TEXT NOT NULL,editor TEXT NOT NULL,created INTEGER NOT NULL,content TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE courses(person TEXT NOT NULL,course TEXT NOT NULL,progress INTEGER NOT NULL,PRIMARY KEY(person,course));
