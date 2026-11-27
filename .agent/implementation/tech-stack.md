# Technology Stack Guidelines

## Purpose

This document defines the approved technology stack, npm packages,
development commands, accessibility tooling, and verification workflow.

AI coding agents should follow these decisions to maintain consistency,
accessibility, and avoid unnecessary technical debt.

---

# Runtime Requirements

## Node.js

Required:

- Node.js 18+

Recommended:

- Node.js 22

---

# Core Framework

## React

Purpose:

Build the application interface.

Rules:

- Use functional components only.
- Use React hooks.
- Keep components focused on one responsibility.
- Avoid class components.

---

## JavaScript

Constraint:

TypeScript is not allowed.

Use:

- Modern JavaScript syntax.
- ES modules.
- Clear object structures.
- Descriptive naming.

Avoid introducing TypeScript files.

---

# State Management

## Redux Toolkit

Purpose:

Manage application-level state.

Packages:

    @reduxjs/toolkit
    react-redux

Use Redux for:

- Candidate queue state.
- Selected goals.
- Active candidate.
- Review session progress.
- API loading states.
- API error states.

Do not use Redux for:

- Hover states.
- Animation states.
- Temporary component values.
- Local form interactions.

---

# Routing

## React Router

Package:

    react-router-dom

Purpose:

Manage application navigation.

Use for:

- Major application views.
- Workflow navigation.

Do not use routing for temporary UI states.

---

# Styling System

## Tailwind CSS

Purpose:

Create a consistent design system quickly.

Package:

    tailwindcss

Use together with:

- CSS variables.
- Design tokens.

Recommended structure:

    styles/

    ├── globals.css
    └── tokens.css

Design tokens should control:

- Colours.
- Spacing.
- Typography.
- Border radius.
- Shadows.

---

# Component Foundation

## shadcn/ui

Purpose:

Provide production-ready accessible components built on top of Radix
primitives.

Use shadcn components as the starting point for:

- Buttons.
- Dialogs.
- Dropdowns.
- Forms.
- Menus.
- Select inputs.

Important:

shadcn components are internal source code, not a dependency
abstraction.

Customise them and expose them through:

    components/ui/

Features should never import shadcn components directly.

---

## Radix UI

Purpose:

Provide accessible interaction primitives.

Packages may include:

    @radix-ui/react-dialog
    @radix-ui/react-dropdown-menu
    @radix-ui/react-tooltip
    @radix-ui/react-popover
    @radix-ui/react-select
    @radix-ui/react-slot

Radix handles:

- Keyboard navigation.
- Focus management.
- ARIA behaviour.
- Screen reader support.

Do not manually recreate these behaviours.

---

# Accessibility Tooling

## eslint-plugin-jsx-a11y

Purpose:

Catch common accessibility issues during development.

Package:

    eslint-plugin-jsx-a11y

Checks:

- Missing labels.
- Invalid ARIA usage.
- Accessibility anti-patterns.

---

## Accessibility Verification

Use browser accessibility tools when verifying:

Recommended:

- axe DevTools.
- Browser accessibility inspection tools.

Verify:

- Keyboard navigation.
- Focus states.
- Screen reader-friendly labels.
- Colour contrast.

---

# Animation

## Framer Motion

Package:

    framer-motion

Purpose:

Create meaningful transitions.

Use for:

- Attention Map transitions.
- Queue generation states.
- Candidate workspace transitions.
- Split view changes.

Avoid:

- Decorative animations.
- Excessive motion.
- Animations that hide state changes.

---

# API Communication

## Native Fetch

Use fetch through service wrappers.

Structure:

    services/

    └── api/

        ├── apiClient.js
        ├── candidateApi.js
        └── queueApi.js

Components must never directly call APIs.

Incorrect:

```javascript
fetch("/api/candidates");
```

Correct:

```javascript
candidateApi.getCandidates();
```

---

# Development Dependencies

## ESLint

Purpose:

Catch code quality issues.

Packages:

    eslint
    eslint-plugin-react
    eslint-plugin-react-hooks
    eslint-plugin-jsx-a11y

Use lint output as feedback.

Do not manually enforce formatting rules inside AI instructions.

Formatting should be handled by project tooling when configured.

---

# Complete Package List

## Production Dependencies

    react
    react-dom
    react-router-dom
    @reduxjs/toolkit
    react-redux
    framer-motion
    tailwindcss

    @radix-ui/react-dialog
    @radix-ui/react-dropdown-menu
    @radix-ui/react-tooltip
    @radix-ui/react-popover
    @radix-ui/react-select
    @radix-ui/react-slot

## Development Dependencies

    eslint
    eslint-plugin-react
    eslint-plugin-react-hooks
    eslint-plugin-jsx-a11y

---

# NPM Commands

## Install dependencies

```bash
npm install
```

---

## Start complete application

```bash
npm run dev
```

Starts:

- Mock API server.
- Frontend development server.

---

## Run API only

```bash
npm run api
```

Used for testing backend behaviour independently.

---

## Run frontend only

```bash
npm run web
```

Used when API is already running.

---

# Verification Workflow

AI agents should verify implementation through behaviour, not only
successful compilation.

---

# Application Verification

Check:

- Application starts successfully.
- Frontend connects to API.
- No runtime console errors.
- Main workflow is accessible.

---

# Workflow Verification

Manually test:

- Attention Map loads.
- Workflow states display correctly.
- Goals appear correctly.
- Queue generation works.
- Candidate workspace opens.
- Candidate navigation works.
- Stage updates work.

---

# Accessibility Verification

Verify:

- All interactive elements are keyboard accessible.
- Focus states are visible.
- Dialogs trap focus correctly.
- Inputs have accessible labels.
- Colour contrast is sufficient.

---

# Failure Handling Verification

Verify:

- API failure states.
- Loading states.
- Retry actions.
- Optimistic update rollback.
- User context preservation.

The interface should never display incorrect saved state.

---

# Product Principle Verification

Before completion confirm:

- No candidate ranking exists.
- No hiring recommendation exists.
- No automated judgement exists.
- Recruiter remains in control.
- System explains why information is presented.

---

# Common AI Implementation Pitfalls

## Building Accessible Components From Scratch

Avoid manually implementing:

- Dialogs.
- Dropdowns.
- Tooltips.
- Select menus.
- Keyboard navigation.

Use existing accessible primitives.

---

## Direct API Calls

Incorrect:

```javascript
fetch("/api/candidates");
```

inside components.

Correct:

```javascript
candidateApi.getCandidates();
```

through services.

---

## Importing Headless Libraries Everywhere

Incorrect:

```javascript
import { Dialog } from "@radix-ui/react-dialog";
```

inside feature components.

Correct:

```javascript
import { Dialog } from "@/components/ui/Dialog";
```

---

## Giant Components

Avoid components containing:

- API calls.
- Redux logic.
- Business rules.
- Large JSX structures.

Split responsibilities.

---

## Unnecessary Abstractions

Avoid:

- Generic components without reuse.
- Complex utility layers.
- Premature architecture.

Prefer simple, explicit solutions.

---

# AI Implementation Standard

Generated code should prioritise:

- Accessibility by default.
- Clear ownership.
- Small focused components.
- Explicit state transitions.
- Predictable data flow.
- Maintainability.

When uncertain, choose the implementation that another engineer can
understand quickly during code review.
