# Reelhouse: one account, one screen

A Next.js sample app that stops account sharing with Descope. When someone signs in to an
account on a new device, every other session for that account is revoked, and the old
screen is sent back to the sign-in page with an explanation.

The whole rule lives in the Descope flow (a **Revoke Other Sessions** step). The app adds no
session tracking, WebSockets or revocation calls of its own.

## How it works

1. The sign-in flow authenticates the user with an email OTP code.
2. Before the flow ends, the **Revoke Other Sessions** step revokes every other session of
   that user.
3. The old screen's refresh token is now invalid. The next time the Descope SDK refreshes
   (shortly before the session token expires, or when the window regains focus), the refresh
   fails and the SDK clears the session.
4. `SessionGuard` sees the session disappear without a sign-out click and redirects to
   `/sign-in?reason=signed-in-elsewhere`, which explains what happened.

The longest delay is one session-token lifetime. Switching back to the old window triggers a
refresh straight away, so you usually see the result immediately.

## Descope setup

1. **Create a project** in the Descope console and copy its Project ID.
2. **Set up email OTP.** In Authentication Methods, make sure OTP over email is enabled.
3. **Build the flow.** Open (or create) the `sign-up-or-in` flow and make it use email OTP.
   Then add the **Revoke Other Sessions** action after the step that verifies the code and
   before **End**. Leave **Session Types** empty to revoke every other session.
4. **Shorten the session token** in Project Settings > Session Management, to about
   2 minutes for the demo. This sets the longest delay before an old screen is signed out.
5. If you use a flow ID other than `sign-up-or-in`, put it in `NEXT_PUBLIC_DESCOPE_FLOW_ID`.

If the project has more than one sign-in flow, each one needs the Revoke Other Sessions step.

## Run it

```bash
cp .env.local.example .env.local   # then add your Project ID
npm install
npm run dev
```

Open http://localhost:3000.

## Test the scenario

You need one user account and two browser contexts that don't share storage: a normal window
and a private window, or two different browsers. Two tabs in the same window share one session.

1. In window A, sign in and open the catalogue.
2. In window B, sign in with the same email.
3. Switch back to window A. Focusing it triggers a refresh, so it is redirected to the sign-in
   page with the "This screen was signed out" message. If you stay in window A without
   switching focus, it happens when the session token next refreshes (at most one
   session-token lifetime).

Negative check: sign in with a different email in window B. Window A stays signed in.

## Files

| File | What it does |
| --- | --- |
| `app/layout.tsx` | Wraps the app in Descope's `AuthProvider`. |
| `proxy.ts` | Protects `/browse` with `authMiddleware`. `skipRefreshTokenValidation` makes protected pages require a valid session token, because a revoked refresh token still has a valid signature. |
| `app/sign-in/SignInPanel.tsx` | Renders the Descope flow and the signed-out notice. |
| `components/SessionGuard.tsx` | Detects a revoked session and redirects with the reason. Refreshes on window focus. |
| `app/browse/page.tsx` | The protected page: a static list of shows and a sign-out button. |

## Versions

Next.js 16.4.6, React 19.3.1, `@descope/nextjs-sdk` 0.16.28.
