# Task 02: Global Design System Foundation

## 1. Purpose of the Task

Create the initial accessible design system layer.

This task establishes: - Tailwind design tokens. - shadcn/Radix based UI
primitives. - Internal component proxy layer. - Linear-inspired visual
foundation.

Do not create product-specific components.

## 2. Files Included During the Task

Generate:

    src/components/ui/
    ├── Button.jsx
    ├── Input.jsx
    ├── Card.jsx
    ├── Dialog.jsx
    ├── DropdownMenu.jsx
    ├── Tooltip.jsx
    └── index.js

    src/styles/
    ├── tokens.css
    └── globals.css

Update:

    tailwind.config.js
    package.json

## 3. Implementation Details

- Use shadcn/ui patterns and Radix primitives.
- Never import Radix directly inside feature code.
- Expose primitives through components/ui.
- Use CSS variables for design tokens.
- Follow Linear-inspired principles:
  - dense information layouts
  - neutral colours
  - strong typography hierarchy
  - subtle interactions

Create accessible primitives: - Button - Input - Card - Dialog -
DropdownMenu - Tooltip

## 4. Verification Checklist

- [ ] UI primitives render correctly.
- [ ] Components are keyboard accessible.
- [ ] Focus states work.
- [ ] Features can import from components/ui only.
- [ ] Tailwind uses design tokens.
