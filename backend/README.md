# Tycoon backend (starter)

This directory adds a Node.js/Express API with PostgreSQL persistence for the Tycoon app. It is a backend foundation, not a production deployment or payment integration.

## Implemented

- Email/username registration and login with bcrypt password hashes and signed bearer tokens.
- Persistent user profiles and Free/Plus plan metadata.
- Free normal-account limits: follow at most 200 accounts, receive at most 500 followers, and publish at most 3 Explore posts per UTC day.
- Explore post listing. Free posts are tagged with a `1x` reach multiplier; this is a ranking/configuration value, not a guaranteed view count.
- Plus list price is **₦1,200/month**. A Verified Member badge is reported only when both Plus is active and verification is approved.
- Basic security middleware, request-size cap, CORS allowlist, and API rate limiting.

## Not yet live / important limitations

- The existing React app is still a mock prototype and is not connected to this API. Its in-memory actions do not become protected until the frontend is migrated to call these endpoints.
- Plus checkout deliberately returns HTTP 503. No payments are taken, subscriptions cannot be activated, and there is no payment webhook until a provider is configured and webhook signatures are verified.
- Identity verification is not implemented. This backend does not request or store NIN/CAC data and will not award badges without a trusted approval process.
- Wallet, escrow, and orders are not wired up. Do not treat demo wallet values or orders in the frontend as real money operations.
- The 3-post daily quota is UTC-based. Change to the intended business timezone if product policy requires a local-day boundary.
- Run a security review, add automated tests, configure secrets/backups/monitoring, and use managed production PostgreSQL before launch.

## Local setup

1. Install Node.js 20+ and PostgreSQL.
2. From this directory, copy `.env.example` to `.env`; set a private random `JWT_SECRET` (32+ characters) and your `DATABASE_URL`.
3. Run `npm install`.
4. Run `npm run db:generate` then `npm run db:migrate`.
5. Run `npm run dev`. The API listens on port 4000 by default.

Never commit `.env` or production credentials. Deploy using environment variables from your hosting provider.

## API overview

- `GET /health`
- `POST /auth/register` — `{ email, username, password, accountType?: "normal" | "seller" }`
- `POST /auth/login` — `{ email, password }`
- `GET /me` — requires `Authorization: Bearer <token>`
- `GET /plans`
- `POST /subscriptions/plus/checkout` — authenticated; returns 503 until payments are configured
- `GET /verification/status` — authenticated
- `POST /follows/:userId` and `DELETE /follows/:userId` — authenticated
- `POST /posts` — authenticated; `{ body }`
- `GET /posts/explore?limit=20&cursor=<postId>`

All endpoints are a starter contract; connect and adapt the frontend before relying on them. API errors use JSON `{ "error": "..." }` responses.
