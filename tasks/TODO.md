# Implementation Task Queue

## Purpose

This file defines the ordered implementation sequence for the AI
task-runner agent.

The agent must:

1.  Read tasks in order.
2.  Pick the next incomplete task.
3.  Create a dedicated branch.
4.  Implement the task.
5.  Verify the task checklist.
6.  Update `.agent/progress.md`.
7.  Update `.agent/learnings.md` if useful learnings exist.
8.  Mark the task complete.

Tasks should not be skipped unless explicitly instructed.

---

# Foundation Phase

## Completed

- [x] Task 01: Project Setup Based on Tech Stack

Purpose: Create the React application foundation, folder structure,
Redux setup, routing, Tailwind configuration, ESLint configuration, and
API boundary.

- [x] Task 02: Global Design System Foundation

Purpose: Create the accessible UI foundation using shadcn/ui and Radix
primitives, establish design tokens, and create the internal
`components/ui` proxy layer.

---

- [x] Task 03: API Data Layer Foundation

Purpose: Create the centralised API communication layer with service
boundaries, predictable responses, and error handling.

---

## Pending

- [x] Task 04: Application Shell and Layout Foundation

Purpose: Create reusable layout components including application shell,
page containers, and split view structure.

---

# Core Workflow Phase

- [x] Task 05: Attention Map Feature

Purpose: Implement workload visibility without ranking or recommendation
logic.

---

- [x] Task 06: Goal Selection Feature

Purpose: Allow recruiters to choose review intent and prepare workflow
transition.

---

- [x] Task 07: Queue Generation Workflow

Purpose: Transform selected recruiter goals into transparent candidate
review queues.

---

- [x] Task 08: Candidate Queue UI

Purpose: Create candidate browsing experience with scanning-focused
views and selection behaviour.

---

- [x] Task 09: Candidate Workspace

Purpose: Create the recruiter review environment containing candidate
information, evidence, missing information, and actions.

---

- [x] Task 10: Review Session Flow

Purpose: Create focused review workflow with progress tracking,
navigation, and session context.

---

# Action and Reliability Phase

- [x] Task 11: Candidate Stage Update Flow

Purpose: Allow recruiters to explicitly update candidate stages with
confirmation and failure recovery.


---

- [x] Task 12: Loading and Error States

Purpose: Create shared feedback components for loading, errors, empty
states, and retry actions.

---

# Quality Phase

- [x] Task 13: Accessibility Audit

Purpose: Verify keyboard navigation, semantic structure, screen reader
support, focus handling, and accessibility compliance.

---

- [x] Task 14: Interaction and Animation Polish

Purpose: Add meaningful Framer Motion interactions while maintaining
calm and professional workflows.

---

- [x] Task 15: Final Workflow Verification

Purpose: Validate the complete recruiter workflow, technical quality,
accessibility, and product principles.

---

- [x] Task 16: Workflow and Interaction Refinement

Purpose: Refine recruiter workflow with contextual breadcrumbs, progressive goal expansion, controlled queue preparation, instant candidate switching in review session, global snackbar feedback, and goal-based visual hierarchy in workspace.

---

- [x] Task 17: Review Mode Transition and Workflow Refinement

Purpose: Refine transitions between queue browsing and review panel with Framer Motion, eliminate nested double scrolling, clean breadcrumbs from transient states, remove empty missing information noise, and skip redundant intermediate goal selection.

---

- [x] Task 18: Attention Map Refinement

Purpose: Refine Attention Map as the primary recruiter interaction point, eliminate AI visual artifacts and assistant branding, enforce single-card accordion focus, progressively reveal workflow goals, and transition seamlessly into candidate review.

---

# Completion Criteria

The project is complete when:

- [x] All tasks are implemented.
- [x] All verification checklists pass.
- [x] Application builds successfully.
- [x] Accessibility requirements are satisfied.
- [x] No candidate ranking or automated judgement exists.
- [x] Recruiter remains in control of all decisions.
