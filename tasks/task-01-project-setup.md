# Task 01: Project Setup Based on Tech Stack

## 1. Purpose of the Task

Set up the frontend application foundation according to `tech-stack.md`
and `architecture.md`.

The purpose of this task is to create a clean starting point for future
feature implementation.

This task should establish:

- React application structure.
- Tailwind CSS setup.
- Redux Toolkit foundation.
- Routing foundation.
- Accessibility-ready component foundation.
- ESLint configuration.
- Required package installation.

No product features should be implemented in this task.

The outcome should be a stable technical foundation where future tasks
can focus only on implementing workflow features.

---

## 2. Files Included During the Task

### Files to generate or modify

Generate:

    src/
    ├── app/
    │   ├── store.js
    │   ├── router.jsx
    │   └── providers.jsx

    ├── components/
    │   ├── ui/
    │   ├── domain/
    │   ├── feedback/
    │   └── layout/

    ├── services/
    │   └── api/
    │       └── apiClient.js

    ├── styles/
    │   ├── globals.css
    │   └── tokens.css

    ├── App.jsx
    └── main.jsx

Generate configuration files:

    tailwind.config.js
    eslint.config.js

Modify:

    package.json

Add required dependencies from `tech-stack.md`.

---

## 3. Implementation Details

## Application Setup

Configure React application entry points:

    main.jsx
        ↓
    App.jsx
        ↓
    providers.jsx

The provider layer should prepare the application for:

- Redux state.
- Routing.
- Future global providers.

---

## Redux Setup

Create Redux Toolkit store.

Location:

    src/app/store.js

Requirements:

- Use Redux Toolkit.
- Export configured store.
- Prepare reducer structure for future feature slices.

Do not create feature reducers yet.

---

## Routing Setup

Create routing foundation.

Location:

    src/app/router.jsx

Requirements:

- Use React Router.
- Create application route structure.
- Include a placeholder route.

No workflow pages should be implemented yet.

---

## Tailwind Setup

Configure Tailwind CSS.

Requirements:

- Enable Tailwind.
- Add global styles.
- Add CSS variable based design tokens.

Location:

    src/styles/tokens.css

Include placeholders for:

- Colours.
- Typography.
- Spacing.
- Border radius.

Do not create final visual design tokens yet.

---

## Accessibility Component Foundation

Create the initial UI component structure:

    src/components/ui/

This folder will become the proxy layer between the application and
headless libraries.

Rules:

- Do not import Radix directly inside features.
- Do not create custom accessibility primitives.
- Future shadcn/Radix components should be exposed through this
  folder.

Create placeholder documentation or structure if required.

---

## API Foundation

Create:

    src/services/api/apiClient.js

Responsibilities:

- Centralise API communication.
- Prepare fetch wrapper.
- Handle shared request configuration.

Do not create feature API files yet.

---

## ESLint Setup

Configure ESLint with:

- React rules.
- React hooks rules.
- Accessibility rules.

Required packages:

    eslint
    eslint-plugin-react
    eslint-plugin-react-hooks
    eslint-plugin-jsx-a11y

Do not add formatting rules.

Formatting should be handled separately through project tooling.

---

## Package Installation

Install:

Production dependencies:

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

Development dependencies:

    eslint
    eslint-plugin-react
    eslint-plugin-react-hooks
    eslint-plugin-jsx-a11y

---

## 4. Verification Checklist

### Application Setup

- [ ] Application starts successfully.
- [ ] React renders without runtime errors.
- [ ] Development server runs correctly.

---

### Redux Setup

- [ ] Redux store is created.
- [ ] Application can access Redux provider.
- [ ] No feature-specific state exists yet.

---

### Routing Setup

- [ ] React Router is configured.
- [ ] Placeholder route loads successfully.

---

### Styling Setup

- [ ] Tailwind classes compile correctly.
- [ ] Global styles load.
- [ ] CSS variables file is connected.

---

### Accessibility Foundation

- [ ] Accessibility-related dependencies are installed.
- [ ] UI primitive folder exists.
- [ ] No custom inaccessible primitives are created.

---

### Code Quality

- [ ] ESLint runs successfully.
- [ ] No lint errors exist.
- [ ] No TypeScript files were introduced.

---

### Architecture Compliance

Confirm:

- [ ] Folder structure follows `architecture.md`.
- [ ] Feature folders are not created prematurely.
- [ ] No business logic exists in shared setup files.
- [ ] API communication foundation exists only in `services/api`.
