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

## Independent edition
Windows with Node 24+ and npm: run ./start-iu.ps1 from PowerShell. Enter the owner email once. Open the private activation URL in %LOCALAPPDATA%/IEEE-CS-IU/owner-link.txt within 24 hours. The server removes this file after activation. Reuse the same data folder on restart. Never upload the folder. The local server uses http://localhost:4174/hq/ and terminates when the terminal closes. No mock owner, ChatGPT account or external model key is required.

Other systems: npm ci --prefix standalone --ignore-scripts, node build-hq.mjs, then launch node standalone/server.mjs with OWNER_EMAIL and an absolute persistent DATA_DIR. Set PUBLIC_ORIGIN to the exact public HTTPS origin before initial startup when using a reverse proxy. Forward the original Host and Origin to the loopback listener. Use one server instance with persistent SQLite storage. The server ignores incoming identity headers. Use standalone/server.mjs for this edition, never local-hq.mjs. Run node test-hq.mjs and node standalone/test.mjs from the repository root.

Optional PUSH_CONTACT (mailto: address) enables push setup. A user can enable device push for the current signed-in session. Task assignments, task state changes and direct messages trigger generic notifications. Endpoints are limited to FCM, Mozilla and Apple. Configure CS_COMMUNITY_URL privately for the CS member link. Campaign sharing is manual. The on-device draft editor uses an installed browser model when available or fills an editable template.

A new installation starts empty. Existing hosted accounts, private uploads and tasks are not included. Back up and securely migrate the hosted database and attachments before switching users. Hosting and a public URL are not provided by this branch.

## Cloudflare production
https://ieee-cs-iu.ieee-cs-iu.workers.dev/hq/

