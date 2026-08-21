# Z Workroom integration status

## Done

- Baseline dependencies installed on `integration/z-workroom` with `npm ci`.
- Studio's server-side gateway proxy now gives explicit runtime deployment settings (`HERMES3D_GATEWAY_URL`, `HERMES3D_GATEWAY_TOKEN`, and `HERMES3D_GATEWAY_ADAPTER_TYPE`) precedence over stale persisted Studio settings.
- The runtime override supports the real `hermes-agent` direct JSON-RPC path, so a restarted/private deployment can reliably use its injected Tailscale gateway configuration without committing credentials.
- Existing direct-gateway capabilities confirmed in the repository: profile-backed office agents and chat, built-in Hermes kanban synchronization, and same-origin Studio WebSocket proxying.

## Proof

- TDD RED: with the precedence implementation temporarily absent, `npm run test -- --run tests/unit/studioUpstreamGatewaySettings.test.ts` failed because persisted `ws://localhost:18789` won over the expected runtime `wss://hermes-host.example:10000` / `hermes-agent` settings.
- TDD GREEN: the same targeted command passes all 3 tests after the minimal server settings change.
- Full unit suite: 1,186 passed; one environment-specific existing test could not create a Windows symlink (`EPERM` in `gatewayMediaRoute.test.ts`), so the canonical test command is not fully green on this host.
- `npm run typecheck`: passed.
- `npm run lint`: passed with 9 existing warnings and no errors.
- `npm run build`: passed; Next.js produced the `/office`, `/agents`, and API routes.
- `npm run smoke:dev-server`: passed (`OK 307` from a random local port).
- Browser interaction: Playwright Chromium navigated `/` to `/office`, closed onboarding through the real button, clicked `CHAT`, observed one rendered canvas, visible headquarters/chat controls, and no page exceptions. Screenshot: `C:/Users/aryav/AppData/Local/Temp/hermes3d-office.png` (local evidence only, not committed). Pixel check reported 1440x1000 with luminance range 16–231, confirming a non-blank rendered frame.
- Existing Playwright smoke: `npx playwright test tests/e2e/focused-smoke.spec.ts --reporter=line` passed.

## Next

- Verify the smallest missing concurrent-lane status behavior against representative real Hermes kanban/project payloads, then add it as a test-first vertical slice with browser checkpoints.
- Exercise the direct JSON-RPC connection against Z's private Tailscale endpoint when gateway URL/token are supplied by the deployment environment; keep the bearer token outside git.
- Replace the legacy port 8767 frontend route at deployment level after private Hermes3D startup persistence is configured and the live direct-gateway journey passes.

## Blocker

- This isolated checkout does not contain (and must not commit) Z's private Tailscale gateway URL/token, so live remote profile/chat/kanban verification cannot be performed from repository fixtures alone.
- Windows developer mode/symlink privilege is unavailable on this host, preventing one unrelated symlink-security unit test from setting up its fixture.
