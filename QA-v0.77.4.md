# NET FORGE v0.77.4 — QA candidate

## Browser acceptance (pending)
1. Upgrade from cached v0.77.3/0.77.1 online. Intro and main menu show v0.77.4 candidate and historical v0.77.1 score, not the old badge. Repeat hard reload and offline after installation. Current QA certification is not claimed.
2. Lab: activate Mode Port, pick a source, open CLI. Bar and highlights disappear; close CLI and verify they stay gone. Repeat with Panduan and exit to Mission.
3. Mission: complete 4/4, regress by adding unconnected client, delete it to return to 4/4. Repeat twice; IGA matches completion without requiring Evaluate. No additional XP on render or navigation. Active incident warning still has priority.
4. Budget -$50: attempt Router → Hubungkan → Wi-Fi → Smartphone. Verify visible rejection, no edge, no budget change. At -$40 a $10 link is allowed if compatible. Test Normal/Hard too.
5. Use Wi-Fi via Hubungkan, then enter Mode Port with Otomatis and connect Router LAN2 → Laptop ETH0. Verify Ethernet, never Wi-Fi. Repeat with a valid SFP pair and confirm Fiber.
6. At 1919×998 and narrow screens Iga label stays horizontal; long bubble text wraps completely.
7. Re-run v0.77.2 and v0.77.3 acceptance tests, including DHCP, XP, Chaos, and stars.

## Automated checks
Run `node tests/qa-v0.77.3.cjs` and `node tests/qa-v0.77.4.cjs`. These exercise selected extracted functions, not full DOM/browser workflows. JavaScript syntax validated with node --check. Frontend only; no backend change.
