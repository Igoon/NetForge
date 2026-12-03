# NET FORGE v0.80.7.57 — DHCP Engine & Graph Identity
Base: v0.80.7.56. QA candidate; no browser or Gemini certification.

## Changes
- DHCP host range uses non-wrapping integer arithmetic. Conventional DHCP pool disabled for /31 and /32; the existing maximum pool range remains 65,537 usable addresses (last-first <= 65536).
- Preserve valid sticky leases globally before assigning new addresses. Normalize numeric IPv4 reservations, including leading-zero spelling, to avoid equivalent-address collisions. No simulated lease when disconnected or router DHCP disabled.
- Cache DHCP router/lease snapshot keyed by relevant configuration and topology, graph object/array identity and difficulty. Build connected components with a visited set, evaluating each edge once per cache rebuild. Cache hits still calculate a fingerprint, O(V+E), rather than traversing the graph repeatedly. No new VLAN/DHCP relay semantics.
- Existing Fiber cable validation uses SFP capability, not unused SFP port count. Connection creation continues to require available ports.
- Classic Lab import preserves valid saved nextId and checks ID bounds; classic-to-unified resume preserves nextId where present. Existing unified validation for IDs and UIDs retained. No migration to independent immutable display numbers; ordinal display labels may still shift on deletion or reorder.
- Version metadata, badge asset and service worker updated on root, frontend and PWA. Backend untouched.

## Tests
`node tests/qa-v0.80.7.57.cjs` passes with extracted actual functions and mock connectivity/DOM. Covers upper IPv4 range, /31 /32, exhaustion, equivalent static IP spelling, cache reuse and invalidation on link/DHCP/subnet changes, sticky overlapping pools, JSON reload, 80-node cyclic graph, installed Fiber link, classic import high-water ID.
Full root regression: 55 of 59 suites pass, four existing failures remain: baseline-v0807.cjs (exact historical version), qa-v0.77.8.cjs and qa-v0.77.9.cjs (missing nfFeedLabel in mock), qa-v0.80.0.cjs (repair inspector assertion). See results text. No assertions removed.

## Browser acceptance pending
1. Connect several DHCP clients, verify uniqueness across repeated inspector reads, navigation and reload.
2. Test 255.255.255.249/29 and /30, /31, /32; no network/broadcast/out-of-subnet leases.
3. Change Wi-Fi credentials, router DHCP enable/disable, link state and subnet; ensure leases and gateway refresh.
4. Verify Fiber link with occupied SFP ports remains active; unplug/disable and reconnect.
5. Save Guided Lab, resume, compare device IDs, cable UIDs, nextId; add new device without ID reuse. Check display numbering separately.
6. Verify previous Chaos, XP, budget and runtime fixes.

## Limitations
No browser profiling or integrated backend tests. Global IP uniqueness across separate connected components is retained from prior gameplay policy. Cache fingerprint cost not benchmarked in browser. Legacy classic-to-unified conversion may regenerate cable UID and display labels may still change; do not treat identity work as complete. Large pool limit retained. Back up browser localStorage before upgrade.
