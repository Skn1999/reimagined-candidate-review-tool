# Task 10: Review Session Flow

## 1. Purpose of the Task

Implement the Review Session flow that guides recruiters through a
focused candidate review activity.

The Review Session represents the active working mode after a recruiter
has:

    Attention Map

    ↓

    Goal Selection

    ↓

    Queue Generation

    ↓

    Candidate Queue

    ↓

    Review Session

The purpose of this feature is to help recruiters maintain context while
reviewing multiple candidates.

It should support:

- Understanding current review progress.
- Knowing which candidate is being reviewed.
- Moving between candidates.
- Returning to queue context.
- Completing a review activity.

The system should support recruiter workflow without accelerating
decisions or replacing judgement.

This task must not implement:

- Candidate recommendations.
- Candidate scoring.
- Automated decisions.
- Hiring predictions.
- Final stage update logic.

---

# 2. Files Included During the Task

## Files to generate

Create:

    src/features/review-session/

    ├── components/
    │   ├── ReviewSession.jsx
    │   ├── ReviewProgress.jsx
    │   ├── CandidateNavigator.jsx
    │   ├── SessionHeader.jsx
    │   └── SessionCompletion.jsx
    │
    ├── reviewSessionSlice.js
    ├── reviewSessionSelectors.js
    ├── reviewSessionConstants.js
    └── hooks/
        └── useReviewSession.js

Update:

    src/app/store.js

Add review session reducer.

Update:

    src/features/queue/

if queue integration is required.

---

# 3. Implementation Details

# Feature Architecture

The Review Session connects existing workflow features:

    Queue

    ↓

    Review Session

    ↓

    Candidate Workspace

    ↓

    Continue Review

The feature owns:

- Current review position.
- Session progress.
- Navigation state.
- Completion state.

The feature does not own:

- Candidate evaluation.
- Candidate ranking.
- Hiring decisions.

---

# Redux State

Create:

    reviewSessionSlice.js

Purpose:

Manage the current review activity.

State should support:

- Queue reference.
- Current candidate index.
- Total candidates.
- Session status.
- Completion state.

Example:

```javascript
{
  currentIndex: 0,
  totalCandidates: 0,
  status: "active",
  completed: false
}
```

Do not store:

- Candidate quality.
- Review outcome prediction.
- Recommendation state.

---

# Selectors

Create:

    reviewSessionSelectors.js

Responsibilities:

Provide reusable session information.

Examples:

```javascript
selectCurrentCandidateIndex();

selectReviewProgress();

selectSessionStatus();
```

Avoid accessing Redux state directly in components.

---

# Review Session Component

Create:

    ReviewSession.jsx

Purpose:

Compose the active review experience.

Responsibilities:

- Display session context.
- Display current progress.
- Connect candidate navigation.
- Display completion state.

The component should coordinate child components.

It should not contain:

- API logic.
- Candidate evaluation logic.
- Complex state transformations.

---

# Session Header

Create:

    SessionHeader.jsx

Purpose:

Provide context about the current activity.

Display:

- Selected goal.
- Current queue.
- Progress information.

Example:

    Review new candidates

    Candidate 5 of 37

The header should help recruiters understand where they are.

---

# Review Progress

Create:

    ReviewProgress.jsx

Purpose:

Show progress through the review queue.

Example:

    5 / 37 reviewed

Rules:

Progress should communicate activity completion.

It must not communicate:

- Performance.
- Speed.
- Productivity scoring.

Avoid:

    You are faster than average recruiters

---

# Candidate Navigator

Create:

    CandidateNavigator.jsx

Purpose:

Allow movement between candidates.

Support:

- Previous candidate.
- Next candidate.
- Current position.

Example:

    Previous

    Candidate 5 of 37

    Next

Navigation should preserve context.

---

# Queue Context Preservation

The recruiter should always understand:

- Which goal they selected.
- Which queue they are reviewing.
- Where they are in the queue.

Avoid placing the recruiter into an isolated candidate view.

The workflow context is part of the product value.

---

# Candidate Completion Behaviour

Create:

    SessionCompletion.jsx

Purpose:

Handle completion of the review queue.

Example:

    Review complete

    37 candidates reviewed

    What would you like to do next?

    [Return to queue]
    [Review another activity]

Do not suggest:

- Hiring decisions.
- Candidate outcomes.

---

# Navigation Behaviour

When moving between candidates:

Preserve:

- Queue state.
- Selected goal.
- Current progress.

Do not reload the entire application.

The experience should feel like continuous work.

---

# Loading and Error Preparation

Prepare states for:

- Candidate loading.
- Navigation failure.
- Session recovery.

Use existing:

    components/feedback/

Do not create duplicate loading/error components.

---

# Visual Design Rules

Follow Linear-inspired principles.

## Focus

The interface should help recruiters concentrate.

Prefer:

- Minimal distractions.
- Clear current state.
- Compact controls.

Avoid:

- Gamified progress.
- Large celebration screens.
- Productivity scoring.

---

## Motion

Use Framer Motion only where it improves understanding.

Good examples:

- Candidate transition.
- Workspace movement.
- Progress update.

Avoid:

- Decorative animations.

---

# Accessibility Requirements

Use:

- Semantic navigation.
- Accessible buttons.
- Keyboard controls.

Requirements:

- Previous/next actions must work with keyboard.
- Focus should remain understandable after navigation.
- Screen readers should understand candidate position.

---

# 4. Verification Checklist

## Review Session Behaviour

- [ ] Review session opens from queue context.
- [ ] Current candidate position is visible.
- [ ] Progress information displays correctly.
- [ ] Previous/next navigation works.
- [ ] Completion state works.

---

## Workflow Preservation

- [ ] Selected goal remains visible.
- [ ] Queue context remains available.
- [ ] Recruiter can understand current activity.
- [ ] Navigation does not lose state.

---

## Product Principles

- [ ] No candidate scoring exists.
- [ ] No recommendation exists.
- [ ] No automated judgement exists.
- [ ] Progress does not measure recruiter performance.

---

## Architecture Compliance

- [ ] Review session owns its own state.
- [ ] Components do not call APIs directly.
- [ ] Shared components are reused.
- [ ] Feature boundaries are respected.

---

## Accessibility

- [ ] Keyboard navigation works.
- [ ] Focus management is correct.
- [ ] Buttons have accessible labels.
- [ ] Screen reader context is meaningful.

---

## Visual Quality

- [ ] Layout follows Linear-inspired principles.
- [ ] Interface feels focused and calm.
- [ ] Motion improves understanding.
