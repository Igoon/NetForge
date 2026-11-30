# NET FORGE v0.77.3 — QA candidate

Basis: v0.77.2. No backend change; existing browser storage retained.

## Automated checks
Run `node tests/qa-v0.77.3.cjs`. Exercises the extracted actual DHCP functions with a simplified active-link predicate, and the actual star calculation. It does not emulate the browser or validate physical port compatibility. All runtime JS and SW checked with `node --check`.

## Browser acceptance (pending)
1. Purchase Tablet #15 and Smartphone #16 before connecting. Both must show DHCP waiting, not a duplicate lease. Connect both to the same active DHCP network; with .100 reserved and .101/.102 occupied, expect .103/.104. Verify no IP conflict. Repeat in Lab with two PCs; first connected gets a lease, disconnected peer does not.
2. Intro and Main Menu badge: QA CANDIDATE · v0.77.3 / BROWSER ACCEPTANCE PENDING (including offline after update). No Gemini score claim.
3. Trigger cable Chaos, navigate Lab → Mission, wait at least 3 seconds; both banner and IGA warning remain. Reload with Si Oyen active to retest prior fix.
4. Evaluate 2/4 (and 1/4): 0 stars, no BOOM/confetti/victory sound/testimonial; 4/4 at least one star subject to bonus criteria.
5. IGA coach has Lab and Misi buttons; Lab opens existing selector, Misi restores snapshot through existing leave UI. Repeat after Ulang latihan.
6. Chaos cable inspector: Aktifkan Link · $25; regular admin-down link remains free. Verify charge and insufficient funds behavior.
7. Delete cable via two-click confirmation and literal double click: inspector closes immediately and never shows a neighboring cable.
8. Repeat previous QA checklist: XP unchanged on reload/navigation, Chaos persistence, Si Oyen, budget, cable/port hover, port mode, IGA long text, objective status.

No browser acceptance claims are made in this release.
