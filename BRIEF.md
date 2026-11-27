# Design Engineer Assignment — Candidate Review Tool

Thanks for taking the time to work on this. Please read this whole document before starting — especially the part about scope.

## The business case

A recruiter at a mid-size company is hiring for one open position: **Design Engineer**. The role has received **150 applications**, and more arrive every day. Right now the recruiter has no tooling — just a spreadsheet export — and reviewing applicants is slow and frustrating.

Your task: **design and build the interface the recruiter uses to work through these applications.**

Think about what a recruiter actually needs to do in a day:

- Get an overview: how many applicants, where are they in the process, where is work piling up?
- Browse and find candidates, and open a profile to read their application form answers.
- Judge a candidate from imperfect information — some applicants left form answers blank, some have missing or oddly formatted contact details, and answers vary wildly in length and quality.
- Move candidates through the hiring stages (`applied → in_review → interview → offer`) as they progress.
- Trust the tool — even though the API behind it is unreliable (see below).

How the recruiter navigates all of this — what the screens are, what is one click away versus three, what happens when data is missing or a request fails — **is yours to design.** We are deliberately not giving you mockups. If you sketch or design in Figma (or anywhere else) before or while building, include those files or exports in your submission; we'd love to see them.

## Scope: read this carefully

**This brief intentionally contains more work than fits in the time budget.** We do not expect a finished product, and completeness is not what we evaluate. Choosing what to build well, what to stub, and what to skip entirely — and being able to explain why — is a core part of the assignment. A polished, well-reasoned slice beats a broad, shallow one.

**Time budget: ~10 hours, including the writeups.** Writing `SUBMISSION.md` and `AI_USAGE.md` is part of the work, not extra on top — plan time for them. Please don't significantly exceed the budget. When you run out of time, stop, and tell us in your writeup what you would do next.

**Work the way you would on a real project.** Apply the professional practices you normally would — testing, accessibility, clean commits, whatever "good work" means to you — but scope them with the same prioritization as everything else. We are not looking for full test coverage in 10 hours. We are interested in *which* practices you chose to apply here and why, so mention that reasoning in your writeup.

## The mock API

Everything runs locally, no accounts or keys needed. See `README.md` for setup. The API gives you:

| Endpoint | Description |
|---|---|
| `GET /api/job` | The job, including its stages and form questions |
| `GET /api/candidates?page=&pageSize=&stage=` | Paginated candidate summaries (max page size 50), optional stage filter |
| `GET /api/candidates/:id` | Full candidate profile including form answers |
| `PATCH /api/candidates/:id` | Update a candidate's stage. Body: `{ "stage": "interview" }` |

Things you will run into, on purpose:

- **The API fails every 5th request** with a 500 and adds random latency. Do not edit the server to remove this. How your UI deals with an unreliable backend is something we specifically want to see — and we'll ask you to explain how you decided to handle it.
- **The data is imperfect.** Missing emails and phones (a few candidates have no contact info at all), inconsistent phone and salary formats, blank form answers, raw ISO timestamps, and machine-style stage names like `in_review`. The API won't clean these up for you.
- **Writes are in-memory.** Restarting the server resets all data — that's fine and expected.

## Rules of the game

- **React + JavaScript** (the scaffold is set up with Vite; restructure it however you like — we use plain JS, not TypeScript, so please stick to JS). Any additional libraries are fine — choosing them well is part of the job. No authentication is needed.
- **AI tools are encouraged.** We use Claude Code and similar tools heavily and want colleagues who use them well. Use whatever you like — but document it (see below). Using AI is not a shortcut we penalize; using it *without judgment* is what we'd notice.
- Don't spend your hours on pixel-perfect visual polish. We care more about interaction quality, sensible components, and how the UI behaves in unhappy paths than about beauty. (Though if visual craft is your strength, feel free to let it show where it's cheap.)

## What to submit

Return the whole folder (zipped) containing:

1. **Your working code** — runnable with the same `npm install && npm run dev` flow.
2. **`SUBMISSION.md`** (template provided) — the most important document. It covers: what you prioritized and why, key design and technical decisions with their tradeoffs, issues you ran into, how you handled the flaky API, and what you would do next with more time and resources.
3. **`AI_USAGE.md`** (template provided) — how you used AI tools: where they accelerated you, and examples of AI output you accepted vs. rejected or reworked, and why. It's fine to have the AI tool itself help maintain this log as you go.
4. **Exported AI chat history** — export the conversations you had with AI tools during the assignment and include them in the folder (e.g. a `chats/` directory). Most tools support export: Claude Code session logs, ChatGPT/Claude.ai chat exports, Cursor history, or even copy-pasted text files. Don't clean them up — messy, real conversations are fine and expected. If a tool gives you no way to export, just say so in `AI_USAGE.md`.
5. **Design artifacts, if any** — Figma links/exports, sketches, photos of paper — whatever you produced.

We read `SUBMISSION.md` first, before the code. Write it for a colleague, not for a jury — plain and honest beats polished and vague. There are no trick questions in this assignment and no single correct solution; we're interested in how you think.

Questions during the assignment are welcome — ask us anything that a colleague could unblock in two minutes.
