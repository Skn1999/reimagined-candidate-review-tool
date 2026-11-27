# Task 15: Final Workflow Verification

## 1. Purpose of the Task

Perform the final end-to-end verification of the Candidate Review Tool.

The purpose of this task is to confirm that all implemented features
work together as one coherent recruiter workflow.

The complete workflow should function as:

    Attention Map

            ↓

    Goal Selection

            ↓

    Queue Generation

            ↓

    Candidate Queue

            ↓

    Review Session

            ↓

    Candidate Workspace

            ↓

    Recruiter Judgement

            ↓

    Continue Review

This task is not for adding new features.

It is a validation and refinement task.

The objective is to ensure:

- Product principles are preserved.
- Architecture remains consistent.
- Accessibility requirements are satisfied.
- Error handling works.
- User experience feels complete.

---

# 2. Files Included During the Task

## Files to review

Review the complete application:

    src/

    ├── app/

    ├── components/

    │   ├── ui/
    │   ├── layout/
    │   ├── feedback/
    │   └── domain/

    ├── features/

    │   ├── attention-map/
    │   ├── goals/
    │   ├── queue/
    │   ├── candidate-workspace/
    │   └── review-session/

    ├── services/

    └── styles/

Review:

    architecture.md
    tech-stack.md

Review:

    tasks/

Ensure all previous task requirements are satisfied.

---

# 3. Implementation Details

# Complete Workflow Testing

Verify the recruiter journey from start to finish.

---

# Step 1: Attention Map

Verify:

Recruiter can:

- Open workload overview.
- Understand available workflow states.
- See candidate counts.
- Select a review activity.

Confirm:

The system does not suggest what recruiter should do.

---

# Step 2: Goal Selection

Verify:

Recruiter can:

- View available goals.
- Understand goal purpose.
- Select a goal.

Confirm:

Goals represent recruiter intent.

They do not represent system recommendations.

---

# Step 3: Queue Generation

Verify:

After selecting a goal:

The system displays:

- Selected goal.
- Filtering criteria.
- Sorting method.
- Candidate count.

Confirm:

The recruiter understands why candidates appear.

---

# Step 4: Candidate Queue

Verify:

Recruiter can:

- Browse candidates.
- Switch between views if available.
- Select candidates.
- Maintain queue context.

Confirm:

The queue does not communicate ranking.

---

# Step 5: Review Session

Verify:

Recruiter can:

- Understand current progress.
- Navigate between candidates.
- Continue reviewing.

Confirm:

Progress represents workflow activity only.

It must not measure:

- Recruiter speed.
- Recruiter performance.
- Candidate quality.

---

# Step 6: Candidate Workspace

Verify:

Recruiter can review:

- Candidate information.
- Application answers.
- Contact details.
- Missing information.
- Available actions.

Confirm:

Information is presented without interpretation.

---

# Step 7: Candidate Actions

Verify:

Recruiter can:

- Explicitly trigger actions.
- Confirm changes.
- Recover from failures.

Confirm:

No automated decisions occur.

---

# Error Scenario Testing

The API intentionally introduces:

- Random latency.
- Request failures.

Test:

## Queue Failure

Expected:

    Unable to load queue.

    Retry available.

The recruiter should not lose:

- Selected goal.
- Context.

---

## Candidate Loading Failure

Expected:

    Unable to load candidate.

    Retry available.

The queue should remain available.

---

## Stage Update Failure

Expected:

    Unable to update candidate stage.

    Previous state restored.

Never show false success.

---

# Accessibility Verification

Perform final accessibility check.

Verify:

## Keyboard

The full workflow should be possible using keyboard only.

Check:

- Navigation.
- Buttons.
- Dialogs.
- Candidate selection.
- Stage updates.

---

## Screen Readers

Verify:

- Labels are meaningful.
- Dynamic changes are understandable.
- Status messages are announced correctly.

---

## Visual Accessibility

Verify:

- Contrast.
- Focus states.
- Colour independence.

---

# Architecture Review

Confirm:

## Folder Structure

Matches:

    Feature First Architecture

    +
    Global UI Components

    +
    Service Layer

---

## Dependencies

Verify:

Features depend on:

    components/ui
    services/api
    feature state

Not:

    Direct external libraries

---

## State Management

Verify:

Redux contains:

- Application state.

Local state contains:

- Temporary UI state.

---

# Product Principle Audit

This is the most important final check.

Confirm the system:

## Does

- Organise recruiter work.
- Provide context.
- Explain workflow.
- Preserve human judgement.

## Does not

- Rank candidates.
- Score candidates.
- Recommend hiring decisions.
- Automatically prioritise candidates.
- Replace recruiter decisions.

---

# Visual Quality Review

Evaluate:

## Information Design

Check:

- Clear hierarchy.
- Calm layouts.
- Easy scanning.

---

## Interaction Design

Check:

- Predictable behaviour.
- Clear feedback.
- Appropriate transitions.

---

## Linear-Inspired Design Direction

Confirm:

- Dense but readable layouts.
- Neutral visual foundation.
- Minimal decoration.
- Professional productivity feel.

---

# Final Cleanup

Before completion:

Remove:

- Unused files.
- Debug logs.
- Temporary code.
- Experimental components.

Ensure:

- Build succeeds.
- Lint passes.
- Application starts cleanly.

---

# 4. Verification Checklist

## Full Workflow

- [ ] Attention Map works.
- [ ] Goal Selection works.
- [ ] Queue Generation works.
- [ ] Candidate Queue works.
- [ ] Review Session works.
- [ ] Candidate Workspace works.
- [ ] Candidate actions work.

---

## Product Principles

- [ ] No candidate ranking exists.
- [ ] No candidate scores exist.
- [ ] No hiring recommendations exist.
- [ ] No automated judgement exists.
- [ ] Recruiter remains in control.

---

## Technical Quality

- [ ] Application builds successfully.
- [ ] ESLint passes.
- [ ] No runtime errors exist.
- [ ] Architecture rules are followed.

---

## Accessibility

- [ ] Keyboard workflow works.
- [ ] Screen reader support is reasonable.
- [ ] Focus management works.
- [ ] Contrast requirements are satisfied.

---

## Error Handling

- [ ] API failures are handled.
- [ ] Retry flows work.
- [ ] User context is preserved.
- [ ] No false success states appear.

---

## Final User Experience

- [ ] Workflow feels coherent.
- [ ] Interface feels calm and professional.
- [ ] Information is easy to scan.
- [ ] Recruiter maintains confidence and control.
