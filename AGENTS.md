# Project rules

- Blog AI responses use the gateway SDK's streamed JSON schema and a separately tested parser; validate completion and required fields before sanitizing or inserting, so malformed or truncated output cannot become a published article.

- Publish editorial comparison pages through the existing repository Markdown blog pipeline so routing, source citations, prerendering and sitemap discovery remain consistent.
- Sitemap lastmod values must come from page-specific editorial dates, never the build or generation date, to avoid signaling nonexistent content changes.
- Homepage metadata uses the shared in-place head updater and locale titles consumed by prerendering; keep localized WebPage URLs self-referencing to avoid duplicate tags or misattributed pages.
- Manage blog scheduler changes through versioned database migrations using cron's management functions, so deployment history records changes without requiring direct cron table writes.- Place the mid-article order box with a `[[order-box]]` line in the article Markdown; its facts live in `src/components/TrustBlocks.tsx` with source links, so every article and the homepage show the same sourced caveats.
