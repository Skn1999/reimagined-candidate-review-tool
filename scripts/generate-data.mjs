// Deterministic data generator for the assignment mock API.
// Run: node scripts/generate-data.mjs  (writes server/data.json)
// Candidates: you do NOT need to run or read this — server/data.json is committed.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

// --- tiny seeded PRNG (mulberry32) so output is reproducible ---
function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(20260818);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const chance = (p) => rand() < p;

const FIRST = ["Aino","Mikko","Sofia","Juho","Emma","Onni","Ella","Eetu","Aada","Leo","Venla","Elias","Iida","Oliver","Helmi","Väinö","Nea","Anton","Siiri","Daniel","Sara","Niko","Linnea","Samuel","Alisa","Joona","Vilma","Kasper","Ronja","Matias","Katja","Tuomas","Laura","Ville","Hanna","Petteri","Noora","Jesse","Milla","Aleksi","Emilia","Lauri","Julia","Otso","Anni","Roope","Minea","Arttu","Pihla","Konsta","Marta","Igor","Yusuf","Priya","Chen","Fatima","Andrei","Zofia","Marek","Ingrid"];
const LAST = ["Korhonen","Virtanen","Mäkinen","Nieminen","Hämäläinen","Laine","Heikkinen","Koskinen","Järvinen","Lehtonen","Lehtinen","Saarinen","Salminen","Heinonen","Niemi","Heikkilä","Kinnunen","Salonen","Turunen","Salo","Laitinen","Tuominen","Rantanen","Karjalainen","Jokinen","Mattila","Savolainen","Lahtinen","Ahonen","Ojala","Nowak","Petrov","Khan","Sharma","Wang","Al-Amin","Ivanov","Kowalska","Novák","Johansson"];

const QUESTIONS = [
  { id: "q_motivation", label: "Why are you interested in this role?" },
  { id: "q_project", label: "Tell us about a project you are proud of." },
  { id: "q_salary", label: "What are your salary expectations?" }
];

const MOTIVATION = [
  "I have followed your company for a while and the mission of making recruitment more human really resonates with me.",
  "Looking for a role where design and engineering meet. This seems like exactly that.",
  "A former colleague recommended your team very highly.",
  "I want to work on a product with real users instead of agency projects.",
  "Honestly, I am mostly interested in working with AI tooling in a real product context. The role description matched.",
  "I enjoy owning features end to end and your posting emphasises exactly that kind of ownership.",
  "Interested.",
  "The tech stack matches my experience and Pasila is close to where I live.",
  "After five years of consulting I want to go deep on one product. Your component library work sounds like the right challenge — I have opinions about design tokens and I would love to put them to use somewhere they compound over time.",
  "I am relocating to Helsinki this autumn and searching for a product company with a strong design culture."
];
const PROJECT = [
  "I rebuilt our design system from scratch, cutting new-feature UI work by roughly a third. The hard part was migration, not the components.",
  "A dashboard for a logistics client. 40+ screens, I did both the Figma work and the React implementation.",
  "My proudest work is an accessibility overhaul of a public sector service — WCAG AA across 60 views.",
  "I built an internal tool that our support team still uses daily, three years later.",
  "See my portfolio.",
  "A React component library used by four product teams. I owned API design, docs and versioning.",
  "I prototyped an AI-assisted form builder in a hackathon; it later shipped as a real feature.",
  "Led the frontend of a booking platform rewrite from AngularJS to React. Shipped incrementally with zero downtime, which required a strangler-pattern setup I designed.",
  "A data-heavy admin interface where I introduced virtualised tables and cut load times from 6s to under 1s.",
  "I designed and coded my wedding website. Small, but every detail is mine."
];
const SALARY = [
  "4500 €/month",
  "4200-4800 depending on the total package",
  "Around 55k per year",
  "negotiable",
  "5 000 euros",
  "My current salary is 4300 and I expect a raise.",
  "4.5k",
  "Open to discussion, equity matters to me",
  "60 000 EUR annually",
  "4600€"
];
const ANSWER_POOLS = { q_motivation: MOTIVATION, q_project: PROJECT, q_salary: SALARY };

const STAGES = ["applied", "in_review", "interview", "offer"];
// Weighted: most candidates early in the funnel
function randomStage() {
  const r = rand();
  if (r < 0.55) return "applied";
  if (r < 0.85) return "in_review";
  if (r < 0.97) return "interview";
  return "offer";
}

const NOW = Date.UTC(2026, 7, 18, 9, 0, 0); // fixed "now" for reproducibility
const DAY = 86400000;

const candidates = [];
for (let i = 1; i <= 150; i++) {
  const first = pick(FIRST);
  const last = pick(LAST);
  const name = `${first} ${last}`;

  // Contact data: intentionally imperfect.
  // ~6% missing email, ~12% missing phone, phone formats inconsistent.
  const emailDomain = pick(["gmail.com", "outlook.com", "hotmail.com", "proton.me", "iki.fi"]);
  let email = `${first}.${last}`.toLowerCase().replace(/[äå]/g, "a").replace(/ö/g, "o") + `@${emailDomain}`;
  if (chance(0.06)) email = null;

  let phone;
  const pn = () => String(Math.floor(rand() * 9000000) + 1000000);
  const style = rand();
  if (style < 0.4) phone = `+358 40 ${pn()}`;
  else if (style < 0.7) phone = `040${pn()}`;
  else if (style < 0.9) phone = `+358-4${Math.floor(rand() * 10)}-${pn()}`;
  else phone = null;
  if (email === null && phone === null) phone = `+358 45 ${pn()}`; // guarantee at least a couple fully unreachable below instead
  // force exactly 3 candidates to have no contact info at all
  candidates.push({ i, name, email, phone });
}
// pick 3 fixed indices to have no contact at all
for (const idx of [17, 74, 133]) {
  candidates[idx - 1].email = null;
  candidates[idx - 1].phone = null;
}

const out = candidates.map((c) => {
  const appliedAt = new Date(NOW - Math.floor(rand() * 60 * DAY) - Math.floor(rand() * DAY)).toISOString();
  const answers = QUESTIONS.map((q) => {
    // ~7% of answers left blank
    const blank = chance(0.07);
    return { questionId: q.id, answer: blank ? "" : pick(ANSWER_POOLS[q.id]) };
  });
  return {
    id: `cand_${String(c.i).padStart(3, "0")}`,
    name: c.name,
    email: c.email,
    phone: c.phone,
    stage: randomStage(),
    applied_at: appliedAt,
    form_answers: answers
  };
});

const data = {
  job: {
    id: "job_001",
    title: "Design Engineer",
    location: "Hybrid — Pasila, Helsinki",
    status: "open",
    opened_at: new Date(NOW - 62 * DAY).toISOString(),
    stages: STAGES,
    form_questions: QUESTIONS,
    description:
      "We are looking for a Design Engineer to bridge product design and frontend development: owning interaction design details, building scalable React components, and integrating with backend APIs."
  },
  candidates: out
};

writeFileSync(join(__dirname, "..", "server", "data.json"), JSON.stringify(data, null, 2));
console.log(`Wrote ${out.length} candidates.`);
console.log(`Missing email: ${out.filter((c) => !c.email).length}, missing phone: ${out.filter((c) => !c.phone).length}, no contact at all: ${out.filter((c) => !c.email && !c.phone).length}`);
console.log(`Blank answers: ${out.flatMap((c) => c.form_answers).filter((a) => !a.answer).length}`);
console.log("Stage distribution:", Object.fromEntries(STAGES.map((s) => [s, out.filter((c) => c.stage === s).length])));
