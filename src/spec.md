# Specification

## Summary
**Goal:** Build a public, read-only media feed where anyone can view posts, but only the owner can upload media and create posts, with periodic polling for updates.

**Planned changes:**
- Implement a backend data model for posts (text + optional image/video) and public read APIs to list posts newest-first with pagination.
- Add backend write APIs for chunked media uploads (init/chunks/finalize) with a configurable maximum upload size, returning a mediaId to attach to posts.
- Enforce owner-only posting and uploading via a configurable admin secret/token; keep all viewing and media fetching public without login.
- Create a public viewer UI that renders text, images, and videos inline, ordered newest-first.
- Add an owner-only posting UI (text + optional image/video) that prompts for the admin credential and shows clear authorization errors.
- Implement automatic viewer updates via configurable interval polling (default 5–10 seconds) without full page reload.
- Apply a consistent visual theme across viewer and owner screens; ensure all user-facing text is in English.
- Add friendly UX for empty state, failed fetches, failed uploads, and oversized-file errors.
- Include generated static branding and empty-state images served from `frontend/public/assets/generated` and used in the UI.

**User-visible outcome:** Anyone can open the app and view a continuously updating feed of newest-first posts with inline images/videos; the owner can enter an admin token to upload media (with progress and size limits) and publish new posts.
