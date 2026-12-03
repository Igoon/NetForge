# NET FORGE v0.80.8.3 — Deployment Proof & Persistence Trace QA

**Build:** `NF8083-PTRACE-20261203`  
**Status:** QA Candidate — BROWSER ACCEPTANCE PENDING  
**Base:** v0.80.8.2 source ZIP; no live deployment performed.

## Why this diagnostic release exists

Muse reported 4/18 acceptance items passed and 0/4 new Free Lab topologies survived reload on live v0.80.8.2. The live metadata title/date/changes did not match the v0.80.8.2 package, and an outdated Si Oyen text was still visible. This establishes a metadata mismatch, not the exact cause of the deployment discrepancy or persistence failure. DevTools were unavailable in Muse's environment. Local Chromium navigation was blocked by policy (`ERR_BLOCKED_BY_ADMINISTRATOR` on both HTTP and file navigation), so no real-browser probe output is available here.

## Changes

1. `js/persistence-trace.js`: a separate, visible **QA Persistensi · 8.3** button. Refresh and copy the report without DevTools. Report includes build IDs from the loaded core and alive module, existing `NetForgeLabPersistenceQA()` output, relevant storage keys and graph summaries, and bounded lifecycle events. It never writes gameplay localStorage. Diagnostic history is limited to 48 events in sessionStorage, retains the same-tab reload history when storage is available, and is not guaranteed across tabs or tab closure. Graph fingerprints are non-cryptographic hints; the existing `matches` probe compares serialized graph state, not semantic graph equivalence. No raw graph configuration is displayed.
2. Trace records storage before deferred Core Engine execution, DOM ready, save commits/suppression/failures, restore source/result, Lab entry, and clear. Unchanged saves and attempts are skipped to avoid accumulating logs for idle polling.
3. `qa-proof.html`: independent verification of the expected metadata and five critical assets using embedded SHA-256 digests; also checks all 61 assets listed in the server SW manifest and compares the five pinned digests to that manifest. Fetches use `verify` and `no-store`. This proves agreement of fetched assets with the expected critical file digests and server manifest, not that every asset in a previously opened game tab is executing. The visible build IDs provide additional runtime evidence. HTTPS/secure context required; offline, blocked or failed requests do not pass.
4. Explicit Kosongkan now attempts to save a canonical empty graph after reset, records the result, and reports failure if the save fails. This is a targeted change against old fallback resurrection, not a verified fix for frozen snapshot or failed restore in a real browser. If storage writes fail, old data may still survive. Existing restore rejection paths are traced, not redesigned.
5. GitHub Pages workflow deterministically selects `pwa/` after verifying all three release layers and comparing metadata and worker bytes. Manifest verification also checks the independent proof page's embedded critical digests. Stage includes the proof page. Deploy-only ZIP contains precisely 61 manifest assets and SW at its root; do not combine it with a different release.
6. Existing Chaos priority and reward rules retained; backend unchanged.

## Actual automated verification

- 64/65 Node suites passed. One existing failure remains: `qa-v0.80.0.cjs`, historical assertion `updatePorts adds RADIO for wifi devices`.
- Two source-string checks (`qa-lab-enter-suppress.cjs`, `qa-lab-load-mixed.cjs`) updated to reflect equivalent guard/import code with trace calls; the underlying behavior remains covered by the snapshot tests. Metadata notes explicitly mention unchanged Chaos behavior to satisfy the existing metadata assertion.
- New suite executes trace module and proof page handler with mocked browser API/storage/network. Verifies 48-record bound, history across simulated reload, no gameplay storage writes, blocked diagnostic storage, exact critical hashes, proof success for 61 assets and rejection of altered metadata/Core Engine. This is not browser acceptance.
- All 61 manifest digests verified in root/frontend/pwa (183 total); ZIP integrity checked.

## Deployment and audit protocol (do not skip)

1. Back up player progress; do not clear site data, localStorage, or IndexedDB. Deploy all files from the deployment-only ZIP at the static site root, or use the full source and included workflow. Do not manually change `version.json`, version stamps, or source after verification. Do not mix files from earlier releases.
2. Open `qa-proof.html?verify=NF8083-PTRACE-20261203` directly on the NET FORGE host. Click **Periksa aset server** and copy the report. Required: `pass=true`, manifest 61/61, expected version 0.80.8.3, title `Deployment Proof & Persistence Trace QA`, build ID exactly `NF8083-PTRACE-20261203`. A mismatch blocks gameplay QA. If the proof page is absent, the deployment is incomplete or the wrong site/path is being accessed.
3. If the server proof passes but the game still loads an old build, use the existing Recovery Center after its own server verification, then close/reopen game tabs. Never delete all browser site data. Open game; click **QA Persistensi · 8.3**. Verify `coreBuild` and `aliveBuild` equal the exact build ID; `probe` must not be null. If the button is missing or IDs differ, investigate SW/client execution first.
4. In the same browser tab, enter Free Lab and capture the report before clearing. Clear explicitly, capture again. Add Router, PC, Tablet without links, capture immediately after each addition and after manual Save. Wait 10 s, capture. Hard reload same tab, open QA report before re-entering Lab, then after entering Lab. Copy the reports with times. Do not manually edit storage.
5. Compare `probe.live`, `probe.saved`, `matches`, `suppressed` and trace events `boot:before-engine`, `save:committed`, `restore:source`, `restore:unified-ok`/`restore:unified-rejected`, `enter:complete`. `restore:source` identifies the selected key. If probe is inactive, do not interpret `matches` as a pass/fail for a playing Lab. A pre-reload match followed by stale snapshot before boot suggests a persistence/other-writer issue; correct preboot snapshot followed by wrong restore points to restore/transition logic. No commit or suppressed=true during normal play points to writer guard. If canonical empty record exists but Resume revives old data, compare legacy storage keys and trace.
6. After proving the build, repeat wired and wireless graphs, last-link removal, clear + reload + resume, Challenge/Guided isolation, and Office incident restoration. Do not claim stable release until real browser passes all persistence regressions, including ten repeated reload scenarios.

## Known limits

Browser end-to-end and deployment not performed; no actual DevTools result. No claim that the 0/4 or 0/10 loss issue is fixed. Current patch is diagnostic-first, plus explicit empty save. Historical lost graphs cannot be reconstructed automatically. The real live pipeline and cache status are not directly available here. Office self-referential Chaos panel, classical Fit, label/UI issues and other outstanding regressions are not patched in this release. Static test pass rate is not browser QA. Diagnostic history requires same-tab sessionStorage. A full server hash match does not alone certify currently executing modules. No new gameplay features or server changes.
