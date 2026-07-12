# PlayO

An Nx monorepo for PlayO — court rental, open play clubs, memberships, and gym access.

![PlayO homepage screenshot](docs/screenshot.jpg)

## Structure

```
apps/
  web/     Next.js + shadcn/ui frontend
  api/     Express + Supabase backend
libs/
  shared-types/  TypeScript types shared by web and api
```

## Environment variables

Each app has its own `.env.example` — copy it to `.env` and fill in the values:

```bash
cp apps/web/.env.example apps/web/.env
cp apps/api/.env.example apps/api/.env
```

- `apps/web/.env` — URL of the API server (`NEXT_PUBLIC_API_URL`)
- `apps/api/.env` — server port, allowed CORS origin, and Supabase project URL/service role key

## Getting started

```bash
npm install

# Backend: start local Supabase (needs Docker), then the API
npx supabase start
cp apps/api/.env.example apps/api/.env   # fill in SUPABASE_SERVICE_ROLE_KEY from `supabase start` output
npx nx seed api                          # load clubs/courts/blogs seed data
npx nx dev api

# Frontend
cp apps/web/.env.example apps/web/.env
npx nx dev web

# Or run everything in parallel
npm run dev
```

Other workspace-wide commands: `npm run build`, `npm run lint`, `npm run typecheck`.

## Deploying (VPS + Traefik)

`docker-compose.yml` builds and runs `web` and `api` as separate containers.
`web` is routed through Traefik on `${DOMAIN}` (HTTP -> HTTPS redirect + Let's
Encrypt, matching the labels convention below); `api` stays off the public
network and is only reachable by `web` over the internal `playo` docker
network, since all API calls currently happen server-side from Next.js.

Prerequisites on the VPS:
- Traefik already running with a `letsencrypt` certresolver configured
- An external docker network named `playo` that both Traefik and this stack join

```bash
docker network create playo   # skip if it already exists
cp .env.example .env          # fill in DOMAIN, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
docker compose up -d --build
```

To update after a code change: `docker compose up -d --build`.

## Adding shadcn components

Run this from `apps/web`:

```bash
npx shadcn@latest add button
```

This places the ui components in `apps/web/components`.

## Using components

```tsx
import { Button } from "@/components/ui/button";
```
