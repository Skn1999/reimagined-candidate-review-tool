# Architecture Guidelines

## Purpose

This document defines the architectural rules for implementing the
Candidate Review Tool.

The goal is to help AI coding agents make consistent implementation
decisions while preserving the intended product philosophy.

The system should help recruiters:

- Understand their workload.
- Choose what work to focus on.
- Review candidates with confidence.
- Make human judgement decisions.

The system should not:

- Rank candidates.
- Recommend hiring decisions.
- Replace recruiter judgement.

The recruiter owns the decision-making process. The system provides
organisation, context, and evidence.

---

# Architectural Principles

## Clean Architecture Mindset

Follow this dependency direction:

    UI Components
          ↓
    Feature Components
          ↓
    Redux State
          ↓
    Services
          ↓
    External Systems

Dependencies should move inward.

Lower-level implementation details should never control higher-level
product logic.

---

# Feature First Architecture

Organise code around product capabilities rather than technical
categories.

Each feature owns:

- Feature components.
- Redux slices.
- Selectors.
- Feature-specific hooks.
- Business logic.

Example:

    features/
    └── candidate-workspace/
        ├── components/
        ├── candidateSlice.js
        ├── candidateSelectors.js
        └── candidateUtils.js

Avoid scattering feature logic across unrelated folders.

---

# Folder Structure

    src/

    ├── app/
    │   ├── store.js
    │   ├── router.jsx
    │   └── providers.jsx

    ├── features/
    │   ├── attention-map/
    │   ├── goals/
    │   ├── queue/
    │   ├── review-session/
    │   └── candidate-workspace/

    ├── components/
    │   ├── ui/
    │   ├── feedback/
    │   ├── layout/
    │   └── domain/

    ├── services/
    │   ├── api/
    │   └── mappers/

    ├── hooks/

    ├── utils/

    ├── constants/

    └── styles/

---

# Component Architecture

## Component Layers

The application uses three component layers:

    Feature Components
            ↓
    Domain Components
            ↓
    UI Primitives
            ↓
    Headless Accessibility Library

---

# UI Primitive Components

Location:

    components/ui/

These components form the internal design system.

Examples:

    components/ui/

    ├── Button.jsx
    ├── Dialog.jsx
    ├── DropdownMenu.jsx
    ├── Tooltip.jsx
    ├── Select.jsx
    └── Input.jsx

Naming should follow shadcn/ui conventions.

Rules:

- Features should never import Radix directly.
- Features should never import shadcn generated files directly.
- All primitive components must be exposed through this folder.
- Styling and design tokens are patched at this layer.

Example:

    Feature
     ↓
    components/ui/Button
     ↓
    shadcn/Radix Button primitive

---

# Accessibility Rules

Accessibility is a foundation, not a later improvement.

Do not manually create interactive primitives when accessible libraries
already exist.

Never build from scratch:

- Dialogs.
- Dropdowns.
- Tooltips.
- Menus.
- Select inputs.
- Keyboard navigation systems.

Use accessible headless primitives that already handle:

- Keyboard interactions.
- Focus management.
- ARIA attributes.
- Screen reader behaviour.
- Interaction states.

---

# Domain Components

Location:

    components/domain/

These represent product concepts.

Examples:

    CandidateCard.jsx
    CandidateStatus.jsx
    ReviewProgress.jsx
    QueueHeader.jsx

Domain components:

- Understand product language.
- Compose UI primitives.
- May contain domain presentation logic.
- Should not own API communication.

---

# Shared Components

Shared components should be reusable.

They must not:

- Call APIs.
- Access Redux directly.
- Contain hidden business rules.

They receive data through props and communicate through callbacks.

---

# Redux State Management

Use Redux Toolkit.

Redux contains application state.

Store:

- Selected goal.
- Candidate queue.
- Active candidate.
- Review session progress.
- API request states.
- API errors.

Do not store:

- Hover states.
- Animation state.
- Temporary component-only values.

Use local React state for UI-only behaviour.

---

# Redux Pattern

Each feature should contain:

    featureSlice.js
    featureSelectors.js

Slices handle:

- State shape.
- Reducers.
- Async actions.

Selectors handle:

- Derived data.
- State access patterns.

---

# API Architecture

All HTTP communication must live inside:

    services/api/

Example:

    services/api/

    ├── apiClient.js
    ├── candidateApi.js
    └── queueApi.js

Components must never directly call:

```javascript
fetch("/api/candidates");
```

Use:

```javascript
candidateApi.getCandidates();
```

instead.

---

# Design System Direction

The visual language should follow a Linear-inspired approach.

Principles:

## Dense but Calm

The interface is designed for recruiters reviewing many candidates.

Prefer:

- Compact information layouts.
- Strong hierarchy.
- Clear grouping.
- Minimal visual noise.

Avoid:

- Dashboard-style decoration.
- Large unnecessary cards.
- Excessive spacing.

---

## Neutral Foundation

Use restrained colours.

Colour should communicate:

- State.
- Action.
- Attention.

Colour should not communicate:

- Candidate quality.
- Automated judgement.

---

## Typography as Navigation

Use typography to create hierarchy:

    Page title
        ↓
    Section title
        ↓
    Metadata
        ↓
    Supporting information

Recruiters should understand information priority through structure.

---

# Animation Rules

Use Framer Motion for meaningful transitions.

Good uses:

- Workflow transitions.
- Candidate navigation.
- Split-view changes.
- Loading states.

Avoid:

- Decorative animations.
- Gamified progress.
- Animations that hide system state changes.

---

# Loading State Rules

Use two loading patterns.

## Full-screen loading

For:

- Goal selection.
- Queue generation.
- Major workflow transitions.

## Local loading

For:

- Candidate navigation.
- Candidate updates.

The recruiter should not lose context.

---

# Error Handling Rules

The API intentionally introduces failures.

Errors are expected behaviour.

Every error state must explain:

1.  What happened.
2.  Current state.
3.  Available action.

Never:

- Hide failures.
- Show incorrect saved states.
- Pretend actions succeeded.

---

# AI Decision Rules

When uncertain:

1.  Prefer simpler architecture.
2.  Keep logic close to its owning feature.
3.  Avoid unnecessary abstractions.
4.  Use existing accessible primitives.
5.  Preserve recruiter control.
6.  Make system behaviour visible.
7.  Prefer explicit states over hidden behaviour.

Before implementing a feature ask:

- Does this help recruiters understand workload?
- Does this preserve human judgement?
- Does this improve clarity?
- Does this maintain accessibility?

If not, reconsider the implementation.
