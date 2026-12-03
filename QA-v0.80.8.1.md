# NET FORGE v0.80.8.1 — Zero-Link Persistence QA

Basis: v0.80.8.0. Status: QA Candidate; browser acceptance pending.

## Muse AI browser report (user supplied, not independently reproduced)
Three no-link Free Lab reloads lost all devices and reset budget to $1,500. Connected snapshots and transient workspace isolation passed. Si Oyen label included unrelated `Panas!`.

## Source findings and changes
- The mode-specific clear marker could survive subsequent graph mutations and skip restore on the next entry. Saved snapshots now take precedence; missing snapshots still trigger fresh canvas fallback. This is a plausible contributor, not a proven explanation for all three live failures.
- Manual Simpan and Muat now use the same mode-specific snapshot writer/restore helper. Muat checks actual restore success and accepts a valid zero-node record. The old global manual-save key is no longer used for manual load; pre-existing legacy-only records are not migrated by this patch. Classic and unified representations are selected according to active canvas.
- Guided restart deletes its legacy guided fallback key as well as its current key. Resume imports synchronously rather than via a delayed callback that could target another workspace.
- Si Oyen label corrected. Release metadata and badge updated; manifest regenerated.

## Tests
63 JS suites, 62 pass, 1 fail. The remaining historical qa-v0.80.0.cjs fails at RADIO source-string assertion, as in v0.80.8.0. Three old source-string tests were updated for the new restore/writer contract; new qa-v0.80.8.1.cjs executes actual save/restore helpers and entry restore branch using mock engine/storage. Covers 0–3 nodes, zero links, spent, connected topology, mode isolation, suppression, classic empty snapshot, stale clear marker, absent snapshot and cat label. Not a real browser E2E test; mock import does not execute actual canvas or full boot. No backend edits. 59 SHA-256 assets verified in each of three deployment layers.

## Browser release gate
1. Free Lab after confirmed clear: add Router only, reload, verify $1,380 and 1/0; repeat with Router+PC ($1,230) and Router+PC+Tablet ($1,110). Test manual save and autosave separately, and immediate reload before 3s.
2. Muat and Resume: preserve latest zero-link topology, device configuration, nextId, and actual spent; no stale graph.
3. Delete last cable, reload; explicit empty canvas remains empty; no resurrection after Guided restart.
4. Connected graph, Challenge 4/4 $960, Guided and Office isolation remain stable.
5. Si Oyen label correct, Overheat remains distinct, Chaos priority and repair feed unchanged.
6. Confirm actual live version.json title/notes/changes and asset hash; seven hard reloads; monitor XP and budget.

Remaining UI observations from Muse (Fit zoom, objective counts, header, Challenge banner, inventory label, cross-workspace Chaos panel, GitHub footer) not changed. Click cable twice is intentionally non-destructive. No claim of Gemini or Muse certification for this release.
