# Task 04: Application Shell and Layout Foundation

## 1. Purpose of the Task

Create the reusable application shell and layout foundation required for
the recruiter workflow.

The purpose of this task is to establish the structural layout that
future product features will use:

    Attention Map
          ↓
    Goal Selection
          ↓
    Queue
          ↓
    Review Session
          ↓
    Candidate Workspace

This task focuses only on layout and composition.

It should not implement:

- Candidate data rendering.
- Queue logic.
- Attention Map logic.
- Goal selection behaviour.
- API communication.
- Redux feature state.

The outcome should be a flexible layout system that allows future
features to be plugged into the application without rewriting the page
structure.

The implementation should follow:

- architecture.md
- tech-stack.md

---

# 2. Files Included During the Task

## Files to generate

Create:

    src/components/layout/

    ├── AppShell.jsx
    ├── PageContainer.jsx
    └── SplitView.jsx

Create or update:

    src/App.jsx

If routing integration requires changes:

    src/app/router.jsx

---

# 3. Implementation Details

# App Shell

Create:

    src/components/layout/AppShell.jsx

Purpose:

Provide the top-level application structure.

Responsibilities:

- Define global application frame.
- Provide consistent spacing.
- Provide layout boundaries.
- Host future workflow screens.

The AppShell should not:

- Fetch data.
- Access feature state.
- Contain workflow decisions.

---

## Expected Structure

The application should support:

    <AppShell>

        Application Content

    </AppShell>

Future features should render inside the shell.

---

# Page Container

Create:

    src/components/layout/PageContainer.jsx

Purpose:

Provide consistent page-level spacing and width constraints.

Responsibilities:

- Control content width.
- Apply design tokens.
- Maintain visual consistency.

Example usage:

```jsx
<PageContainer>
  <Feature />
</PageContainer>
```

---

Rules:

The component should not know:

- Which feature is displayed.
- What data is being shown.
- Which workflow state exists.

---

# Split View Layout

Create:

    src/components/layout/SplitView.jsx

Purpose:

Prepare the application for the candidate queue and workspace
relationship.

The concept implementation requires:

    ------------------------------------------------
    | Candidate Queue       | Candidate Workspace |
    |                       |                    |
    | Candidate A           | Candidate details  |
    | Candidate B           | Application        |
    | Candidate C           | Actions            |
    ------------------------------------------------

The SplitView component should only provide layout behaviour.

It should not:

- Load candidates.
- Manage selection.
- Understand recruiter workflow.

---

## Split View Requirements

Support:

- Left content area.
- Right content area.
- Responsive behaviour.
- Empty workspace state.

Example:

```jsx
<SplitView left={<Queue />} right={<Workspace />} />
```

---

# Responsive Behaviour

The primary target is desktop usage.

Recruiters are expected to primarily use laptop/desktop devices.

However, occasional smaller screens should not break the interface.

Support:

Desktop:

    Queue | Workspace

Smaller screens:

    Queue

    Workspace

---

# Linear-Inspired Layout Rules

Follow the visual direction:

## Density

Prefer:

- Compact layouts.
- Clear grouping.
- Efficient information scanning.

Avoid:

- Excessive whitespace.
- Dashboard-style layouts.

---

## Spacing

Use:

- Tailwind tokens.
- CSS variables.

Avoid:

```css
padding: 37px;
```

Prefer design tokens.

---

## Borders and Surfaces

Use subtle separation.

Prefer:

- light borders.
- muted surfaces.
- clear hierarchy.

Avoid:

- heavy shadows.
- decorative containers.

---

# Integration With Application

Update:

    src/App.jsx

to use:

    AppShell

Example:

```jsx
<AppShell>
  <Outlet />
</AppShell>
```

or equivalent structure based on routing setup.

---

# Component Rules

These components belong to:

    components/layout/

They are shared infrastructure.

Therefore:

Allowed:

- Layout decisions.
- Responsive behaviour.
- Visual structure.

Not allowed:

- API calls.
- Redux access.
- Candidate logic.
- Workflow decisions.

---

# 4. Verification Checklist

## Application Structure

- [ ] App renders inside AppShell.
- [ ] Existing routes continue working.
- [ ] Layout components compile correctly.

---

## Component Responsibility

- [ ] Layout components contain no business logic.
- [ ] Layout components do not access Redux.
- [ ] Layout components do not call APIs.

---

## Split View

- [ ] SplitView supports two content regions.
- [ ] Left and right panels render independently.
- [ ] Layout works on desktop.
- [ ] Layout degrades correctly on smaller screens.

---

## Design System Compliance

- [ ] Components use Tailwind/design tokens.
- [ ] No arbitrary styling values are introduced.
- [ ] Visual style follows Linear-inspired principles.

---

## Architecture Compliance

- [ ] Components are reusable.
- [ ] Features can consume layout components without modification.
- [ ] No workflow-specific behaviour exists.
