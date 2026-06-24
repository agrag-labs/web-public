# web-public

Public-facing pnpm monorepo containing the marketing site and developer documentation for agrag-labs.

## Workspace structure

```
apps/
  marketing-web/   Next.js 15 public marketing site (brand-neutral)
  dev-docs/        Astro + Starlight developer documentation
packages/
  brand-tokens/    Shared design tokens (@agrag-labs/brand-tokens)
```

## Prerequisites

- Node ≥ 22
- pnpm 9.15.0 (`corepack enable && corepack prepare pnpm@9.15.0 --activate`)

## Setup

```bash
pnpm install
```

## Development

```bash
# Start all apps in parallel
pnpm dev

# Start individual apps
pnpm --filter @agrag-labs/marketing-web dev   # http://localhost:3000
pnpm --filter @agrag-labs/dev-docs dev        # http://localhost:4321
```

## Build

```bash
pnpm build
```

## Type checking

```bash
pnpm typecheck
```

## Brand configuration

The marketing site is brand-neutral. All user-visible text comes from environment variables.
Copy `.env.example` to `.env.local` in `apps/marketing-web/` and set the variables:

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_SERVICE_NAME` | `Platform` | Product name |
| `NEXT_PUBLIC_TAGLINE` | `Build something great.` | Hero tagline |
| `NEXT_PUBLIC_DESCRIPTION` | `A modern cloud platform.` | Meta description |
| `NEXT_PUBLIC_PRIMARY_DOMAIN` | `example.com` | Primary domain |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | `support@example.com` | Support contact |
| `NEXT_PUBLIC_TWITTER_HANDLE` | _(empty)_ | Twitter/X handle |
| `NEXT_PUBLIC_GITHUB_URL` | _(empty)_ | GitHub org URL |

## Deployment

Both apps are configured for Cloudflare Pages deployment (placeholder configuration included).

## Tech stack

- **pnpm** 9.15.0 workspaces + **Turborepo** 2.x
- **Next.js** 15.1.3 + **React** 19 (marketing site)
- **Astro** 6.4.6 + **Starlight** 0.30.3 (documentation)
- **Tailwind CSS** 3.4
- **TypeScript** 5.7.2
