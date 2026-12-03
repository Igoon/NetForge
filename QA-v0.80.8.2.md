# NET FORGE v0.80.8.2 — Lab Snapshot Writer Recovery QA

Basis: v0.80.8.1 source ZIP. Muse browser report on .8.1: 0/10 new Free Lab graphs persisted; old $1,205 snapshot returned. This is a release blocker, not a verified fixed browser bug yet.

## Changes
- Choose the source from Unified Inventory getMode(), not the CSS presentation class (legacy fallback only if API absent). Reject missing unified graph rather than report a false successful save. Verify storage write by readback.
- Unified persist() now invokes shared Lab snapshot writer synchronously when Lab is active and transitions are not suppressed; retain autosave and graph-change fallback. Failed autosave is reported.
- Restore suppress flag using finally in direct NetForgeLab.enter, rather than unreachable code after return; clear guard on UI enter failure.
- Resume prefers existing Free Lab canonical record even if empty, then latest other Lab record if Free is absent. Enter correct mode and avoid a second import of stale data. Legacy fallback remains for missing canonical record.
- Reset Free Lab Terpadu no longer deletes independent classic Free Lab snapshot.
- Manual Simpan verifies live/stored match and reports counts. Read-only console diagnostic: `window.NetForgeLabPersistenceQA()` returns build, mode, engine, cssMixed, suppressed, storage key, savedAt, live/saved counts, spent, nextId, matches. No storage write or rewards.
- Release metadata and asset references updated. The previous ZIP already contains corrected Si Oyen label and distinct version.json metadata; Muse reported old text live, so live deployment integrity needs investigation. No new change to cat UI or other cosmetic findings in this release.

## Verification
- 63/64 CJS suites passed. Historical `qa-v0.80.0.cjs` fails at RADIO assertion, retained. Three source assertions updated for changed contracts (enter finally, verified storage write, isolated Terpadu reset). New test executes snapshot helpers and unified persist closure with mocked engine/storage. It is not a real browser flow or an exact reproduction of Muse's browser bug.
- SHA-256: 59 assets each in root/frontend/pwa. Backend unchanged.
- Playwright Chromium navigation to local HTTP blocked by ERR_BLOCKED_BY_ADMINISTRATOR. No browser acceptance. No deployment or Gemini/Muse certification performed.

## Browser release gate
1. Back up site data. Deploy one complete release directory (pwa or frontend), do not mix versions. Verify title, version.json title/notes/changes and served JS; use Recovery Center if needed without deleting storage.
2. Reproduce from existing stale $1,205 graph. Clear intentionally; build Router, Router+PC, Router+PC+Tablet without links; check probe immediately after each mutation, after Simpan, after reload. Expect matches:true while Lab active, counts/spent consistent; reload then enter Free Lab.
3. Repeat with Wi-Fi/Ethernet, manual save, autosave and immediate reload. Remove last link, reload. Check Muat and Resume. Repeat 10 times. Clear should restore empty, not resurrect old topology.
4. Check Guided/Challenge/Office transitions and Reset Terpadu do not overwrite Free Lab. Verify Challenge 4/4, Chaos priorities and office incidents after reload. Record live vs saved probe and console error if failure.
5. If probe unavailable or metadata/title stale, first verify actual deployed JS and manifest. If probe reports suppressed:true outside a transition, record sequence. If matches true before reload but restored wrong after, focus boot/restore rather than writer.

Pending: actual root cause of browser 0/10 is not conclusively proven; exact user state unavailable. Other UI issues and old RADIO assertion are not fixed. No recovery of already overwritten player graphs is promised.
