# Clyde-Frontend Documentation

Web frontend for Clyde, a local Home Assistant MCP + API server running on the Pi.

## Sections

- [Overview](#overview)
- [Getting Started](#getting-started)
- [Architecture](#architecture)
- [Backend Integration](#backend-integration)
- [Deployment](#deployment)
- [Additional Docs](#additional-docs)

---

## Overview

Clyde-Frontend serves the UI for controlling rooms, lights, routines, and schedules via Clyde's HTTP API. It is exposed at `theboschresidence.com` through a Cloudflare tunnel and proxies browser requests to the local Clyde backend so the backend stays off the public internet.

---

## Getting Started

Bun is required (Node is intentionally not installed on the Pi).

```bash
bun install
bun dev               # dev server on :3000
bun run build         # production build
bun run start         # production server
bun run lint          # eslint
bun x tsc --noEmit    # typecheck
```

---

## Architecture

Next.js 16 App Router with TypeScript, styled-components, and Tailwind v4 (`@tailwindcss/postcss`, no config file).

| Path | Purpose |
|------|---------|
| `src/app/page.tsx` | Home page with floorplan + room controls |
| `src/app/friends/` | Friends page |
| `src/app/lights/` | Lights page: per-light control grouped by room, with pinning |
| `src/app/schedules/` | Schedules page |
| `src/app/chat/` | Chat page: runs Claude Code on the Pi to change this site |
| `src/app/api/clyde/[...path]/route.ts` | Server-side proxy to Clyde backend |
| `src/app/api/chat/[...path]/route.ts` | Streaming proxy to the chat runner (`CLYDE_CHAT_URL`, default `127.0.0.1:8766`) |
| `src/app/_components/Floorplan/` | Interactive SVG floorplan |
| `src/app/_components/RoomControls/` | Light + media controls per room |
| `src/app/_components/ScheduleManager/` | Schedule CRUD UI |
| `src/app/_components/Chat*/` | Chat view, session list, thread, tool rows, composer |
| `src/lib/chat/` | Chat runner client: fetchers, SSE hook with resume, event parsing, markdown subset |
| `src/app/_components/shared/` | Reusable UI primitives |
| `src/lib/clyde.ts` | Server-side Clyde API client |
| `src/lib/realtime/` | Websocket client + React context for live `room_state`, `room_dim`, `light_on`, `light_off`, and `light_pin` events |
| `src/lib/styledRegistry.tsx` | styled-components SSR registry |

---

## Backend Integration

Clyde runs at `http://localhost:8765` (started via `../Clyde/run`). Success responses return Pydantic models directly (e.g. `/api/status` → `{"status":"ready","service":"clyde"}`); errors return `{"error": "…"}` with a 4xx status.

| Caller | How to reach Clyde |
|--------|-------------------|
| Client components | `fetch('/api/clyde/<path>')` — hits the Next proxy |
| Server components / route handlers | Import from `@/lib/clyde`, calls `CLYDE_BACKEND_URL` directly |
| Realtime UI | Connects to `NEXT_PUBLIC_CLYDE_WS_URL` from `src/lib/realtime/RealtimeProvider.tsx` |

`CLYDE_BACKEND_URL` is set in `.env.local` (defaults to `http://localhost:8765`). `NEXT_PUBLIC_CLYDE_WS_URL` points at Clyde's websocket (`ws://localhost:8765/api/ws` locally, `wss://theboschresidence.com/api/ws` in production). Templates in `.env.example`. Never call `localhost:8765` from the browser — it is not on the tunnel.

---

## Deployment

- Backend: `../Clyde/run` on `:8765` (uvicorn).
- Frontend: `bun run build && bun run start` on `:3000`, managed by the `clyde-frontend.service` systemd unit.
- Public ingress: `cloudflared` tunnel `bosch-residence` routes `theboschresidence.com` → `localhost:3000`, except `/api/ws` (exact path) → Clyde `localhost:8765` so the realtime socket sits behind the same Cloudflare Access app. `mcp.theboschresidence.com` → Clyde for the Claude.ai connector; Access covers its `/api` path, `/mcp` uses Clyde's own OAuth. Config in `cloudflared/config.yml` (gitignored, symlinked from `/etc/cloudflared/config.yml`).
- Refresh after a deploy: `bun run build && systemctl restart clyde-frontend`.

---

## Additional Docs

| Document | Description |
|----------|-------------|
| [design.md](./design.md) | Design system and UI conventions: tokens, layout, components, accessibility, new-page checklist |
| [changelogs/](./changelogs/) | Version history and release notes |

---

*Last updated: v0.1.2*
