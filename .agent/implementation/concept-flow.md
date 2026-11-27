# Concept Flow: Attention Map → Goal → Queue → Review Session

## Purpose

This document defines the conceptual interaction flow for the Candidate
Review Tool.

It should be used together with:

- `./.agent/discovery/product-principles-and-behaviour.md`
- `./.agent/discovery/workflow-and-goals.md`

to ensure implementation decisions remain aligned with the product
philosophy.

The product should help recruiters understand their workload, choose
what work to focus on, and review candidates with confidence.

The product should not automate hiring decisions or determine candidate
importance.

---

# Core Interaction Model

The product combines:

1.  Attention Map
2.  Goal-based entry point
3.  Review Queue
4.  Candidate Workspace
5.  Review Session

The flow is:

    Attention Map
          ↓
    Select Goal
          ↓
    Generate Queue
          ↓
    Review Session
          ↓
    Candidate Workspace
          ↓
    Judgement
          ↓
    Next Candidate

The recruiter can return to the Attention Map at any point.

---

# 1. Attention Map

## Purpose

The Attention Map helps the recruiter understand where their attention
may be needed.

It represents:

> "Where could my work focus go?"

It does not represent:

> "Which candidates are better."

The map should surface attention opportunities based on known workflow
states and available data.

---

## Relationship with Goals

Each attention opportunity can map to one or more goals.

Example:

Attention opportunity:

    Applied stage has many candidates

Possible goals:

- Review new candidates
- Review oldest applications
- Review incomplete applications

Attention Map:

"What exists?"

Goal:

"What do I want to do about it?"

---

## Principles

The Attention Map should:

- Help the recruiter orient themselves.
- Make workload visible.
- Avoid making hidden prioritisation decisions.
- Allow the recruiter to choose the next activity.

The system should not tell the recruiter:

"You should review these candidates first."

Instead:

"There are 83 candidates in Applied stage."

---

# 2. Goal Selection

## Purpose

Goals represent recruiter intentions.

The recruiter chooses the type of work they want to perform.

Current goals are product-defined.

**User-created goals are out of scope.**

---

## Available Goals

## Prepare for an interview

Purpose:

Help recruiters prepare candidates who have already reached the
interview stage.

Logic:

    stage == "interview"

---

## Review candidates awaiting decision

Purpose:

Help recruiters review candidates requiring human judgement.

Logic:

    stage == "in_review"

Default sorting:

    applied_at

---

## Review new candidates

Purpose:

Help recruiters process incoming applications.

Logic:

    stage == "applied"

Default sorting:

    applied_at

---

## Review incomplete applications

Purpose:

Help recruiters identify candidates where information is missing.

Logic:

Candidates with missing available information:

- application answers
- contact details

Important:

Missing information should be highlighted, not treated as a negative
candidate signal.

---

## Future Goal

## Review oldest applications

Purpose:

Help recruiters process applications waiting the longest.

Logic:

    sort by applied_at ascending

This should represent operational prioritisation, not candidate quality.

---

# 3. Queue Generation

## Purpose

After selecting a goal, the system creates a focused candidate queue.

The queue represents organised work.

It does not represent candidate ranking.

---

## Queue Transparency

Every queue should explain:

- Why candidates are included.
- What criteria created the queue.
- What sorting is applied.

Example:

    Review new candidates

    37 candidates | Reason: Stage = Applied | Sorted by: Oldest application first

---

## Sorting Behaviour

Default sorting belongs to the selected goal.

If the recruiter changes sorting:

- The UI should update the visible criteria.
- The recruiter should understand the current ordering.

Example:

Before:

    Sorted by oldest application

After changing:

    Sorted by newest application

The system should make the change explicit.

---

# 4. Review Session

## Purpose

The Review Session puts the recruiter into a focused working mode.

It helps transform a large queue into a manageable activity.

The intention is to encourage progress without turning recruitment into
a productivity game that pressures judgement quality.

---

## Session Behaviour

The recruiter should understand:

- Current queue size.
- Progress through the session.
- Remaining candidates.

Example:

    Reviewing candidate 8 of 37

---

## Completion

A completed review session can provide positive reinforcement.

Example:

    Review session complete
    37 candidates reviewed

The completion state should encourage progress but should not reward
speed over thoughtful judgement.

---

# 5. Candidate Workspace

## Purpose

The Candidate Workspace supports recruiter judgement.

It should show:

- Candidate information.
- Relevant application details.
- Current stage.
- Missing information.
- Queue context.

---

## Context Preservation

The workspace should maintain:

- Candidate being reviewed.
- Queue context.
- Position within the review session.

The goal does not need to remain visible because the queue context
already communicates the current activity.

---

## Information Priority

Information hierarchy should depend on the selected goal.

Example:

For:

    Prepare for an interview

Prioritise:

- candidate details
- application answers
- interview-relevant information

For:

    Review incomplete applications

Prioritise:

- missing fields
- unanswered questions
- incomplete information

The interface should adapt information emphasis based on the recruiter's
current task.

---

# 6. Judgement Loop

The product workflow is:

    Understand context
            ↓
    Review evidence
            ↓
    Make judgement
            ↓
    Take action
            ↓
    Continue session

The recruiter owns the judgement.

The system provides:

- organisation
- context
- evidence

The system does not provide:

- candidate scores
- hiring recommendations
- automated decisions

---

# Design Principles for Implementation

Before implementing any feature, ask:

1.  Does this help the recruiter understand where attention is needed?
2.  Does this allow the recruiter to choose their work focus?
3.  Does this explain why information or queues are presented?
4.  Does this support judgement without replacing it?
5.  Does this preserve recruiter control?

If not, reconsider the feature.

---

# Scope Decision

The goal is not to build a complete ATS.

The goal is to create a thoughtful end-to-end workflow:

    Attention Map
    → Goal
    → Queue
    → Review Session
    → Candidate Workspace
    → Judgement
    → Continue

A complete, coherent workflow is preferred over many disconnected
features.
