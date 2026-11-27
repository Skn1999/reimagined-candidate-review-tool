# Principles and Behaviours

## Purpose

This document is context for an AI system working on the Candidate Review Tool.

Its purpose is to improve product reasoning before proposing screens, features, interactions, or implementation decisions. The AI should use this document to understand the problem being solved, the principles that should guide decisions, and the observable behaviours the product should exhibit.

## 1. Problem Framing

A recruiter at a mid-size company is hiring for one Design Engineer position with around 150 applications, with more arriving every day.

The current workflow is based on a spreadsheet export. The problem should not be framed simply as "spreadsheets are bad". The deeper problem is the recruiter's workflow for processing a large candidate queue.

The recruiter needs to:

1.  Understand how many applicants there are and where they are in the hiring process.
2.  Understand where work or attention is accumulating.
3.  Find candidates that need attention.
4.  Inspect an individual candidate and their application answers.
5.  Make a judgement using imperfect and sometimes incomplete information.
6.  Move the candidate through the hiring stages.
7.  Know whether their actions and the system state can be trusted.

The product should therefore focus on the smallest workflow that meaningfully improves this work rather than attempting to build a complete recruitment platform.

The product problem can be understood as a workflow loop:

**Large candidate queue → recruiter needs to know where attention should go → candidate is selected → recruiter needs to understand imperfect information quickly → recruiter makes their own judgement → candidate stage is changed → system clearly communicates whether the change succeeded → recruiter continues working through the queue.**

This model should be preferred over thinking of the product as a
collection of disconnected screens.

## 1.1 Key user difficulties

The product-principles exploration identified three important pain
points:

- The recruiter may not know where to start.
- Candidate information can be messy and difficult to compare.
- The recruiter may be anxious about making the right decision when
  information is incomplete.

These should be treated as related symptoms of a broader workflow
problem rather than automatically as three separate features.

A useful interpretation is:

**Large queue → unclear prioritisation → difficult information processing → uncertain judgement**

This is a product hypothesis, not a proven research finding. Do not
present it as research-backed user behaviour beyond what the `problem-charter.md` provides.

## 1.2 Main Guiding Principle

> The system ooperates on 2 principles. Main pricinple is helping the recruiter prioritise the list of candidates. Second is supporting the recruiter's decision making process under incomplete information.

## 1.3 Candidate processing

For this product, "processing a candidate" currently means:

**Scan candidate list → pick a candidate → analyse the application → make a judgement → change status.**

The important unit of work is therefore not simply viewing a candidate profile. It is completing a review loop and continuing to the next piece of work.

The workflow should minimise unnecessary friction between completing one candidate review and continuing with the queue.

## 1.4 What judgement means

The system should support recruiter judgement, not replace it.

The available information includes candidate name, candidate email, candidate profiles, application form answers, job information, stages, and application dates.

For judgement, give more focus on the response answers and what information is present and what is missing, while helping recruiters see them at a glance.

The product should help the recruiter understand the available evidence and its limitations. It should not invent a scoring model, automated hiring recommendation, or black-box decision system.

The source material does not define a formal candidate scoring rubric. Therefore, the AI must not assume that one exists.

## 1.5 What work piling up means

The product should help the recruiter understand where work is
accumulating.

The system can reliably reason about information that exists in the
available data, such as candidate counts, stages, and application dates.

It should not claim to know facts that the API does not provide. For
example, the API does not establish a "last reviewed" or "last touched" timestamp, so the product should not present "untouched for more than three days" as a factual workload metric.

Similarly, the system does not know the recruiter's personal processing capacity. It can show workload indicators, but should not state that a recruiter is "overloaded" as a fact without supporting information.

# 2. Product principles

## Principle 1: Help the recruiter decide where to spend attention

The product should reduce the uncertainty of "where do I start?" without
making hiring decisions on the recruiter's behalf.

Prioritisation should primarily operate on workflow information that the
system actually knows, such as candidate stage, application date, and
available filters.

The product may help surface relevant work, but it should not silently
rank candidates by perceived quality unless an explicit, explainable
criterion is introduced.

### Avoid

- Invented candidate scores.
- Unexplained "best candidate" rankings.
- AI-generated hiring recommendations presented as facts.
- Pretending that workload capacity is known when it is not.

### Prefer

- Clear stage-based filtering.
- Useful candidate-list ordering.
- Workload visibility based on actual data.
- Explicit user-controlled prioritisation.

## Principle 2: Support judgement, do not automate the judgement

The recruiter remains responsible for deciding whether a candidate
progresses.

The product should make relevant information easier to inspect and
understand, especially when candidate data is incomplete, inconsistent,
blank, or poorly formatted.

