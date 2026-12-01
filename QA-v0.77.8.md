# NET FORGE v0.77.8 — QA candidate

Source: v0.77.7. No backend changes, no progress reset. QA score 9.6/10 belongs to v0.77.1; no Gemini certification for this build.

## Automated verification
- All JS / SW syntax checks; tests qa-v0.77.3 through qa-v0.77.8.
- New test covers curve geometry (4 orientations), event dispatch and repair persistence with mocks, and structural hooks. Not browser acceptance.
- Chromium HTTP localhost returned ERR_BLOCKED_BY_ADMINISTRATOR. Browser test pending.

## Browser acceptance (manual)
1. Smart Home: trigger cable Chaos on short Laptop ↔ Router; click visible curved middle segment and short-link handle independently. Both must open exact cable inspection. Repeat on ordinary short Router LAN2 ↔ Laptop ETH0.
2. Long link inspection, two-click deletion, port selection, drag, pan, zoom and Fit remain usable; check overlapping nodes and multiple nearby links at desktop/mobile viewport sizes. Ensure no hidden straight line gets focus or intercepts clicks.
3. Repair Chaos from panel and cable inspector. Verify one completion entry per successful repair, cost $25, entries survive hard reload; no completion entry when repair is denied.
4. Hover link then move to empty canvas: tooltip disappears immediately. Repeat while graph changes and after switching profiles.
5. Quick Delete device (with and without links): IGA confirms device deletion, objective and counters reflect actual graph. Undo/redo and active Chaos remain consistent.
6. Cek Update: title, notes and changes from version.json appear in update dialog, even when current equals latest; Settings manual check shows metadata. Offline fallback remains readable.
7. Badge consistent in intro/menu and reload, QA Candidate is expected until actual QA pass. No invented score.
8. Wi-Fi budget boundary with free compatible pair: -50 denied with visible message, -40 allowed and budget becomes -50. Still needs browser verification.
