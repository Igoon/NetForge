# NET FORGE v0.77.2 — QA candidate

Source: provided v0.77.1 PWA archive. No backend supplied or modified.

## Verified by source inspection and Node syntax checks
- applyCosmetics no longer grants XP; explicit gameplay rewards use NetForgeAddXP.
- Header XP reads canonical local storage, validator awards require explicit evaluation.
- Current objective completion no longer inherits historic completion.
- Insufficient device budget generates visible warning; cosmetic quip gated on node count change.
- Cat rescue guarded against duplicate pointer/click; cat target stored per profile and restoration attempted.
- Persistent cable chaos banner; mode-port exit hooks; nonmodal cable inspector; hover tooltip; IGA wrapping.

## Acceptance tests (not yet executed in browser)
1. Record existing XP; reload 10 times, switch version.json tab, enter/leave Lab, switch missions and main menu. XP must remain unchanged and level = floor(XP/100)+1.
2. Trigger Si Oyen; reload; same node and active message should return; rescue once adds exactly 25 XP. Test switching missions.
3. Trigger cable Chaos; navigate Lab/Misi and Smart Home; return. Banner and active IGA message should return; repair charges $25.
4. Insufficient budget: purchase must fail visibly, no device count/budget change, no success quip.
5. Click wire twice within 10 seconds; verify same cable removed, refund $10. Test dialog button confirmation, cancel, and other cable selection.
6. Hover port and cable hit line; verify tooltip and positioning; test UP label separately.
7. Leave Lab while port mode active; confirm toolbar gone. Repeat with CLI and Guide.
8. Degrade completed mission from 4/4 to 2/4; current status must say not passed, historical completion retained.
9. Check long IGA text at desktop and mobile, collapsed/expanded.
10. Pending: IGA Lab/Misi tabs, target-device disconnect workflow from cable dialog, persistent Overheat/Streaming, hover on UP label and complete browser regression verification.

Existing inflated XP is not automatically reset because legitimate prior awards cannot be distinguished from inflation. Back up existing profile before deployment.
