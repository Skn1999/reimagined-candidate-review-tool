# Task 14: Interaction and Animation Polish

## 1. Purpose of the Task

Improve the interaction quality of the application by adding meaningful
motion and transition behaviour.

The purpose of this task is not to decorate the interface with
animations.

Motion should help recruiters understand:

- What changed.
- Where information came from.
- What action was completed.
- How the workflow is progressing.

The application should feel calm, responsive, and professional.

This task uses Framer Motion according to the principles defined in:

- architecture.md
- tech-stack.md

The visual direction follows a Linear-inspired approach:

- subtle transitions.
- clear state changes.
- minimal distraction.
- productivity-focused interactions.

This task should not:

- Add unnecessary animations.
- Slow down workflows.
- Create gamified experiences.
- Hide system state changes.

---

# 2. Files Included During the Task

## Files to review and modify

Review:

    src/features/

    ├── attention-map/
    ├── goals/
    ├── queue/
    ├── candidate-workspace/
    └── review-session/

Review:

    src/components/

    ├── layout/
    ├── feedback/
    └── ui/

Modify only components where animation improves understanding.

---

## Files to generate if required

Create:

    src/utils/

    └── motionVariants.js

Purpose:

Store reusable animation patterns.

Example:

- fade transitions.
- slide transitions.
- layout transitions.

Do not create unnecessary animation abstractions.

---

# 3. Implementation Details

# Animation Principles

Follow this rule:

> If removing the animation does not reduce understanding, remove the
> animation.

Animations should communicate system behaviour.

Good examples:

- Candidate workspace opening.
- Candidate switching.
- Queue updates.
- Loading transitions.
- Success/error feedback.

Avoid:

- Floating cards.
- Decorative movement.
- Attention-grabbing effects.

---

# Framer Motion Usage

Use:

    framer-motion

for:

- Component transitions.
- Layout changes.
- State transitions.

Avoid manually creating CSS animation systems unless required.

---

# Application Shell Motion

Review:

    components/layout/

Potential improvements:

- Split view transitions.
- Workspace opening.
- Panel resizing.

The transition should help users understand:

    Queue

    ↓

    Candidate Workspace

Do not create dramatic page transitions.

---

# Candidate Queue Motion

Review:

    features/queue/

Add subtle transitions for:

- Candidate selection.
- View switching.
- Queue updates.

Example:

When selecting a candidate:

Before:

    Candidate A
    Candidate B
    Candidate C

After:

    Candidate A selected

    Workspace updates

The user should understand the relationship between selection and
workspace change.

---

# Candidate Workspace Motion

Review:

    features/candidate-workspace/

Potential animations:

- Section expansion.
- Candidate switching.
- Loading replacement.

Avoid:

- Animating every section independently.
- Large content movement.

The recruiter should focus on information, not animation.

---

# Review Session Motion

Review:

    features/review-session/

Support:

- Candidate transition.
- Progress updates.
- Completion state.

Example:

When moving from candidate 5 to candidate 6:

The transition should make the change understandable.

Avoid:

- Celebration animations.
- Productivity feedback.

---

# Loading and Error Feedback Motion

Review:

    components/feedback/

Use motion for:

- Loading appearance.
- Error appearance.
- Status changes.

Example:

Good:

    Saving...

    Saved

with a subtle transition.

Avoid:

- Flashing errors.
- Dramatic warnings.

---

# Reduced Motion Support

Respect user accessibility preferences.

Support:

    prefers-reduced-motion

Users who disable animation should receive:

- Same information.
- Same functionality.
- Reduced movement.

---

# Performance Rules

Animations should:

- Use transform and opacity where possible.
- Avoid expensive layout calculations.
- Avoid blocking interaction.

Do not animate large lists unnecessarily.

---

# Design Rules

Follow Linear-inspired interaction style.

## Motion Character

Prefer:

- Fast.
- Subtle.
- Predictable.

Avoid:

- Bouncy.
- Playful.
- Attention-seeking.

---

## Timing

Use consistent timing.

Avoid every component having unique animation behaviour.

---

## User Control

Animations should never delay important actions.

The recruiter should always feel in control.

---

# 4. Verification Checklist

## Animation Quality

- [ ] Motion improves understanding.
- [ ] Animations are subtle.
- [ ] No decorative animations exist.
- [ ] Workflow remains fast.

---

## Workflow Verification

- [ ] Candidate selection transition works.
- [ ] Workspace transition works.
- [ ] Queue updates feel clear.
- [ ] Review session transitions work.
- [ ] Loading/error transitions work.

---

## Accessibility

- [ ] Reduced motion preference is respected.
- [ ] Animations do not block keyboard usage.
- [ ] Information is available without animation.

---

## Performance

- [ ] No unnecessary list animations exist.
- [ ] Animations do not cause visible lag.
- [ ] Interaction remains responsive.

---

## Visual Quality

- [ ] Motion follows Linear-inspired principles.
- [ ] Transitions feel consistent.
- [ ] Interface remains calm and professional.

---

## Architecture Compliance

- [ ] Animation logic does not enter business logic.
- [ ] Shared animation patterns are reused where appropriate.
- [ ] No unnecessary dependencies are introduced.
