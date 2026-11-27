# Task 16: Workflow and Interaction Refinement

## 1. Purpose of the Task

Refine the existing recruiter workflow based on usability testing
feedback.

The purpose of this task is to reduce cognitive load, improve workflow
clarity, and create stronger visual hierarchy while preserving the
original product principles:

- The system helps recruiters understand workload.
- Recruiters choose what work to focus on.
- The system organises information.
- The recruiter owns judgement.

This task focuses on interaction refinement, not introducing new
workflow concepts.

The updated workflow should become:

    Contextual Breadcrumb

            ↓

    Welcome / Starting Point

            ↓

    Attention Map

            ↓

    Select Attention Area

            ↓

    Reveal Goals

            ↓

    Queue Preparation

            ↓

    Review Session

            ↓

    Candidate Workspace

---

# 2. Files Included During the Task

## Files to generate

Create if required:

    src/components/navigation/

    └── Breadcrumbs.jsx

Create:

    src/components/feedback/

    └── Snackbar.jsx

Update:

    src/features/

    ├── attention-map/
    ├── goals/
    ├── queue/
    ├── review-session/
    └── candidate-workspace/

Update layout files:

    src/components/layout/

Update application shell if required:

    src/App.jsx

---

# 3. Implementation Details

# 1. Replace Global Breadcrumb Navigation

## Problem

The current breadcrumb exposes the entire workflow upfront.

This creates confusion because:

- Every step appears available.
- Every step is clickable.
- Recruiters may jump between unfinished workflow states.
- The focused working model is weakened.

---

## New Behaviour

Replace the current navigation with a contextual breadcrumb.

The breadcrumb should:

- Use normal text links.
- Consume minimal space.
- Provide orientation only.
- Avoid feeling like primary navigation.

Example:

    Attention Map / Review new candidates / Review session

---

## Rules

Do not use:

- Large navigation bars.
- Icon-based step indicators.
- Clickable future workflow steps.

The breadcrumb should represent:

"Where am I?"

Not:

"What steps can I jump to?"

---

# 2. Redesign Initial Landing Experience

## Problem

Current behaviour:

    Attention Map

    +

    Goals

Everything appears at once.

This creates unnecessary cognitive load.

---

## New Interaction

The first screen should only introduce the Attention Map.

The experience should feel similar to modern AI interfaces where the
user starts with a simple prompt and available actions.

Example:

    Good morning.

    Where would you like to focus today?

Use appropriate product language.

Avoid making the system sound like it has decided priorities.

---

## Attention Map Presentation

Below the message, show attention map items in a responsive grid.

Example:

    Where would you like to focus today?


    +----------------+
    | Applied        |
    | 83 candidates  |
    +----------------+

    +----------------+
    | Interviews     |
    | 12 candidates  |
    +----------------+

Requirements:

- Responsive grid.
- Clear scanning.
- No goals visible initially.

---

# 3. Contextual Goal Expansion

## New Behaviour

When a recruiter selects an Attention Map item:

Expand that item to reveal related goals.

Example:

Before:

    Applied

    83 candidates

After:

    Applied

    83 candidates


    Choose what you want to do:

    Review new candidates

    Review incomplete applications

    Review oldest applications

---

## Rules

Goals should:

- Appear only after selection.
- Be connected to the selected workflow state.
- Represent recruiter intent.

Goals should not:

- Appear globally.
- Be presented as recommendations.

---

# 4. Fix Queue Preparation State

## Problem

Current state:

    Preparing queue...

    Loading indicator

    [Open Queue now]

The interaction contradicts itself.

---

## New Behaviour

Use controlled transition.

During preparation:

    Preparing your review queue...

    Finding candidates where:

    Stage = Applied

    Sorting by:

    Oldest application date


    [Open Queue]

The button should remain disabled.

---

When queue preparation completes:

Enable:

    [Open Queue]

The user can then continue.

---

Rules:

- Never allow opening incomplete queues.
- Do not create race conditions.
- Preserve selected goal context.

---

