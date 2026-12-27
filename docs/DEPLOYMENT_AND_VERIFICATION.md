# Deployment and verification

This guide describes the deployment files in this repository. It does not confirm that a particular hosting account or live deployment is configured.

## Deployment topology

### Render Blueprint

The root `render.yaml` defines one Docker web service, one PostgreSQL database, and one Redis Key Value service in the Singapore region. `Dockerfile.render` builds the client and server into one image. At startup the container applies Prisma migrations and runs `npm run start:demo`, which supervises the API and the GitHub, recovery, integration-sync, and RepoAtlas workers together.

The Blueprint's web service is configured on Render's `free` plan. Plan availability, limits, and pricing can change; review the current Render dashboard before creating or changing services. The configured Key Value service is non-persistent, so it must not be treated as durable storage. PostgreSQL is the durable source of application state.

### Local Docker Compose

`docker compose --profile app up --build` starts PostgreSQL, Redis, the API, the client, and the GitHub, recovery, integration-sync, and RepoAtlas workers as separate containers. Add `--profile email` only when SMTP is configured and invitation email processing is wanted.

## Environment configuration

Set values and secrets in the hosting provider, not in a Docker build argument or the client bundle. GitHub, integration, and AI settings are required only for the corresponding features.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `REDIS_URL` | Redis connection string for realtime and queued jobs |
| `JWT_SECRET` | Session token signing secret |
| `CLIENT_ORIGIN` | Allowed browser origin; Render's Blueprint points this to its web service URL |
| `APP_BASE_URL` | Public app URL used in links |
| `GITHUB_OAUTH_CLIENT_ID` | GitHub OAuth App client ID |
| `GITHUB_OAUTH_CLIENT_SECRET` | GitHub OAuth App secret |
| `GITHUB_OAUTH_REDIRECT_URI` | OAuth callback URL, ending in `/auth/github/callback` |
| `GITHUB_WEBHOOK_SECRET` | Signature verification for GitHub webhooks |
| `INTEGRATION_ENCRYPTION_KEY` | Encryption key for stored provider credentials; retain it across deploys |

The Render Blueprint generates `JWT_SECRET` and `INTEGRATION_ENCRYPTION_KEY`. Add GitHub OAuth and webhook values in Render after creating the services. Set the OAuth App callback URL to the deployed API's `/auth/github/callback` endpoint. The Render web service serves both the client and API from the same origin.

Architecture enhancement is optional. Set server-side `ARCHITECTURE_AI_API_KEY` to enable DeepSeek summaries; `ARCHITECTURE_AI_PROVIDER` and `ARCHITECTURE_AI_MODEL` have defaults in the application. `GEMINI_API_KEY` is for separate project analysis and does not enable RepoAtlas enhancement. Never expose either provider key to the browser.

Provider integrations and email notifications need their own OAuth or SMTP configuration. Missing optional credentials should leave those integrations unavailable; do not use production credentials in local development.

## Verification checklist

After deployment, confirm:

- [ ] `/` loads the GitCollab home page.
- [ ] A public route such as `/facebook/react` loads on a fresh navigation and browser refresh.
- [ ] A public issue route such as `/facebook/react/issues/1` loads its issue context.
- [ ] `/context` opens the issue context lookup.
- [ ] `/issues` and `/profile` show the GitHub sign-in path when signed out.
- [ ] GitHub OAuth completes and returns to the configured client origin.
- [ ] `/health/ready` returns `200` when PostgreSQL is ready.
- [ ] Render logs show the API and required workers started; no secret values appear in logs.
- [ ] Architecture generation succeeds for a public repository and the resulting snapshot identifies its commit.
- [ ] GitHub webhook deliveries are accepted only with the configured signature and do not create duplicate activity when redelivered.

For a focused local check, follow [the testing guide](testing.md). For RepoAtlas API access, AI fallback, and generation limits, see [repository architecture](repository-architecture.md).
