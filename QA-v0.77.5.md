# NET FORGE v0.77.5 — QA candidate
Basis: v0.77.4. Frontend only; no backend or saved progress reset.

## Acceptance checks
1. Intro and Menu Utama display v0.77.5 on clean load, upgrade and hard reload; status QA Candidate. The reported 9.6/10 is historical v0.77.1, not certification of this version. Do not mark VERIFIED PLAYABLE until a version-specific QA result is supplied.
2. Putuskan via action panel and cable dialog: start at 4/4, disconnect to 2/4; IGA says “Koneksi berhasil diputus.” while objective panel reflects 2/4. Repeat from 2/4. A subsequent topology change or manual hint can update narration.
3. Fit: pan, zoom, scroll canvas/parent and place devices near top/bottom; click Fit, verify nodes are in view, no topology positions changed, ports clickable and wires aligned.
4. Repair cable Chaos via panel and cable dialog: at $0, charge exactly $25; IGA says “Kabel sudah aman. Insiden selesai — jaringan kembali normal.” while objective panel reflects restored graph.
5. Hapus Cepat: delete Tablet with connected cable(s); header updates to graph counts without Undo or another click. Undo/redo also update counts.
6. Trigger cable Chaos and an office incident (Si Oyen, Overheat or Streaming); both cards should coexist. Resolve office incident: cable repair card remains and can be used. Reverse order too.
7. Hover Wi-Fi link/UP label: Info Wi-Fi Link, not Ethernet Link. Check Ethernet/Fiber/PoE as controls.
8. Hover LAN2 before connecting, after connecting, after link disable, after deletion. Occupied physical port remains occupied even if link disabled; deletion frees port. Check port selection and tooltip.
9. Repeat prior acceptance checks for XP, DHCP, evaluation stars, modal resets, Si Oyen restore, mode media and budget errors.

## Executed checks
- `node tests/qa-v0.77.3.cjs`: PASS (DHCP, stars).
- `node tests/qa-v0.77.4.cjs`: PASS (budget, media, versioned badge; version assertion generalized for future releases).
- `node tests/qa-v0.77.5.cjs`: PASS (isolated source functions with mocks: action feedback lifecycle, fit geometry, media text, physical port reservation; structural assertions for separate incident slots and graph subscriptions).
- `node --check` on all JS and SW: PASS.
- Browser acceptance not executed: Chromium refused local HTTP navigation with ERR_BLOCKED_BY_ADMINISTRATOR. No end-to-end or cache-upgrade claims.
