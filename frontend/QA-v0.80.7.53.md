# NET FORGE v0.80.7.53 — Anti-Infinity Reward Guard

Status: QA candidate; browser acceptance pending. Basis: v0.80.7.52 source archive. Backend and official server progression unchanged.

## Implemented scope
- Mode Darurat: no text-based win condition. Requires new office incident, exact matching resolution ID, same mission profile, live mission validator completion, no active cable Chaos or office overlay, and a 60-second real-time deadline. No automatic device purchases. Duplicate start does not reset an active session; switching missions aborts the session. Emergency mode is currently limited to the three unified mission profiles, not Lab.
- Persistent local emergency claim: one bonus of +100 XP and +3 stars per mission profile in this browser. Successful repeat attempts may update the best time but do not repeat the emergency bonus. The ordinary office incident award is separate and remains subject to cooldown.
- Office incidents: shared local claim guard for Si Oyen, Overheat and Streaming. Each new incident has an ID; a restored incident must match the saved ID. A resolved, wrong-scope, stale or disconnected overlay cannot award again. A 30-second cooldown applies per workspace after spawn or resolution. Legacy incidents without an ID can be cleared without bonus XP. First-incident achievement listens to a validated resolution event instead of raw DOM clicks.
- XP API rejects non-finite, nonpositive or oversized increments (>10,000); emergency stars capped at 999,999 when updated. Existing balances are not reset. Achievement XP now calls the existing canonical XP API instead of a function outside its scope.
- Asset-version guard reads four-segment versions and does not schedule reload when sessionStorage cannot persist its guard. Badge and deployment metadata identify this build as QA candidate.

## Automated validation
- 55 root CJS suites executed: 51 passed, 4 failed. The new suite `node tests/qa-v0.80.7.53.cjs` passes both groups, including actual emergency start/stop functions in a VM with mocked dependencies.
- `qa-v0.77.4.cjs` version regex adjusted for four-segment releases. `qa-chaos-priority.cjs` assertion updated to verify refresh after the guarded reward operation; other checks retained.
- Remaining failures (also failed on baseline): `baseline-v0807.cjs` expects the original three-segment release; `qa-v0.77.8.cjs` and `qa-v0.77.9.cjs` lack `nfFeedLabel` in their extracted VM context; `qa-v0.80.0.cjs` expects inspector repair charging. The last assertion needs reconciliation with newer anti-bypass behavior. No claims that these suites pass.
- Root JS and service-worker syntax checked with Node; mirrors synchronized.

## Browser acceptance (not performed)
1. Start Emergency on a completed mission; do not resolve the spawned incident. Wait several ticks. No emergency bonus.
2. Resolve exact incident and complete objectives before 60 seconds. First award is +100 XP and +3 stars (separate office and first-achievement awards may also occur).
3. Repeat after cooldown, same mission. No repeat +100 XP/+3 stars; best time may update. Another eligible mission may earn its first bonus.
4. Double-click the same incident, trigger Enter, reload and retry. Each incident awards at most +25 XP.
5. Restore a new incident after hard reload. Verify matching ID and one reward. A legacy incident without ID must clear without reward.
6. Try starting Emergency twice, switch workspace mid-session, expire timer and stop manually. No bonus without completion; no orphan emergency timer.
7. Test all three office incident types, active Chaos priority, and normal mission/Lab progress.
8. Hard reload repeatedly and verify consistent versioned assets. With sessionStorage disabled, verify no repeated automatic reload.
9. Inspect idle XP, level, budget, network and CSS/JS integrity after migration.

## Limitations / deferred work
This is a local browser anti-replay guard, not a server-authoritative economy or atomic cross-tab transaction. Separate storage writes mean an interruption after claim but before reward may lose a bonus rather than duplicate it. Cooldown limits farming frequency, not total rewards over the lifetime of a player. No global daily cap was introduced. Imported or deliberately edited localStorage is not a trusted source. Existing XP and stars may include historical inflation. Full reward ledger, cosmetic wallet, budget/import sanitization, Undo/Redo economics, listener lifecycle, DHCP bounds and caching, background FX, runtime watchdog and end-to-end browser/backend tests remain separate work items. No Gemini QA claim.
