# NET FORGE v0.80.7.58 — PWA Cache & Runtime Optimization

Status: QA candidate; browser acceptance pending. Base: v0.80.7.57. Backend unchanged.

## Audit findings
- `nf328-pwa-runtime`: version comparison loop examined only three segments; metadata and recovery validation rejected four-segment releases. Recovery also expected a different spacing convention in the SW release marker.
- `sw.js`: network-first shell and JS/CSS overwrote the active cache using new network bytes, allowing an old running shell and new modules to coexist; installation verified HTTP status only, not exact asset contents. Install called skipWaiting unconditionally.
- `nf5800-autoupdate` was a second independent updater: it could delete NET FORGE caches before verifying the new release, set a stale approval flag and reload. Removed its cache deletion/network check, preserving Settings entry via the primary updater.
- Update wait listeners and MessageChannel ports could remain after the check. Approval stored in sessionStorage could survive a reload. New approval is page-scoped, target-specific and expires after 15 seconds.
- Tactical HUD retained deleted device IDs and polled drawer controls indefinitely; mutations of its own badges could schedule redundant work. Status clock wrote the same label repeatedly and continued DOM work in hidden tabs.

## Changes
- Worker contains a SHA-256 manifest covering 58 required assets. Fetches in batches of six, validates every response before writing any entries, rejects missing/changed assets and cleans up a new incomplete cache on write failure. Individual verified downloads have a 30 s timeout. Metadata/explicit verification requests have a 20 s network timeout in SW and no stale cache fallback. Recovery can be opened offline but must have internet to verify/repair.
- The active worker serves a pinned cache snapshot (shell, CSS, JS and known static resources). Versioned assets for an older page may be served from the previous scoped snapshot if retained; unavailable old versions fail closed rather than falling back to a newer module. Ordinary navigation to unknown paths is not rewritten. API/cross-origin traffic is not cached by this worker. Missing current cached asset can be restored only if the network bytes match the pinned digest.
- Update installation waits rather than automatically forcing takeover of an existing active worker. Explicit activation checks the target version and rechecks the controlling worker before reloading. Initial install still activates normally; closing all old tabs can also activate a waiting worker under normal browser lifecycle.
- Cache names include the registration scope and manifest fingerprint. Activation retains the current and one previous scoped cache. Unscoped legacy caches are deliberately left untouched, as their ownership cannot be safely determined. Recovery checks all 58 assets before unregistering the exact scope and clearing its scoped caches. It does not clear localStorage or IndexedDB. Recovery may still require closing all NET FORGE tabs if the previous worker remains in control.
- Four-segment version comparison and metadata/recovery parsing corrected. Recovery validates the actual HTML, core, SW release marker and complete asset manifest, rather than checking only HTML/SW. Main updater verifies version markers before staging; the candidate worker verifies every precached asset before install completion.
- Settings delegates to main update dialog. Automatic checks limited to once per 30 seconds while visible, with manual check available; duplicate checks/activations guarded. Request timeouts, listener cleanup, and MessageChannel cleanup added.
- Drawer mount polling replaced with filtered MutationObserver; removed device IDs pruned; own HUD badge changes filtered; status clock avoids redundant DOM writes when hidden. Other existing polling remains; no global timer manager or performance benchmark in this release.
- GitHub Actions verifies staged manifest before deployment; `.gitattributes` preserves hashed asset bytes. `refresh-release-manifest.cjs` rebuilds manifest from root assets and copies covered files to both frontend and pwa; `verify-release-manifest.cjs [directory]` checks exact bytes, version markers and tagged module references. When adding files update the manifest asset list as needed. Do not reuse a version for changed bytes.

## Automated test results
- 56/60 CJS suites passed; 4 known failures from v0.80.7.57 remain: baseline-v0807.cjs (historical version expectation), qa-v0.77.8.cjs and qa-v0.77.9.cjs (missing mock nfFeedLabel), qa-v0.80.0.cjs (repair inspector assertion). Full results in QA-v0.80.7.58-results.txt. No changes to these old assertions.
- New suite tests actual Service Worker handlers in Node VM with mock browser APIs: reject stale/missing assets and quota failure; target-bound activation; scoped cleanup; pinned modules/shell; prior release asset; hash-verified cache repair; network-only metadata; offline recovery; API bypass; four-segment comparison; single updater; all three manifest checks. Actual Recovery Center handlers exercised with mocked network/storage/registration: failed integrity check leaves caches and registration untouched; successful repair removes only the intended scope.
- Root, frontend and pwa each pass SHA-256 manifest verification (58 assets); JavaScript and embedded recovery script syntax checked.
- Run `node tests/qa-v0.80.7.58.cjs` and `node verify-release-manifest.cjs`, `node verify-release-manifest.cjs frontend`, `node verify-release-manifest.cjs pwa`.

## Upgrade and deployment
1. Back up player progress. Deploy all files from one layer (pwa/ or frontend/) together. Do not publish backend on static hosting.
2. Since v0.80.7.57 updater itself rejects four-part version metadata, open the deployed `recovery.html` directly while online if Cek Update cannot detect v0.80.7.58. Select Periksa berkas server, then Pulihkan PWA only after verification succeeds. If required, close all app tabs and reopen. Do not clear site data.
3. For subsequent releases update version markers, badge filename, title and notes, then run `node refresh-release-manifest.cjs` and verify all three layers. Deployment must use exact bytes (CI validates staged artifact). Hashes are consistency checks, not signed authenticity; they cannot protect against a malicious server replacing the entire bundle.
4. For an existing controlled browser, use the normal Update dialog; a new unverified release should remain uninstalled. On the first uncontrolled online page load or explicit recovery navigation, HTTP can still serve partial deployment before worker installation; use atomic deployment. New worker's pinned cache cannot guarantee behavior of legacy workers. Old unscoped caches are not removed to prevent cross-scope data loss.

## Browser acceptance (not executed)
- Upgrade from v0.80.7.57 via direct Recovery Center; verify progress/XP/budget/cosmetics remain unchanged.
- Stage a newer four-segment release with one altered/missing CSS or JS: install rejects, installed version still works; restore file and retry.
- Update from v0.80.7.58 to a separately prepared newer test release; confirm title/notes, only one update dialog, no premature reload, explicit activation reloads once to correct version.
- Two tabs, one old: stage and approve newer release in one; ensure no automatic reload in unapproved tab, old assets are available if previous scoped snapshot retained.
- Offline hard reload opens installed shell and assets. version.json reports offline instead of pretending to be current; recovery offline opens but cannot delete cache without validation.
- Repeated focus and reconnect, check once per 30 s, manual check works, no repeated reload.
- Check settings Update, Recovery, mode switch, guided Lab, DHCP, XP, Chaos feed, cable interactions, Undo/Redo and budget.
- Profile CPU, heap and observer/timer counts over 60 minutes. No claim of eliminating all infinite loops or memory leaks.
