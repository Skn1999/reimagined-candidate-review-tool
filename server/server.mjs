// Mock recruitment API for the assignment.
// Run: npm run api   (or `npm run dev` to run API + frontend together)
//
// Intentional behaviours you should NOT "fix" by editing this file:
//   * Every 5th API request fails with a 500 — handle it in your UI instead.
//   * Responses have 100–600 ms of latency.
//   * Writes are kept in memory only; restarting the server resets all data.

import express from "express";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 4000;

const raw = JSON.parse(readFileSync(join(__dirname, "data.json"), "utf8"));
const job = raw.job;
let candidates = raw.candidates.map((c) => ({ ...c }));

const app = express();
app.use(express.json());

// --- flakiness: every 5th request to /api/* fails ---
let requestCount = 0;
app.use("/api", (req, res, next) => {
  requestCount++;
  const fail = requestCount % 5 === 0;
  const latency = 100 + Math.floor(Math.random() * 500);
  setTimeout(() => {
    if (fail) {
      res.status(500).json({ error: "internal_error", message: "Something went wrong on our side. Please retry." });
    } else {
      next();
    }
  }, latency);
});

app.get("/api/job", (req, res) => {
  res.json(job);
});

// GET /api/candidates?page=1&pageSize=25&stage=in_review
// Full form_answers are only returned by the detail endpoint.
app.get("/api/candidates", (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const pageSize = Math.min(50, Math.max(1, parseInt(req.query.pageSize, 10) || 25));
  const stage = req.query.stage;

  if (stage && !job.stages.includes(stage)) {
    return res.status(400).json({ error: "invalid_stage", message: `Unknown stage '${stage}'. Valid stages: ${job.stages.join(", ")}` });
  }

  let items = stage ? candidates.filter((c) => c.stage === stage) : candidates;
  const total = items.length;
  const start = (page - 1) * pageSize;
  items = items.slice(start, start + pageSize).map(({ form_answers, ...summary }) => summary);

  res.json({ items, total, page, page_size: pageSize });
});

app.get("/api/candidates/:id", (req, res) => {
  const candidate = candidates.find((c) => c.id === req.params.id);
  if (!candidate) return res.status(404).json({ error: "not_found", message: `No candidate with id '${req.params.id}'` });
  res.json(candidate);
});

// PATCH /api/candidates/:id   body: { "stage": "interview" }
app.patch("/api/candidates/:id", (req, res) => {
  const candidate = candidates.find((c) => c.id === req.params.id);
  if (!candidate) return res.status(404).json({ error: "not_found", message: `No candidate with id '${req.params.id}'` });

  const { stage } = req.body || {};
  if (!stage || !job.stages.includes(stage)) {
    return res.status(400).json({ error: "invalid_stage", message: `Body must include a valid stage. Valid stages: ${job.stages.join(", ")}` });
  }
  candidate.stage = stage;
  res.json(candidate);
});

app.listen(PORT, () => {
  console.log(`Mock recruitment API listening on http://localhost:${PORT}`);
  console.log(`Try: curl http://localhost:${PORT}/api/job`);
});
