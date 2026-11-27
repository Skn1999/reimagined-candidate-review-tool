# Task 06: Goal Selection Feature

## 1. Purpose of the Task

Implement the Goal Selection feature that allows recruiters to choose
the type of work they want to perform.

The Goal Selection step converts recruiter intent into a structured
workflow action.

The interaction flow is:

    Attention Map

          ↓

    Select Goal

          ↓

    Generate Queue

The purpose of goals is to represent recruiter intention.

A goal answers:

> "What do I want to do about this workload?"

A goal does not answer:

> "Which candidate is most important?"

The system should help recruiters choose their work focus without making
hidden prioritisation decisions.

This task should implement:

- Goal presentation.
- Goal selection.
- Goal state management.
- Goal transition preparation.

Do not implement:

- Queue generation logic.
- Candidate ranking.
- Candidate scoring.
- User-created goals.
- Automated recommendations.

---

# 2. Files Included During the Task

## Files to generate

Create:

    src/features/goals/

    ├── components/
    │   ├── GoalSelection.jsx
    │   └── GoalCard.jsx
    │
    ├── goalsSlice.js
    ├── goalsSelectors.js
    ├── goalDefinitions.js
    └── hooks/
        └── useGoals.js

Update:

    src/app/store.js

Add the goals reducer.

Update routing or workflow container only if required.

---

# 3. Implementation Details

# Feature Architecture

Follow:

    Goal Selection UI

            ↓

    Goals Redux State

            ↓

    Future Queue Generation

The Goal feature owns:

- Goal definitions.
- Goal selection state.
- Goal presentation logic.

It does not own:

- Queue generation.
- Candidate retrieval.
- Candidate filtering implementation.

---

# Goal Definitions

Create:

    goalDefinitions.js

Purpose:

Store product-defined goals.

The current supported goals are:

---

## Prepare for an interview

Purpose:

Help recruiters prepare candidates who have already reached interview
stage.

Logic:

    stage == "interview"

---

## Review candidates awaiting decision

Purpose:

Help recruiters review candidates requiring human judgement.

Logic:

    stage == "in_review"

Default sorting:

    applied_at

---

## Review new candidates

Purpose:

Help recruiters process incoming applications.

Logic:

    stage == "applied"

Default sorting:

    applied_at

---

## Review incomplete applications

Purpose:

Help recruiters identify missing information.

Logic:

Candidates with missing:

- Application answers.
- Contact details.

Important:

Missing information is not a negative candidate signal.

---

## Future Goal

The following goal exists conceptually but is not required to be active:

    Review oldest applications

Purpose:

Help process applications waiting longest.

Logic:

    sort by applied_at ascending

Do not implement future goals unless required by product scope.

---

# Redux State

Create:

    goalsSlice.js

Purpose:

Manage selected goal state.

State should support:

- Available goals.
- Selected goal.
- Selection status.

Example:

```javascript
{
  availableGoals: [],
  selectedGoal: null
}
```

Do not store:

- Generated queue.
- Candidate data.
- Ranking information.

---

# Selectors

Create:

    goalsSelectors.js

Responsibilities:

Provide reusable access to:

- Available goals.
- Current selected goal.
- Goal metadata.

Examples:

```javascript
selectAvailableGoals();

selectSelectedGoal();
```

Avoid duplicating state access logic inside components.

---

# Goal Selection Component

Create:

    components/GoalSelection.jsx

Purpose:

Present available recruiter actions.

The component should receive context from Attention Map.

Example:

    Applied

    83 candidates


    Available actions:

    Review new candidates

    Review oldest applications

    Review incomplete applications

---

# Goal Card Component

Create:

    components/GoalCard.jsx

Purpose:

Display one goal option.

Should show:

- Goal title.
- Goal description.
- Expected workflow.

Should not show:

- Candidate quality.
- Priority.
- Recommendation language.

---

# Goal Selection Behaviour

When a recruiter selects a goal:

The UI should immediately transition toward queue preparation.

The transition should explain:

- Selected goal.
- Queue criteria.
- Sorting behaviour.
- Current activity.

Example:

    Review new candidates

    Finding candidates where:

    Stage = Applied

    Ordering by:

    Oldest application date

    Preparing your review queue...

Do not add unnecessary confirmation buttons.

---

# Loading Preparation

Prepare state handling for:

- Queue generation loading.
- Queue generation failure.

Example failure:

    Unable to load candidate queue.

    Trying to find:

    Stage = Applied

    Sorted by:

    Oldest application date

    [Retry]

    [Back to goals]

The actual queue implementation belongs to the next task.

---

# Visual Design Rules

Follow Linear-inspired principles:

## Information hierarchy

Prioritise:

- Goal name.
- Purpose.
- Criteria.

Avoid:

- Large decorative cards.
- Excessive descriptions.

---

## Interaction

Use:

- Existing Button primitive.
- Existing Card primitive.
- Existing interaction components.

Do not create custom interactive elements.

---

## Accessibility

Goals must:

- Be keyboard accessible.
- Have visible focus states.
- Use semantic buttons where appropriate.
- Provide meaningful labels.

---

# Product Constraints

The Goal Selection feature must preserve:

- Recruiter choice.
- Transparent system behaviour.
- No hidden prioritisation.

The system should never communicate:

    You should review these candidates first.

It should communicate:

    Choose what type of work you want to perform.

---

# 4. Verification Checklist

## Feature Behaviour

- [ ] Goal options display correctly.
- [ ] Recruiter can select a goal.
- [ ] Selected goal is stored correctly.
- [ ] Goal metadata is visible.
- [ ] Transition state can be displayed.

---

## Goal Logic

- [ ] Goals represent recruiter intent.
- [ ] No candidate ranking exists.
- [ ] No recommendation language exists.
- [ ] User-created goals are not implemented.

---

## Architecture Compliance

- [ ] Goal state is managed through Redux Toolkit.
- [ ] Components do not call APIs directly.
- [ ] Feature logic remains inside the goals feature.
- [ ] Shared UI components are reused.

---

## Accessibility

- [ ] Goal cards/buttons are keyboard accessible.
- [ ] Focus states are visible.
- [ ] Screen readers can understand goal descriptions.

---

## Visual Quality

- [ ] Interface follows Linear-inspired principles.
- [ ] Goals are easy to scan.
- [ ] Visual emphasis does not imply ranking or importance.
