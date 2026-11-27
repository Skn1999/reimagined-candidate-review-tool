# Concept Implementation Details

## Purpose

This document captures implementation-level interaction and visual
design decisions for the Candidate Review Tool.

It complements `concept-flow.md` by defining interface behaviour,
component considerations, interaction patterns, and edge cases.

---

# 1. Attention Map

## Interaction model

The Attention Map uses a hybrid model:

- Workflow states are the primary visual objects.
- Available goals appear when a workflow state is expanded or
  selected.

The state communicates what exists. The goals communicate possible
recruiter intentions.

Example:

    Applied

    83 candidates

    Available actions:
    - Review new candidates
    - Review oldest applications
    - Review incomplete applications

## Information presentation

The interface should prioritise transparency.

Show: - Candidate counts. - Workflow states. - Operational observations.

Avoid: - Priority labels. - Recommendations. - Language that implies
system judgement.

Allowed:

    Applied

    83 candidates

    12 applications older than 7 days

Avoid:

    12 candidates need attention

The system surfaces information. The recruiter decides significance.

## Empty state

When there is no actionable workload:

    Everything is up to date.

    There are no candidates waiting in these workflows.

The empty state should feel calm and encouraging.

---

# 2. Goal Selection

## Goal presentation

Goals are contextual actions connected to Attention Map states.

They should appear after a recruiter expands or selects a workflow
state.

Example:

    Applied

    83 candidates

    Review new candidates
    Review oldest applications
    Review incomplete applications

## Goal transition state

Selecting a goal starts queue preparation immediately.

No additional confirmation button is required.

The transition state should explain:

- Selected goal.
- Queue criteria.
- Sorting behaviour.
- Current system activity.

Example:

    Review new candidates

    Finding candidates where:

    Stage = Applied

    Ordering by:

    Oldest application date


    Preparing your review queue...

## Loading behaviour

This transition state is also the recovery point if queue generation
fails.

Failure state:

    Unable to load candidate queue.

    Trying to find:

    Stage = Applied

    Sorted by:

    Oldest application date

    [Retry]

    [Back to goals]

---

# 3. Queue / Candidate Collection

## Queue purpose

The queue represents organised work.

It should not visually communicate candidate importance or ranking.

## Queue header

The queue header should show:

    Review new candidates

    37 candidates

    Criteria:
    Stage = Applied

    Sorted by:
    Oldest application date

The active sorting method must always remain visible.

## Candidate cards

Default view:

Card-based collection.

V1 card information:

- Candidate name.
- Role if available.
- Applied date.
- Current stage.

The card supports scanning, not judgement.

## Alternative view

Provide optional list view.

The list view changes scanning preference only.

It should preserve the same meaning as card view.

## Queue and workspace relationship

Selecting a candidate transforms the interface into split view.

Structure:

    ------------------------------------------------
    | Candidate queue       | Candidate workspace |
    |                       |                    |
    | Candidate A           | Candidate details  |
    | Candidate B           | Application        |
    | Candidate C           | Actions            |
    ------------------------------------------------

The queue remains interactive.

Supported actions:

- Select another candidate.
- Use previous/next navigation.
- Return to browsing.

---

# 4. Candidate Workspace

## Structure

Use a single-page structured layout.

The workspace uses sections instead of tabs.

Structure:

    Candidate header

    Overview

    Contact information

    Application answers

    Missing information

    Actions

## Always visible information

The candidate header should always show:

- Candidate name.
- Current stage.
- Email.
- Phone.
- Application date.

## Goal-based adaptation

V1 uses visual emphasis only.

The page structure remains unchanged.

Goals influence: - Highlighting. - Emphasis. - Attention areas.

Goals do not: - Reorder sections. - Hide information. - Create different
workspace layouts.

## Application answers

All available answers are expanded by default.

Example:

    Question

    Answer

    Question

    Answer

The recruiter decides what information matters.

## Missing information

Missing information is always visible when available.

Default:

    Missing information

    Phone number unavailable
    Question unanswered

For "Review incomplete applications":

- Increase visual emphasis.
- Highlight the section.

Avoid language that describes the candidate negatively.

Use:

    Missing information

Avoid:

    Incomplete candidate

---

# 5. Actions and Stage Changes

## Footer actions

The footer contains:

- Previous candidate.
- Current position in queue.
- Next candidate.
- Change stage.

Example:

    Previous candidate

    Candidate 8 of 37

    Next candidate

## Stage change

Use explicit confirmation.

Flow:

    Change stage

    ☐ Applied
    ☐ In review
    ☐ Interview
    ☐ Rejected

    [Confirm change]

The confirmation interaction should not cause layout shift.

Implementation options: - Reserve space. - Use expandable inline
confirmation. - Maintain fixed footer height.

## After stage update

After successful update:

    Stage updated successfully.

    [Move to next candidate]

The recruiter chooses whether to continue.

Do not automatically move forward.

## Keep unchanged

Do not provide an explicit action.

Leaving the stage unchanged is represented by continuing the workflow.

---

# 6. Loading, Errors, and Empty States

## Loading states

Use different loading patterns based on context.

### Full-screen loading

Used for major workflow transitions:

- Goal selection.
- Queue generation.

### Local loading

Used when context already exists:

- Moving between candidates.
- Updating information.

The recruiter should not lose their place.

## Optimistic updates

For candidate updates:

1.  Update UI immediately.
2.  Send request.
3.  Roll back if request fails.

Failure example:

    Unable to update stage.

    Candidate remains:
    Applied

    [Retry]

The interface should never display incorrect saved state.

## Error communication

Every error should explain:

1.  What happened.
2.  Current state.
3.  Available next action.

Example:

    Could not update candidate stage.

    The candidate remains in Applied.

    [Retry]
    [Continue reviewing]

## Empty queues

Use calm completion states.

Example:

    No incomplete applications found.

    Everything looks complete.

Avoid presenting empty states as failures.

---

# 7. Future Improvements

## Context-aware goal availability

Future versions can calculate relevant goals based on available workflow
states.

Example:

If there are no incomplete applications, do not surface "Review
incomplete applications" as an available goal.

This should not be part of V1.
