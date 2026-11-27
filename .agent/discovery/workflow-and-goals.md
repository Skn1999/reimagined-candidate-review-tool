# User Flow and Product Features

## Purpose

This document defines the intended user flow and product feature goals and direction for the Candidate Review Tool.

It should be used alongside `./product-principles-and-behaviour.md` to keep implementation decisions aligned with the product philosophy.

The product should help recruiters organise their work, understand
candidates, and make their own judgements. It should not automate hiring decisions.

---

# Selected Interaction Model

The product combines:

1.  Review Queue + Candidate Workspace
2.  Goal-based entry point

The reasoning:

- The review workspace supports continuous candidate processing.
- The goal-based entry point helps recruiters decide what type of work they want to focus on.
- The system organises work, but does not decide candidate quality.

The recruiter should understand:

- Why a queue exists.
- How candidates entered the queue.
- What information is available.
- What action is possible next.

---

# User Flow

## 1. Select a review goal

The recruiter starts by selecting a work goal.

The system may suggest common goals based on available recruitment states.

Each goal must explain how it creates the queue.

Example:

Goal: "Review new candidates"

Explanation: "Showing candidates currently in Applied stage, ordered by application date."

The system should help organise work, not secretly prioritise candidates.

---

## 2. Review candidate queue

The system presents a focused queue based on the selected goal.

The queue should:

- Explain in one-line why candidates are included.
- Provide enough context to understand the workload.
- Allow the recruiter to choose candidates.
- **Avoid** implying that candidates are ranked by quality.

> The queue represents organised work, not automated judgement.

---

## 3. Open candidate workspace

The candidate workspace supports recruiter understanding.

It should help the recruiter:

- Read application information.
- Understand available candidate details.
- See current stage.
- Notice missing information.
- Form an independent judgement.

> The product should prioritise information needed for judgement rather than showing everything available.

---

## 4. Recruiter judgement

The recruiter decides what happens next.

Possible actions:

- Change candidate stage.
- Keep candidate unchanged.
- Move to another candidate.

The system supports judgement but does not make it.

---

## 5. Continue workflow

After reviewing a candidate, the recruiter should continue through the
selected queue.

The intended loop:

Goal → Queue → Candidate → Judgement → Next candidate

---

# Prioritised Goals List

## 1. Prepare for an interview

**Purpose**: Help recruiters prepare candidates already moved to interview stage.
**Queue logic:**

    stage == "interview"

**Reason**: The selection decision has already happened. The product supports preparation, not evaluation.

---

## 2. Review candidates awaiting decision

**Purpose**: Help recruiters review candidates currently being evaluated.

**Queue logic**:

    stage == "in_review"

**Sort**:

    applied_at

**Reason**: These candidates require human judgement. The system should provide evidence and context, not recommendations.

---

## 3. Review new candidates

**Purpose**: Help recruiters process incoming applications.

**Queue logic:**

    stage == "applied"

**Sort**:

    applied_at

**Reason**: This represents incoming work and helps recruiters know where to begin.

---

## 4. Review incomplete applications

**Purpose**: Help recruiters identify candidates where information may be
missing.

**Queue logic:** Candidates with missing available information such as:

- application answers
- contact details

**Reason**: Missing information creates uncertainty during judgement. The system should highlight information gaps, not interpret them as negative signals.

---

# Future Goal

## 5. Review oldest applications

**Purpose**: Help recruiters process applications waiting the longest.

**Queue logic:**

    sort by applied_at ascending

**Reason**: This is an operational prioritisation method. It should not imply anything about candidate quality.

---

# Product Boundaries

The product should:

- Organise recruiter work.
- Make queues understandable.
- Support candidate understanding.
- Support human judgement.

The product should not:

- Score candidates.
- Recommend hiring decisions.
- Hide uncertainty.
- Create unexplained priorities.
- Replace recruiter judgement.

---

# AI Implementation Check

Before implementing any feature, evaluate:

1.  Does this help the recruiter understand what work to do next?
2.  Does this reduce unnecessary cognitive effort?
3.  Does this support human judgement?
4.  Can the recruiter understand why this information or queue exists?
5.  Does this preserve recruiter control?

If not, reconsider the feature.