The system should help answer:

- What information do I have?
- What information is missing?
- What stage is this candidate in?
- What did they answer?
- When did they apply?

It should not imply:

- This candidate is objectively good.
- This candidate should be interviewed.
- This candidate is unsuitable.

### Avoid

- Black-box decision making.
- Unexplained candidate scores.
- AI recommendations that look authoritative.
- Hiding uncertainty behind polished summaries.

### Prefer

- Transparent evidence.
- Clear missing-data states.
- Human-controlled decisions.
- Information hierarchy that makes relevant evidence easy to inspect.

## Principle 3: Be honest about uncertainty and incomplete data

Candidate data is intentionally imperfect.

The API may contain:

- Missing email addresses.
- Missing phone numbers.
- Candidates with no contact information.
- Inconsistent phone formats.
- Inconsistent salary formats.
- Blank form answers.
- Raw ISO timestamps.
- Machine-style stage names such as `in_review`.

The UI must not clean up imperfect data in a way that changes its
meaning or hides uncertainty.

Missing information should be visibly represented as missing rather than
silently omitted or fabricated.

The product should distinguish between:

- Information that exists.
- Information that is missing.
- Information that could not currently be retrieved.
- Information that may be stale because of a failed or delayed
  request.

## Principle 4: Preserve trust through system transparency

Trust does not mean guaranteeing that data is never stale or that
requests never fail. The backend is intentionally unreliable.

Trust means the interface does not make the system appear more certain
than it actually is.

The recruiter should not have to wonder:

- Did my action succeed?
- Did the candidate's stage actually change?
- Am I looking at current data?
- Did the system fail to load something?
- Is this information missing, or did the request fail?
- What should I do next?

### Prefer

- Explicit loading states.
- Explicit failure states.
- Clear success confirmation.
- Clear distinction between current, missing, and unavailable
  information.
- Recovery actions where appropriate.
- No silent failure.

### Avoid

- Showing a successful state after a failed mutation.
- Hiding API failures.
- Silently replacing failed data with assumptions.
- Presenting uncertain information as unquestionably current.

## Principle 5: Treat stage changes as meaningful actions

Changing a candidate's stage is a mutation, not merely navigation.

The API supports:

`applied → in_review → interview → offer`

A stage change should therefore have clear feedback.

If a stage update fails, the UI should preserve the recruiter's correct
mental model of the candidate's actual state.

The exact recovery pattern can be decided during design and
implementation, but the core principle is:

**Never represent a failed state-changing action as successful.**

## Principle 6: Design around the real workflow, not around a screen inventory

The product should be thought of as a continuous review workflow:

**Find attention → inspect → judge → act → continue**

Screens should exist because they support this workflow, not because a
recruitment product conventionally has a dashboard, list page, profile
page, and settings page.

A dashboard is useful only if it helps the recruiter understand workload
or decide where to focus.

A candidate detail view is useful only if it supports candidate
judgement.

A candidate list is useful only if it helps the recruiter find and
prioritise work.

## Principle 7: Keep the recruiter in control

The product should assist with organisation and information processing
while leaving hiring judgement to the recruiter.

The recruiter should explicitly control:

- Which candidates they inspect.
- Which filters they apply.
- Whether a candidate progresses.
- When a candidate's stage changes.

The system can make these actions easier and more visible, but should
not make hidden decisions on the user's behalf.

## Principle 8: Accessibility is part of the workflow

Accessibility should be considered as part of the interaction model
rather than treated as a final polish task.

The implementation should prioritise at least:

- Keyboard-first operation.
- Visible focus states.
- Meaningful labels.
- Status information that is not communicated through colour alone.
- Understandable error and loading states.

Accessibility work should be scoped to the highest-impact interaction
paths within the assignment time.

# 3. Product Behaviours

## 3.1 Starting work

The product should help the recruiter understand:

- How many candidates exist.
- How candidates are distributed across stages.
- Which stage or set of candidates may require attention.
- How to get from workload awareness to the candidate list.

The product should **not** claim to know the recruiter's capacity or
create new workload metrics unsupported by the available data.

## 3.2 Finding candidates

The candidate list should allow the recruiter to:

- See useful candidate summary information.
- Understand each candidate's current stage.
- Understand when they applied.
- Filter candidates using information the system actually has.
- Move from the list to an individual candidate efficiently.

Candidate discovery should support workflow prioritisation rather than
attempt to judge candidate quality automatically.

## 3.3 Inspecting a candidate

The candidate detail experience should make relevant information easy to
scan.

At minimum, the recruiter should be able to understand:

- Name.
- Email, when available.
- Phone, when available.
- Current stage.
- Application date.
- Application form answers.

