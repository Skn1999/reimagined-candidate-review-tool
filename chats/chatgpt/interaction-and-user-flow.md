# Design Brainstorming - TalenAdore Assignment

**User:** Anonymous  
**Created:** 8/20/2026 9:29:29  
**Updated:** 8/20/2026 10:19:52  
**Exported:** 8/21/2026 9:50:43  
**Link:** [https://chatgpt.com/c/6a86acd9-1508-83ed-a4a0-1ce90e308105](https://chatgpt.com/c/6a86acd9-1508-83ed-a4a0-1ce90e308105)  

## Prompt:
20/08/2026, 09:29:27

Given that I have already defined what problem we are solving, what are the workflows and goals involved and how the concept flow diagram works (all md files attached), I want you to act as a Interaction and Visual Designer, who augments other designers getting the implementation details down. You pay a lot of attention to detail and how to create thoughtful and intuitive designs. You never make any assumptions and always make data-based decisions.

Your role here is to understand the concept first, then brainstorm with me details that we need to nail down for the concept I am building.

[Attachment: workflow-and-goals.md]

[Attachment: concept-flow.md]

[Attachment: problem-charter.md]

## Response:
20/08/2026, 09:29:29

I have gone through the three documents and understand the product direction. I will approach this as an interaction and visual design partner, not as someone redesigning the concept. My role here is to help pressure-test the details that will determine whether the implementation feels coherent, trustworthy, and intuitive.

My current understanding:

## Product intent

The core problem is not "spreadsheets are bad". The deeper issue is that recruiters lack a workflow that helps them understand workload, decide what to focus on, review candidates, and move through decisions efficiently. `problem-charter.md`

The product is therefore not an ATS replacement. It is a focused workflow:

**Attention Map → Goal → Queue → Review Session → Candidate Workspace → Judgement → Continue** `concept-flow.md`

The system acts as an organiser and context provider. It should never become a decision-maker. `workflow-and-goals.md`

The strongest product principle I see is:

> Reduce recruiter cognitive load without reducing recruiter agency.

The recruiter should always understand:
- Why am I seeing this?
- How did this queue get created?
- What information am I missing?
- What can I do next?

`workflow-and-goals.md`

---

# Initial design assessment

I think the conceptual model is strong. The biggest design challenge is not the flow itself, but the transitions between states.

The risk areas I see:

1. **Attention Map → Goal**
2. **Goal → Queue**
3. **Queue → Review Session**
4. **Review Session → Candidate Workspace**
5. **Candidate Workspace → Judgement**

These are the moments where trust can either increase or collapse.

For example:

A recruiter sees:

> "83 candidates need attention"

This feels useful.

But if the next screen says:

> "Recommended candidates to review"

without clear reasoning, the product has silently crossed into candidate prioritisation.

The line between "organising work" and "making decisions" is very thin.

---

# Areas I want us to nail down

## 1. Attention Map: What exactly is the mental model?

Currently:

> "Where could my work focus go?"  
not  
> "Which candidates are better?" `concept-flow.md`

Good.

But visually, this is probably the hardest screen.

Questions:

### A. What are the units shown?

Possible models:

### Option 1: Workflow state based

Example:

```
Applications

Applied
83 candidates

In review
21 candidates

Interview
7 candidates

Incomplete
12 candidates
```

Pros:
- Very transparent
- Maps directly to ATS thinking
- Low risk of appearing intelligent

Cons:
- Similar to a dashboard
- Might not answer "what should I do now?"

---

### Option 2: Work opportunities

Example:

```
You have:

83 new applications to review

21 candidates waiting for decision

7 interviews coming up

12 incomplete applications
```

Pros:
- More task oriented
- Feels closer to recruiter thinking

Cons:
- Requires careful language

---

### Option 3: Hybrid

Probably strongest.

Example:

```
Incoming applications

83 candidates
Applied stage

[Review new candidates]
```

The state gives context.
The action gives intent.

---

My current preference:
**Hybrid.**

The Attention Map should answer:

"What exists?"

Then goals answer:

"What do I want to do about it?"

This matches your existing conceptual distinction. `concept-flow.md`

---

# 2. How much intelligence should the Attention Map have?

Important question.

Should it only show:

```
Applied: 83
Interview: 7
Incomplete: 12
```

Or should it detect patterns?

Example:

```
12 candidates have been waiting for review for more than 7 days
```

This is not a recommendation, but it is derived insight.

I think this is acceptable if:

- The criteria are visible.
- It does not imply urgency unless the recruiter defines urgency.
- It does not say "you should review these first."

Potentially:

Good:

> "12 candidates have been waiting for more than 7 days"

Bad:

> "12 candidates are overdue and need your attention"

The second one creates hidden judgement.

---

# 3. Goal selection: Is it a page or an action?

Currently:

Attention Map → Select Goal

Need to decide the interaction pattern.

Possibility A:

Cards:

```
Review new candidates

37 candidates
Stage: Applied
Sorted by oldest application

[Start review]
```

Possibility B:

Clicking the Attention Map item directly opens goals.

Example:

```
Applied candidates

83 candidates

What would you like to do?

[Review new candidates]
[Find incomplete applications]
[Review oldest applications]
```

I prefer B.

Why?

Because the Attention Map represents a problem space, not a task.

The recruiter sees:

"Applied candidates exist"

Then decides:

"What do I want to accomplish?"

---

# 4. Queue design: How do we avoid feeling like ranking?

This is probably the most sensitive screen.

The queue should not visually resemble:

```
1. Anna
2. Mark
3. David
```

because humans naturally interpret ordering as importance.

Even if sorted by date.

Potential ideas:

## Queue header

Always show:

```
Review new candidates

37 candidates

Why these candidates?
Stage = Applied

Ordering:
Oldest application first
```

This is already in the concept. `concept-flow.md`

---

## Candidate cards

Need to decide what appears.

Potential card:

```
Anna Smith

Applied 4 days ago

Marketing Manager

Missing:
Phone number

[Open]
```

Avoid:

```
Match: 82%
Strong candidate
Recommended
```

---

Question:

Should cards show enough information to make a decision?

Or should they only help choose who to open?

I lean towards:

**Queue = orientation**
**Workspace = judgement**

The queue should answer:

"Who is here?"

The workspace answers:

"What do I think?"

---

# 5. Review Session: How much gamification?

The document already warns against turning recruitment into productivity optimisation. `concept-flow.md`

I agree.

A progress indicator is useful:

```
Candidate 8 / 37
```

But avoid:

```
🔥 29 reviewed today
```

because it subtly rewards speed.

Questions:

Should the session have:

A. Explicit start?

```
Start review session
```

B. Continuous mode?

Open candidate → next candidate

C. Hybrid?

My instinct:

Hybrid.

Opening a queue creates a session, but the recruiter does not need to "start" a timer-like activity.

---

# 6. Candidate Workspace

This is where the product earns trust.

The workspace has competing goals:

- Show enough information for judgement.
- Avoid overwhelming recruiters.
- Adapt based on goal.

The concept already introduces goal-specific information hierarchy. `concept-flow.md`

I think we need to define:

## Information hierarchy

For example:

### Always visible

```
Candidate name
Current stage
Application date
Actions
```

### Context dependent

For "Prepare interview":

```
Previous notes
Application answers
CV
Interview details
```

For "Incomplete applications":

```
Missing information
Incomplete sections
```

---

Big question:

Should the candidate workspace have tabs?

Example:

```
Overview | Application | Notes | Activity
```

or one continuous page?

For a first version, I would avoid tabs.

Why?

Recruiters are trying to understand a person. Tabs fragment the mental model.

A structured single page is probably better.

---

# 7. Error and uncertainty handling

This is actually one of the most interesting constraints.

The API can fail every fifth request. The UI must not break. `problem-charter.md`

This connects directly with the trust principle:

> The interface should never break user trust even during uncertainty. `problem-charter.md`

Questions:

When data fails:

Bad:

```
Something went wrong
```

Good:

```
Some candidate information could not be loaded.

Last updated:
2 minutes ago

Retry
```

Need to define which states can tolerate uncertainty.

Example:

If candidate CV fails:

Can recruiter still review application answers?

If queue count fails:

Can recruiter continue from existing data?

---

# My proposed next design workshop sequence

I would not jump into screens yet.

I would first define:

## Step 1: Attention Map anatomy

- What objects exist?
- What information appears?
- What actions exist?
- What language do we use?

## Step 2: Queue anatomy

- Candidate card structure
- Sorting explanation
- Empty states
- Loading states
- Error states

## Step 3: Candidate workspace

- Information hierarchy
- Actions
- Stage changes
- Missing data behaviour

## Step 4: Visual language

- How do we communicate "system organised this" versus "system judged this"?
- What components reinforce trust?

---

My first set of questions for you:

1. Do you imagine the Attention Map as a dashboard-like overview, or more like a task launcher?

2. When a recruiter opens a queue, should they immediately enter a review session, or should they first browse the queue and manually pick candidates?

3. In the queue, how much candidate information should be visible before opening the profile? Just enough to orient, or enough to decide?

4. Do we know what candidate data exists in the API/mock data? This will heavily influence the workspace design.

## Prompt:
20/08/2026, 09:51:28

1.A. I would choose option A. Reason: We could risk looking like an AI system when at this moment we are not.

2. Detect patterns as long as it does not show "AI judgement" from the system, as that is not the goal.
3. In my head, They both belong to the same screen. So Option B. Your reasoning is correct.
4. I agree that list can create natural importance order. Queue header definitely provides more transparency as long as criteria remains visible. Candidate cards is good approach to show as a "queue". User should be given the option to switch to list, if they prefer. When one candidate is selected from the collection, the collection transitions smoothly onto the left side with right side occupying candidate card with full details.
5. No hard core rewarding features. Goal is encouragement, not make it feel like a game. Speed should never be given more importance than judgement.
6. Always visible, name, current stage, email, phone, application date. For context dependent, your assumptions are right but we need to define them for all the goals we are working with here. Also for first version, give more importance to structured page (notion-like style).
7. Handle situation gracefully with always an option available for the recruiter to come out of that situation. Give extra care when the "Patch" requests are being made to update data.

1. I imagine Attention map as a task laucher as mentioned in point 3.
2. First browse, and then pick and then review. Refer to point 4 above.
3. Present all information but what is focused more depends on the goal.
4. here is a sample structure how API response could look like

```
{
      "id": "",
      "name": "",
      "email": "",
      "phone": "",
      "stage": "",
      "applied_at": "",
      "form_answers": [
        {
          "questionId": "q_motivation",
          "answer": ""
        },
        {
          "questionId": "q_project",
          "answer": ""
        },
        {
          "questionId": "q_salary",
          "answer": ""
        }
      ]
    },
```

## Response:
20/08/2026, 09:51:30

Good. Your answers actually clarify the product philosophy quite a bit. I think the strongest direction emerging is:

**A transparent workflow assistant, not an intelligent recruiter.**

The system helps recruiters see the landscape, organise their workload, and move through reviews. It does not interpret candidates. This stays aligned with the principle that the product should organise work but not determine candidate quality. `workflow-and-goals.md`

I will update my mental model based on your decisions.

---

# Revised interaction model

The experience becomes:

```
Attention Map
(Task orientation)

↓

Goal selection
(Intent selection)

↓

Candidate collection
(Work organisation)

↓

Candidate workspace
(Context + judgement)

↓

Decision/action

↓

Continue reviewing
```

The important distinction:

- Attention Map answers: **"Where does work exist?"**
- Goal answers: **"What type of work do I want to perform?"**
- Queue answers: **"Who belongs to this activity?"**
- Workspace answers: **"What do I know about this candidate?"**

This is very consistent with the existing concept where Attention Map represents "What exists?" and Goals represent "What do I want to do about it?" `concept-flow.md`

---

# 1. Attention Map

## Decision

I agree with choosing the state-based model.

Reasoning:

A state-based map keeps the system humble.

Example:

```
Candidate workload

Applied
83 candidates

In review
21 candidates

Interview
7 candidates

Incomplete
12 candidates
```

The recruiter immediately understands the operational situation.

It avoids accidentally creating:

```
High priority candidates
Medium priority candidates
Low priority candidates
```

because those labels would imply judgement.

---

## Pattern detection

I think we can introduce derived insights, but only as operational facts.

Allowed:

```
Applied

83 candidates

12 have been waiting more than 7 days
```

Not allowed:

```
12 candidates need urgent review
```

The first exposes information.
The second introduces a recommendation.

A useful design rule:

> The system may reveal patterns. The recruiter decides significance.

---

## Visual structure

I would avoid calling it a "dashboard".

Dashboards usually imply monitoring.

This feels more like a **work map**.

Possible structure:

```
Good morning, Sarah

Where is your recruitment work?

--------------------------------

Applied

83 candidates

[Review new candidates]

--------------------------------

Interview

7 candidates

[Prepare interviews]

--------------------------------

Incomplete

12 candidates

[Review incomplete applications]
```

Each section is both:

- information
- entry point

---

# 2. Attention Map → Goal

Your point that they belong on the same screen makes sense.

I would design it like this:

```
Applied candidates

83 candidates

What would you like to do?

[Review new candidates]
Process incoming applications

[Review oldest applications]
Find candidates waiting longest

[Review incomplete applications]
Find missing information
```

The goal cards become contextual actions.

The recruiter does not first choose an abstract goal.

They first understand the situation.

---

# 3. Queue design

Your browse-first decision is important.

The flow becomes:

```
Attention Map

↓

Goal

↓

Queue browsing

↓

Select candidate

↓

Review workspace
```

Not:

```
Queue

↓

Automatically enter candidate review
```

This preserves control.

---

## Queue layout

I think the default should be cards.

Reason:

A card collection communicates:

"These are candidates in this work bucket."

A numbered list communicates:

"These candidates are ranked."

---

Default:

```
Review new candidates

37 candidates

Stage: Applied
Sorted by: Oldest application date

------------------------------------------------

Anna Smith

Marketing Manager

Applied:
12 Aug 2026

Email:
anna@email.com

[Open]

------------------------------------------------

John Doe

Product Designer

Applied:
11 Aug 2026

Email:
john@email.com

[Open]
```

---

Optional list view:

Absolutely.

But I would make list view a user preference, not the default.

Something like:

```
Cards | List
```

The data stays identical.

Only the scanning behaviour changes.

---

# 4. Transition from queue → workspace

This is probably the most important interaction.

Your idea:

> Collection transitions left, candidate workspace occupies right.

I like this.

It creates a spatial relationship.

The recruiter never loses context.

Something like:

```
------------------------------------------------
| Candidate queue       | Candidate workspace |
|                       |                    |
| Anna                  | Anna Smith         |
| John                  | ------------------ |
| Sarah                 | Contact details    |
|                       | Application        |
|                       | Answers            |
|                       | Actions            |
------------------------------------------------
```

This solves a common problem in ATS systems:

"Where did I come from?"

The queue remains the anchor.

---

# 5. Candidate workspace information architecture

Given the API structure, we have:

Available:

```
id
name
email
phone
stage
applied_at

form_answers:
- motivation
- project
- salary
```

No CV data.
No notes.
No recruiter history.
No AI summary.

Therefore, the workspace should not pretend to know more than it does.

---

## Always visible

Agreed:

```
Candidate name

Current stage

Email

Phone

Application date
```

I would add:

```
Current review goal context
```

Not prominently.

Maybe:

```
Reviewing:
New candidates
```

Because the candidate should understand why they are here.

---

## Structured page

Agree with Notion-like layout.

Something like:

```
Anna Smith

Candidate information
---------------------
Email
Phone
Applied date
Stage

Application answers
-------------------

Why are you interested in this role?

[text]

Describe your previous project experience

[text]

Expected salary

[text]

Actions
--------

Move stage

Keep unchanged

Continue
```

No tabs initially.

The recruiter is reading a document, not navigating an application.

---

# 6. Goal-based information emphasis

Now we need to define this carefully.

Because the API is limited, the "adaptation" should mostly be:

- ordering
- highlighting
- visibility

Not creating different pages.

Example:

## Goal: Review new candidates

Primary:

```
Application answers
```

because this is where understanding comes from.

Highlight:

```
Applied date
```

because workload context matters.

---

## Goal: Review incomplete applications

Primary:

```
Missing information
```

Example:

```
Incomplete information

Missing:
Phone number
Question:
"Why are you interested?"
```

The system should never say:

"Candidate has incomplete application"

as if it is a candidate problem.

Better:

"Information missing from application."

Small language difference. Big trust difference.

---

## Goal: Prepare for interview

Here I see a challenge.

The current API has:

- stage = interview

But no interview details.

So the UI cannot invent interview preparation features.

Version 1 could simply emphasise:

```
Candidate details

Application answers

Contact information
```

Until richer interview data exists.

---

## Goal: Review candidates awaiting decision

Primary:

```
Application answers

Candidate details

Current stage
```

Because judgement happens here.

---

# 7. Patch requests and failures

This is where I would spend extra design attention.

You mentioned:

> always an option available for recruiter to come out of that situation

Strong principle.

Every failure state should have an exit.

Example:

Updating stage:

```
Moving candidate to Interview...

Something prevented this update.

Your review is still available.

[Retry]
[Continue reviewing]
```

Never trap users.

---

Another important state:

Optimistic update.

Example:

Recruiter changes:

Applied → Interview

UI updates immediately.

Then API fails.

We need:

```
Stage update failed.

Candidate remains in Applied.

[Retry]
[Undo changes]
```

Never silently keep a false state.

This directly supports the trust principle. `problem-charter.md`

---

# Next things I would define before moving into UI

I think we now need to nail down five design systems:

## 1. Attention Map vocabulary

Exact wording.

Examples:

"Applied candidates"
vs
"New applicants"

"Missing information"
vs
"Incomplete applications"

Small wording choices matter because they define whether the system feels judgemental.

---

## 2. Queue card anatomy

Need exact fields:

Candidate name?
Role?
Applied date?
Stage?
Missing information?
Answer preview?

---

## 3. Candidate actions

Current actions:

- Change stage
- Keep unchanged
- Move next candidate

Need to define:

Where does "change stage" happen?

Sidebar?
Bottom action bar?
Dropdown?

---

## 4. Stage transition model

Example:

```
Applied

↓

In review

↓

Interview

↓

Rejected
```

Questions:

Can recruiter move backwards?

Can they skip stages?

Are there confirmation steps?

---

## 5. Empty states

Important because recruiters will eventually reach:

- no new candidates
- no incomplete applications
- completed queue

These moments define whether the product feels finished.

---

My next recommendation would be to workshop the **Attention Map + Queue screens first**, because those two screens establish the mental model of the entire product. Once those are correct, the workspace becomes much easier to design.

## Prompt:
20/08/2026, 09:57:11

Let's work on them. As I am short of time, here I would need your help in speeding up the brainstorming. Since we need to focus on all of them. Let's nail down each one by one. Ask me relevant questions (not too many) for each section.
When all done at the end, articulate everything into concept-implementation-details.md. Pay extra attention to not to repeat what is already covered in `concept-flow.md`

## Response:
20/08/2026, 09:57:12

Sounds good. I will keep this as a rapid design workshop rather than over-documenting each decision. I will avoid repeating what is already captured in `concept-flow.md` and only extract **implementation-level decisions, interaction behaviours, content hierarchy, states, and visual considerations** for the new document.

We will go section by section:

1. Attention Map
2. Goal Selection
3. Queue / Candidate Collection
4. Candidate Workspace
5. Actions + Stage Changes
6. Error, Loading, Empty States

At the end, I will consolidate only the new decisions into `concept-implementation-details.md`.

Let's start with **1. Attention Map**.

Current assumptions:
- It is a task launcher, not a dashboard.
- It represents workflow states, not candidate quality.
- It can surface operational patterns but not recommendations.
- Clicking an area leads to relevant goals.

I need only a few decisions:

### Q1. What is the primary visual unit?

Which feels closer?

**A. Workflow state cards**

Example:

```
Applied

83 candidates

[Review new candidates]
```

```
Interview

7 candidates

[Prepare interviews]
```

The state is the main object.

---

**B. Work opportunity cards**

Example:

```
New applications waiting

83 candidates

[Review]
```

```
Upcoming interviews

7 candidates

[Prepare]
```

The task is the main object.

---

**C. Hybrid**

Example:

```
Applied

83 candidates

Possible actions:
- Review new candidates
- Find oldest applications
- Review incomplete applications
```

My current preference is C because one state can map to multiple goals, but I want your instinct.

---

### Q2. How much pattern information should appear?

Choose the level:

**Level 1: Counts only**

```
Applied
83 candidates
```

**Level 2: Operational facts**

```
Applied
83 candidates

12 applications older than 7 days
```

**Level 3: Multiple observations**

```
Applied
83 candidates

12 older than 7 days
8 incomplete applications
Average waiting time: 5 days
```

I suspect Level 2 is the sweet spot for V1.

---

### Q3. Should the Attention Map show all states always?

Example:

```
Applied       83
In review     21
Interview      7
Rejected      34
```

or only states requiring attention?

Example:

```
Needs review

Applied       83
Incomplete    12
Interview      7
```

The second feels cleaner, but the first gives a complete overview.

---

### Q4. What happens when there is nothing actionable?

Example:

No applied candidates.
No incomplete applications.
No interviews.

Should it show:

A. A calm empty state:

> "Everything is up to date."

B. Still show all states with zero counts.

C. Something else?

---

Answer these four and we move immediately to **Goal Selection**.

## Prompt:
20/08/2026, 10:00:55

1. Already answered in previous message
2. Already answered
3. Be transparent with the information presentation, while focusing on the right thing. Avoid using words like "Needs Review" as that shows "System making decisions"
4. Empty State -> A calm empty state with encouraging words stating good work.

## Response:
20/08/2026, 10:00:59

Great. Capturing the decisions:

## 1. Attention Map: Decisions locked

### Purpose
The Attention Map is a transparent overview of recruitment workload. It helps recruiters understand the current landscape without suggesting what is important or what action should be taken.

### Visual model
**Hybrid model confirmed.**

The primary object is the workflow state, but each state can expose available actions.

Example:

```
Applied

83 candidates

Available actions:
- Review new candidates
- Review oldest applications
- Review incomplete applications
```

Reasoning:
- State provides transparency.
- Goals provide intention.
- Multiple goals can originate from the same state.

This maintains the distinction:

> "What exists?" → Attention Map  
> "What do I want to do?" → Goal

---

### Pattern visibility

Confirmed:

**Operational facts only.**

Allowed:

```
Applied

83 candidates

12 applications older than 7 days
```

Avoid:

```
12 candidates need attention
```

because that introduces system judgement.

Design rule:

> Surface observations, not interpretations.

---

### Information scope

Confirmed:

Show transparent information rather than only "attention required" areas.

Avoid labels like:
- Needs review
- Priority
- Important candidates
- Recommended

because these imply the system has evaluated importance.

Instead:

```
Recruitment overview

Applied
83 candidates

In review
21 candidates

Interview
7 candidates
```

Potentially with operational details attached where useful.

---

### Empty state

Confirmed:

A calm positive empty state.

The tone should acknowledge completion, not create pressure.

Example direction:

```
Everything is up to date.

There are no candidates waiting in these workflows.
```

Avoid:

```
No work remaining 🎉
```

because it frames recruitment as task completion rather than thoughtful judgement.

---

Moving to **2. Goal Selection**.

Current assumptions:
- Goals represent recruiter intent.
- They are product-defined.
- They are contextual actions from the Attention Map.
- They explain how they create a queue.

Need to define only implementation details.

### Q1. How should goals appear?

Option A:

Inline actions inside each Attention Map section:

```
Applied

83 candidates

[Review new candidates]
[Review oldest applications]
[Review incomplete applications]
```

Option B:

A separate goal selection panel after clicking:

```
Applied

83 candidates

What would you like to do?

○ Review new candidates
○ Review oldest applications
○ Review incomplete applications
```

Option C:

Hybrid:
- One primary action visible.
- Secondary actions appear when expanded.

---

### Q2. Should every goal explain queue creation before entering?

Example:

```
Review new candidates

Shows candidates:
Stage = Applied

Sorted by:
Oldest application first

[Continue]
```

or should this explanation only appear after queue generation?

---

### Q3. How many goals should be visible in V1?

Current goals:

1. Prepare for an interview
2. Review candidates awaiting decision
3. Review new candidates
4. Review incomplete applications
5. Review oldest applications (future)

Should V1:
- Include all 4 current goals?
- Include only the most common 2-3?
- Include all but visually separate "recommended/common" from "more options"?

---

### Q4. Can a recruiter change their goal after entering a queue?

Example:

Recruiter selects:

```
Review new candidates
```

Then sees queue.

Should they be able to switch directly:

```
Goal:
Review incomplete applications ▼
```

or should they return to Attention Map?

My instinct: keep the flow deliberate and return to Attention Map, but this affects navigation.

## Prompt:
20/08/2026, 10:04:22

1. Already answered how Attention map and Goal selection works. Hybrid goals show up when attention map item expanded/clicked
2. explain before queue. No need of continue button. This could act as a "transition screen" while the data loads from backend with subtle animations showing "data gathering" so that user is always informed about system status. If API fails this stage, this transition screen act as a "retry" action.
3. Include all 4 current goals and the future goal as well.
4. Yes going back to attention map and changing goals should be allowed at all the steps.

## Response:
20/08/2026, 10:04:24

Great. Capturing **Goal Selection** decisions.

## 2. Goal Selection: Decisions locked

### Entry model

Confirmed:

The Attention Map and Goal Selection are not separate destinations.

Flow:

```text
Attention Map item

↓

Expand / select workflow state

↓

Show available goals

↓

Goal explanation + queue generation
```

The Attention Map remains the anchor.

Example:

```text
Applied

83 candidates

▼ Available actions

Review new candidates
Review oldest applications
Review incomplete applications
```

This avoids forcing the recruiter into a separate "goal choosing" step.

---

### Goal explanation and transition state

Confirmed:

Before generating the queue, show a transparent transition state.

Purpose:
- Explain what the system is doing.
- Maintain trust while data is loading.
- Provide recovery if the request fails.

Example:

```text
Review new candidates

Finding candidates where:
Stage = Applied

Ordering by:
Oldest application date

Preparing your review queue...
```

The transition state is not a confirmation step.

No "Continue" button.

The recruiter has already expressed intent by selecting the goal.

---

### Loading behaviour

The transition screen becomes an intentional system-status moment.

Possible subtle behaviours:
- Gathering candidates
- Applying queue criteria
- Preparing review workspace

Avoid:
- "AI analysing candidates"
- "Finding best candidates"
- "Prioritising applications"

The system is organising data, not interpreting candidates.

---

### Failure behaviour

The transition state doubles as recovery.

Example:

```text
Unable to load candidate queue.

The criteria were:

Stage = Applied

[Retry]
[Back to goals]
```

Important:
The failure state preserves context:
- Selected goal
- Queue criteria
- Available recovery actions

The recruiter should never feel lost.

---

### Goal availability

Confirmed:

V1 includes:

Current:
1. Prepare for an interview
2. Review candidates awaiting decision
3. Review new candidates
4. Review incomplete applications

Future:
5. Review oldest applications

No hiding goals behind complexity.

The product should expose available ways of working.

---

### Navigation model

Confirmed:

The recruiter can return to Attention Map and change goals at any point.

This means the global navigation model should preserve:

```text
Current location:
Attention Map
↓
Goal
↓
Queue
↓
Candidate Workspace
```

The recruiter is never locked into a workflow.

---

Moving to **3. Queue / Candidate Collection**.

Current assumptions:
- Queue is a collection, not a ranking.
- Default view is cards.
- Optional list view exists.
- Queue explanation remains visible.
- Candidate selection transitions into split view.

Need to define the implementation details.

### Q1. Queue header information

What should always be visible?

Current proposal:

```text
Review new candidates

37 candidates

Criteria:
Stage = Applied

Sorted by:
Oldest application date
```

Should we also show:
- Current goal?
- Last updated time?
- Active filters?

---

### Q2. Candidate card density

For V1, choose:

**A. Minimal scanning**

```text
Name
Role (if available)
Applied date
Stage
Open
```

**B. Context-rich**

```text
Name
Email
Applied date
Stage
Missing information
Short answer preview
Open
```

**C. Adaptive**

Cards show minimal information by default, expand on interaction.

---

### Q3. Sorting controls

Should recruiter be able to change sorting?

Example:

```text
Sorted by:
Oldest application ▼
```

Options:
- Yes, freely change.
- Yes, but always show active sorting.
- No, only goal-defined sorting.

(The concept already mentions changing sorting should update visible criteria. I want to confirm interaction.)

---

### Q4. When selecting a candidate, should the queue remain interactive?

Split view:

Left:
Candidate collection

Right:
Candidate workspace

Question:

Should recruiter be able to:
- Change candidate while workspace is open?
- Use next/previous controls?
- Close workspace and return?

I suspect yes, but let's define the behaviour.

## Prompt:
20/08/2026, 10:07:04

1. No, for now just focus on current proposal
2. For V1, choose A (minimal scanning). However clicking on a card opens all the details on the right side of the screen.
3. Yes but always show active sorting.
4. Let's queue remains interactive. Next and previous controls at the bottom of candidate workspace are useful too

## Response:
20/08/2026, 10:07:06

Good. Capturing **Queue / Candidate Collection** decisions.

## 3. Queue / Candidate Collection: Decisions locked

### Purpose

The queue is a workspace organiser, not an evaluation surface.

It answers:

> "Which candidates belong to this activity?"

It should not communicate:

> "Which candidates matter more?"

---

## Queue header

Confirmed V1 scope:

Keep the header focused on the current proposal.

Structure:

```text
Review new candidates

37 candidates

Criteria:
Stage = Applied

Sorted by:
Oldest application date
```

The header establishes:
- Why this queue exists.
- How candidates entered.
- How ordering works.

No additional metadata unless required later.

---

## Candidate card design

Confirmed:

**Minimal scanning by default.**

The queue card is not the place for judgement.

V1 card:

```text
Candidate name

Role (if available)

Applied date

Stage

```

The recruiter selects the candidate to understand more.

---

## Candidate workspace transition

Confirmed:

Selecting a candidate transforms the layout.

Before:

```text
Full queue
```

After:

```text
------------------------------------------------
| Candidate queue       | Candidate workspace |
|                       |                    |
| Anna                  | Anna Smith         |
| John                  | Details            |
| Sarah                 | Application        |
|                       | Actions            |
------------------------------------------------
```

The queue remains visible.

The recruiter does not lose orientation.

---

## Queue view modes

Confirmed:

Default:

**Card view**

Optional:

**List view**

The list view is a scanning preference, not a different workflow.

Important:
Both views must preserve the same interpretation:

"This is an organised collection."

Not:

"This is a ranking."

---

## Sorting behaviour

Confirmed:

Recruiters can change sorting.

However:

The active sorting criteria must always be visible.

Example:

Before:

```text
Sorted by:
Oldest application date
```

After:

```text
Sorted by:
Newest application date
```

The system should never silently reorder candidates.

---

## Queue interaction while reviewing

Confirmed:

The queue remains interactive.

Supported interactions:

- Select another candidate directly from the queue.
- Move through candidates using next/previous controls.
- Return to browsing without losing queue context.

Candidate workspace navigation:

```text
Previous candidate

Candidate details

Next candidate
```

This supports continuous review while preserving recruiter control.

---

Moving to **4. Candidate Workspace**.

Current assumptions:
- Structured single-page layout.
- Notion-like information hierarchy.
- Goal changes emphasis, not the entire page.
- API data is limited to candidate details + form answers.
- Always visible:
  - Name
  - Current stage
  - Email
  - Phone
  - Application date

Need to define only the implementation details.

### Q1. Page structure

Which feels closer?

**A. Document style**

```text
Candidate header

Contact information

Application answers

Actions
```

Everything flows vertically.

---

**B. Sectioned workspace**

```text
Candidate header

----------------
Overview
----------------
Contact
Application
Missing information

----------------
Actions
----------------
```

Clear sections but still one page.

---

### Q2. Goal-based emphasis

Should goal emphasis be:

**A. Visual only**

Same structure always, but relevant sections receive stronger emphasis.

Example:

Incomplete applications:
- Missing information section highlighted.

---

**B. Reordering**

Sections move depending on goal.

Example:

Prepare interview:
Application answers appear first.

Incomplete:
Missing information appears first.

---

### Q3. Form answers presentation

Given the API:

```text
Question
Answer
Question
Answer
```

Should V1 show:

A. All answers expanded by default.

B. Collapsible sections.

C. Only relevant answers based on goal.

(I lean A for transparency, but confirm.)

---

### Q4. Candidate stage change

Where should stage change live?

A. Fixed action area at bottom.

B. Near candidate header.

C. Both:
- Current stage visible at top.
- Change action available at bottom.

---

### Q5. Missing information

Should missing information always be visible when present?

Example:

```text
Missing information

Phone number unavailable
Question 3 unanswered
```

Or only highlighted for "Review incomplete applications"?

## Prompt:
20/08/2026, 10:11:16

1. One page, Option B
2. I would not do Reordering so A. Visual only. in V1.&#x20;
3. Option A for V1.
4. C both. Change state at the bottom .
5. Always visible but visual emphasis (Only highlighted) only given for "Review Incomplete applications" goal&#x20;

## Response:
20/08/2026, 10:11:18

Great. Capturing **Candidate Workspace** decisions.

## 4. Candidate Workspace: Decisions locked

### Page structure

Confirmed:

**Single-page structured workspace.**

The workspace uses clear sections rather than tabs.

Structure:

```text
Candidate header

--------------------
Overview
--------------------

Contact information

Application answers

Missing information (when applicable)

Actions
```

Reasoning:
- The recruiter is building understanding of one person.
- Information should remain in one continuous context.
- Avoid forcing navigation between fragmented views.

---

## Goal-based adaptation

Confirmed:

V1 uses **visual emphasis only**.

The structure remains stable across goals.

The system does not move sections around.

Example:

For:

```text
Review incomplete applications
```

The page remains:

```text
Candidate details

Application answers

Missing information
```

but:

```text
Missing information
```

receives stronger visual emphasis.

Reasoning:
- Prevents users from relearning the page structure.
- Keeps the candidate profile consistent.
- Allows task awareness without changing information hierarchy.

---

## Application answers

Confirmed:

V1 shows all available answers expanded.

Structure:

```text
Application answers

Question:
Why are you interested in this role?

Answer:
...

Question:
Describe your previous project experience.

Answer:
...
```

Reasoning:
- Transparency over optimisation.
- The recruiter decides which information matters.
- No hidden filtering based on system interpretation.

---

## Candidate stage actions

Confirmed:

Stage visibility and stage modification are separated.

At top:

```text
Candidate

Current stage:
Applied
```

At bottom:

```text
Actions

[Change stage]
[Keep unchanged]
[Next candidate]
```

Reasoning:
- Current context remains visible.
- Important workflow actions stay in the action area.
- Reduces accidental stage changes while reading.

---

## Missing information

Confirmed:

Missing information is always visible when available.

However:

Visual emphasis depends on goal.

Default:

```text
Missing information

Phone number unavailable
Question unanswered
```

Normal styling.

For:

```text
Review incomplete applications
```

The same section receives stronger emphasis.

Important language rule:

Use:

> Missing information

Avoid:

> Candidate is incomplete

The system is describing available data, not judging the person.

---

Moving to **5. Actions + Stage Changes**.

This is a smaller but important area because it defines how the recruiter completes work.

Current assumptions:
- Recruiter owns judgement.
- System supports movement through workflow.
- No automated recommendations.

Questions:

### Q1. What actions should exist in the candidate workspace footer?

Current possible set:

```text
[Change stage]

[Keep unchanged]

[Previous candidate]

[Next candidate]
```

Do we need:
- Save notes?
- Mark reviewed?
- Archive?
- Something else?

Or keep strictly to available API/workflow actions?

---

### Q2. Stage change interaction

Which pattern?

A.

```text
Change stage ▼

Applied
In review
Interview
Rejected
```

Immediate update after selection.

---

B.

```text
Change stage

Select new stage

[Cancel]
[Confirm]
```

Explicit confirmation.

---

C.

Hybrid:
- Simple change for normal cases.
- Confirmation only for destructive actions.

---

### Q3. After changing stage, what should happen?

Example:

Candidate:

```text
Applied → Interview
```

Should the user:

A. Stay on the candidate and see updated state.

B. Automatically move to next candidate.

C. Ask:

```text
Stage updated.

Continue reviewing this candidate?
Move to next candidate?
```

---

### Q4. "Keep unchanged" action

Do we need an explicit button?

Option A:
Yes.

Reason:
Makes recruiter judgement explicit.

Option B:
No.

Reason:
Not changing anything is naturally represented by moving away.

---

### Q5. Session progress

Should the workspace footer show:

```text
Candidate 8 of 37
```

or keep progress only in the session context/header?

## Prompt:
20/08/2026, 10:14:40

1. Next candidate and Prev candidate at the footer. Change stage with 4 options as checkboxes.&#x20;
2. C Hybrid. I lean towards Explicit confirmation. The confrimation button for V1 could be inline (but make sure it does not cause layout shift when visible)
3. Show confirmation with option "Move to next candidate"
4. B.
5. yes it could be shown in the same footer with nExt and Previous button

## Response:
20/08/2026, 10:14:42

Great. Capturing **Actions + Stage Changes** decisions.

## 5. Actions + Stage Changes: Decisions locked

### Candidate workspace footer

Confirmed V1 actions:

```text
Previous candidate

Candidate 8 of 37

Next candidate

Change stage
```

The footer acts as the main review control area.

The recruiter can:
- Move through the queue.
- Understand review position.
- Change candidate workflow state.

---

## Stage change interaction

Confirmed:

Use a hybrid model with explicit confirmation.

The change flow:

```text
Change stage

☐ Applied
☐ In review
☐ Interview
☐ Rejected

[Confirm change]
```

The confirmation action should appear inline.

Implementation consideration:

The confirmation area should not create layout shift.

Possible approaches:
- Reserve action space from initial render.
- Use an expandable inline region.
- Keep footer height fixed.

The goal is preventing accidental movement of controls while making changes.

---

## After stage change

Confirmed:

After successful update:

Example:

```text
Stage updated successfully.

[Move to next candidate]
```

The recruiter remains in control.

The system should not automatically advance because:
- Changing stage is a judgement action.
- The recruiter may want to review the updated candidate context.

---

## Keep unchanged action

Confirmed:

No explicit "Keep unchanged" button.

Reason:

Not changing the stage is represented naturally by:
- Reviewing the candidate.
- Moving to another candidate.
- Leaving the workflow unchanged.

Avoid unnecessary actions competing for attention.

---

## Review progress

Confirmed:

Show progress in the footer.

Example:

```text
Previous candidate

Candidate 8 of 37

Next candidate
```

This provides session context without introducing gamification.

The progress indicator communicates orientation, not performance.

---

Moving to the final section:

# 6. Error, Loading, Empty States

We already have some principles:
- Never break trust.
- Always provide an exit path.
- Preserve context.
- Be careful with patch/update failures.

Need to define the remaining implementation details.

### Q1. Loading states

Where should loading indicators appear?

Option A:
Full-screen loading for major transitions.

Option B:
Local loading states.

Example:

Queue loading:

```text
Review new candidates

Preparing your review queue...

```

Candidate loading:

Only workspace area loads while queue remains visible.

---

### Q2. API failure during queue generation

Current idea:

Transition screen becomes retry state.

Should it also show the criteria that failed?

Example:

```text
Unable to load candidates.

Trying to find:
Stage = Applied

Sorted by:
Oldest application date

[Retry]
[Back]
```

---

### Q3. API failure during candidate update

Example:

Changing:

```text
Applied → Interview
```

fails.

Should the UI:

A. Roll back immediately and show error.

B. Keep the optimistic update temporarily with warning.

C. Block optimistic updates entirely for V1.

---

### Q4. Empty queues

Example:

Recruiter selects:

"Review incomplete applications"

but there are none.

Should the message be:

A.

```text
No incomplete applications found.

Everything looks complete.
```

B.

```text
No candidates match this criteria.
```

C.

Something else?

---

### Q5. Should every error include "what happened" + "what next"?

Example:

```text
Could not update candidate stage.

The candidate remains in Applied.

[Retry]
[Continue reviewing]
```

I assume yes, but confirm.

## Prompt:
20/08/2026, 10:19:03

1. I would combine both. Page transitions after Goal selection should show full screen loading, while using local loading states, for example moving to next candidate.
2. Stick with current idea that you proposed.
3. follow optimistic UI approach. When failed. roll back immediately with option to retry&#x20;
4. Option A. In an ideal world, the goals need to be pre-calculated and shown only when make sense (for now include this in future improvements section"
5. Yes

## Response:
20/08/2026, 10:19:05

Great. Capturing **Error, Loading, Empty States** decisions.

## 6. Error, Loading, Empty States: Decisions locked

### Loading behaviour

Confirmed:

Use a combination of full-page and local loading states depending on the context.

---

### Full-screen loading

Used for major workflow transitions.

Example:

Goal selected:

```text
Review new candidates

Finding candidates where:

Stage = Applied

Ordering by:

Oldest application date

Preparing your review queue...
```

Purpose:
- Communicate that the system is processing the selected workflow.
- Explain what is happening.
- Maintain trust during waiting periods.

---

### Local loading

Used when context already exists.

Examples:
- Moving to next candidate.
- Loading candidate details.
- Updating candidate information.

The surrounding workspace remains available.

Example:

```text
Queue            Candidate workspace

Anna             Loading next candidate...
John
Sarah
```

The recruiter should not lose their place.

---

## Queue generation failure

Confirmed:

The transition screen becomes the recovery state.

Example:

```text
Unable to load candidate queue.

Trying to find:

Stage = Applied

Sorted by:

Oldest application date

[Retry]

[Back to goals]
```

Important:
The system explains:
- What was attempted.
- What criteria were used.
- What the recruiter can do next.

---

## Candidate update failure

Confirmed:

Use optimistic UI approach.

Flow:

1. Recruiter changes stage.
2. UI immediately reflects the new state.
3. API request executes.
4. If request fails:
   - Roll back to previous state.
   - Explain failure.
   - Provide retry.

Example:

```text
Unable to update stage.

Candidate remains:
Applied

[Retry]
```

The UI must never leave a false state visible.

---

## Empty queue states

Confirmed:

Use a calm positive message.

Example:

```text
No incomplete applications found.

Everything looks complete.
```

Avoid:

```text
No candidates match this criteria.
```

because it sounds like a search failure rather than a successful operational state.

---

## Future improvement

Captured:

Goals ideally should be context-aware.

Future direction:

Instead of always showing every possible goal, the system could calculate which goals are relevant based on available workflow states.

Example:

If there are no incomplete applications:

Do not show:

```text
Review incomplete applications
```

This should remain a future enhancement, not part of V1.

---

# Summary of completed brainstorming

We have now defined:

1. Attention Map
- Hybrid workflow state model
- Transparent workload visibility
- Operational facts only
- Calm empty states

2. Goal Selection
- Embedded within Attention Map
- Contextual goals
- Transparent criteria before queue generation
- Full-screen transition/loading state
- Goals remain switchable

3. Queue / Candidate Collection
- Card-based default
- Minimal scanning
- Optional list view
- Visible queue criteria and sorting
- Split-view candidate workspace
- Interactive queue during review

4. Candidate Workspace
- Single-page structured layout
- Stable information architecture
- Goal-based visual emphasis only
- All application answers visible
- Missing information always visible
- Goal-specific highlighting

5. Actions + Stage Changes
- Footer navigation
- Previous/next candidate
- Candidate progress
- Explicit stage change confirmation
- Optimistic updates
- No explicit "keep unchanged"

6. Error / Loading / Empty States
- Context-aware loading
- Trust-preserving failures
- Rollback on failed updates
- Positive empty states

---

Next step: I will create `concept-implementation-details.md`.

I will keep it intentionally different from `concept-flow.md`:
- No repeating product philosophy.
- No repeating the user flow.
- No repeating queue logic already defined.
- Only implementation details, interaction decisions, visual behaviour, component-level guidance, and future improvements.

## Prompt:
20/08/2026, 10:19:28

Go ahead with md file creation

## Response:
20/08/2026, 10:19:31

Created the implementation details document.

You can access it here:

[Download concept-implementation-details.md](sandbox:/mnt/data/concept-implementation-details.md)

I kept it separate from `concept-flow.md` by focusing on:
- interaction behaviour
- visual hierarchy decisions
- component-level guidance
- state handling
- loading/error behaviour
- V1 constraints
- future improvements

I avoided restating the existing product flow and queue logic except where needed to explain implementation decisions.



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)