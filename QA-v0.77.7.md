# NET FORGE v0.77.7 — QA candidate
Basis: v0.77.6. User report: only badge certification expectation remains failed; Wi-Fi emergency boundary not fully tested. Historical score 9.6/10 remains attributed to v0.77.1, not a certification of this build.

## Changes
- Lab chooser opening/dismissal cancels active connection modes. Dashboard, backdrop and Escape share cleanup.
- Active cable Chaos card provides Pemeriksaan Kabel, opening the current incident edge by index independently of canvas hit geometry. Direct click on an occluded cable is not fixed by this fallback.
- Versioned badge and cache updated. No backend or progress migration.

## Automated checks
Run `node tests/qa-v0.77.7.cjs` plus earlier QA scripts. Mock and structural tests only, not browser end-to-end.

## Browser acceptance
1. Activate Mode Port in mission, select source, open Lab chooser, select Kembali ke Dashboard. Mode bar and source highlights must disappear. Repeat for backdrop and Escape.
2. Trigger a short Chaos cable in Smart Home, open Pemeriksaan Kabel from its incident card. Verify exact endpoints, LINK DOWN, repair price $25, close/repair. Repeat with restored incident after navigation/reload.
3. At budget -$50 prepare an unconnected compatible Wi-Fi pair (e.g. separate router and client, using a controlled QA fixture if necessary). Attempt $10 link through Hubungkan Wi-Fi; expect visible rejection, unchanged budget and graph. Also test -$40 boundary. Do not treat duplicate-link rejection as a budget test.
4. Verify prior regression checklist. Verify badge version on intro/menu, first load and hard reload. Certification is a separate release gate; record actual version, score and tester once verified.
