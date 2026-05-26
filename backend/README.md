# TCGping Backend Contract

The current Expo app uses in-memory prototype data. Public launch requires a real backend before users can rely on accounts, pings, marketplace listings, ratings, and moderation.

This folder defines the initial Postgres schema for the production backend. It is written to work with Neon, Supabase, Render Postgres, or another managed Postgres provider.

## Core Services Needed

- Authentication and profile storage
- Store search and geospatial restock pings
- Front-door line-forming alerts before a retail store opens
- In-stock item location indicators for shelf pickup vs behind-counter purchase
- Ping confidence votes and restock event aggregation
- Marketplace listings, images, and completed transactions
- Transaction-gated ratings and review history
- Friend relationships
- Reports, moderation status, and audit trails
- Media storage for listing photos

## Minimum API Surface

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/password-reset`
- `GET /stores?lat=&lng=&radius=`
- `POST /pings`
- `POST /pings/:id/votes`
- `GET /restock-insights?storeId=`
- `GET /listings`
- `POST /listings`
- `POST /transactions/:id/complete`
- `POST /transactions/:id/rating`
- `POST /reports`

## Launch Note

Do not launch publicly with local-only data. The marketplace and ratings features need server-side validation so users can only rate completed transactions and so listings can be moderated.
