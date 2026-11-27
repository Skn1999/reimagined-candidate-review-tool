# Task 09: Candidate Workspace

## 1. Purpose of the Task

Implement the Candidate Workspace where recruiters review individual
candidates and make human judgement decisions.

The Candidate Workspace is the central review environment of the
application.

Its purpose is to support recruiter judgement by providing:

- Candidate information.
- Application context.
- Relevant evidence.
- Missing information visibility.
- Available actions.

The system should support the recruiter workflow:

    Understand context

            ↓

    Review evidence

            ↓

    Make judgement

            ↓

    Take action

            ↓

    Continue session

The recruiter owns the judgement.

The system must not:

- Score candidates.
- Recommend hiring decisions.
- Suggest candidate quality.
- Replace recruiter judgement.

This task should implement the workspace interface only.

Do not implement:

- Final review session progression.
- Stage update workflow.
- Automated recommendations.
- Candidate ranking.

---

# 2. Files Included During the Task

## Files to generate

Create:

    src/features/candidate-workspace/

    ├── components/
    │   ├── CandidateWorkspace.jsx
    │   ├── CandidateHeader.jsx
    │   ├── CandidateOverview.jsx
    │   ├── ContactInformation.jsx
    │   ├── ApplicationAnswers.jsx
    │   ├── MissingInformation.jsx
    │   └── CandidateActions.jsx
    │
    ├── candidateSlice.js
    ├── candidateSelectors.js
    └── candidateUtils.js

Update:

    src/app/store.js

Add candidate workspace reducer.

Update if required:

    src/services/api/candidateApi.js

---

# 3. Implementation Details

# Feature Architecture

The Candidate Workspace follows:

    Candidate Queue

            ↓

    Candidate Selection

            ↓

    Candidate Workspace

            ↓

    Recruiter Judgement

The feature owns:

- Candidate display state.
- Selected candidate information.
- Workspace presentation.

The feature does not own:

- Candidate scoring.
- Hiring decisions.
- Queue generation.

---

# Redux State

Create:

    candidateSlice.js

Purpose:

Manage selected candidate information.

State should support:

- Active candidate.
- Candidate loading state.
- Candidate error state.
- Candidate data.

Example:

```javascript
{
  candidate: null,
  status: "idle",
  error: null
}
```

Do not store:

- Candidate ranking.
- Candidate score.
- Recommendation state.

---

# Candidate Selectors

Create:

    candidateSelectors.js

Responsibilities:

Provide reusable state access.

Examples:

```javascript
selectActiveCandidate();

selectCandidateStatus();
```

Avoid reading Redux state directly throughout components.

---

# Candidate Workspace Component

Create:

    CandidateWorkspace.jsx

Purpose:

Compose all candidate review sections.

The workspace should contain:

    Candidate Header

    Overview

    Contact Information

    Application Answers

    Missing Information

    Actions

Use sections instead of tabs.

The recruiter should be able to see available information without
excessive navigation.

---

# Candidate Header

Create:

    CandidateHeader.jsx

Purpose:

Display always-visible candidate context.

Required information:

- Candidate name.
- Current stage.
- Email.
- Phone.
- Application date.

Example:

    Sarah Johnson

    Frontend Developer

    Stage:
    Interview

    Applied:
    12 August

    Email:
    sarah@example.com

Missing fields should be handled gracefully.

---

# Candidate Overview

Create:

    CandidateOverview.jsx

Purpose:

Display general candidate information.

The component should present available information without interpreting
it.

Avoid:

    Strong candidate

or:

    Good fit

Use:

    Experience:
    5 years frontend development

---

# Contact Information

Create:

    ContactInformation.jsx

Purpose:

Display contact details.

Support:

- Email.
- Phone.
- Missing values.

Missing information should be neutral.

Example:

    Phone number unavailable

Avoid:

    Candidate missing phone

---

# Application Answers

Create:

    ApplicationAnswers.jsx

Purpose:

Display recruiter-provided application responses.

Requirements:

- Show all available answers.
- Keep questions connected to answers.
- Preserve original context.

Default behaviour:

All available answers are expanded.

The recruiter decides what information matters.

---

# Missing Information

Create:

    MissingInformation.jsx

Purpose:

Highlight unavailable information.

Examples:

    Missing information

    Phone number unavailable

    Question unanswered

Rules:

Missing information should:

- Be visible.
- Be neutral.
- Not imply candidate weakness.

Avoid:

    Incomplete candidate

---

# Candidate Actions

Create:

    CandidateActions.jsx

Purpose:

Provide placeholder area for recruiter actions.

At this stage:

- Create action area.
- Use existing UI primitives.
- Do not implement stage updates.

Stage changes belong to Task 11.

---

# Goal-Based Visual Emphasis

The concept requires future goal-based emphasis.

For V1:

Goals influence:

- Highlighting.
- Visual emphasis.
- Attention areas.

Goals do not:

- Reorder sections.
- Hide information.
- Create different layouts.

The workspace structure must remain stable.

---

# Queue Context Preservation

The workspace should maintain:

- Current candidate.
- Queue context.
- Position in review activity.

The recruiter should be able to understand where they are in the
workflow.

---

# Visual Design Rules

Follow Linear-inspired principles.

## Information Density

Prefer:

- Structured sections.
- Compact information.
- Clear hierarchy.

Avoid:

- Long scrolling walls of text.
- Decorative cards.

---

## Typography Hierarchy

Priority:

1.  Candidate name.
2.  Current stage.
3.  Important details.
4.  Supporting information.

---

## Accessibility

Use:

- Semantic headings.
- Existing UI primitives.
- Keyboard-accessible controls.

Do not create custom interactive components.

---

# 4. Verification Checklist

## Workspace Behaviour

- [ ] Candidate workspace renders.
- [ ] Candidate information displays correctly.
- [ ] Sections are visible.
- [ ] Missing information is handled.

---

## Information Presentation

- [ ] Candidate data is shown without interpretation.
- [ ] No candidate score exists.
- [ ] No recommendation language exists.
- [ ] Missing data uses neutral language.

---

## Architecture Compliance

- [ ] Candidate state belongs to candidate feature.
- [ ] Components do not call APIs directly.
- [ ] Redux state follows feature boundaries.
- [ ] Shared UI primitives are reused.

---

## Product Principles

- [ ] Recruiter owns judgement.
- [ ] System provides evidence only.
- [ ] Workflow context is preserved.

---

## Accessibility

- [ ] Keyboard navigation works.
- [ ] Focus states are visible.
- [ ] Semantic structure is correct.
- [ ] Interactive elements are accessible.

---

## Visual Quality

- [ ] Layout follows Linear-inspired principles.
- [ ] Information hierarchy is clear.
- [ ] Workspace feels calm and professional.
