# Changelog

All notable changes to Cookieless are documented here.  
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) — versioning follows [Semantic Versioning](https://semver.org/).

---

## [0.7.0] - 2026-12-06

### Reliability changes
- Leave uncertain or failed consent dialogs usable.
- Disable pre-emptive CSS hiding and automatic CMP network blocking.
- Observe native reject completion instead of forcing the dialog hidden.
- Pause and restore without reloading or losing drafts; propagate pause to consent frames.
- Preserve unrelated modal state and page geometry.
- Recognize the observed Independent essential-cookies-only control on its consent host.

Validated with 49 browser checks across the three active extensions and 35 regression checks. Cookieless coverage includes native reject failure, pause recovery, cross-origin frames, SPA navigation, and optional reporting with a local test endpoint. Some sites still need manual consent; Reddit CAPTCHA and Yahoo were not verified. Chrome Web Store review is separate from this GitHub release.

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
[0.7.0]: https://github.com/stiliyan-dev/cookieless/compare/v0.5.0...v0.7.0
[0.5.0]: https://github.com/stiliyan-dev/cookieless/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/stiliyan-dev/cookieless/releases/tag/v0.4.0
