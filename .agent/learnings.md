## Task 01 - Project Setup

Learning:
- ESLint v9 flat config (`eslint.config.js`) requires explicit rule configuration for React JSX and rest siblings (`ignoreRestSiblings: true`) to avoid false positives on deconstructed props/summaries.
- Tailwind CSS v3 with PostCSS and CSS variables tokens (`src/styles/tokens.css`) seamlessly connects with the theme extension for clean dark/light mode token overrides.
- Path alias `@` is resolved to `./src` in `vite.config.js` to allow clean module imports across features and UI primitives.

---

## Task 02 - Global Design System Foundation

Learning:
- `jsx-a11y/heading-has-content` requires heading primitives (like `CardTitle` and `DialogTitle`) to render explicit child elements rather than relying solely on self-closing rest props spreading.
- Wrapping global app roots in `TooltipProvider` with a short delay (`delayDuration={200}`) ensures fast, accessible tooltips across the application without individual component overhead.
- Keeping Radix headless logic enclosed strictly in `components/ui/` guarantees that features only interact with the unified design system API.

---

## Task 03 - API Data Layer Foundation

Learning:
- The mock API intentionally fails every 5th request (`500 internal_error`) and introduces 100-600ms latency. The `withRetry` helper and normalized error contracts allow Redux async thunks and UI retry buttons to handle this gracefully without leaking raw HTTP failures to UI components.
- The summary endpoint `GET /api/candidates` strips `form_answers` to optimize list rendering, while `GET /api/candidates/:id` provides full detail. The API service preserves this distinction so feature components fetch details on demand.

---

## Task 04 - Application Shell and Layout Foundation

Learning:
- In split-view recruiter interfaces, maintaining strict height (`h-[calc(100vh-3rem)]`) and independent `overflow-y-auto` scroll containers prevents whole-page scroll chaining and preserves the recruiter's list context while reading long candidate application details.
- Nesting the top-level `AppShell` in React Router's root layout allows global header navigation and sticky metadata bars to stay persistent across future route transitions.

---

## Task 05 - Attention Map Feature

Learning:
- Computing non-judgemental metrics (e.g. applications older than 7 days, missing contact info) provides recruiters actionable operational orientation without introducing subjective scorecards or recommendation algorithms.
- Connecting workflow state cards with contextual review activities allows recruiters to initiate goal-directed workflows straight from workload awareness.

---

## Task 06 - Goal Selection Feature

Learning:
- Explicitly displaying criteria (`Stage = Applied`) and default sorting (`Oldest application date`) inside goal cards and transition screens builds recruiter trust by removing the ambiguity of automated or "smart" algorithmic feeds.
- Goal state models should strictly separate recruiter intent from candidate data structures to preserve modularity between goal selection and candidate queue retrieval.

---

## Task 07 - Queue Generation Workflow

Learning:
- Storing both `rawItems` and sorted `candidates` inside `queueSlice` allows dynamic user re-sorting (e.g. oldest vs newest vs alphabetical) without triggering redundant network requests.
- Preserving the target goal criteria in error state components ensures recruiters can always verify what the application was attempting to fetch even during transient network or 500 API failures.

---

## Task 08 - Candidate Queue UI

Learning:
- Accessible buttons supporting selection in list feeds should use `aria-pressed={isSelected}` and `data-selected={isSelected}` rather than `aria-selected` to strictly conform with W3C button role semantics.
- Providing dual view modes ("cards" and "list") accommodates diverse recruiter scanning speeds (visual thumbnail scanning vs high-density tabular reading) without altering underlying information hierarchy.

---

## Task 09 - Candidate Workspace

Learning:
- In recruiter evaluation workflows, a single-page sectioned workspace is superior to tabbed navigation because recruiters need to cross-reference candidate contact details, experience, and specific question responses simultaneously without losing visual context.
- Highlighting missing data neutrally (e.g. "Missing Information Overview") focuses reviewer attention on gaps in the candidate submission without prejudging candidate competency.

---

## Task 10 - Review Session Flow

Learning:
- Integrating keyboard event listeners for quick navigation (ArrowLeft/ArrowRight, J/K) dramatically improves recruiter throughput while keeping focus inside the candidate evaluation stream.
- Avoiding gamified badges or speed metrics keeps the review experience calm, professional, and firmly centered on human judgement quality rather than artificial speed targets.

---

## Task 11 - Candidate Stage Update Flow

