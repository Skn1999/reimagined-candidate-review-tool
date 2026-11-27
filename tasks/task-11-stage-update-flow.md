# Task 11: Candidate Stage Update Flow

## 1. Purpose of the Task

Implement the candidate stage update workflow that allows recruiters to
explicitly record decisions made during candidate review.

The purpose of this feature is to support recruiter actions after
reviewing candidate information.

The system should enable:

- Updating candidate workflow stage.
- Confirming recruiter intent.
- Showing update progress.
- Handling failures safely.
- Preserving trust when changes fail.

The workflow is:

    Review Candidate

            ↓

    Recruiter Decision

            ↓

    Confirm Action

            ↓

    Update Candidate Stage

            ↓

    Continue Review

The system records recruiter decisions.

It does not make decisions.

This feature must not implement:

- Automatic stage changes.
- Candidate recommendations.
- Hiring predictions.
- Suggested actions.
- Candidate ranking.

---

# 2. Files Included During the Task

## Files to generate

Create:

    src/features/candidate-workspace/components/

    ├── StageSelector.jsx
    ├── StageUpdateDialog.jsx
    └── StageUpdateFeedback.jsx

Update:

    src/features/candidate-workspace/

    ├── candidateSlice.js
    ├── candidateSelectors.js
    └── components/CandidateActions.jsx

Update:

    src/services/api/candidateApi.js

if required.

Create if required:

    src/features/candidate-workspace/hooks/

    └── useStageUpdate.js

---

# 3. Implementation Details

# Feature Architecture

The stage update workflow should follow:

    Candidate Workspace

            ↓

    Candidate Action

            ↓

    Confirmation

            ↓

    API Service

            ↓

    Updated Candidate State

Ownership:

Candidate Workspace owns:

- Displaying available actions.
- Triggering recruiter actions.
- Showing update state.

API Service owns:

- Sending update requests.

Redux owns:

- Updated candidate state.
- Request status.

---

# Stage Selector

Create:

    StageSelector.jsx

Purpose:

Allow recruiters to choose a new candidate stage.

Example stages:

- Applied.
- Reviewing.
- Interview.
- Rejected.
- Hired.

The exact available stages should follow backend support.

The selector must:

- Use existing UI primitives.
- Be keyboard accessible.
- Clearly show current stage.

---

# Stage Update Confirmation

Create:

    StageUpdateDialog.jsx

Purpose:

Prevent accidental changes.

Before updating:

Show:

    Move Sarah Johnson from:

    Reviewing

    to:

    Interview?

    [Cancel]

    [Confirm]

The confirmation should:

- Clearly state current state.
- Clearly state new state.
- Require explicit recruiter action.

Do not:

- Automatically confirm.
- Hide the change.

---

# API Integration

Use:

    services/api/candidateApi.js

Example:

```javascript
candidateApi.updateCandidateStage(candidateId, newStage);
```

Components must not:

- Call fetch directly.
- Manage API requests manually.

---

# Optimistic Update Behaviour

The system may update the interface immediately after confirmation.

Example:

Before:

    Stage:

    Reviewing

After confirmation:

    Stage:

    Interview

    Updating...

If successful:

    Stage:

    Interview

If failed:

Restore previous state.

Example:

    Unable to update candidate stage.

    Current stage remains:

    Reviewing

    [Retry]

Never display an update as successful when the API failed.

---

# Redux State Updates

Extend:

    candidateSlice.js

Support:

- Stage update request state.
- Updating candidate stage.
- Rollback after failure.

Example:

```javascript
{
    candidate: {
        stage: "Interview"
    },
    updateStatus: "success"
}
```

Failure example:

```javascript
{
    updateStatus: "error",
    error: "Unable to update stage"
}
```

---

# Stage Update Feedback

Create:

    StageUpdateFeedback.jsx

Purpose:

Communicate update results.

Success:

    Candidate moved to Interview

Failure:

    Unable to update candidate stage.

    Your previous stage has been restored.

Messages should be:

- Clear.
- Calm.
- Actionable.

---

# Error Handling Rules

The API can fail intentionally.

Failures must preserve:

- Candidate context.
- Previous state.
- Recruiter confidence.

Never:

- Remove candidate information.
- Show stale success messages.
- Hide errors.

---

# Review Session Integration

After successful update:

The recruiter should be able to continue reviewing.

Do not:

- Automatically move to next candidate.
- Force workflow progression.

The recruiter decides what happens next.

---

# Visual Design Rules

Follow Linear-inspired principles.

## Interaction

Prefer:

- Clear action hierarchy.
- Compact dialogs.
- Explicit confirmations.

Avoid:

- Large warning screens.
- Excessive interruptions.

---

## Status Communication

Use colour only for:

- Success.
- Warning.
- Error.

Do not use status colours to imply:

- Candidate quality.
- Candidate importance.

---

# Accessibility Requirements

The workflow must support:

- Keyboard navigation.
- Screen reader announcements.
- Visible focus states.

Dialogs must:

- Trap focus.
- Restore focus after closing.
- Have accessible labels.

Use existing Dialog primitive.

Do not create custom modal behaviour.

---

# 4. Verification Checklist

## Stage Update Behaviour

- [ ] Recruiter can select a new stage.
- [ ] Confirmation appears before update.
- [ ] Successful updates persist.
- [ ] Failed updates rollback correctly.
- [ ] Current stage is always accurate.

---

## API Integration

- [ ] Updates happen through candidateApi.
- [ ] Components do not call APIs directly.
- [ ] Errors are handled consistently.

---

## Product Principles

- [ ] Recruiter explicitly triggers every update.
- [ ] No automatic decisions exist.
- [ ] No recommendations are shown.
- [ ] System only records recruiter judgement.

---

## Architecture Compliance

- [ ] Candidate feature owns stage update UI.
- [ ] Redux handles application state.
- [ ] Services handle HTTP communication.
- [ ] Shared components are reused.

---

## Accessibility

- [ ] Dialog keyboard navigation works.
- [ ] Focus management works.
- [ ] Controls have accessible labels.
- [ ] Screen reader users understand changes.

---

## Visual Quality

- [ ] Interaction follows Linear-inspired principles.
- [ ] Confirmations are clear and concise.
- [ ] Error states preserve trust.