Run node cloudflare.mjs on Node 24+ to build dist/packed.mjs for Workers. Deploy it as the ES module entry point with the DB binding set to the existing iu-chapter D1 database. Do not recreate production tables. New databases require drizzle/*.sql in sequence followed by cloudflare.sql. Retain the private CS_COMMUNITY_URL and VAPID_PRIVATE bindings, and VAPID_PUBLIC (base64url raw P-256 public key). The private push key is a JWK encoded as JSON. No login headers are trusted. File contents are stored in D1 in 512000-byte chunks. The old deployment is not synchronized. Do not upload private data or activation URLs to GitHub.

## Free automation and AI extension

The owner can enable event-to-campaign drafts and daily task digests independently in Automation Studio (off by default; automatic or owner approval). Only published public events produce campaign drafts; these still require publication approval and a human posting on the chapter account. Approved campaigns can be exported to the device calendar; no social account password or access token is stored. Receipts record a user-supplied publication URL; they do not verify ownership with the social provider.

Cloudflare cron: 0 6 * * * (09:00 Asia/Amman). The scheduled handler creates no more than 40 recipient-specific inbox digests per run, deduplicated by day, honoring task notification preferences. Digests are in-app, not background push, and are retained 14 days. The owner can also execute the digest manually in review or automatic mode. No schedule is needed for the standalone host's manual mode.

Optional Workers AI binding AI uses @cf/meta/llama-3.1-8b-instruct-fast, limited to eight requests per UTC day across the chapter, 1200 prompt characters and 384 output tokens each. Owner or individually assigned copilot permission only; user consent is mandatory, and only typed prompt text is sent. No database records, private member files, or secrets are sent automatically. Keep the Cloudflare account on Workers Free; do not use a paid model or upgrade the plan. The local drafting workflow remains available without AI. In the deployed version, use the existing DB and secret bindings and add the AI binding; register the cron separately. No database migration is required.

## Visual Website Builder

Open Website in Workspace, then Visual Website Builder. Editors with the individual post right can edit 30 exported Arabic/English pages; the publish right approves saved drafts. The editor previews the actual public page and supports selecting individual text/image/link elements, image compression/upload, colors, sizes, alignment, visibility, reordering top-level sections, adding custom text/image/CTA/banner sections, page title/description and global/page palette/font/radius/motion. Changes use version-checked save and publish, with a previous published version restored as a draft. Public page API exposes only live config.

The builder stores configurations in existing D1 flags (no migration); each config is limited to 390 KB, individual image data to 220 KB, and up to 15 custom blocks. Uploads are compressed in the browser. Existing public routes use exported HTML; custom pages use a responsive server-generated shell. No arbitrary JavaScript/CSS or backend operation is supported. Text edits are applied after hydration and are tied to the current exported page element order, so re-test existing overrides before replacing the static page structure in a future build. Metadata is updated client-side, not server-rendered SEO. Existing event and member management still belongs in Workspace.

### Page manager and no-code controls

Create up to 60 custom pages under /ar/p/<slug>/ or /en/p/<slug>/, with separate language versions. A draft is private until individually authorized publication. Archive and publish to remove a page from public access and the menu; restore and publish to return it. Home pages are protected; archives are reversible. The public settings include menu links by language, registration and social links, and visibility of Workspace entry, bulletin, event takeover, hero lab, custom page menu, and footer social links. These toggles affect presentation only, not underlying authorization. FAQ accordions, card grids, countdowns (Amman time) and button actions are supported. The Workspace continues to control permissions and data; new custom backend logic, integrations and authentication behavior require code. No schema change or paid service is required.

## Workspace Studio — private dashboard no-code editor

Open Visual Website Builder → Workspace Studio (or the owner-only Workspace sidebar). This is deliberately owner-only: public-site editors and publishers do not inherit permission to edit the internal dashboard. It uses the actual read-only Workspace preview and supports saved drafts, revision conflicts, publish, discard and previous-version restoration. It does not change member accounts, authorization, data visibility, or backend workflows.

Customize the volunteer dashboard palette, radius, motion, welcome heading and introduction; rename, reorder within existing groups, or hide optional sidebar entries. Home, account/security, audit and people navigation remain protected. Hiding a menu entry is a presentation change, not a permission revocation. The separate member portal is not redesigned.

Compose up to 24 functional modules with bilingual labels and content, home/menu/both placement, exact team and role targeting, enable/disable, reorder and remove. Templates: notice, resource link, personal open tasks, upcoming events, personal task progress, existing authorized action launcher, and personal checklist (up to 15 items). Lists use only normal scoped HQ records; actions open existing authorized forms. Checklist completion is authenticated and stored per volunteer in existing D1 flags, independently across devices. Only live enabled modules matching the volunteer are returned; the owner sees all enabled modules. The public design API cannot read workspace design. There is no arbitrary code, external API integration or new backend data type generated by this editor. No schema migration or paid service required.

## Function Studio — no-code relational records and automation

Open Workspace Studio → Function Studio as the owner. Define up to 12 custom functions, each with up to 16 named fields (text, long text, number, date, checkbox, choice and reference to an accessible record in another function). The studio previews the generated form and stores versioned definitions, individual ACLs and rules as a private draft until publication. Volunteers open Custom Functions from the Workspace sidebar; only explicitly allowed functions appear. Each person has independent read/create/update/delete permissions and own-record or all-record scope. The owner always has full access to enabled functions. Permissions are validated on every request, including references and automation targets. No raw SQL, arbitrary scripts or direct database credentials are exposed.

Each published function stores real records in the existing D1 flags table under an isolated fn-row namespace, with independent IDs, revision checks and a maximum of 300 records per function. The limit is a conservative free-tier guard, not a hosting guarantee. Changing or removing a field does not migrate old values; add new fields for incompatible types. Disable a function to archive access without deleting records. Removing its definition retains stored records; restore the preceding design to recover it. Deleting a record is permanent and does not cascade to reference records.

Up to five rules per function can trigger on record creation or update, optionally match a field's exact value, and create a record in another function by mapping source fields, constants or the source record ID. The triggering actor must also have create access to the target. Rules run one hop, not recursively; each qualifying update can create another record. Invalid mapped values, missing permission or capacity cause a skipped rule with a status returned to the user. Source and valid automated inserts use a conditional D1 batch; audit events record successful changes. No external API, cron scheduling, arbitrary code execution, or generalized workflow approval engine is included. No new migration, account, or paid service required.
