# Task 13: Accessibility Audit

## 1. Purpose of the Task

Perform a complete accessibility review of the application and fix
accessibility issues discovered during implementation.

Accessibility is a core product requirement, not a final polish step.

The goal is to ensure that recruiters with different abilities can:

- Navigate the application.
- Understand information.
- Operate controls.
- Recover from errors.
- Complete the review workflow independently.

This task verifies that the implementation follows the accessibility
foundation established in:

- architecture.md
- tech-stack.md

The audit should focus on:

- Keyboard accessibility.
- Semantic structure.
- Focus management.
- Screen reader support.
- Colour and contrast.
- Accessible component usage.

This task should not:

- Introduce new product features.
- Change workflow behaviour.
- Replace existing architecture.

---

# 2. Files Included During the Task

## Files to review

Review all application components:

    src/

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

Review configuration:

    eslint.config.js
    package.json

Modify files only where accessibility improvements are required.

---

# 3. Implementation Details

# Accessibility Testing Setup

Verify that accessibility tooling is enabled.

Required:

    eslint-plugin-jsx-a11y

Run accessibility lint checks.

Fix all actionable accessibility issues.

---

# Semantic HTML Review

Review components for correct semantic structure.

Prefer:

```html
<button></button>
```

for actions.

Prefer:

```html
<nav>
  <section>
    <header>
      <main></main>
    </header>
  </section>
</nav>
```

for structural meaning.

Avoid:

```jsx
<div onClick={handleAction}>
```

for interactive behaviour.

---

# Keyboard Navigation Audit

Verify all interactive flows work without a mouse.

Test:

- Navigation.
- Buttons.
- Dialogs.
- Dropdowns.
- Forms.
- Candidate selection.
- Stage updates.

Requirements:

- Every interactive element is reachable.
- Focus order follows visual order.
- Focus states are visible.
- No keyboard traps exist.

---

# Focus Management

Review:

## Dialogs

Verify:

- Focus moves into dialog when opened.
- Focus stays inside while open.
- Focus returns to trigger after closing.

Use existing Radix/shadcn dialog behaviour.

Do not create custom focus management.

---

## Navigation

Verify:

- Candidate changes do not create confusing focus jumps.
- Current location remains understandable.

---

# Screen Reader Support

Review dynamic information.

Important areas:

- Loading states.
- Error messages.
- Status updates.
- Candidate navigation.

Use appropriate ARIA patterns.

Examples:

For status updates:

```html
aria-live="polite"
```

Use announcements carefully.

Do not announce unnecessary visual changes.

---

# Form Accessibility

Review all inputs.

Verify:

- Labels exist.
- Errors are connected to inputs.
- Required fields are communicated.
- Instructions are understandable.

Use existing Input primitives.

Do not build custom form controls.

---

# Colour and Contrast

Verify:

- Text contrast.
- Button contrast.
- Status indicators.
- Focus indicators.

Important:

Colour must not be the only way to communicate meaning.

Example:

Bad:

    Red = rejected
    Green = accepted

alone.

Good:

    Rejected
    Accepted

with supporting visual indicators.

---

# UI Primitive Compliance

Review imports.

Features should use:

    components/ui/

not:

    @radix-ui/*

directly.

Verify that:

- Buttons use accessible primitives.
- Dialogs use accessible primitives.
- Dropdowns use accessible primitives.
- Tooltips use accessible primitives.

---

# Candidate Review Accessibility

The main workflow:

    Attention Map

    ↓

    Goal Selection

    ↓

    Queue

    ↓

    Candidate Workspace

    ↓

    Review Session

must be accessible end-to-end.

Verify:

## Attention Map

- Workflow states are understandable.
- Actions are keyboard accessible.

## Queue

- Candidate selection works.
- Candidate position is understandable.

## Candidate Workspace

- Sections have headings.
- Information order is logical.

## Review Session

- Progress is understandable.
- Navigation controls are accessible.

---

# Visual Design Rules

Maintain Linear-inspired principles while improving accessibility.

Do not:

- Reduce contrast for visual minimalism.
- Hide focus indicators.
- Remove labels to create cleaner UI.

Accessibility overrides visual preference.

---

# 4. Verification Checklist

## Automated Checks

- [ ] ESLint accessibility checks pass.
- [ ] No JSX accessibility violations remain.

---

## Keyboard Accessibility

- [ ] Entire workflow can be completed with keyboard.
- [ ] Focus states are visible.
- [ ] No keyboard traps exist.
- [ ] Dialog focus management works.

---

## Screen Reader Support

- [ ] Interactive elements have meaningful labels.
- [ ] Dynamic states are announced where required.
- [ ] Errors and loading states are understandable.

---

## Forms and Controls

- [ ] Inputs have labels.
- [ ] Errors are connected correctly.
- [ ] Buttons describe their actions.

---

## Colour and Visual Accessibility

- [ ] Text contrast is sufficient.
- [ ] Status is not communicated through colour alone.
- [ ] Focus indicators are visible.

---

## Architecture Compliance

- [ ] Accessible primitives are reused.
- [ ] No custom inaccessible components were introduced.
- [ ] Product workflow remains unchanged.

---

## Final Workflow Check

- [ ] Attention Map is accessible.
- [ ] Goal Selection is accessible.
- [ ] Queue is accessible.
- [ ] Candidate Workspace is accessible.
- [ ] Review Session is accessible.
