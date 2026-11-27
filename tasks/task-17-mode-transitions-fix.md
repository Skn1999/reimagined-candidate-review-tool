# Task 17: Review Mode Transition and Workflow Refinement

## 1. Purpose of the Task

Refine the transition between candidate browsing and candidate review
mode.

The purpose of this task is to make the recruiter workflow feel like one
continuous workspace rather than separate pages.

The interaction should preserve context:

    Candidate List

            ↓

    Candidate Review Panel Opens

            ↓

    Review Candidate

            ↓

    Close Panel

            ↓

    Return to Candidate List

The recruiter should always understand:

- Where they are.
- How they entered the current state.
- How to return.

This task focuses on:

- Review panel transitions.
- Layout behaviour.
- Workflow state clarity.
- Removing unnecessary interaction steps.

Do not introduce:

- New workflow stages.
- Additional navigation steps.
- Candidate ranking.
- Automated decisions.

---

# 2. Files Included During the Task

## Files to review and modify

Review:

    src/features/queue/

    ├── components/
    │   ├── CandidateQueue.jsx
    │   ├── CandidateCard.jsx
    │   ├── QueueHeader.jsx
    │   └── CandidateList.jsx

    src/features/review-session/

    ├── components/
    │   ├── ReviewSession.jsx
    │   └── CandidateNavigator.jsx

    src/components/layout/

    ├── SplitView.jsx
    └── AppShell.jsx

    src/features/candidate-workspace/

    ├── components/
    │   ├── CandidateWorkspace.jsx
    │   └── MissingInformation.jsx

Review breadcrumb implementation:

    src/components/navigation/

---

# 3. Implementation Details

# 1. Animate Queue to Review Panel Transition

## Problem

Currently switching into review mode feels like navigating to a new
page.

The intended behaviour is a continuous workspace transformation.

---

## New Behaviour

When a recruiter selects a candidate:

Initial state:

              Candidate Cards

            [A] [B] [C]

Transition:

    [A] [B]     | Review Panel Opens
    [C]

Final state:

    ------------------------------------------------
    | Candidate List | Candidate Review Panel      |
    |                |                             |
    | A              | Candidate Details           |
    | B              | Application                 |
    | C              | Actions                     |
    ------------------------------------------------

---

## Animation Requirements

Use Framer Motion.

Animate:

- Candidate cards moving from centre layout into left panel.
- Review panel entering from the right.
- Layout resizing smoothly.

The transition should communicate:

"The recruiter is opening this candidate while keeping the queue
available."

---

## Closing Review Panel

When closing the review panel:

Reverse the animation.

Expected:

    Review Panel closes

            ↓

    Candidate cards return to centred browsing layout

Do not perform a hard page transition.

---

# 2. Remove Empty Missing Information Card

## Problem

Currently the interface shows:

    Missing Information Overview

    No missing information

when there is nothing missing.

This creates unnecessary noise.

---

## New Behaviour

Only render the Missing Information section when data exists.

Example:

If missing information exists:

    Missing Information

    Phone number unavailable
    Question unanswered

If nothing exists:

Do not render the section.

---

## Rule

Absence of missing information is a normal state.

Do not replace it with a success card.

---

# 3. Remove Double Scroll in Review Mode

## Problem

The review panel currently creates nested scrolling:

    Browser scroll

    +

    Review panel scroll

This makes navigation confusing.

---

## New Behaviour

The application shell should fit the viewport height.

Expected structure:

    Viewport Height

    ------------------------------------------------
    Header
    ------------------------------------------------
    Content Area

    Candidate List | Review Panel

    ------------------------------------------------

Only the appropriate content region should scroll.

---

## Requirements

- Remove unnecessary page scrolling.
- Avoid independent scrolling containers unless required.
- Ensure candidate list and review panel fit within the application
  shell.

---

# 4. Simplify Review Mode Context Panel

## Problem

The review mode header repeats too much information.

Current:

- Goal.
- Candidate count.
- Criteria.
- Sorting.
- Other context.

This creates visual overload.

---

## New Behaviour

Keep only:

    Sort by ▼

The candidate position indicator already communicates review context.

Example:

    Candidate 5 of 20

is sufficient.

---

## Remove

Do not repeat:

- Goal.
- Candidate count.
- Queue criteria.
- Sorting description text.

---

# 5. Remove Preparing Queue From Breadcrumb

## Problem

"Preparing Queue" is currently treated like a workflow step.

It is not a recruiter-controlled destination.

---

## New Breadcrumb Model

Breadcrumb should only contain states where the recruiter can
intentionally return.

Allowed:

    Attention Map

    ↓

    Select Review Goal

    ↓

    Candidate List + Candidate Review Panel

Not allowed:

    Preparing Queue

---

## Rule

Temporary system states should never become navigation states.

Examples:

Allowed:

- Attention Map.
- Goal Selection.
- Candidate Review Workspace.

Not allowed:

- Loading.
- Preparing.
- Saving.
- Processing.

---

# 6. Remove Duplicate Goal Selection Step

## Problem

Current flow:

    Attention Map

    ↓

    Select Goal

    ↓

    Goal Selection Screen Again

    ↓

    Queue

The second goal selection is redundant.

---

## New Behaviour

When the recruiter selects a goal from the Attention Map:

Continue directly:

    Attention Map

    ↓

    Selected Goal

    ↓

    Preparing Queue

    ↓

    Candidate Review

---

## Goal Breadcrumb Behaviour

The goal step should still exist as a navigation concept.

Example:

    Attention Map / Review New Candidates / Candidate Review

However:

The goal selection screen should only appear when:

- Recruiter navigates back through breadcrumb.
- Recruiter changes review intent intentionally.

---

# 4. Verification Checklist

## Review Transition

- [ ] Candidate cards animate into left panel.
- [ ] Review panel opens with animation.
- [ ] Closing panel reverses animation.
- [ ] No page-like transition occurs.

---

## Missing Information

- [ ] Missing Information section only appears when data exists.
- [ ] Empty missing state card is removed.

---

## Layout

- [ ] Application fits viewport height.
- [ ] Double scrolling is removed.
- [ ] Review mode feels like one workspace.

---

## Review Context

- [ ] Review header only contains Sort by.
- [ ] Candidate position indicator remains visible.
- [ ] Duplicate information is removed.

---

## Breadcrumb

- [ ] Preparing Queue is removed from breadcrumb.
- [ ] Only recruiter-controlled states appear.
- [ ] Temporary system states are not navigable.

---

## Workflow

- [ ] Selecting a goal from Attention Map skips duplicate goal
      selection.
- [ ] Goal selection remains accessible through breadcrumb navigation.
- [ ] Recruiter workflow feels continuous.

---

## Product Principles

- [ ] System does not add unnecessary decisions.
- [ ] Recruiter maintains control.
- [ ] Information is progressive and contextual.
