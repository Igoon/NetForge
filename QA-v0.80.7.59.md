# v0.80.7.59 — Infinity Bug Runtime Watchdog
Basis: v0.80.7.58. QA candidate; browser acceptance pending.

Runtime QA button in lower-right corner opens a read-only JSON diagnostic panel. Samples every 5 seconds while visible; stops on hidden/pagehide and resumes on pageshow. Single initialization guard. No diagnostic data is written to gameplay storage. Alerts are grouped by code, at most 32; event counts are bounded. Duplicate attempts count only rejected claims at the ledger API, not every upstream rejection. XP and star reconciliation requires a previous sample and complete new reward journal entries; incomplete history is flagged, not guessed. Budget comparison uses unified graph only; graph diagnostics are unavailable in classic mode. Budget floor warning may be valid on imported scenarios. Event rate is a selected-event average, not a complete event-loop profiler; 100/s is provisional. No global timer/listener instrumentation, reload counter, live cache verification, wallet reconciliation, server telemetry, or automatic remediation yet. Manifest integrity verified offline for 59 assets in all three deployment layers. No changes to backend.

## Tests
Run `node tests/qa-v0.80.7.59.cjs`. See full results in QA-v0.80.7.59-results.txt. 57/61 suites passed; four historical failures remain. Tests are Node/mock based; browser UI and lifecycle have not been verified.

## Browser QA
1. Open Runtime QA in unified workspace; observe valid graph and zero budget drift.
2. Purchase cosmetics and complete an incident; after sampling verify lifetime XP reconciliation is zero.
3. Attempt duplicate claims in a disposable test profile; observe counter when rejection reaches ledger.
4. Switch Lab/Misi; diagnostics should not change game state. Classic mode reports unavailable graph.
5. Hide tab and return; verify only one sampling interval, no sustained memory growth.
6. Compare storage/progress before and after opening panel repeatedly; no diagnostic writes.
7. Run offline upgrade and verify current badge, watchdog asset and all gameplay regressions.
8. Run 60-minute profiling session and record actual event rates before tuning threshold.
