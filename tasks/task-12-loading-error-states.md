# Task 12: Loading and Error States

## 1. Purpose of the Task

Implement a consistent loading and error handling system across the
application.

The purpose of this task is to ensure that the application remains
understandable and trustworthy when:

- API requests take time.
- Backend failures occur.
- Data is unavailable.
- Actions cannot be completed.

The system should communicate uncertainty clearly.

A recruiter should always understand:

1.  What is happening.
2.  What information is currently available.
3.  What action can be taken next.

This task creates shared feedback patterns that future features can
reuse.

The implementation must follow:

- architecture.md
- tech-stack.md

This task should not:

- Change business logic.
- Add new workflows.
- Hide failures.
- Create feature-specific error components.

---

# 2. Files Included During the Task

## Files to generate

Create:

    src/components/feedback/

    ├── LoadingState.jsx
    ├── ErrorMessage.jsx
    ├── RetryAction.jsx
    ├── EmptyState.jsx
    └── InlineStatus.jsx

Create if required:

    src/components/feedback/index.js

Update existing features to consume these shared components:

    src/features/

    ├── attention-map/
    ├── goals/
    ├── queue/
    └── candidate-workspace/

---

# 3. Implementation Details

# Feedback Component Architecture

Feedback components belong to:

    components/feedback/

They are shared infrastructure.

They must not:

- Access Redux.
- Call APIs.
- Understand candidate workflows.
- Contain feature-specific messages.

Feature components provide:

- Context.
- Error details.
- Available actions.

---

# Loading State Component

Create:

    LoadingState.jsx

Purpose:

Provide consistent loading communication.

Support:

- Full-page loading.
- Section loading.
- Inline loading.

Examples:

Full workflow:

    Preparing your review queue...

Section:

    Loading candidate information...

Inline:

    Updating stage...

---

# Loading Principles

Loading states should explain the activity.

Avoid:

    Loading...

Prefer:

    Finding candidates matching:

    Stage = Applied

    Preparing your review queue...

The user should understand what the system is doing.

---

# Error Message Component

Create:

    ErrorMessage.jsx

Purpose:

Provide consistent error presentation.

Every error should communicate:

1.  What happened.
2.  Current state.
3.  Available next action.

Example:

    Unable to update candidate stage.

    Your previous stage has been restored.

    [Retry]

---

# Error Message Rules

Never:

- Hide errors.
- Replace errors with empty states.
- Show fake success states.
- Remove user context.

Bad:

    Something went wrong.

Good:

    Unable to load candidate information.

    The queue is still available.

    [Retry]

---

# Retry Action Component

Create:

    RetryAction.jsx

Purpose:

Provide consistent retry behaviour.

Support:

- Retry callbacks.
- Loading state during retry.
- Accessible labels.

Example:

    Unable to load candidates.

    [Retry]

---

# Empty State Component

Create:

    EmptyState.jsx

Purpose:

Represent valid states where no data exists.

Examples:

No candidates:

    No candidates found.

    Everything matching this review activity is complete.

No missing information:

    No missing information found.

---

# Empty State Rules

Empty states are not errors.

Avoid:

- Warning colours.
- Failure language.
- Negative assumptions.

---

# Inline Status Component

Create:

    InlineStatus.jsx

Purpose:

Handle small status changes.

Examples:

    Saving...
    Saved
    Unable to save

Used for:

- Stage updates.
- Small API actions.
- Background operations.

---

# Feature Integration

Update existing features to use shared feedback components.

Examples:

Attention Map:

    LoadingState
    ErrorMessage
    EmptyState

Queue:

    LoadingState
    ErrorMessage
    RetryAction
    EmptyState

Candidate Workspace:

    LoadingState
    ErrorMessage
    InlineStatus

Do not create:

    CandidateLoadingState.jsx
    QueueError.jsx

unless there is a genuine feature-specific behaviour.

---

# API Failure Handling

The API intentionally introduces:

- Random latency.
- Failures.

The UI must handle:

- Slow responses.
- Failed requests.
- Retry flows.

The user should never lose:

- Selected goal.
- Queue context.
- Candidate context.

---

# Accessibility Requirements

All feedback components must:

- Use semantic HTML.
- Have meaningful labels.
- Support screen readers.
- Maintain visible focus states.

For dynamic updates:

Consider appropriate ARIA announcements.

Examples:

    aria-live="polite"

for status changes.

Do not overuse announcements.

---

# Visual Design Rules

Follow Linear-inspired principles.

## Calm Feedback

Errors should be:

- Clear.
- Helpful.
- Action-oriented.

Avoid:

- Large warning screens.
- Dramatic error states.
- Excessive colours.

---

## Consistency

All feedback states should share:

- Typography.
- Spacing.
- Border styles.
- Interaction patterns.

Use existing design tokens.

---

# 4. Verification Checklist

## Component Behaviour

- [ ] LoadingState renders correctly.
- [ ] ErrorMessage displays meaningful errors.
- [ ] RetryAction triggers callbacks.
- [ ] EmptyState handles valid empty scenarios.
- [ ] InlineStatus handles small updates.

---

## Error Handling

- [ ] API failures are visible.
- [ ] User context is preserved.
- [ ] Failed actions do not show success.
- [ ] Retry actions work.

---

## Architecture Compliance

- [ ] Feedback components remain generic.
- [ ] No Redux access exists.
- [ ] No API calls exist.
- [ ] Features reuse shared components.

---

## Accessibility

- [ ] Screen readers can understand feedback.
- [ ] Dynamic messages are announced appropriately.
- [ ] Interactive actions are keyboard accessible.
- [ ] Focus states are visible.

---

## Visual Quality

- [ ] Feedback follows Linear-inspired principles.
- [ ] Errors feel calm and actionable.
- [ ] Loading states explain system activity.