# 5. Candidate Switching During Review Session

## Problem

The queue remains visible but clicking another candidate does not update
the workspace.

---

## New Behaviour

In review session mode:

Clicking a candidate card should immediately update the candidate
workspace.

Example:

    Candidate Queue        Candidate Workspace

    Sarah                  Sarah details

    Alex  ← click          Alex details

---

Requirements:

- No confirmation required.
- No unsaved state handling required.
- Maintain review session position.
- Preserve queue context.

---

# 6. Replace Inline Messages With Global Snackbar

## Problem

Status messages currently interrupt the candidate workspace.

---

## New Component

Create:

    components/feedback/Snackbar.jsx

The Snackbar is a global feedback component.

Use for:

- Successful stage updates.
- Failed updates.
- Small system notifications.

---

## Behaviour

Snackbar should:

- Appear temporarily.
- Automatically dismiss.
- Allow manual dismissal.
- Support different message types.

Example:

    Candidate moved to Interview

                      ×

---

## Timing

Use a consistent auto-dismiss duration.

Recommended:

- Success: short duration.
- Error: longer duration.

---

# 7. Simplify Review Session Header

## Problem

Review mode repeats information already visible elsewhere.

Current:

    Goal

    Candidate count

    Criteria

    Sorting

This creates unnecessary repetition.

---

## New Behaviour

The review session header should only show essential context.

The candidate position indicator already provides context.

Example:

    Candidate 1 of 20

The queue only needs:

    Sort by ▼

---

## Rules

Remove duplicated:

- Goal information.
- Candidate count.
- Queue criteria.

Keep:

- Candidate position.
- Sorting control.

---

# 8. Improve Visual Hierarchy in Candidate Workspace

## Problem

The current interface feels flat.

Recruiters do not immediately understand where to focus.

---

## New Behaviour

Introduce controlled visual emphasis.

Use:

- Colour.
- Icons.
- Highlighting.
- Section hierarchy.

Do not redesign the entire workspace.

---

## Focus Model

Use two layers:

### Universal hierarchy

Always prioritise:

1.  Candidate identity.
2.  Current stage.
3.  Core application information.
4.  Supporting information.
5.  Actions.

---

### Goal-based emphasis

Selected goal changes visual emphasis.

Example:

Goal:

    Review incomplete applications

Then:

    Missing Information

    (highlighted)

Goal:

    Prepare for interview

Then:

    Application answers

    (interview-relevant information highlighted)

---

## Rules

Goal-based emphasis should:

- Highlight.
- Draw attention.
- Improve scanning.

It should not:

- Hide sections.
- Reorder the page.
- Make decisions.

---

# 4. Verification Checklist

## Navigation

- [ ] Global workflow breadcrumb is removed.
- [ ] Contextual breadcrumb exists.
- [ ] Breadcrumb uses normal links.
- [ ] Breadcrumb does not act as primary workflow navigation.

---

## Attention Map

- [ ] First screen only shows Attention Map.
- [ ] Goals are hidden initially.
- [ ] Selecting an attention item reveals goals.
- [ ] Attention Map uses responsive grid layout.

---

## Queue Preparation

- [ ] Open Queue button is disabled while preparing.
- [ ] Button activates only after queue is ready.
- [ ] User context is preserved.

---

## Review Session

- [ ] Clicking candidate card updates workspace.
- [ ] No confirmation appears for switching candidates.
- [ ] Candidate position remains correct.
- [ ] Sort control remains available.

---

## Snackbar

- [ ] Snackbar is global.
- [ ] Messages auto-dismiss.
- [ ] Users can dismiss manually.
- [ ] Success and error states are supported.

---

## Visual Hierarchy

- [ ] Candidate workspace has stronger hierarchy.
- [ ] Goal-based highlighting works.
- [ ] Universal information hierarchy remains consistent.
- [ ] No ranking or recommendation signals are introduced.

---

## Product Principles

- [ ] Recruiter remains in control.
- [ ] System does not decide importance.
- [ ] Information is organised without judgement.
