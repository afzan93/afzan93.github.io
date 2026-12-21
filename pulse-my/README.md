# MedAssist MY — PulseForge Studio
Open index.html directly. It bundles the styles, scripts, Lucide icons and demo JSON. Only external references need internet access. For PWA use, serve this folder over HTTPS or localhost, then visit index.html. Increment the worker cache version with each release.

## Try a synthetic case
Choose New Patient, enter a made-up alias, complaint, red flag status and emergency assessment. At KKM Guidelines choose investigations or medication. Investigations can proceed directly to verification. The medication path passes through the disabled dosing and interaction screens. Enter a reviewer alias and confirm manual review. Prepare notes and referral, then print or save as PDF. Clear the case with End consultation. Switching modes hides the active case until resumed or timed out. Clipboard and exported files remain outside the app.

## Scope
This is an educational prototype. Use synthetic data throughout. All 40 destinations open. Specialty pages and drug entries are topic indexes, not reviewed monographs or protocols. Emergency references are portal links. No triage, diagnosis, validated scoring, medication advice, live alerts, reporting deadlines or authenticated sign-off. Clinical review is simulated. The dictionary and anatomy schematic are illustrative. Partial BM localisation covers dashboard controls. The lab tool compares an entered interval only. No longitudinal charts, licensed imaging or 3D assets are bundled. Only metric conversions and adult BMI arithmetic are implemented.

## Development
Edit apps.json, library.json, icons.json, shell.html, main.css and JS sources. Run node pack.cjs to regenerate the portable file and node tests.cjs to check arithmetic. build.cjs is an optional one-time icon and default app list generator requiring lucide. It overwrites apps.json. The test suite does not constitute clinical validation.

## Proposed production boundary
The inactive integration.js adapter defines same-origin endpoints. Implement server-side OIDC with MFA, short-lived HttpOnly Secure SameSite sessions, CSRF checks, server-enforced roles and a separate clinician reviewer. Keep provider credentials server-side. Require TLS, encrypted storage with managed keys, redacted logs, incident handling, revocation and immutable review history. Prevent self-approval. Recheck signed release freshness, reviewer authority, withdrawal and provenance before each use. IndexedDB is reserved for signed public releases. No trust root or approved dataset is bundled. The admin screen only stages temporary drafts. A production server must handle versioned publication and withdrawals without rebuilding the client.

For AI, allow only approved retrieval with source, publisher, edition, publication date, section, URL and verification date. Abstain on incomplete provenance. Disable remote patient input by default. Before any clinical deployment complete independent clinical testing, privacy and medical device assessment, licensing, accessibility and security review.

