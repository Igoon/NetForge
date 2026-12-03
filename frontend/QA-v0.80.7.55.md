# NET FORGE v0.80.7.55 — Budget Validator & Safe Undo/Redo

Base: v0.80.7.54. Status: QA candidate, not Gemini-certified.

## Implemented
- `nf55ValidateGraph` is shared by unified graph import, profile load, and history travel. Explicit import rejects invalid expense values (noninteger, negative, nonfinite, above 1,000,000), duplicate numeric device IDs, unknown types, invalid endpoints, duplicate edge UIDs and endpoint pairs, invalid media/ports, duplicate physical port reservations (including DOWN edges), and graphs above 80 nodes/150 edges. Missing legacy UIDs/ports are generated/inferred where possible; legacy numeric IDs are normalized. Shared Wi-Fi radio connections remain allowed by the validator. Existing runtime restrictions on parallel links remain.
- Import rejection leaves live graph untouched. Profile loading normalizes legacy negative expense to zero and backs up invalid saved graphs to `<profile key>.invalid-backup` where storage permits; a rejected profile loads empty. Malformed mission snapshots are not deliberately deleted. This is not an exhaustive schema validator for all nested configuration data.
- When `spent` changes, earlier Undo/Redo history is cleared. History navigation also verifies that restored expense equals current expense, and blocks both directions while cable Chaos is active. Repair costs cannot be rolled back by normal history travel. Ordinary clear preserves paid expense; intentional full reset (`resetCanvas(true)`) still starts a fresh exercise.
- Fixed ordinary canvas-clear handler that contradicted its sunk-cost-preserving comment. New Guided Lab without a saved graph starts its own budget, not the preceding mission's expense.
- Six built-in Daily scenarios and one built-in exam template previously initialized `spent` with the device cost already counted by `budgetNow()`. Their initial `spent` is now zero. No migration attempts to infer which previous saved expenses were duplicate charges.
- Deferred port dialog callbacks recheck device identity, duplicate edges, port reservations and cable limit before committing; placement coordinates are clamped and new additions respect node/ID limits.

## Automated tests
Run `node tests/qa-v0.80.7.55.cjs`. It executes actual extracted engine functions with mock DOM, storage and event dispatch. It covers graph validation, normalized IDs, Wi-Fi shared radio, invalid import preserving state, successful and denied repairs via both actual repair handlers, expense history barriers, normal Undo/Redo, clearing, and storage snapshots. Template initialization and some integration wiring are checked by source assertions.

Full root test run: 53 passed, 4 failed, 57 total. No timeout. See `QA-v0.80.7.55-results.txt`.
Known failures inherited from v0.80.7.54: baseline-v0807.cjs (old version assertion), qa-v0.77.8.cjs and qa-v0.77.9.cjs (nfFeedLabel missing from mocks), qa-v0.80.0.cjs (legacy inspector-repair assertion). The old budget-reset test now verifies ordinary clear preserves expense and explicit Lab reset zeros it; this is an intentional contract change, not removal of testing.

## Browser acceptance (pending)
1. Repair a cable through panel and dialog, record budget before/after: each successful repair costs exactly $25; no repeat charge without a new Chaos incident.
2. Immediately attempt Undo/Redo after payment: no refund or incident resurrection. After a new ordinary change, Undo/Redo works within the post-payment history.
3. Ordinary Kosongkan Canvas: devices/cables removed, spent retained. Undo restores topology without refunding repair. Explicit Ulang latihan starts fresh.
4. Import malformed graph: no change to live topology/budget. Resume legacy valid graph; IDs/UIDs unique. Back up localStorage before upgrade; verify rejected graphs remain available in invalid-backup.
5. Attempt duplicate physical port including DOWN link, stale port dialog after deleting a device or switching workspace, and new connection when budget is -$50. All should be rejected without extra charge.
6. Load Daily scenarios and exam preset; no double charge on initial devices. Test Lab/Mission switching, profile isolation, and reload after repairs.
7. Verify reward ledger and local XP from v0.80.7.54 remain intact; verify PWA cache upgrade and badge version.

## Limitations
- Local client-side validation is not server-authoritative anti-cheat. Valid explicit imports, full resets and other exercise initialization may intentionally replace the graph and expense. No guarantee against deliberate localStorage editing or cross-tab races.
- Existing saved graphs that violate new structural rules can load empty; invalid-backup is best effort, and users should back up existing local data. Not all import callers have been browser-tested; custom/legacy templates require acceptance testing.
- No browser E2E, backend integration, or long-running profiling performed in this turn. Backend files untouched. Other audit items (listener lifecycle, DHCP, animation loops, watchdog) remain for future releases.
