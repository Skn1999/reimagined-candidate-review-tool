# Candidate Review Tool

An interface that helps a recruiter work through a large pool of job applications with clarity and confidence, without taking hiring judgement away from them.

---

## 1. Problem Statement

A recruiter at a mid-size company is hiring for a single position. The role has received around **150 applications**, and more keep arriving. The only tool they have is a spreadsheet export, so reviewing applicants is slow and frustrating.

In a typical day, the recruiter needs to:

- **Get an overview:** how many applicants there are, where they sit in the process, and where work is piling up.
- **Find candidates** and open a profile to read their application answers.
- **Judge a candidate from imperfect information.** Some answers are blank, contact details are missing or oddly formatted, and answer quality varies a lot.
- **Move candidates through stages:** `applied → in_review → interview → offer`.
- **Trust the tool**, even though the backend is unreliable. It adds random latency and fails regularly.

### Reframing the problem

The spreadsheet itself isn't the core problem. The problem is the **workflow built around it**. Discovery showed that the steps themselves (open, read, move stage) aren't what makes the work frustrating. The frustration comes from the **uncertainty between the steps**.

Two recruiter needs stood out:

1. *"I don't know where to focus my attention."*
2. *"I need enough context to quickly review candidates and make a judgement."*

These look like separate pain points, but they're symptoms of one workflow problem:

> **Large queue → unclear prioritisation → difficult information processing → uncertain judgement**

---

## 2. Core Product Idea

> Help recruiters understand where work needs attention, choose what they want to focus on, and review candidates with enough context to make their own judgement.

The product **organises work**. It does **not** decide candidate quality or hiring outcomes. Every design decision follows from that boundary.

### North Star

Help a recruiter **work through a large candidate queue confidently**:

**Know where to focus → understand the candidate → make their own judgement → change the stage → know what actually happened → continue working.**

---

## 3. Design Methodology

The work moved from understanding the problem towards implementation in deliberate steps:

> User goals → workflows → assumptions → constraints → scope → architecture → failure modes → success criteria

| Step | Focus | Outcome |
|---|---|---|
| **1. Discover** | Understand the problem, state assumptions, raise open questions, map the user workflow to find friction points | Problem charter, friction map |
| **2. Define principles** | Turn findings into guiding principles and observable behaviours, and check that assumptions weren't quietly becoming requirements | Product principles and behaviours |
| **3. Explore interactions** | Sketch several interaction patterns and score them against the principles, then combine the strongest ideas into one flow | Selected interaction model |
| **4. Detail the concept** | Specify interaction details, states, edge cases and copy | Concept flow and implementation details |
| **5. Build** | Break the concept into small, scoped tasks and implement them one at a time | Working product |

The scope rule throughout was **depth over breadth**: one coherent journey, from understanding the workload to acting on a candidate, instead of a shallow version of a full recruitment suite.

---

## 4. Guiding Principles

1. **Help the recruiter decide where to spend attention.** Reduce the "where do I start?" uncertainty using only facts the system actually knows (stage, application date, missing data). No invented scores or "best candidate" rankings.
2. **Support judgement, don't automate it.** Show what information exists, what's missing, what the candidate answered and when they applied. Never imply that a candidate is good, bad, or should be interviewed.
3. **Be honest about uncertainty and incomplete data.** Show missing information as missing. Never fabricate it, hide it, or treat it as evidence against the candidate. Keep *"the candidate didn't provide this"* separate from *"the system couldn't load this"*.
4. **Preserve trust through transparency.** The recruiter should never have to wonder whether an action succeeded, whether data is current, or whether something failed to load.
5. **Treat stage changes as meaningful actions.** A stage change is a mutation, not navigation. **Never show a failed change as successful.**
6. **Design around the real workflow, not a screen inventory.** Screens exist only because they support *Find → Inspect → Judge → Act → Continue*.
7. **Keep the recruiter in control.** The recruiter chooses what to inspect, which filters apply, whether a candidate progresses, and when.
8. **Accessibility is part of the workflow.** Keyboard-first operation, visible focus, meaningful labels, and status that isn't conveyed by colour alone.

Each idea had to pass four questions before it went further:

- Does it reduce cognitive load?
- Does it preserve context?
- Does it support judgement?
- Does it make the workload visible?

