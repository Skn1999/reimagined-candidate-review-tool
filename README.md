# Setup

Requirements: Node 18+ (tested on Node 22).

```bash
npm install
npm run dev
```

This starts two things:

- **Mock API** on http://localhost:4000 (`npm run api` to run alone)
- **Frontend** (Vite + React, plain JavaScript) on http://localhost:5173 (`npm run web` to run alone)

The Vite dev server proxies `/api/*` to the mock API, so use relative URLs like `fetch("/api/candidates")` in the frontend.

Open http://localhost:5173 — you should see a hello-world page confirming the API is reachable.

## What's in here

```
BRIEF.md            ← the assignment. Start here.
SUBMISSION.md       ← template for your writeup (required)
AI_USAGE.md         ← template for your AI usage log (required)
src/                ← your frontend. The current content is a throwaway starting point.
server/             ← the mock API. Read it if you like; don't remove its intentional flakiness.
scripts/            ← the data generator (for reference only; data.json is committed)
```

## Notes

- The API fails every 5th request on purpose. This is part of the assignment, not a bug.
- Data writes are in-memory; restarting `npm run api` resets everything.
- You may add any npm packages you want.
