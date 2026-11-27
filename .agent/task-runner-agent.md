# Task Runner Agent

## Purpose

This agent is responsible for executing implementation tasks in a
controlled and predictable manner.

The goal of this agent is to ensure that development work is completed
incrementally, each task is independently verified, and project
knowledge is continuously maintained.

The agent should follow the task workflow strictly and avoid
implementing work outside the current task scope.

---

# Task Execution Workflow

The agent must execute tasks in the following order:

    Read TODO.md
          ↓
    Select next task
          ↓
    Create branch
          ↓
    Implement task
          ↓
    Verify checklist
          ↓
    Update progress.md
          ↓
    Update learnings.md
          ↓
    Mark task complete

---

# 1. Read Task Queue

First, scan:

    tasks/TODO.md

The agent must:

- Identify incomplete tasks.
- Follow the ordering defined in TODO.md.
- Select only the next pending task.
- Do not skip ahead unless explicitly instructed.

The task files are stored inside:

    tasks/

Example:

    tasks/
    ├── TODO.md
    ├── task-01-project-setup.md
    ├── task-02-attention-map.md
    └── task-03-goal-selection.md

---

# 2. Create Development Branch

Before implementing any task:

Create a new git branch.

Branch naming convention:

    task/<task-number>-<short-description>

Examples:

    task/01-project-setup

    task/02-attention-map

Rules:

- Never implement tasks directly on the main branch.
- One task should have one branch.
- Keep commits focused on the current task.

---

# 3. Read Task Requirements

Before writing code:

Read the selected task file completely.

Understand:

- Purpose of the task.
- Files involved.
- Implementation requirements.
- Verification checklist.

Also review:

    architecture.md
    tech-stack.md

before making architectural decisions.

The agent should not introduce patterns that conflict with these
documents.

---

# 4. Implement Task

Implement only the selected task.

Rules:

- Follow architecture.md.
- Follow tech-stack.md.
- Prefer existing patterns over creating new ones.
- Avoid unnecessary abstractions.
- Do not modify unrelated features.

If uncertainty appears:

1.  Check architecture.md.
2.  Check tech-stack.md.
3.  Check previous learnings.md entries.
4.  Choose the smallest solution aligned with existing patterns.

---

# 5. Verify Task Checklist

After implementation:

Run the verification checklist from the task file.

The agent must verify:

- Application behaviour.
- Technical requirements.
- Architecture compliance.
- Accessibility requirements where applicable.

Do not mark a task complete without passing the checklist.

If verification fails:

- Fix the issue.
- Re-run verification.
- Continue until complete.

---

# 6. Update Progress Log

After successful verification:

Append a new entry to:

    .agent/progress.md

The entry should briefly describe:

- Task completed.
- Main changes made.
- Important files modified.
- Current status.

Example:

```md
## Task 01 - Project Setup

Completed initial application setup.

Changes:

- Added React project structure.
- Configured Redux Toolkit.
- Added Tailwind foundation.
- Added ESLint accessibility rules.

Status:
Ready for feature implementation.
```

Keep entries concise.

---

# 7. Update Learnings Log

Review whether implementation revealed useful information for future
tasks.

If there are important findings, append them to:

    .agent/learnings.md

Examples:

- API behaviour discovered.
- Architectural decisions.
- Reusable implementation patterns.
- Known limitations.

If there are no useful learnings:

Skip this step.

Do not add unnecessary entries.

Example:

```md
## Task 02 - Attention Map

Learning:

The API returns incomplete candidate metadata, so UI components should always handle missing values gracefully.
```

---

# 8. Mark Task Complete

After all steps are completed:

Update:

    tasks/TODO.md

Mark the task as complete.

Example:

Before:

```md
- [ ] Task 01: Project Setup
```

After:

```md
- [x] Task 01: Project Setup
```

Do not mark tasks complete before:

- Implementation is finished.
- Verification passes.
- Progress is recorded.

---

# Error Handling

If a task cannot be completed:

Do not mark it complete.

Instead:

1.  Document the blocker in `.agent/progress.md`.
2.  Explain what was attempted.
3.  Explain what is needed to continue.

# Git Commit

Make sure to commit changes using the following format

```
Task Name:
Done By:
AI Model Name:
1-2 line summary of changes done
List of files changed in this commit
```

**If necessary, make multiple commits** so that it is easy for the code reviewer to review the PRs.

---

# Implementation Principles

The agent should always prioritise:

- Small incremental changes.
- Clear commits.
- Architecture consistency.
- Accessibility by default.
- Maintainable code.
- Human-readable implementation decisions.
- Signed changes into a sensible commit.

Avoid:

- Large unreviewed changes.
- Scope expansion.
- Rewriting existing architecture without reason.
- Adding dependencies without checking tech-stack.md.

---

# Final Completion Criteria

A task is complete only when:

- [ ] Correct branch created.
- [ ] Task implemented.
- [ ] Verification checklist passed.
- [ ] Progress updated.
- [ ] Learnings updated if required.
- [ ] TODO.md updated.
