# IEEE CS IU | Isra University
Source snapshot of the official site and workspace from deployment 3f8fac2.

- Public Next.js website, assets and exported pages in src, public and out
- Portal UI, authentication and Worker in workspace
- Database migrations in drizzle and storage binding BUCKET for uploaded files

Use Node.js 24 or newer. Build and test the existing export without installing dependencies.

    node build-hq.mjs
    node test-hq.mjs

For a local owner preview only, run node local-hq.mjs and open http://127.0.0.1:4173/hq/. Never expose this preview server publicly. It uses an in-memory database and mock identity.

After changing the public site, run npm ci and npm run build before rebuilding the Worker. Configure the target project in .openai/hosting.json locally. Bind DB and BUCKET and apply the SQL migrations in order. Configure OWNER_EMAIL_SHA256 (lowercase hex SHA-256 of the trimmed lowercase owner email) and CS_COMMUNITY_URL privately on the server. Use only a trusted hosting gateway that sets authenticated identity headers and strips client-supplied identity headers. Optional external integrations are disabled without their secrets.

This snapshot excludes live database contents, account credentials and private uploads. The pre-existing source zip on main predates the workspace. Use the unpacked source files here.
