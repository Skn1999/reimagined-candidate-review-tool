# Task 05: Attention Map Feature

## 1. Purpose of the Task

Implement the Attention Map feature, which is the first product workflow
feature in the Candidate Review Tool.

The purpose of the Attention Map is to help recruiters understand their
current workload.

It answers:

> "Where could my work focus go?"

It does not answer:

> "Which candidates are better?"

The system should surface operational information and allow the
recruiter to decide what activity to perform.

This feature must preserve the core product principle:

- The system provides organisation, context, and evidence.
- The recruiter owns judgement and prioritisation.

This task should implement only the Attention Map.

Do not implement:

- Goal selection workflow.
- Queue generation.
- Candidate workspace.
- Candidate judgement actions.
- Candidate ranking.
- Hiring recommendations.

---

# 2. Files Included During the Task

## Files to generate

Create:

    src/features/attention-map/

    ├── components/
    │   ├── AttentionMap.jsx
    │   ├── WorkflowStateCard.jsx
    │   └── GoalActionList.jsx
    │
    ├── attentionMapSlice.js
    ├── attentionMapSelectors.js
    ├── attentionMapConstants.js
    └── hooks/
        └── useAttentionMap.js

Update if required:

    src/app/store.js

Add the feature reducer.

---

# 3. Implementation Details

# Feature Architecture

The Attention Map feature should follow:

    AttentionMap Component

            ↓

    Redux State

            ↓

    API Service

            ↓

    Backend Data

Components should not directly call APIs.

---

# Redux Setup

Create:

    attentionMapSlice.js

Purpose:

Manage Attention Map state.

State should support:

- Workflow states.
- Candidate counts.
- Loading state.
- Error state.
- Empty state.

Example state:

```javascript
{
  workflowStates: [],
  status: "idle",
  error: null
}
```

Do not store:

- Candidate ranking.
- Priority scores.
- Recommendation data.

---

# Selectors

Create:

    attentionMapSelectors.js

Responsibilities:

- Read Attention Map state.
- Provide derived data.

Examples:

```javascript
selectWorkflowStates();
selectAttentionMapStatus();
```

Avoid duplicating state transformation logic inside components.

---

# Constants

Create:

    attentionMapConstants.js

Purpose:

Keep feature-specific static values.

Examples:

- Workflow labels.
- Empty state messages.
- Display configuration.

Avoid hardcoding values throughout JSX.

---

# Attention Map Component

Create:

    components/AttentionMap.jsx

Purpose:

Display recruiter workload overview.

It should communicate:

- Available workflow states.
- Candidate counts.
- Operational observations.

Example:

    Applied

    83 candidates

    12 applications older than 7 days

---

# Workflow State Card

Create:

    components/WorkflowStateCard.jsx

Purpose:

Represent one workflow state.

Example states:

- Applied.
- In review.
- Interview.

The card should display:

- State name.
- Candidate count.
- Available actions.

It should not imply importance.

---

# Goal Action List

Create:

    components/GoalActionList.jsx

Purpose:

Display available recruiter actions connected to a workflow state.

Example:

For:

    Applied

    83 candidates

Display:

    Review new candidates

    Review oldest applications

    Review incomplete applications

The actions should prepare for the future Goal Selection feature.

Do not implement full goal navigation yet.

---

# Data Presentation Rules

The Attention Map should show:

Allowed:

    Applied

    83 candidates

    12 applications older than 7 days

Not allowed:

    12 candidates need attention

Avoid language that implies the system has judged candidate importance.

---

# Empty State

Implement a calm empty state.

Example:

    Everything is up to date.

    There are no candidates waiting in these workflows.

Avoid:

- Error styling.
- Warning language.
- Failure messaging.

An empty workload is not an error.

---

# Visual Design Rules

Follow Linear-inspired principles:

## Information Density

Prefer:

- Compact cards.
- Clear hierarchy.
- Efficient scanning.

Avoid:

- Large dashboard tiles.
- Decorative charts.
- Excessive whitespace.

---

## Colour Usage

Use colour only for:

- Status.
- Interaction.
- System feedback.

Never use colour to communicate:

- Candidate quality.
- Candidate importance.

---

## Accessibility

All interactive elements must:

- Have visible focus states.
- Support keyboard navigation.
- Use semantic HTML.

Use existing UI primitives from:

    components/ui/

Do not create custom buttons/cards.

---

# Future Compatibility

The Attention Map should prepare for:

    Attention Map

    ↓

    Goal Selection

    ↓

    Queue Generation

The feature should expose actions but not own the complete transition
workflow.

---

# 4. Verification Checklist

## Feature Behaviour

- [ ] Attention Map renders successfully.
- [ ] Workflow states display correctly.
- [ ] Candidate counts are visible.
- [ ] Available actions are shown.
- [ ] Empty state is handled.

---

## Product Principles

- [ ] No candidate ranking exists.
- [ ] No recommendation language exists.
- [ ] System only presents operational information.
- [ ] Recruiter remains responsible for decisions.

---

## Architecture Compliance

- [ ] Feature owns its own state.
- [ ] Components do not call APIs directly.
- [ ] Redux state follows feature boundaries.
- [ ] Shared components are reused where appropriate.

---

## Accessibility

- [ ] Keyboard navigation works.
- [ ] Focus states are visible.
- [ ] Interactive elements use accessible primitives.
- [ ] Screen reader labels are meaningful.

---

## Visual Quality

- [ ] Layout follows Linear-inspired principles.
- [ ] Information hierarchy is clear.
- [ ] Colour is not used to imply candidate importance.
