# NET FORGE v0.80.7.56 — Timer & Event Listener Lifecycle
Base: v0.80.7.55. QA candidate; browser acceptance pending.

## Changes
- Device inspector: AbortController disposes input/change listeners when addon is replaced or inspector closes.
- GPU: one pending requestAnimationFrame chain; cancelled on FX Off/hidden document; restarted on visible/FX enabled. FX-off FPS display no longer updates continuously.
- Traffic guide: resolve pending animation promise on cancellation, cancel link-toast timeout and reject stale generation. This prevents orphaned async animation continuations.
- Packet telemetry: stop packet frame callback while tab hidden and restart when visible if required. Si Oyen poll and emergency audio skip hidden tabs.
- Autosave status only writes DOM text when status changes.
- Root, frontend, PWA deployment copies synchronized. Backend untouched.

## Tests
Run `node tests/qa-v0.80.7.56.cjs`. Tests extract actual functions and use mock frame scheduler and EventTarget. 100 inspector rebuilds and 100 animation cancellations tested. All 58 CJS suites executed: 54 pass, 4 fail. See results TXT. Known failures: baseline-v0807 (version), qa-v0.77.8 / qa-v0.77.9 (nfFeedLabel absent in mock), qa-v0.80.0 (inspector repair assertion). No assertions removed.

## Browser acceptance (pending)
- Open/close and switch device inspector 100 times; one input update per action; profile heap and detached DOM.
- Toggle FX Off/On repeatedly and hide/show tab; verify GPU rAF stops/restarts without duplicates.
- Run/cancel network tests repeatedly, close traffic toast, switch Lab/Mission; no stale toast or orphaned animation.
- Test packet telemetry when tab hidden/resumed, Si Oyen restore, Emergency timer, and audio.
- Run a 60-minute session, compare CPU/heap/timer counts at regular intervals; ensure XP/budget unchanged while idle.
- Verify all prior economy/graph/Chaos fixes and PWA update.

## Limitations
Not a global timer manager; other polling/observer paths remain. No browser profiling or backend integration performed. GPU loop still runs while FX enabled in unified canvas to provide FPS HUD. No claim that all runtime leaks or infinity bugs are resolved. DHCP audit A07 remains next. No QA Gemini certification.
