# Changelog

All notable changes to Cookieless are documented here.  
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) — versioning follows [Semantic Versioning](https://semver.org/).

---

## [Unreleased] — 0.6.0

> Work in progress. Items will be moved here as they land.

---

## [0.5.0] — 2026-04-13

Production release. Tagged `v0.5.0` in git.

### Added
- Remote broken-site reporting via Supabase: first report shows a compact disclosure; subsequent clicks report silently and show "Reported"
- `reported` state persisted in storage so the popup reflects prior reports across sessions
- Release pipeline: `prepare-release.ps1` produces a clean runtime bundle and a separate listing-assets bundle ready for Chrome Web Store upload

### Changed
- Safer install defaults: fresh installs start in `Recommended` (`balanced`) mode; existing saved mode choices are preserved
- `canSubmitReport` renamed throughout for clarity
- Privacy policy updated to disclose that the current page URL is sent with reports (IP-address note added)

### Fixed
- Double-refresh bug on banner rejection
- Iframe consent regression: Cookieless no longer interferes with embedded consent flows inside iframes
- `COOKIELESS_SECRET` environment variable typo in release tooling

---

## [0.4.0] — 2026-04-12

### Added
- Initial public release submitted to Chrome Web Store

---

<!-- link refs (update when tags are pushed to remote) -->
[Unreleased]: https://github.com/your-org/cookieless/compare/v0.5.0...HEAD
[0.5.0]: https://github.com/your-org/cookieless/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/your-org/cookieless/releases/tag/v0.4.0