Learning:
- Optimistic updates paired with automatic rollback in Redux `extraReducers` create responsive UIs while guaranteeing that candidate data remains trustworthy even under simulated backend flakiness (500 errors).
- Synchronizing stage changes across both candidate workspace and active review queue via Redux actions keeps queue badge statuses consistent without requiring full queue refetches.

---

## Task 12 - Loading and Error States

Learning:
- Keeping feedback components strictly uncoupled from Redux and API logic makes them globally reusable across diverse domain features while allowing feature containers to inject tailored recovery actions (`RetryAction`).
- Presenting empty states neutrally without warning or error colors reinforces that an empty review queue is a successful operational completion, not a system failure.

---

## Task 13 - Accessibility Audit

Learning:
- Interactive Card components that use `onClick` on a wrapper `<div>` must also include `role="button"`, `tabIndex={0}`, and an `onKeyDown` handler for Enter/Space to maintain keyboard accessibility parity. The `focus-visible:ring-2` utility provides visible focus indication consistent with the design system.
- When nesting interactive buttons inside a keyboard-accessible card container, `e.stopPropagation()` prevents the inner button's click from bubbling to the parent's `onClick`, avoiding double-action side effects.
- Only one `role="main"` landmark should exist per page. When `<main>` is in the root layout shell, nested feature views should use `role="region"` with descriptive `aria-label` instead.
- Tab-style navigation patterns should use the `tablist`/`tab`/`tabpanel` ARIA roles with `aria-selected` rather than `aria-pressed`, which is semantically reserved for toggle buttons.

---

## Task 14 - Interaction and Animation Polish

Learning:
- In Linear-style data-dense interfaces, animations should stay under 200-250ms and rely on combined opacity + slight Y-translation (`4-8px`) rather than large motion or bounce curves. This informs spatial context without distracting from candidate review.
- Using Framer Motion's `useReducedMotion()` hook to conditionally substitute zero-duration transitions provides full WCAG compliance for users with vestibular sensitivities without complicating JSX markup.
- `AnimatePresence` with `mode="wait"` paired with `key={candidateId}` in the candidate workspace ensures previous candidate data exits cleanly before new data enters, eliminating visual layout jitter during rapid navigation.

---

## Task 15 - Final Workflow Verification

Learning:
- Strict separation between operational metadata (e.g. "application age", "missing fields") and candidate evaluation prevents accidental introduction of algorithmic bias while still equipping human recruiters with essential scanning context.
- End-to-end resilience under simulated backend flakiness (500 errors) is best achieved when error recovery components preserve user intent (target goals, selected candidate index, previous stage state) across retry loops.
- A calm, productivity-focused interface succeeds through consistent spacing tokens, restrained neutral palettes, clear semantic typography, and predictable state transitions.

---

## Task 16 - Workflow and Interaction Refinement

Learning:
- Contextual breadcrumbs provide "Where am I?" orientation without the cognitive distraction of global tabs that tempt users to jump prematurely into unconfigured workflow states.
- Progressive disclosure on attention map cards—hiding intent goals until an attention area is actively selected—dramatically lowers initial cognitive load while keeping the decision tree transparent and recruiter-driven.
- Global snackbars effectively decouple async feedback (such as stage mutations and retry actions) from workspace components, keeping candidate reading context completely uninterrupted.
- Goal-adaptive visual highlighting (e.g. highlighting form answers during interview prep or missing data during incomplete application reviews) directs scanning attention to relevant decision evidence without altering section ordering or introducing biased scoring signals.

---

## Task 17 - Review Mode Transition and Workflow Refinement

Learning:
- In intensive evaluation workflows, a predictable split-view layout with stable queue list and workspace panes provides better operational speed and visual stability than dynamically collapsing/expanding side panels.
- Absence of negative signals (e.g. no missing data) should be treated as the normal baseline state rather than demanding visual "all clear" cards that clutter the reviewer's cognitive bandwidth.
- Breadcrumbs must strictly represent durable destinations where the user has intentional control to return; transient async states (loading, preparing, submitting) should remain local to UI feedback indicators to avoid confusing the navigation model.

---

## Task 18 - Attention Map Refinement

Learning:
- Replacing AI iconography (such as sparkles or chatbot metaphors) with neutral productivity design tokens reinforces recruiter agency and transparent human decision-making.
- Accordion-style single expansion in workload navigation cards focuses recruiter attention onto one workflow domain at a time without losing ambient visibility of adjacent workflow volumes.
- Seamlessly routing intent actions directly into queue preparation and review mode removes cognitive drag caused by redundant confirmation or duplicate goal-selection screens.