---

## 5. Key Design Decisions

### Candidate-centric over queue-centric

A purely queue-centric flow was considered and challenged. The final design keeps the **candidate at the centre of the review loop** and uses queues only to give that loop focus. This follows the two core principles: *prioritisation* and *supporting decision-making*.

### "Overview" as workload awareness

"Overview" was underspecified. Instead of a generic metrics dashboard, it became a **workload awareness** surface. It shows where work exists so the recruiter can decide where to go, and it never tells them what to do.

### Goal-based entry + Review Queue + Candidate Workspace

The final interaction model combines two ideas:

- A **goal-based entry point** lets the recruiter choose *what kind of work* they want to do.
- A **review queue with a candidate workspace** turns a large pool into a focused, continuous activity with enough context for judgement.

### No client-side data enrichment

Signals like "last reviewed" or "last touched" were explored. They were dropped because the backend doesn't provide them, and keeping two sources of truth in sync would create the kind of uncertainty the product is trying to remove. For the same reason, the UI never claims "untouched for 3 days" or "you are overloaded".

### Proven visual foundation over a custom visual language

The effort went into the workflow problem, not a bespoke visual system. The UI follows a **Linear-inspired, dense-but-calm** direction: neutral foundations, strong typographic hierarchy, and colour used only for *state, action and attention*, never for candidate quality.

---

## 6. The Solution

### The workflow

```
Attention Map  →  Goal  →  Queue  →  Review Session  →  Candidate Workspace  →  Judgement  →  Next candidate
      ↑                                                                                              │
      └──────────────────────────── recruiter can return at any point ───────────────────────────────┘
```

### 6.1 Attention Map: *"Where could my work focus go?"*

The landing view shows workflow states (Applied, In Review, Interview, Offer) as the main visual objects. Each state shows **candidate counts and factual observations** drawn from the data, for example:

> **Applied** · 83 candidates · 12 applications older than 7 days

It deliberately avoids phrasing like *"12 candidates need attention"*. The system surfaces information and the recruiter decides what matters. Expanding a state shows the **goals** that apply to it.

- **Attention Map** answers *"What exists?"*
- **Goal** answers *"What do I want to do about it?"*

### 6.2 Goals: recruiter intent, made explicit

Goals are product-defined intentions. Each one states its **criteria** and **sort order**, so nothing is ranked behind the scenes.

| Goal | Criteria | Why it exists |
|---|---|---|
| **Prepare for an interview** | Stage = Interview | The selection decision is already made. The tool supports preparation, not evaluation. |
| **Review candidates awaiting decision** | Stage = In Review, oldest first | These candidates need human judgement. The tool provides evidence, not recommendations. |
| **Review new candidates** | Stage = Applied, oldest first | Incoming work, and a clear place to start. |
| **Review incomplete applications** | Missing contact details or answers | Missing information creates uncertainty. It's highlighted, never penalised. |
| **Review oldest applications** | Applied, longest waiting first | Prioritisation by waiting time, which says nothing about quality. |
| **Review offer stage candidates** | Stage = Offer | Check details and offer progress. |

Selecting a goal starts queue preparation right away, with no extra confirmation step. The transition screen shows exactly what's being fetched:

```
Review new candidates
Finding candidates where:  Stage = Applied
Ordering by:               Oldest application date
Preparing your review queue…
```

That same screen is the **recovery point** if loading fails. It keeps the criteria visible and offers *Retry* or *Back to goals*.

### 6.3 Review Queue: organised work, not a ranking

The queue header always shows **why** candidates are included and **how** they're ordered:

> **Review new candidates** · 37 candidates · Criteria: Stage = Applied · Sorted by: Oldest application date

- Card and list views are both available. Switching changes how dense the view is, not what it means.
- If the recruiter re-sorts, the visible criteria update so the current order is always clear.
- Cards help with scanning (name, applied date, stage). They don't support judgement and carry no quality signals.

### 6.4 Review Session: a focused working mode

Selecting a candidate turns the screen into a **split view**. The queue stays interactive on the left and the candidate workspace opens on the right, so the recruiter never loses their place.

- Progress is clear: *"Candidate 8 of 37"*.
- Previous/next navigation, including keyboard shortcuts (←/→, J/K).
- Completing a session gives calm reinforcement (*"Review session complete"*). It doesn't reward speed or turn hiring into a game.

