# Task 07: Queue Generation Workflow

## 1. Purpose of the Task

Implement the Queue Generation workflow that transforms a
recruiter-selected goal into an organised candidate review queue.

The purpose of the queue is to represent organised work.

It answers:

> "Which candidates belong to this review activity?"

It does not answer:

> "Which candidates are better?"

The queue must preserve transparency and recruiter control.

Every generated queue must communicate:

- Why candidates are included.
- What criteria created the queue.
- What sorting method is applied.

The system should never:

- Rank candidates.
- Assign candidate scores.
- Recommend hiring decisions.
- Hide queue generation logic.

This task implements:

- Queue generation state.
- Queue criteria display.
- Sorting transparency.
- Queue preparation workflow.

This task does not implement:

- Final candidate browsing UI.
- Candidate workspace.
- Candidate judgement actions.

Those belong to later tasks.

---

# 2. Files Included During the Task

## Files to generate

Create:

    src/features/queue/

    ├── components/
    │   ├── QueueGeneration.jsx
    │   ├── QueueHeader.jsx
    │   └── QueueCriteria.jsx
    │
    ├── queueSlice.js
    ├── queueSelectors.js
    ├── queueConstants.js
    └── hooks/
        └── useQueue.js

Update:

    src/app/store.js

Add queue reducer.

Update if required:

    src/services/api/queueApi.js

---

# 3. Implementation Details

# Feature Architecture

Follow:

    Goal Selection

          ↓

    Queue Generation

          ↓

    Candidate Queue

          ↓

    Candidate Workspace

The queue feature owns:

- Queue state.
- Queue generation status.
- Queue metadata.
- Sorting information.

The queue feature does not own:

- Candidate judgement.
- Candidate ranking.
- Hiring recommendations.

---

# Redux State

Create:

    queueSlice.js

Purpose:

Manage queue lifecycle.

State should support:

- Current queue.
- Selected goal context.
- Queue criteria.
- Sorting information.
- Loading state.
- Error state.

Example:

```javascript
{
  candidates: [],
  goal: null,
  criteria: null,
  sorting: null,
  status: "idle",
  error: null
}
```

---

# Queue Generation Flow

When a recruiter selects a goal:

The system should enter a transparent preparation state.

Example:

    Review new candidates

    Finding candidates where:

    Stage = Applied

    Ordering by:

    Oldest application date


    Preparing your review queue...

The transition state should explain:

1.  Selected goal.
2.  Filtering criteria.
3.  Sorting behaviour.
4.  Current system activity.

---

# Queue API Integration

Use:

    services/api/queueApi.js

Do not call APIs directly.

The queue workflow should:

1.  Receive selected goal.
2.  Request matching candidates.
3.  Store queue response.
4.  Expose queue metadata.

---

# Queue Criteria

Create:

    QueueCriteria.jsx

Purpose:

Explain why candidates appear.

Example:

    37 candidates

    Reason:

    Stage = Applied

    Sorted by:

    Oldest application date

Criteria should always remain visible.

---

# Queue Header

Create:

    QueueHeader.jsx

Purpose:

Provide queue context.

Display:

- Goal name.
- Candidate count.
- Filtering criteria.
- Current sorting.

Example:

    Review new candidates

    37 candidates

    Criteria:
    Stage = Applied

    Sorted by:
    Oldest application date

---

# Sorting Behaviour

The selected goal defines default sorting.

Example:

Goal:

    Review new candidates

Default:

    Sort by applied_at ascending

If sorting changes later:

The UI must communicate the new ordering.

Example:

Before:

    Sorted by oldest application

After:

    Sorted by newest application

Never hide active sorting behaviour.

---

# Queue Transparency Rules

Allowed:

    37 candidates

    Reason:
    Stage = Applied

    Sorted by:
    Oldest application date

Not allowed:

    37 recommended candidates

or:

    Top candidates to review

The queue organises work, it does not judge candidates.

---

# Empty Queue Handling

Support empty queues.

Example:

    No candidates found.

    Everything matching this review activity is complete.

Avoid:

- Error styling.
- Negative language.

An empty queue can be a successful state.

---

# Error Handling

Queue generation can fail.

The failure state must explain:

- What happened.
- Current state.
- Available next action.

Example:

    Unable to load candidate queue.

    Trying to find:

    Stage = Applied

    Sorted by:

    Oldest application date


    [Retry]

    [Back to goals]

Do not lose recruiter context.

---

# Visual Design Rules

Follow Linear-inspired principles:

## Density

Prefer:

- Compact queue information.
- Clear metadata.
- Fast scanning.

Avoid:

- Large dashboard cards.
- Decorative summaries.

---

## Information Hierarchy

Priority:

1.  Goal.
2.  Candidate count.
3.  Criteria.
4.  Sorting.

The recruiter should understand the queue before reviewing candidates.

---

## Accessibility

Use:

- Existing UI primitives.
- Semantic elements.
- Keyboard accessible controls.

Do not create custom interactive components.

---

# 4. Verification Checklist

## Queue Generation

- [ ] Selecting a goal can start queue generation.
- [ ] Queue state updates correctly.
- [ ] Loading state appears.
- [ ] Successful queue generation displays metadata.

---

## Transparency

- [ ] Queue explains why candidates are included.
- [ ] Sorting method is visible.
- [ ] Criteria are visible.
- [ ] No ranking language exists.

---

## Product Principles

- [ ] No candidate score exists.
- [ ] No recommendations exist.
- [ ] No automated prioritisation exists.
- [ ] Recruiter remains responsible for decisions.

---

## Architecture Compliance

- [ ] Queue logic stays inside queue feature.
- [ ] API calls happen through services.
- [ ] Redux state follows feature boundaries.
- [ ] Shared components are reused.

---

## Error Handling

- [ ] API failures are handled.
- [ ] Retry action is available.
- [ ] User context is preserved.

---

## Accessibility and Visual Quality

- [ ] Keyboard navigation works.
- [ ] Focus states are visible.
- [ ] Layout follows Linear-inspired principles.
- [ ] Information hierarchy is clear.
