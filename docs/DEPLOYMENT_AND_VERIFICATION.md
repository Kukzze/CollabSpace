# GitCollab — Deployment & Verification Guide

## 1. Deployment Topology

- **Frontend (Vercel `gitcollab`):** root directory `client`, Vite build output `dist/`, and the SPA rewrite in `client/vercel.json`. Keep `VITE_API_BASE_URL` pointed at the existing API URL.
- **API (Render Free, Ohio):** root directory `server`, `server/Dockerfile`, start command `npm run db:migrate:deploy && npm run start`, health check `/health/ready`. Architecture jobs run as bounded API requests and require no Redis or background worker.
- The zero-cost Architecture path needs `DATABASE_URL`, `GEMINI_API_KEY`, `GEMINI_MODEL`, and `GEMINI_EMBEDDING_MODEL` on the server. Keep the Gemini key off Vercel. With no Redis, rate limits are process-local and realtime delivery is single-instance.
- `start:demo` and the dedicated worker commands remain available for local use and legacy Redis jobs. GitHub event, integration sync, recovery, and optional notification workers are separate features; running them in production needs additional worker/queue infrastructure and is outside the zero-cost Architecture topology.

## GitHub-only authentication

GitHub OAuth uses the existing `GITHUB_OAUTH_REDIRECT_URI` callback and one-use, expiring server-side OAuth state. The callback posts its result only to the configured client origin, and the popup checks the API origin before accepting the result. A signed-in user can connect GitHub through the account menu. If an unlinked legacy account matches a verified GitHub email, the attempt stops with an administrator-assisted resolution message. GitHub identities are never attached from email matching alone, and legacy user data is preserved. Keep the existing integration encryption key unchanged.

## 2. Verification Checklist

- [ ] `GET /` loads GitCollab homepage without redirecting to `/login` or `/onboarding`.
- [ ] `GET /facebook/react` loads Architecture without signing in.
- [ ] `GET /facebook/react/issues/1` loads public Context without signing in.
- [ ] `GET /issues` and `GET /profile` offer **Continue with GitHub** when unauthenticated, and load personalized data after GitHub OAuth.
- [ ] `GET /health/ready` returns `200 OK` on Render.
