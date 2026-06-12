@AGENTS.md

# AI Portfolio Website

AI-powered portfolio site that uses Claude as the brain for 3 conversational bots.

## Quick Start

```bash
npm run dev -- --port 3456
```

Opens at http://localhost:3456. Port 3000 is taken by another project (snappy-cut-website).

## Tech Stack

- Next.js 16 (App Router, Turbopack) + TypeScript
- Tailwind CSS (custom dark theme, glassmorphism)
- Recharts for portfolio visualization
- Anthropic Claude API (claude-sonnet-4-5) for AI features
- localStorage for data persistence

## Key Architecture

### 3 AI-Powered Bots
All use `/api/chat` route which proxies to Claude API:
- **SetupBot** (`src/components/SetupBot.tsx`) — first-run profile setup (name, title, bio, GitHub username). Uses [VALID]/[RETRY] tagging system.
- **AddProjectBot** (`src/components/AddProjectBot.tsx`) — 9-step project recording flow. Same [VALID]/[RETRY] pattern.
- **AiChat** (`src/components/AiChat.tsx`) — visitor-facing chat that knows the user's full portfolio context.

### API Route
`src/app/api/chat/route.ts` — CRITICAL: model must be `"claude-sonnet-4-5"` (no date suffix). Other formats 404 on this account.

### GitHub Integration
`src/lib/github.ts` — fetches public repos, auto-categorizes them, computes language/activity stats. GitHub username: `marwinbalandanacceternity-bit`.

### Data
`src/lib/portfolio-store.ts` — localStorage-based. Stores UserProfile and PortfolioEntry[]. GitHub repos are merged on each load.

## Environment

`.env.local` contains `ANTHROPIC_API_KEY`. The key is already set.

## Known Issues / Notes

- `Github` icon doesn't exist in the installed lucide-react version — use `GitBranch` instead.
- Chat containers need `h-screen` + `min-h-0` on flex parents to scroll properly (not `min-h-screen`).