Missing values should be explicit.

Blank application answers should remain understandable as blank rather
than being interpreted as negative answers.

Raw or machine-oriented values should be presented in a human-readable
way where this does not alter their meaning.

## 3.4 Handling incomplete information

When information is missing:

- Show that it is missing.
- Do not fabricate a value.
- Do not imply that missing information is evidence against the
  candidate.
- Do not unnecessarily block the recruiter's judgement unless the
  product has an explicit requirement to do so.

The system should help the recruiter distinguish "the candidate did not
provide this" from "the system failed to retrieve this".

## 3.5 Supporting judgement

The interface should make it possible for the recruiter to form their
own judgement from the available information.

The product can improve:

- Information hierarchy.
- Scanability.
- Grouping of application answers.
- Visibility of missing information.
- Context around the candidate's current stage.

The product should not make or conceal a hiring decision.

## 3.6 Changing a candidate's stage

The recruiter should be able to change the candidate's stage.

The interaction should make clear:

1.  What stage the candidate is currently in.
2.  What action the recruiter is about to take.
3.  Whether the action succeeded.
4.  What the resulting state is.

If the API fails:

- Do not show the new stage as if it were saved.
- Make the failure visible.
- Keep the UI state consistent with the known server state.
- Provide a sensible recovery path where possible.

## 3.7 Continuing through the queue

After processing a candidate, the product should make it easy to
continue working.

Avoid unnecessary navigation steps that force the recruiter to
repeatedly reconstruct where they were in the candidate queue.

The interaction should support:

**Candidate → decision → status change → next piece of work**

The exact interaction pattern can be determined during design and
implementation.

## 3.8 Handling API latency and failure

The mock API intentionally introduces random latency and fails every
fifth request.

The UI should therefore have intentional behaviour for:

- Loading.
- Delayed responses.
- Failed reads.
- Failed candidate-detail requests.
- Failed stage updates.

The product should not treat network reliability as an exceptional
implementation detail. It is part of the assignment's core interaction
problem.

## 3.9 Avoiding misleading states

The system should never create a false impression of certainty.

Examples:

### Bad

"Candidate moved to Interview" when the PATCH request failed.

### Better

"Could not update candidate. They remain in Review."

### Bad

Candidate information disappears because a request failed, with no
explanation.

### Better

The UI explains that the information could not be loaded and gives the
recruiter a recovery option.

### Bad

A missing phone number is silently hidden.

### Better

"Phone: Not provided"

## 3.10 Accessibility behaviour

Core candidate review and stage-change flows should be operable using
the keyboard.

The interface should provide:

- Predictable focus movement.
- Visible focus.
- Semantic controls.
- Accessible names.
- Non-colour-only status communication.
- Accessible feedback for loading and errors.

Accessibility should be validated on the highest-value workflow rather
than attempting exhaustive coverage within the assignment time.

# 4. Decision Rules for the AI

When proposing a new feature, screen, interaction, or implementation,
evaluate it against these questions.

### Problem relevance

Does it directly improve:

- knowing where to start?
- finding relevant work?
- understanding imperfect candidate information?
- supporting a human judgement?
- changing candidate stages?
- continuing through the queue?
- trusting system state?

If not, it is probably not core.

### Evidence

Does the behaviour rely on data actually available through the API?

If not, identify it explicitly as an assumption before designing around it.

### Human agency

Prefer the feature supporting recruiter judgement, rather than making an unexplained hiring judgement?

### Trust

Could the interaction leave the recruiter uncertain about:

- what happened?
- whether an action succeeded?
- whether data is stale or current?
- whether information is missing or unavailable?

If yes, improve the interaction.

### Scope

Does the feature justify its cost within a roughly 10-hour assignment?

If not, move it out of the core slice.

### Workflow continuity

Does the feature make the review loop easier, or does it add navigation and cognitive overhead?

Prefer improvements to:

**Find → Inspect → Judge → Act → Continue**

# 5. Out of current scope

- Team collaboration
- Management visibility
- Interview scheduling
- Assignments
- Candidate communication
- Automation of candidate judgement
- AI-driven black-box candidate judgement here.
- Management reporting.
- Multi-user collaboration.
- External investigation workflows.
- Automated candidate scoring.
- Any kind of Client-side data enrichment.
- AI hiring recommendations.
- A full recruitment management suite.

# 6. Product North Star

The product should help a recruiter **work through a large candidate queue confidently**.

It should make it easier to:

**Know where to focus → understand the candidate → make their own judgement → change the candidate's stage → know what actually happened → continue working.**

The product is not trying to decide who should be hired.

It is trying to make the recruiter's existing judgement workflow
clearer, faster, and more trustworthy.
