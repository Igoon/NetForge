# NET FORGE v0.80.8.0 — Consolidated Stability QA Candidate

Base: v0.80.7.59. No new gameplay feature. Browser acceptance pending; not Gemini certified.

## Changes
- Runtime Watchdog reconciles wallet changes from newly claimed rewards and newly owned cosmetics against journal entries, in chronological order with the existing XP cap. Missing ownership/journal evidence prevents reconciliation; wallet drift is diagnostic only.
- Canonical ledger rejects empty and duplicate persisted claim IDs. Existing corrupt ledgers fail closed rather than resetting.
- Classic animal Chaos repair requires the currently active incident/link and a broken cable. The former direct XP mirror write is replaced with a ledger reward of 20 XP, once per campaign mission. Repairs after the first still cost $25 and do not award XP. Existing historical XP is not erased.
- README no longer claims the historical Gemini score or Verified Playable status for the current release.
- Historical baseline harness now reads version metadata and verifies current SHA-256 asset list; two Chaos-feed harnesses include the actual label helper; settings updater assertion follows the centralized update handler. v0.80.0 repair assertion now runs the real panel/dialog transaction suite and verifies the guarded function; zoom assertion follows the existing 0.5–1.6 implementation. Remaining historical assertions are retained.

## Evidence
- 61 of 62 JavaScript suites pass. New suite executes actual ledger functions in a VM with mock storage: 1,000 duplicate claims rejected, 1,000 distinct transactions, purchase and wallet reconciliation, drift alert, duplicate stored claim rejection, and bounded journal. Classic repair wiring is a structural assertion, not a browser test.
- The historical v0.80.0 suite remains failing at the RADIO assertion (literal callback variable name changed). A diagnostic run continuing after assertions also found many other obsolete or unverified contracts, including superseded budget model, viewport, narration, and persistence expectations. It is not marked passed; independent newer suites cover parts but not all of those contracts.
- PHP syntax and bundled server evaluator tests passed; database integration not run (no PDO MySQL/SQLite driver). Server code unchanged. Official XP remains capped to a single passed Guided Lab in the inspected server query. Classic attempts replay checks and concurrent rate-limit behavior need integration review.
- All 59 manifest hashes pass in root, frontend, and pwa. ZIP integrity checked separately.

## Release gates still pending
1. Browser acceptance: classic Chaos repair twice in same mission, no duplicate XP or charge from stale callback; wallet after purchases/reload; existing unified Chaos paths; guided lab, Wi-Fi, cable interaction, PWA update/offline.
2. Browser performance/heap profiling for 60 minutes; tab lifecycle and multiple tab concurrent reward/restore tests.
3. Full reconciliation of historical v0.80.0 requirements; no assertion waived solely for a green report.
4. Backend/cloud integration, including concurrent attempts and replay semantics; local ledger remains client-side and is not an anti-cheat guarantee.
5. Watchdog global timer/listener count, reload counter, live cache integrity and persistent diagnostics remain unimplemented.

Deploy the complete pwa directory from the same ZIP. Back up progress before upgrading. QA candidate, not stable certification.
