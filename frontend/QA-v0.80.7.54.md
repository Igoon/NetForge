# NET FORGE v0.80.7.54 — Reward Ledger & Cosmetic Wallet

QA Candidate; browser acceptance pending. Base v0.80.7.53. Backend unchanged.

## Implementation
- Canonical local record `netforge.reward.ledger.v1`: lifetime XP, spendable XP, stars, owned cosmetics, claim IDs, last 256 journal entries.
- Reward IDs required; classic mission, validator, achievements, office incident and emergency award paths supply explicit IDs. Repeated IDs are rejected even when their journal entry has aged out. 50,000 claim cap fails closed rather than forgetting claims.
- Purchases persist ownership and debit in one localStorage write, validate catalog prices, and never reduce lifetime XP. Legacy XP keys are compatibility mirrors only. No official server XP changes.
- Migration preserves lifetime XP and known cosmetics, estimates remaining wallet conservatively as minimum of old wallet (if present) and lifetime XP less known cosmetic costs; if lifetime key absent, uses former 100 XP starter balance as ceiling. Fresh account: lifetime 0, spendable 100. Old spending history is unavailable; no refund or reconstruction of previous inflation.
- Reward XP increment capped by lifetime XP ceiling. Storage errors or corrupt ledger fail closed; no automatic reset. A separate pre-existing incident claim may be persisted before a ledger write fails, so reward recovery in that case is not guaranteed.
- Cross-tab notifications refresh UI but do not guarantee atomic read-modify-write across tabs. Local storage is not tamper-proof. No server authority. Journal is bounded, not a full permanent audit log. Existing legacy milestone flags remain in use. Old external callers of NetForgeAddXP must provide an ID.

## Automated checks
Run `node tests/qa-v0.80.7.54.cjs`. Actual result: PASS. All 56 .cjs suites run: 52 passed, 4 failed. See QA-v0.80.7.54-results.txt. Existing failures: baseline-v0807 (old fixed version), qa-v0.77.8 and qa-v0.77.9 (nfFeedLabel missing in mocks), qa-v0.80.0 (repair charge assertion remains unresolved). Prior emergency and Chaos priority tests updated for explicit transaction ID and changed award call, not removed. Syntax checks passed for changed scripts and service worker. Root/frontend/pwa copies of changed scripts identical.

## Browser acceptance (not run)
1. Record lifetime and wallet; buy Matrix (50); only wallet decreases, ownership persists.
2. Earn office reward (25); both increase by actual credited amount; debit is not refunded.
3. Hard reload and switch workspace; all values stable.
4. Equip owned item repeatedly; no extra charge.
5. Retry same incident or emergency; no duplicate XP/stars.
6. Attempt unaffordable purchase; no change.
7. Migrate existing cosmetics and check level remains the same; compare conservative wallet calculation.
8. Simulate storage failure and corrupt ledger; no unauthorized award or purchase.
9. Verify badge, cache, official XP, mission, DHCP and Chaos regression paths.
10. Test concurrent tabs separately (known limitation), then continue budget/import/Undo work in v0.80.7.55.