### 6.5 Candidate Workspace: context for judgement

The workspace is a **single structured page with sections, not tabs**, so recruiters can cross-reference contact details and answers without switching views:

1. **Header:** name, current stage, email, phone, application date (always visible)
2. **Overview**
3. **Contact information**
4. **Application answers:** all expanded by default, with original formatting kept
5. **Missing information:** a neutral list of gaps
6. **Actions**

**Goal-aware emphasis.** The selected goal changes *what's highlighted*, never *what's shown* or *in what order*. For example, under *"Review incomplete applications"* the Missing Information section gets visual emphasis. The layout stays the same.

**Neutral language.** "Missing information", never "Incomplete candidate".

### 6.6 Judgement and stage changes

- Stage changes need an **explicit confirmation** that doesn't shift the layout.
- After a successful update, the UI confirms it and **offers** *"Move to next candidate"*. It never moves on by itself, because the recruiter chooses when to continue.
- Leaving a stage unchanged isn't a separate action. The recruiter just carries on with the session.

---

## 7. Designing for Imperfect Data

| Situation | Behaviour |
|---|---|
| Missing email / phone | Neutral placeholders (*"Phone not provided"*). `mailto:` / `tel:` links appear only when data exists. |
| Blank form answers | Shown explicitly as *"No answer provided by candidate"* and never read as a negative answer. |
| Long / messy answers | Original formatting preserved and nothing summarised away. The recruiter reads the real evidence. |
| Raw ISO timestamps | Shown as readable dates (e.g. *14 Jan 2024*). |
| Machine stage names (`in_review`) | Mapped to readable labels (*In Review*) without changing their meaning. |
| Many gaps on one candidate | A *Missing Information* section lists them objectively, with no scoring or penalties. |

---

## 8. Designing for an Unreliable Backend

The API fails regularly and adds random latency. That's treated as **a core interaction problem, not an edge case**.

- **Automatic retry with backoff.** Server and network errors are retried quietly (300 ms → 900 ms). Client errors fail straight away.
- **Two loading patterns.** Full-screen loading for major transitions (goal → queue) and local loading where context already exists (moving between candidates, stage updates), so the recruiter never loses their place.
- **Structural skeletons.** Loading placeholders match the shape of the real content, so it's clear what's coming.
- **Optimistic updates with honest rollback.** A stage change shows immediately. If the request fails, it rolls back and says so clearly:

  > *Could not update candidate stage. The candidate remains in Applied.* **[Retry]** **[Continue reviewing]**

- **Context-preserving errors.** Failures never wipe the view. The active goal, queue position and candidate stay in place, and each error explains **what happened, the current state, and the next available action**.
- **Calm empty states.** An empty queue is shown as a completed piece of work (*"No incomplete applications found."*), not as a failure.

---

## 9. Accessibility

Accessibility was built in from the start, not added at the end:

- Accessible headless primitives (dialogs, menus, tooltips) instead of hand-built widgets
- Full keyboard operation of the review loop, with visible focus states
- Correct ARIA semantics for toggles, tabs and regions
- Status that never relies on colour alone
- Reduced-motion support. Animations are short (under 250 ms) and only used to show where things are moving

---

## 10. Out of Scope (by design)

These were left out deliberately because they conflict with the product's boundary or weren't worth the cost for this slice:

- Candidate scoring, ranking or AI hiring recommendations
- Client-side data enrichment ("last reviewed", "last touched")
- Team collaboration, work allocation and management reporting
- Interview scheduling and candidate communication
- User-created custom goals

---

## 11. What's Next

1. **Validate** the problem framing, scope and constraints with the people who'd use the tool.
2. **Explore interaction patterns further** and test them with prototypes before committing more code.
3. **Integration and end-to-end testing** of the full review loop.
4. **Visual refinement:** a more deliberate use of colour and iconography so the interface feels less flat.
5. **Reduce API pressure** with client-side caching where it makes sense.
6. **Context-aware goals:** only show a goal when it has matching work (e.g. hide *"Review incomplete applications"* when there are none).
7. **Refine the copy**, so the product reads as a thoughtful workflow partner and not a black-box decision-maker. Any future AI features would build on that tone.
