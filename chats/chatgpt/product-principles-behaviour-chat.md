# TalentAdore Assignment - Design Augment

## Prompt:

19/08/2026, 09:12:47

![Workflow.png](https://chatgpt.com/backend-api/estuary/content?id=file_000000002690820a87af25978a18af00&ts=496471&p=fs&cid=1&sig=da00fb2f2861cdc5c7574c18c8d93c293d77ec11cfe06e788a01953b844444d2&v=0)

[Attachment: BRIEF.md]

[Attachment: problem-charter.md]

[$product-thinking-reviewer](/Users/SumitKumar/.codex/skills/product-thinking-reviewer/SKILL.md) Use product-thinking-reviewer skill to analyse the problem charter against the problem brief and initial workflow image file.\
Your goal is to grill the problem charter and challenge it and then ask me questions to make it more robust

## Response:

19/08/2026, 09:12:53

> **Analyzed image**
>
> Worked for 9s

Content:

I’ve gone through the **problem brief**, your **problem charter**, and the **initial workflow**. I could not access the referenced `product-thinking-reviewer` skill file at the supplied local path, so I’m applying the same kind of product-thinking critique directly rather than pretending I used a skill I could not load.

My overall take: **the charter is heading in the right direction, but it is still too close to a restatement of the brief.** It identifies the workflow, but it has not yet made a strong argument about _where the actual product problem lies_. That matters because the assignment explicitly evaluates prioritisation and reasoning, not completeness. The brief says a polished, well-reasoned slice is preferable to a broad one. `BRIEF.md`

### 1. What your charter gets right

There are several good instincts here.

**You correctly moved away from "spreadsheet bad".**

Your hypothesis says:

> "Problem is not the spreadsheet but the workflow based on spreadsheet."

That is a useful direction. The brief itself frames the task around the recruiter's actual work rather than asking you to recreate a spreadsheet as a nicer UI. `BRIEF.md`

**You have identified the four major activities correctly:**

1. Understand the state of recruitment.
2. Find candidates.
3. Inspect and judge candidates.
4. Move candidates through stages.

That maps very closely to what the brief explicitly asks the recruiter to do. `problem-charter.md`

**Your trust principle is particularly important.**

> "Interface should never break trust of the user even in case of uncertainties or API breakage."

This is probably one of the strongest things in the charter because the unreliable API is not incidental. The brief explicitly says the API fails every fifth request and that handling this well is something they will ask you to explain. `BRIEF.md`

But I would challenge one word:

**"Never break trust" is a principle, not yet a design requirement.**

What does trust actually mean here?

- Don't lose a candidate's stage change?
- Don't show stale data as if it were current?
- Don't make the recruiter wonder whether an action succeeded?
- Don't hide missing candidate information?
- Don't silently retry mutations?
- Don't make the recruiter redo work?

Those are very different problems.

---

# 2. The biggest weakness: "Judge a candidate" is doing too much work

You have correctly flagged this yourself:

> "What does 'judge a candidate' mean?"

I would put a giant red flag beside this question.

The brief says the recruiter needs to **"Judge a candidate from imperfect information"**, but it never defines what judgement looks like. `BRIEF.md`

That means you should **not invent a sophisticated candidate scoring system** unless the data supports it.

Your workflow currently has:

**Inspect Candidate Details → Make Judgements → Investigate / Decision → Change Stage**

This is where I think your workflow starts making assumptions that the brief does not support.

For example, your diagram introduces:

- "NEED TO CLARIFY"
- "Investigate"
- "Decision"

But where do these come from?

The API gives you candidate summaries, full profiles, form answers and the ability to change the stage. `BRIEF.md`

There is no explicit "clarification" workflow in the brief.

There is no "investigation" entity.

There is no separate "decision" state.

So I would ask you:

> **Are these actual user needs you've discovered, or are they solution concepts you've introduced because they feel like natural recruitment behaviour?**

That distinction is important.

---

# 3. Your workflow has a potentially dangerous assumption

The right-hand side of your diagram essentially says:

**Inspect → Make judgement → Investigate OR Decision → Change Stage → Return to candidate list**

But the brief doesn't necessarily imply that every candidate needs an elaborate decision flow.

With 150+ candidates, the recruiter's primary problem may actually be **high-volume triage**.

That possibility is much more important than your current charter gives it credit for.

The brief says:

> "150 applications, and more arrive every day."

And asks:

> "where is work piling up?"

`BRIEF.md`

That suggests a crucial product question:

### Is the recruiter's unit of work a candidate, or a queue?

Your charter asks this:

> "Is the recruiter's main goal to process candidates individually or work through a review queue?"

Good question.

But I think you need to answer it through your design reasoning rather than leave it as an open question indefinitely.

Because these two models lead to very different products.

**Candidate-centric model**

> Find candidate → open candidate → inspect → decide → return to list

**Queue-centric model**

> Open review queue → inspect candidate → decide → automatically surface next candidate

Your current workflow is much more candidate-centric.

And that may be leaving the most interesting part of the problem untouched.

---

# 4. "Find Candidates" might not actually be the problem

Your workflow gives "Find Candidates" a large section with:

- Name
- Stage
- Custom Criteria?
- Applied Date

But why does the recruiter need to **find** candidates?

The brief says "Browse and find candidates", yes. `BRIEF.md`

However, 150 candidates isn't an enormous dataset.

The more interesting problem might be:

> **How do I know which candidate I should review next?**

That's subtly different.

Search solves:

> "I know who I'm looking for."

Filtering solves:

> "I know roughly what I'm looking for."

Prioritisation solves:

> "I don't know who I should look at next."

For this assignment, I suspect the third question could be much more valuable.

Your own sticky note says:

> "Which stage needs more attention?"

That is potentially more important than "Find Candidates".

You may have accidentally identified a stronger problem than the one your workflow currently prioritises.

---

# 5. Your Overview is currently underspecified

You've written:

> "Total applicants and their stages overview."

But the brief specifically asks:

> "where is work piling up?"

`BRIEF.md`

Those aren't quite the same thing.

For example:

**Overview A**

- Applied: 83
- In review: 41
- Interview: 18
- Offer: 8

That's a distribution.

**Overview B**

- 83 awaiting review
- 12 applications received today
- 24 candidates untouched for >3 days
- Interview stage has 6 candidates awaiting action

That's workload awareness.

The second one is much closer to the problem described in the brief.

So I'd challenge your charter:

> **What does "work piling up" actually mean?**

Is it:

- number of candidates?
- age of candidates?
- candidates without a decision?
- stages with unusually high volume?
- candidates that have been waiting too long?
- new applications arriving faster than they can be reviewed?

The brief doesn't tell us. That makes it an excellent product-thinking question.

---

# 6. The charter is missing the most important actor model

You refer repeatedly to **"the recruiter"**.

But what kind of recruiter?

The brief only says:

> "A recruiter at a mid-size company."

`BRIEF.md`

You don't need to invent a persona. But you do need to establish what you are assuming about their working context.

For example:

- Are they the only person reviewing candidates?
- Do hiring managers also use the tool?
- Does the recruiter make the final decision?
- Is the recruiter screening hundreds of candidates every week?
- Are they reviewing applications continuously or in batches?
- Do they have a fixed set of criteria from the hiring manager?
- Is speed more important than consistency?
- Are they likely to revisit candidates?

Your workflow has a "Team involved in hiring" section under Overview, but that doesn't appear anywhere in the actual workflow afterwards.

That is a sign that this may currently be **information you think would be useful rather than information the workflow actually needs.**

I would either connect it to a concrete task or remove it.

---

# 7. Your "custom criteria" is another assumption worth attacking

In your candidate list:

> "Custom Criteria?"

This could be useful, but it is not established by the brief.

The API gives you the **job**, including its stages and form questions. `BRIEF.md`

That suggests a potentially stronger direction:

### The job itself should define what matters.

If the job contains form questions, perhaps the recruiter is evaluating candidates against information they already supplied.

So I would ask:

> **Why would the recruiter need "custom criteria" at the candidate-list level? What task does it support that the job description and application answers don't already support?**

If you cannot answer that, it is probably scope creep.

---

# 8. You haven't yet confronted imperfect data deeply enough

This is one of the assignment's deliberate traps.

The brief explicitly tells you that candidates can have:

- missing email
- missing phone
- no contact information
- inconsistent phone formats
- inconsistent salary formats
- blank answers
- raw ISO timestamps
- machine-style stage names such as `in_review`

`BRIEF.md`

Your charter says:

> "Data of these candidates can be incomplete."

That's true, but it's too generic.

The product question isn't:

**"What happens when data is incomplete?"**

It's:

**"What decisions should the UI help the recruiter make when data is incomplete?"**

For example:

Candidate has no phone number.

Does the UI:

1. show "Not provided"?
2. hide the field?
3. flag the candidate?
4. prevent progression?
5. allow progression but make the absence visible?
6. suggest investigation?

Those choices have very different implications.

And importantly, the brief says the recruiter must judge candidates **from imperfect information**. `BRIEF.md`

That should probably become a first-class product problem in your charter.

---

# 9. The API failure problem needs a more precise mental model

You currently frame this as:

> "The UI must handle these conditions without breaking the user's workflow."

Correct, but still broad.

There are actually **two different reliability problems**:

### Reading fails

`GET /candidates` or `GET /candidates/:id` returns 500.

The recruiter may be looking at stale or unavailable information.

### Writing fails

`PATCH /candidates/:id` fails when changing a stage.

This is far more dangerous.

Imagine:

> Recruiter clicks "Move to interview"  
> UI appears to do something  
> API fails  
> Candidate remains `in_review`

Now the recruiter's mental model and the system's actual state diverge.

That is a trust problem.

So I'd ask:

> **Which API failure is more damaging to the recruiter's workflow, and why?**

My instinct is that **failed mutations deserve disproportionately more design attention than failed reads** within your 10-hour budget.

The assignment explicitly tells you to prioritise unhappy paths rather than polish. `BRIEF.md`

---

# 10. Your charter needs a sharper definition of success

Right now:

> "Design and build an interface that recruiter uses to work through those applications."

That's essentially the assignment itself.

I would push you towards something more behavioural.

For example, not:

> Make recruitment faster.

But something along the lines of:

> **Help a recruiter confidently process a large backlog of applicants without losing track of what needs attention or whether their actions succeeded.**

Notice that this combines two things your current charter treats separately:

**throughput + confidence**

That seems much closer to the tension embedded in the brief.

But I would not lock that in yet. I want you to answer the questions below first.

---

# 11. Questions I would grill you with

Don't answer all 20. Start with these **8**. Your answers will substantially change the direction of the product.

### A. What is the actual moment of pain?

Imagine the recruiter starts their morning.

They have 150 candidates.

**What is the first thing that makes their current workflow frustrating?**

Is it:

1. "I don't know where to start."
2. "I can't find the candidates I care about."
3. "I have to open every candidate individually."
4. "The information is messy and hard to compare."
5. "I can't remember which candidates I've already reviewed."
6. "I'm afraid I'll make a decision based on incomplete information."
7. "I don't know whether my changes actually saved."
8. Something else?

Pick the **top two**, not all of them.

---

### B. What does "process a candidate" actually mean?

Give me the smallest possible unit of work.

For example:

> Open candidate → read application → decide → change stage.

Or:

> Scan candidate → inspect relevant answers → shortlist/reject → next candidate.

Or something else.

I want you to define **one complete candidate-processing loop**.

---

### C. Is this primarily a queue problem?

Suppose I give you only **one screen** to build in your 10-hour assignment.

Would you choose:

**A. Candidate list**

or

**B. Candidate review workspace**

or

**C. Overview/dashboard**

or

**D. Something combining A + B**

And most importantly:

**Why?**

This will expose what you think the core job actually is.

---

### D. What constitutes a decision?

Forget UI for a moment.

A recruiter opens a candidate.

What information do they need before they can say:

> "Move this person forward."

And what information do they need before saying:

> "Don't move this person forward."

If you cannot answer this from the brief/API, that's important too.

It may mean the interface should **support judgement without pretending to automate it**.

---

### E. What is "Investigate"?

Your workflow introduces this concept.

Tell me precisely what the recruiter is investigating.

Is it:

- missing information?
- suspicious information?
- application answers?
- contact details?
- job history?
- something external to the application?

And where does the information come from?

If the answer is "we don't know", I'd remove this from the workflow for now.

---

### F. What does "work piling up" mean?

You have this note in the workflow.

Define it operationally.

For example:

> "A stage has more candidates waiting than the recruiter can reasonably process."

Or:

> "Candidates have been waiting more than X days."

Or:

> "New candidates are accumulating in `applied`."

Or something else.

This is potentially the key to your overview design.

---

### G. What deserves the 10 hours?

You have **10 hours including the writeup**, and the assignment explicitly says prioritisation is part of the evaluation. `BRIEF.md`

So force yourself to rank:

1. Overview
2. Candidate discovery
3. Candidate inspection
4. Candidate judgement
5. Stage changes
6. API failure handling
7. Missing-data handling
8. Accessibility
9. Visual polish

What are your **top three**?

And which three are you explicitly willing to make mediocre or skip?

---

### H. What does "trust" mean in observable UI behaviour?

This is the most important one.

Complete this sentence:

> "The recruiter should never have to wonder **\_\_**."

Give me **three completions**.

That will turn your nice abstract principle into actual product requirements.

---

# My current challenge to your charter

If I were reviewing this as a product thinker, my current verdict would be:

| Area                         | Current state | Challenge                                        |
| ---------------------------- | ------------- | ------------------------------------------------ |
| Problem framing              | 🟡            | Still mostly restates the brief                  |
| Workflow understanding       | 🟢            | Good initial decomposition                       |
| User understanding           | 🔴            | "Recruiter" is too generic                       |
| Candidate judgement          | 🔴            | Undefined and potentially over-designed          |
| Queue vs individual workflow | 🔴            | Critical unresolved question                     |
| Imperfect data               | 🟡            | Identified, not yet translated into behaviours   |
| API reliability              | 🟡            | Principle is good, failure modes need separation |
| Overview                     | 🟡            | Distribution is clear, "work piling up" isn't    |
| Prioritisation               | 🔴            | Not yet making hard choices                      |
| Success criteria             | 🔴            | Still essentially "build the interface"          |
| Scope awareness              | 🟢            | You clearly recognise the 10-hour constraint     |

The **biggest thing I would not do yet** is jump into UI design.

Your workflow is already beginning to crystallise into a solution, particularly around "Investigate", "Decision", "Custom Criteria", and the four separate sections. Some of those may survive. But right now they are hypotheses wearing little UI-shaped hats.

The next step should be to **pressure-test the underlying model first**.

Answer **A, B, C, D, E, F, G and H** above. Once you've done that, we can take a second pass at the charter and see which parts of your workflow deserve to survive. `problem-charter.md`

Cite: Assignment brief and problem charter uploaded in this conversation. `BRIEF.md` `problem-charter.md`

## Prompt:

19/08/2026, 10:30:53

![product-principles-and-can-do.png](https://chatgpt.com/backend-api/estuary/content?id=file_000000007fcc81f490b6a7ddcbe5b727&ts=496471&p=fs&cid=1&sig=33bb10e4644fa2ebbd2f799e5162c6354c00241c3a1291aee17f7b0855b6e608&v=0)

Here is what I came up with while answering those questions. Analyse and criticise them before forming the "Workflow Principles and Behaviour"

## Response:

19/08/2026, 10:30:57

> **Analyzing image dimensions for visual critique**
>
> **Reviewing scope concerns**
>
> I’m separating principles from features and questioning whether prioritization is defined clearly. “Untouched” applications require review history the API may not provide, while workload overviews seem better aligned with the stated uncertainty.
>
> **Analyzed image dimensions for visual critique**
>
> Worked for 7s

Content:

Yes. This is a much stronger thinking board than the original charter. You have moved from "what screens should exist?" towards "what problem are we actually solving?" That is exactly the right direction.

But I would **not form the final Workflow Principles and Behaviour yet**. There are still a few places where your notes are quietly turning assumptions into requirements.

I’ll go through the board section by section.

---

# 1. The strongest insight: the problem is not simply "150 candidates"

Your three pain points are:

- Don't know where to start
- Information is messy and hard to compare
- Afraid of making the wrong decision based on incomplete information

I think these are the most valuable findings on the board.

They suggest the core problem is not merely:

> "Reviewing lots of candidates is slow."

It is closer to:

> **The recruiter has too many candidates, imperfect information, and insufficient guidance about where to focus their attention.**

That is a much more interesting product problem.

However, I would challenge one thing:

### Are these three actually three problems, or three symptoms of one problem?

For example:

**"Don't know where to start"**  
could be caused by poor prioritisation.

**"Information is messy and hard to compare"**  
could be caused by inconsistent candidate data.

**"Afraid of making the wrong decision"**  
could be caused by incomplete information.

Those could form a very coherent chain:

> **Too many candidates → unclear prioritisation → messy information → uncertain judgement**

That gives you a much stronger narrative than treating the three as independent pain points.

---

# 2. "Processing candidate" is now much clearer

You have:

> Scan list of candidates → Pick one → Analyse Application → Decide → Change Status

Good.

But there is one missing question:

### What happens after "Change Status"?

Your actual workflow probably should not conceptually end there.

If the recruiter has 150 candidates, the important loop is:

> Scan → Inspect → Judge → Change status → **Continue working**

That means the system should help them return to the queue with as little cognitive friction as possible.

This reinforces your queue hypothesis.

The recruiter isn't really completing "candidate pages".

They are completing **review work**.

That distinction is important.

---

# 3. Your "Long Queue" section is good, but you have mixed three different things

You've got:

- Overview
- Candidate Review Workspace
- Workload Awareness

I would separate these conceptually.

### Overview

Answers:

> "What is happening?"

### Workload awareness

Answers:

> "Where should I spend my attention?"

### Candidate review workspace

Answers:

> "How do I process this candidate?"

These are three different jobs.

The strongest one for your assignment might actually be:

> **Where should I spend my attention?**

Because that is where your original spreadsheet problem becomes a product problem.

---

# 4. There is a serious problem with your workload-awareness example

You've proposed:

> 83 awaiting review  
> 12 applications received today  
> 24 candidates untouched for >3 days

The first two are plausible.

The third is problematic.

The API gives you candidate data, stages, applied dates and candidate details. `BRIEF.md`

But it does **not** appear to give you:

> "last reviewed"

or

> "reviewed at"

or

> "touched at"

So how would the product know that somebody has been "untouched for >3 days"?

You could invent client-side tracking, but that starts expanding the technical scope and potentially creates a distinction between:

> what the system knows

and

> what the system assumes.

That would be especially awkward given that **trust** is one of your central principles.

So I would remove "untouched >3 days" unless you have a defensible way to derive it.

This is actually a good example of why your product-thinking exercise is useful. It sounded like a sensible dashboard metric until we interrogated where the data comes from.

---

# 5. "One stage having more candidates than the recruiter can process" is still too vague

You wrote:

> One stage having more candidates than what recruiter can process

This is a useful intuition, but the system doesn't know the recruiter's processing capacity.

So I'd distinguish between:

**What the system can know**

> "83 candidates are in `applied`."

and:

**What the system can infer**

> "The recruiter is overloaded."

The first is factual.

The second requires assumptions.

Your interface should probably help the recruiter **see workload**, rather than claim to know when they are overloaded.

That's a subtle but important trust distinction.

---

# 6. Your decision principle is one of the best decisions you've made

You've written:

> based on available information, judgement support

and:

> Automation for now, out of scope

Excellent.

I would strongly preserve this direction.

The system should **support judgement rather than make the judgement**.

This is especially appropriate because the brief explicitly describes the recruiter as judging candidates from imperfect information. `BRIEF.md`

You don't need:

> "Candidate score: 87%"

You don't need:

> "AI recommends interview."

You don't need:

> "This candidate is a strong match."

Instead, the system can help the recruiter answer:

> "What do I actually know about this person?"

and:

> "What information is missing?"

That is a much more defensible product decision.

---

# 7. "What does 'care about' mean?" is still unresolved

You've got:

> Certain goal based criteria

and:

> Simple filtering based on stages

The second is concrete.

The first is still fuzzy.

What are "goal-based criteria"?

If you mean:

> "The recruiter has specific things they care about for this job."

Then the important question becomes:

### Where do those criteria come from?

The brief gives you:

- a job
- stages
- form questions
- candidate answers

`BRIEF.md`

It does **not** give you an explicit scoring rubric.

So I'd be cautious about creating one.

You could instead say:

> The interface helps recruiters **filter and inspect candidates using information already present in the application.**

That is grounded in the available data.

---

# 8. "Candidate comparison" is a potentially unnecessary feature

You've put:

> candidate comparison

under "What can we do?"

I'd challenge this quite hard.

Comparison sounds attractive because recruitment involves comparing people.

But the brief never explicitly says:

> "Recruiters struggle to compare candidates."

It says the information varies wildly in length and quality. `BRIEF.md`

That's different.

You may eventually discover that comparison is useful, but I wouldn't elevate it to a core behaviour yet.

For a 10-hour assignment, I would ask:

> **Does comparison directly solve one of the three pains we identified?**

If not, it's probably a second-order feature.

---

# 9. "Candidate filtering and prioritisation" is much stronger

This one I would keep.

Especially because your strongest pain is:

> "I don't know where to start."

Filtering answers:

> "Show me candidates matching X."

Prioritisation answers:

> "Help me decide where to start."

Those are different.

And I think **prioritisation is actually more interesting for this assignment**.

You should be careful, though, not to let the product start making hiring decisions.

The system can prioritise based on **workflow state**, not candidate quality.

For example:

> New applications  
> → candidates awaiting review  
> → oldest applications first

That's workflow prioritisation.

Versus:

> "This candidate looks promising, review them first."

That's candidate judgement automation.

I would stay firmly on the first side.

---

# 10. Your "Parking-Lot" is sensible

I'd leave these there:

- getting help from another team member
- keeping upper management in the loop
- setting up interviews/assignments
- communicating with candidates

They are all believable recruitment activities.

But they aren't necessary to solve the problem described in this assignment.

The important thing is that you're explicitly **not pretending they're part of your MVP**.

That's good product judgement.

I would keep the parking lot visible in your reasoning, because it demonstrates that you recognised the broader ecosystem but deliberately didn't build it.

---

# 11. Your trust definition needs one important correction

You've defined trust as:

- no ambiguous status updates
- no stale data
- no black-box decision making
- transparent judgement helping

The first and third are excellent.

But **"no stale data" is technically impossible** with an unreliable backend.

The API has random latency and fails every fifth request. `BRIEF.md`

The product can't guarantee:

> "This information is never stale."

What it _can_ guarantee is:

> **The interface never presents uncertain or stale information as unquestionably current.**

That's a much stronger principle.

For example:

**Bad**

> Candidate moved to Interview

when the PATCH request failed.

**Better**

> Updating candidate...
>
> Update failed. Candidate remains in Review. Retry.

The second preserves the user's mental model.

That's what your "trust" principle should really be about.

---

# 12. "System transparency" and "no black-box decision making" overlap

You've got both:

> System transparency

and:

> No black box decision making

I think these are related but not identical.

**No black-box decision making** is about the product not making unexplained hiring judgements.

**System transparency** is broader:

> The user understands what the system knows, what it doesn't know, and whether an action succeeded.

I would keep both concepts, but make the distinction explicit.

---

# 13. Your accessibility note is exactly where it should be

You've written:

> At least "AA" accessibility focus on keyboard first.

Good instinct.

One correction in terminology:

Don't make **WCAG AA** the behaviour principle itself.

Accessibility is a quality constraint across the workflow.

For this assignment, your concrete behaviour could be:

- keyboard-operable candidate review
- visible focus
- meaningful labels
- status changes understandable without colour alone
- error states announced clearly

Given the 10-hour limit, "keyboard first" is a particularly sensible prioritisation.

---

# 14. The "What can we do?" section currently mixes four different layers

This is probably the biggest structural issue in the board.

You've put together:

### Product behaviours

- filtering
- prioritisation
- candidate comparison
- viewing candidate details
- making status changes

### Product principles

- system transparency
- no black-box decision making

### Technical behaviour

- API error handling
- system robustness

### Engineering practices

- unit tests
- integration testing
- coding style
- accessibility linting

These aren't the same category.

That's fine for brainstorming, but before creating the final **Workflow Principles and Behaviour**, I would separate them.

Otherwise your final principles could become something like:

> "The system should be transparent, support filtering, use keyboard navigation, have integration tests and handle API errors."

Everything is true, but the product model becomes muddy.

---

# 15. Your "What deserves the rest of the 8.5 hours?" board is revealing

I actually like this section a lot.

It tells me that you're already converging on:

### Core product

- Where to start
- Finding candidates
- Judging with incomplete information
- Workload awareness
- Candidate details
- Filtering/prioritisation

### Reliability

- System transparency
- API failures
- Robustness

### Accessibility

- Keyboard-first
- Accessibility linting

### Engineering

- Tests

That is a reasonable shape.

But I would make one important change:

## Don't think of API robustness, accessibility and trust as "extra work".

They are part of the core interaction.

For this assignment, a candidate status update failing is not an engineering footnote. It is directly part of the recruiter workflow.

Likewise, keyboard accessibility is not a separate feature. It changes whether the workflow is usable.

---

# 16. There is one big contradiction I want you to resolve

You currently have:

> **Don't know where to start**

and:

> **Candidate filtering and prioritisation**

Good.

But your original workflow still begins with:

> Overview → Find Candidates → Inspect Candidate Details → Make Judgements

That sequence assumes the recruiter already knows how to navigate the system.

Your new thinking suggests something different:

> **The product should help establish what deserves attention first.**

That's a meaningful shift.

So I would revisit the workflow with this question:

> **Does the workflow begin with the recruiter's task, or does it begin with the application's information architecture?**

Those aren't necessarily the same thing.

---

# 17. What I think your problem model is becoming

Without yet turning this into your final principles, I think your board is pointing towards this underlying model:

**Recruiter has a large queue**

↓

**Needs to know where attention is most useful**

↓

**Selects a candidate**

↓

**Needs to understand imperfect information quickly**

↓

**Makes their own judgement**

↓

**Changes candidate stage**

↓

**Needs clear confirmation that the change actually happened**

↓

**Returns to the queue and continues**

That is a much stronger product loop than the original:

> Overview → Find → Inspect → Judge.

It also elegantly connects almost every deliberate constraint in the brief:

- 150+ applicants
- imperfect data
- stages
- candidate details
- unreliable API
- prioritisation
- trust
- 10-hour scope. `BRIEF.md` `BRIEF.md`

---

# The questions I would resolve before writing the principles

I wouldn't ask you another giant questionnaire this time. I'd narrow it down to **six decisions**:

### 1. What exactly determines "where to start"?

Is it:

- newest candidates?
- oldest candidates?
- candidates in `applied`?
- candidates needing attention?
- simply recruiter-selected filters?

You need a defensible answer.

### 2. Can the system actually know that someone is "untouched"?

If not, remove that workload metric.

### 3. What information is the recruiter actually comparing?

If there isn't a clear answer, don't build candidate comparison.

### 4. What does the system do when information is missing?

Does it merely expose the absence, or actively flag it?

### 5. What exactly happens when a stage update fails?

This should probably be one of your most carefully designed interactions.

### 6. What is the **one-sentence product promise**?

Not:

> "A recruitment management tool."

Something closer to:

> "Help recruiters work through a large candidate queue confidently, by showing what needs attention, making imperfect applications easier to understand, and making every workflow action explicit."

I wouldn't necessarily use that sentence verbatim. I want you to decide whether that is actually what you believe the product is solving.

---

## My verdict on the board

**You're about 75% of the way to a strong product model.**

The biggest improvement is that you've stopped treating the assignment as "build a candidate management UI" and started treating it as:

> **attention management + judgement support + trustworthy workflow execution.**

That is a much more compelling framing.

The remaining danger is **feature creep disguised as product thinking**. Candidate comparison, custom criteria, investigation, workload metrics, AI assistance, team collaboration, etc. all sound reasonable. But the brief deliberately gives you too much possible work and asks you to demonstrate what you choose _not_ to build. `BRIEF.md`

So I would now collapse your board into three things:

**Core problem → Product principles → Observable behaviours**

And only then use those to reconstruct the workflow.

That should give us a much more defensible **"Workflow Principles and Behaviour"** rather than a list of features wearing a product-strategy moustache.

Cite: Your uploaded product-principles board; assignment brief, particularly the stated recruiter tasks, imperfect data, unreliable API and 10-hour prioritisation constraint. `BRIEF.md` `BRIEF.md`

## Prompt:

19/08/2026, 11:28:58

based on these 3 categories, generate a product-principles-and-behaviour.md file that an AI system can use to improve its' thinking about this product

## Response:

19/08/2026, 11:29:01

Content:

I created the Markdown file structured around the three layers we discussed:

1. **Core Problem**: what the recruiter is actually trying to accomplish and the emerging problem model.
2. **Product Principles**: the principles the AI should use when making product decisions.
3. **Observable Behaviours**: how those principles should manifest in the interface.
4. It also includes **AI decision rules, explicit non-goals, source constraints, and a product north star** so the document can act as persistent product context rather than just a design spec.

[Download `product-principles-and-behaviour.md`](sandbox:/mnt/data/product-principles-and-behaviour.md)

I deliberately kept unsupported ideas such as candidate scoring, AI hiring recommendations, last-reviewed tracking and collaboration out of the core product model. The assignment gives you a deliberately broad problem and only about 10 hours, so the document is designed to make an AI challenge those ideas rather than automatically expanding the scope. `BRIEF.md`

Cite: Assignment brief and problem-principles work from this conversation. `BRIEF.md` `BRIEF.md`

## Prompt:

19/08/2026, 13:16:07

![interface explorations.png](https://chatgpt.com/backend-api/estuary/content?id=file_00000000097881f4aa031ada8cb9e3a9&ts=496471&p=fs&cid=1&sig=e362d7aef8aa90ea6e1ddea7dd3de8337283171b132147581e107afaeea6a6ab&v=0)

Here is my interface exploration and analysis on the same. I used the score card as below:\
Does it help the recruiter know what to do next?
Does it reduce coginitive load?\
Does it preserve context?\
Does it support judgement?\
Is the workload visible?

Your job is to analyse the explorations and challenge my scoring. Bring to surface whatever might be contradict our product principles and behaviours. When uncertain, ask me question without jumping into conclusions.\

## Response:

19/08/2026, 13:16:11

> **Inspecting Interface Exploration Image**
>
> **Evaluating interface concepts**
>
> I’m comparing the visible explorations with the scorecard, while checking for overlooked issues such as workflow efficiency, transparency, incomplete information, API failures, trust, and accessibility.
>
> **Inspected interface exploration image**
>
> Worked for 7s

Content:

This exploration is useful because you are now testing **interaction models against the product principles**, rather than merely choosing a visual layout.

My main challenge is that your current scorecard is **slightly too forgiving**. It rewards an interface for being efficient and compact, but it does not yet penalise it enough when it violates the things we said were foundational: **human judgement, system transparency, uncertainty, workload truthfulness, and workflow continuity**.

In other words, an interface can score 5/5 on your current card and still be a poor solution for this assignment.

I would keep your five criteria, but interrogate them much harder.

---

# 1. First, challenge the scorecard itself

Your current criteria are:

1. Does it help the recruiter know what to do next?
2. Does it reduce cognitive load?
3. Does it preserve context?
4. Does it support judgement?
5. Is workload visible?

These are good, but I see three missing dimensions.

### A. Does it preserve the recruiter's agency?

This is different from "supports judgement".

A UI can support judgement while subtly steering the recruiter towards a system-generated decision.

For example:

> "Recommended candidates"

or:

> "High priority candidates"

might technically help the recruiter know what to do next.

But **who decided they were high priority?**

Our product principle says the system should assist organisation and information processing, while the recruiter remains in control.

So I would add:

> **Does it keep the recruiter in control of prioritisation and judgement?**

---

### B. Does it communicate system certainty accurately?

This is the biggest omission.

The API fails every fifth request and introduces random latency. `BRIEF.md`

None of your five questions asks:

> **Does the interface make it clear what the system knows, doesn't know, or failed to do?**

That is a major part of the assignment.

A beautiful candidate detail panel that shows stale information without explanation should score badly.

Likewise, a stage-change interaction that optimistically says "Interview" while the PATCH failed should fail the scorecard, regardless of how low the cognitive load is.

I would add:

> **Does it preserve system transparency and trust?**

---

### C. Does it handle imperfect information honestly?

The assignment deliberately gives you missing emails, phones, blank answers, inconsistent formats and raw timestamps. `BRIEF.md`

Your scorecard currently asks whether the interface supports judgement, but not whether it **makes the limitations of the evidence visible**.

I would add:

> **Does it distinguish missing information from negative information and unavailable information?**

That is important because "no phone number" and "the API failed to load the phone number" are fundamentally different states.

---

# 2. There is another subtle problem: "reduces cognitive load" can become dangerous

This sounds unquestionably positive.

But sometimes **reducing cognitive load means hiding complexity**.

And in this product, hiding complexity can undermine trust.

For example:

> Candidate card shows only a neat "Strong match" label.

Very low cognitive load.

But the recruiter has no idea:

- what made them strong,
- what information was missing,
- whether the system inferred something,
- whether the data is current.

So I would change your mental interpretation from:

> "Does it reduce cognitive load?"

to:

> **"Does it reduce unnecessary cognitive load without hiding information needed for judgement?"**

That distinction is important.

---

# 3. Exploration 1: Candidate list + candidate detail

From your notes, the first exploration seems to prioritise a candidate list and opening candidate information from it.

Your own observations identify an important weakness:

> "Context could get small and does not scale well."

I agree.

But I'd push it further.

### What it does well

It appears to support:

- candidate discovery
- direct access to details
- keeping the list as the primary navigation surface
- relatively simple interaction

This is a reasonable baseline.

### The problem

If candidate details appear in a constrained card/panel, you may be trying to fit **two competing tasks into one spatial relationship**:

> scan candidates

and

> deeply understand one candidate.

The second task is where your product actually needs information hierarchy.

The candidate's application answers can vary wildly in length and quality. `BRIEF.md`

A small card therefore risks turning "candidate inspection" into another scanning exercise.

### Challenge

You have written:

> "Clicking on candidates gives specific access to information in 'Card' made."

Ask yourself:

**Is the card actually helping judgement, or is it merely making navigation faster?**

Those aren't the same thing.

### Question for you

When the recruiter needs to read five long application answers, **what happens to the candidate list?**

Does it remain visible?

Does it become a distraction?

Does the recruiter lose their place?

I wouldn't decide yet. But this is a question your exploration needs to answer.

---

# 4. Exploration 2: list + search/filter + candidate information

This seems to move towards a more conventional split layout.

Your notes mention:

> "Right side has search and filter"

and:

> "Showing relevant details needed to make judgement."

This is promising.

But I see a potential contradiction with your emerging problem model.

### Search and filtering answer:

> "Who am I looking for?"

But your core pain was:

> **"I don't know where to start."**

Those are different problems.

If the recruiter already knows what they want, search/filter is excellent.

If they don't, search and filters simply give them more controls without helping them prioritise.

So I would ask:

> **What happens when the recruiter opens the product with no idea which candidates deserve attention?**

If the answer is "they use the filters", then you've implicitly decided that the recruiter knows what criteria to use.

Do we actually know that?

No.

---

# 5. Exploration 3: priority queue + candidate detail

This is the exploration I would scrutinise the most.

Your idea appears to be:

> left side contains a priority queue  
> right side shows one candidate at a time

And your note explicitly recognises:

> "Criteria for priority may be ambiguous for different recruiters."

That is a **very important warning**.

I would not brush past it.

Your product principle says:

> Help the recruiter decide where to spend attention.

It does **not** say:

> Decide which candidate deserves attention.

Those are dangerously close.

### The key question

**Who creates the priority queue?**

If the recruiter creates it through filters:

Good. That's user-controlled prioritisation.

If the system creates it:

What is the criterion?

- Oldest application?
- Newest application?
- Stage?
- Missing information?
- Some candidate quality judgement?

Only some of those are defensible from the available data.

### The biggest danger

If you call something a **"Priority Queue"**, recruiters will reasonably assume:

> "The system knows these candidates are the priority."

That creates an expectation your product may not be able to justify.

I would therefore be very careful with the word **priority**.

Perhaps the underlying concept is closer to:

> **Review queue**

or:

> **Candidates needing attention**

But even "needing attention" needs a definition.

### Question

Are you imagining the recruiter explicitly creating the priority through filters/order, or are you imagining the system determining it?

I would want your answer before taking this exploration further.

---

# 6. Exploration 3 also has an interesting strength

The one-candidate-at-a-time model could actually be very powerful.

It maps nicely to:

**Inspect → Judge → Act → Continue**

It also reduces the need for the recruiter to repeatedly open and close pages.

But there is a danger:

### You may accidentally turn a queue into a tunnel.

If the interface says:

> Candidate 1 → Candidate 2 → Candidate 3 → Candidate 4

the recruiter may feel pushed through a predetermined sequence.

That conflicts with:

> **Keep the recruiter in control.**

So the interaction needs to make the sequence understandable and interruptible.

For example:

> "You're reviewing candidates in Applied, oldest first."

is very different from:

> "Next candidate."

The first preserves agency and explains the system's behaviour.

---

# 7. Exploration 4: Kanban

This one is visually attractive from a product-model perspective because it naturally exposes stages.

And I understand why it feels compelling.

Your scorecard likely gives this model strong results because it can provide:

- workload visibility
- stage visibility
- candidate grouping
- candidate context
- direct stage manipulation

But I think there are **two serious traps** here.

---

## Trap 1: Stage distribution ≠ workload

A Kanban board can tell you:

> 83 Applied  
> 42 In Review  
> 18 Interview

But that does not necessarily tell you:

> "This is where the recruiter should spend attention."

It shows **pipeline distribution**.

Your principle is **workload awareness**.

Those aren't identical.

You need to decide whether stage volume is a useful proxy for workload in this assignment.

If yes, explain why.

If not, the Kanban's apparent strength may be overstated.

---

## Trap 2: Dragging candidates could be a dangerous mutation

If your Kanban uses:

> drag candidate from Applied → Interview

you've created a very consequential interaction.

Remember the API:

> `PATCH /api/candidates/:id`

and it intentionally fails every fifth request. `BRIEF.md`

Now imagine:

> Recruiter drags candidate to Interview  
> Candidate visually moves  
> API fails

What should happen?

If you snap the card back:

> "Why did it move and then disappear?"

If you leave it:

> You've created a false state.

If you optimistically update:

> You have to reconcile the failure.

This doesn't mean Kanban is wrong.

It means **drag-and-drop stage changes have a much higher interaction cost than they initially appear to have.**

### Question

Are you considering drag-and-drop as the actual stage-changing mechanism, or is the Kanban merely a visual grouping?

That's an important distinction.

---

# 8. Exploration 4 has another contradiction

You wrote:

> "Can be limited in filtering and we need to 'some stage' categories for it to something recruiter wants."

I think this is a valuable observation.

Kanban imposes a spatial model:

> candidates belong to columns.

But your workflow needs:

> candidates can be viewed according to what the recruiter currently needs.

A recruiter may want:

> "All candidates applied this week."

or:

> "Candidates in review."

or:

> "Candidates I want to inspect next."

A Kanban naturally privileges **stage** as the organising dimension.

But stage may not always be the most useful dimension.

This is another reason I wouldn't yet declare Kanban the winner simply because it makes workload visible.

---

# 9. Exploration 5: command-style approach

This is the one I would challenge the most conceptually.

Your notes seem to explore an Apple-inspired, command-centre or task-focused model.

You wrote something along the lines of:

> "Task-focused or goal-focused approach."

This is interesting, but there is a potential mismatch with the product.

A command interface works particularly well when the system can translate intent into reliable actions.

But our system is deliberately constrained and unreliable.

The API:

- is slow sometimes,
- fails every fifth request,
- has imperfect data. `BRIEF.md`

So if the conceptual promise becomes:

> "Tell me what you want to accomplish and I'll organise the recruitment work."

you are implicitly moving towards an intelligent assistant.

That conflicts with your current principle:

> **Automation for now, out of scope.**

Not necessarily because command interfaces require AI, but because the interaction model can encourage the expectation that the system understands and executes higher-level goals.

### Question

What exactly would the recruiter command?

If it is:

> "Show candidates in review"

that's basically search/filter with different chrome.

If it is:

> "Show me candidates I should review first"

then we have a prioritisation problem again.

If it is:

> "Move these candidates to interview"

then we have a high-risk mutation problem.

So I'd keep this exploration intellectually interesting, but I would demand a concrete task before considering it viable.

---

# 10. Your scorecard has another blind spot: information hierarchy

You ask:

> Does it reduce cognitive load?

But you don't explicitly ask:

> **Can the recruiter distinguish important information from secondary information?**

This matters enormously for candidate review.

The recruiter isn't trying to read a candidate profile.

They're trying to form a judgement.

That means the interface should answer:

> "What should I look at first?"

without answering:

> "What should I decide?"

That's a very subtle distinction.

I would add:

> **Does it make decision-relevant information easy to identify without deciding for the recruiter?**

That could become one of your strongest evaluation criteria.

---

# 11. Your scorecard also needs a "failure test"

Given the assignment, I'd literally add a sixth or seventh row:

### What happens when the API fails?

For each exploration, ask:

> Candidate list request fails  
> Candidate detail request fails  
> Stage update fails

Then evaluate the interaction.

This will probably radically change your scores.

For example:

| Exploration    | List failure | Detail failure | Stage failure |
| -------------- | ------------ | -------------- | ------------- |
| Card           | ?            | ?              | ?             |
| Split view     | ?            | ?              | ?             |
| Priority queue | ?            | ?              | ?             |
| Kanban         | ?            | ?              | ?             |
| Command model  | ?            | ?              | ?             |

You may discover that your apparently strongest interaction model has the weakest failure behaviour.

And the brief explicitly tells you that unhappy paths matter. `BRIEF.md`

---

# 12. Another missing test: "What does the recruiter believe happened?"

This connects directly to trust.

For every interaction, ask:

> **After this interaction, what does the recruiter believe the system's state is?**

Then ask:

> **Could that belief differ from the actual system state?**

This is particularly important for:

- optimistic UI
- drag-and-drop
- automatic navigation
- auto-refresh
- command actions
- inline stage changes

This question may be more valuable than "Does it reduce cognitive load?"

---

# 13. I would score the explorations differently

I would **not give you numerical scores yet**, because several of your designs depend on unresolved assumptions.

Instead, I'd use:

**Strong evidence**  
**Promising but conditional**  
**Contradiction risk**  
**Unknown**

Something like:

| Exploration                    | Where it looks strong                   | Biggest concern                                                                              |
| ------------------------------ | --------------------------------------- | -------------------------------------------------------------------------------------------- |
| **1. List + card**             | Discovery, simple navigation            | Candidate detail may become cramped and lose judgement context                               |
| **2. List + detail/search**    | Filtering, information access           | May solve "find" rather than "where do I start"                                              |
| **3. Priority queue + detail** | Strongest fit with review-loop thinking | Who determines priority? Risk of black-box prioritisation                                    |
| **4. Kanban**                  | Stage/workload visibility, context      | Stage distribution may be mistaken for workload; drag-to-change creates API failure problems |
| **5. Command/task model**      | Goal-oriented workflow potential        | May imply automation or intelligence that is outside scope                                   |

I would currently call **3 the most conceptually interesting**, but not necessarily the winner.

I would call **2 the safest baseline**.

I would call **4 the most seductive**, because it visually solves "where is work?" while potentially avoiding the harder question of "where should I focus?"

And **5 needs the most justification** before it earns design time.

---

# 14. The contradictions I want you to surface

Before choosing one of these, I want you to explicitly wrestle with these:

### Contradiction 1

**"Help me know what to do next"**

vs.

**"Don't make the decision for me."**

Where is the boundary?

---

### Contradiction 2

**"Reduce cognitive load"**

vs.

**"Don't hide uncertainty or important evidence."**

What information are you allowed to simplify?

---

### Contradiction 3

**"Make workload visible"**

vs.

**"Don't invent workload metrics."**

What does workload mean using only the data we actually have?

---

### Contradiction 4

**"Preserve context"**

vs.

**"Give the candidate enough space for meaningful judgement."**

How much candidate detail should coexist with the queue?

---

### Contradiction 5

**"Make stage changes easy"**

vs.

**"Stage changes must be trustworthy."**

How much friction is appropriate for a potentially failed mutation?

---

### Contradiction 6

**"Prioritise the queue"**

vs.

**"Keep the recruiter in control."**

Who determines priority?

---

### Contradiction 7

**"Help the recruiter move quickly"**

vs.

**"Don't rush a judgement based on incomplete information."**

Is speed actually the goal, or is **confident throughput** the goal?

I think that last distinction is particularly important.

---

# 15. The questions I want you to answer before we score again

I would stop designing for a moment and answer these **five**:

### 1. Priority

When your interface says **"this candidate should be next"**, what evidence justifies that?

If the answer is "the recruiter chose the filter/order", great.

If the answer is "the system decides", we need to challenge it.

### 2. Workload

Using only the API data provided by the assignment, **what can you honestly claim about workload?**

Not what would be useful in a real ATS. What can _this product_ know?

### 3. Context

When reviewing a candidate, **what context from the queue does the recruiter genuinely need to retain?**

- candidate position?
- stage?
- applied date?
- filters?
- queue count?
- other candidates?

Which of these actually matters?

### 4. Failure

Imagine the recruiter changes:

> `in_review → interview`

and the API returns `500`.

**What should the recruiter see and what should they be able to do next?**

This answer should influence your interaction model, not be bolted on afterwards.

### 5. Judgement

What is the **minimum information hierarchy** required for a recruiter to make their own judgement?

Not everything available.

The minimum.

---

## My biggest takeaway

Your explorations are beginning to reveal that the real design tension isn't:

> **List vs Kanban vs command centre vs split view.**

It's:

> **How do we help someone move through a large, imperfect queue without taking over their judgement or misleading them about what the system knows?**

That is the design problem I would keep in the centre of the board.

And I would be particularly careful about your phrase **"know what to do next"**. It could mean two very different things:

> **"The system has organised my work so I can choose."**

versus:

> **"The system has decided what I should do."**

The first is strongly aligned with your principles.

The second starts walking straight towards the black-box decision-making boundary you explicitly decided against.

Once you answer the five questions above, I think we can score these explorations much more rigorously and then derive the **Workflow Principles and Behaviour** from the winning interaction model rather than choosing the model first and rationalising it afterwards.

Cite: Analysis grounded in your uploaded interface exploration and the assignment brief. The brief explicitly requires the recruiter to browse, judge candidates from imperfect information, move candidates through stages, and handle an unreliable API. `BRIEF.md` `BRIEF.md` The assignment also explicitly prioritises interaction quality and unhappy paths over pixel-perfect polish. `BRIEF.md`

## Prompt:

19/08/2026, 13:42:23

your judgement is confusing between the implementation features and interaction exploration. I would keep the implementation features such as error handling or API failure. I would like you to just focus on the principles rather than behaviours

## Response:

19/08/2026, 13:42:27

Content:

You're right. I blurred **interaction principles** with **implementation/behavioural requirements**. Things such as API failure handling, loading states, error recovery, accessibility implementation and stage mutation behaviour belong in the implementation layer. They should inform the design, but they should not be used to judge whether an interaction concept itself is good.

So let's reset the analysis.

Your five criteria are fundamentally about **how the recruiter thinks and works**, not how the system is technically implemented. That is the right level for this exploration.

## 1. I would keep the five principles, but sharpen their meaning

Your current scorecard is actually quite good. I would define it like this:

| Principle                 | What we are really asking                                                                                                             |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Know what to do next**  | Does the interface give the recruiter enough orientation to choose their next action without making the decision for them?            |
| **Reduce cognitive load** | Does the interface reduce unnecessary mental work while retaining information necessary for judgement?                                |
| **Preserve context**      | Can the recruiter understand the candidate in relation to the hiring workflow without repeatedly reconstructing where they came from? |
| **Support judgement**     | Does the interface make relevant evidence easier to understand without prescribing the recruiter's conclusion?                        |
| **Make workload visible** | Can the recruiter understand the state and distribution of their work well enough to decide where to focus?                           |

That is a much cleaner product-principles layer.

I would **not add API reliability, accessibility, error handling, etc. to this scorecard**. Those are downstream constraints that we can apply once we choose an interaction model.

---

# 2. The biggest issue with your current scoring

I think you're treating the five principles as five independent checkboxes.

They aren't.

There is a hierarchy hiding inside them.

I see it more like:

### Orientation

**Where am I and what should I look at next?**

↓

### Attention

**What deserves my attention?**

↓

### Understanding

**What do I need to understand about this candidate?**

↓

### Judgement

**Can I make my own decision from that information?**

And throughout the whole thing:

**Can I retain enough context to avoid repeatedly reconstructing my mental model?**

This matters because an interaction can score highly on one criterion while fundamentally undermining another.

For example:

> A very dense candidate card might preserve lots of context but increase cognitive load.

Or:

> A highly simplified candidate card might reduce cognitive load but remove information needed for judgement.

So I wouldn't simply total the scores.

---

# 3. Exploration 1: candidate list + card/detail

This seems to prioritise **immediate access to candidate information**.

### Principle strengths

**Know what to do next: Strong**

The recruiter has a straightforward action:

> choose a candidate.

There is little ambiguity.

**Preserve context: Strong**

The candidate remains visually connected to the list.

**Support judgement: Conditional**

This depends heavily on how much information the card contains.

Your own note that the context may become small and not scale is important.

The deeper question isn't:

> "Can I fit the information?"

It's:

> **"Can the recruiter form a meaningful understanding of the candidate without leaving the workflow?"**

That's a judgement question.

**Reduce cognitive load: Conditional**

A card can reduce navigation effort while simultaneously increasing information density.

So don't equate:

> fewer clicks = lower cognitive load.

The recruiter may have fewer interactions but more visual scanning.

**Workload visible: Weak to moderate**

A candidate list gives some workload visibility, but it doesn't necessarily help answer:

> "Where should I focus?"

It primarily answers:

> "What candidates exist?"

### Principle-level challenge

This model is strongest if the core problem is:

> "I need to quickly access candidates."

It is weaker if the core problem is:

> "I don't know where my attention should go."

---

# 4. Exploration 2: list + search/filter + candidate details

This exploration seems to introduce more deliberate **candidate discovery**.

### Principle strengths

**Know what to do next: Moderate**

There are clear actions:

> Search, filter, select.

But there is an important question:

**Does giving the recruiter more ways to filter actually help them know where to start?**

Not necessarily.

If I open the system and see:

> Stage  
> Applied date  
> Search  
> Criteria  
> Sort

I now have more control, but I might also have more decisions to make.

That's a classic cognitive-load trap.

### Reduce cognitive load

Potentially strong if the filters correspond to things the recruiter already thinks about.

Potentially weak if the interface asks:

> "Which filter should I use?"

before helping them understand the queue.

### Preserve context

Strong.

The list and candidate details remain related.

### Support judgement

Potentially strong because the candidate detail area can be given enough space.

### Workload visibility

Moderate.

The list shows distribution, but again, it may not tell the recruiter what deserves attention.

### Principle-level challenge

This exploration risks optimising for:

> **finding a candidate**

rather than:

> **knowing which work deserves attention.**

That's an important distinction given your identified pain point.

---

# 5. Exploration 3: review queue + candidate workspace

This is where I think your exploration becomes particularly interesting.

The interaction seems to shift from:

> "Find a candidate"

to:

> **"Work through candidates."**

That is a substantial conceptual improvement.

### Know what to do next: Strong

If the recruiter enters a review queue, the next action is naturally:

> review the candidate.

The interaction becomes task-oriented rather than navigation-oriented.

### Reduce cognitive load: Potentially very strong

The recruiter doesn't need to repeatedly:

> find candidate → open → go back → find another → open → go back.

The workflow itself can carry them forward.

But there is a crucial principle question:

> **How much should the system determine the order?**

If the recruiter controls the queue, this is excellent.

If the system silently determines the queue, you've shifted from:

> helping the recruiter prioritise

towards:

> prioritising for the recruiter.

That is a very important boundary.

### Preserve context: Strong

This model can preserve:

- where the candidate came from
- what queue they're working through
- what stage they're in
- what the broader workload looks like

without requiring the recruiter to keep all of that in their head.

### Support judgement: Strong

A dedicated candidate workspace gives the application enough room to breathe.

This seems particularly appropriate because candidate answers can vary considerably in length and quality. `BRIEF.md`

### Workload visibility: Conditional

The queue itself can communicate workload, but only if the recruiter can understand:

> "What does this queue represent?"

That's the important part.

A queue of 50 candidates means very little without context.

---

# 6. Exploration 4: Kanban

This is where I would challenge your scoring most strongly.

Kanban is excellent at one thing:

> **making stage distribution visible.**

That directly supports your workload principle.

But your problem isn't simply:

> "I don't know how many candidates are in each stage."

Your problem is closer to:

> "I don't know where my attention should go."

Those aren't identical.

### Know what to do next

Potentially moderate.

The board shows the recruiter where candidates are.

But it doesn't inherently tell them:

> "This is what you should do next."

They still have to decide which column and which candidate to enter.

### Cognitive load

Potentially strong because spatial grouping can make the pipeline easier to understand.

But Kanban also creates a strong mental model:

> candidates belong to stages.

That may be useful, but it can dominate the interaction.

### Preserve context

Very strong.

Stage is always visible in the surrounding context.

### Support judgement

Moderate to strong, depending on how candidate information is exposed.

The danger is that individual candidate cards become too compressed.

### Workload visibility

Very strong.

This is probably the strongest principle for Kanban.

But here's the challenge:

> **Are you measuring workload visibility or merely pipeline visibility?**

That distinction should be explicit in your scoring.

---

# 7. Exploration 5: task/goal-focused interface

This one is interesting because it tries to organise the experience around **what the recruiter wants to accomplish** rather than around recruitment objects.

That is philosophically aligned with your product thinking.

### Know what to do next

Potentially very strong.

The interface can be oriented around tasks rather than entities.

### Cognitive load

Potentially strong if it removes unnecessary navigation.

But there is a conceptual risk:

The recruiter may need to understand the hiring pipeline before they can decide what they want to accomplish.

So a task-first model could be excellent once the recruiter knows what needs attention, but less useful as the initial orientation layer.

### Preserve context

Potentially weaker.

A goal-oriented interface can abstract away the underlying candidate/stage structure.

That may reduce clutter, but it could also remove useful context.

### Support judgement

Potentially strong if the task is:

> "Review candidates."

Less strong if the interface starts suggesting:

> "Shortlist candidates."

The latter starts embedding a decision model.

### Workload visibility

Potentially weak unless workload is explicitly incorporated.

This is the biggest weakness I see in this exploration.

---

# 8. What your five principles reveal about the explorations

If I strip away implementation concerns, I see this:

| Exploration                     | Next action | Cognitive load | Context     | Judgement   | Workload    |
| ------------------------------- | ----------- | -------------- | ----------- | ----------- | ----------- |
| **1. List + card**              | Strong      | Conditional    | Strong      | Conditional | Moderate    |
| **2. List + details**           | Moderate    | Conditional    | Strong      | Strong      | Moderate    |
| **3. Review queue + workspace** | **Strong**  | **Strong**     | **Strong**  | **Strong**  | Conditional |
| **4. Kanban**                   | Moderate    | Strong         | **Strong**  | Moderate    | **Strong**  |
| **5. Task/goal focused**        | Strong      | Strong         | Conditional | Conditional | Weak        |

These aren't final scores. They're where I think the **principles point**, based on the explorations you've shown.

And importantly, I wouldn't choose the winner by adding the five columns.

---

# 9. There is a deeper principle hiding underneath "workload visibility"

I think you may actually be using "workload visibility" as shorthand for something more meaningful:

> **Attention orientation.**

Because the recruiter doesn't necessarily care about workload as a statistic.

They care about:

> **"What deserves my attention?"**

That could be represented through:

- stage distribution
- candidate count
- application recency
- review queues
- filters
- ordering

But those are mechanisms.

The principle is:

> **The interface should help the recruiter form an understanding of where attention is needed.**

That is stronger than "workload should be visible".

I would seriously consider changing your fifth criterion to:

### **Does it help orient the recruiter's attention?**

Then workload becomes one way of accomplishing that.

---

# 10. I would also sharpen "know what to do next"

This currently risks becoming too action-oriented.

For example:

> "Click candidate."

That's technically knowing what to do next.

But it isn't useful.

What you really care about is:

> **Does the interface make the next meaningful step obvious?**

That distinction matters.

A button can tell me what to click.

A good product tells me **why that is the sensible next thing to do.**

Without making the decision for me.

So I would define this principle as:

> **Make the next meaningful action obvious without prescribing the outcome.**

That is much closer to your product philosophy.

---

# 11. "Support judgement" is probably your most important principle

I would actually elevate this one.

The assignment explicitly says the recruiter must judge candidates from imperfect information. `BRIEF.md`

The product therefore has a delicate responsibility:

### It should reduce the effort required to understand the evidence.

But:

### It should not reduce the judgement itself to a system-generated answer.

That gives you a useful distinction:

**Reduce the work of understanding.**

Not:

**Reduce the work of deciding.**

That's a very strong principle for this product.

---

# 12. "Preserve context" is also deeper than keeping the list visible

I think your exploration is currently treating context somewhat spatially:

> "Can I still see the candidate list?"

But context can mean:

- What stage am I looking at?
- Why am I looking at this candidate?
- Where did this candidate come from?
- What am I currently working through?
- What information did I use to arrive here?

So a split-screen layout isn't automatically better at preserving context.

A full-screen candidate workspace could preserve **more meaningful context** than a cramped side panel if it clearly communicates:

> "You are reviewing candidate X from the In Review queue."

That is worth remembering when you score the explorations.

---

# 13. I would therefore refine your scorecard to this

I think your original five are close. I'd make them:

### 1. Attention

**Does it help the recruiter understand where to focus?**

### 2. Orientation

**Does it make the next meaningful action obvious without prescribing the outcome?**

### 3. Cognitive effort

**Does it reduce unnecessary mental work without hiding information needed for judgement?**

### 4. Context

**Does the recruiter retain the context needed to understand why they are reviewing this candidate and how it relates to the wider workflow?**

### 5. Judgement

**Does it make relevant evidence easier to understand while keeping the decision with the recruiter?**

This is cleaner than the original five because **workload visibility becomes part of attention**, rather than being treated as an end in itself.

---

# 14. And this changes how I would look at your explorations

The interesting question is no longer:

> "Which UI has the most features?"

It becomes:

### Exploration 1

**Optimises candidate access.**

### Exploration 2

**Optimises candidate discovery and inspection.**

### Exploration 3

**Optimises continuous candidate review.**

### Exploration 4

**Optimises pipeline comprehension.**

### Exploration 5

**Optimises task orientation.**

Now we can ask:

> **Which interaction model best supports the recruiter's actual cognitive workflow?**

And based purely on the principles, **Exploration 3 currently looks the most aligned with your problem framing**, because your problem is increasingly looking like a continuous review workflow rather than a candidate database.

But I would not declare it the winner yet.

There is one question I want you to answer first:

> **In Exploration 3, who decides the order of the review queue?**

If the recruiter controls it, I think the model becomes significantly stronger.

If the system determines it, then we need to interrogate the principle of recruiter agency before going further.

Cite: The analysis above is based on your uploaded interface exploration and the assignment brief. The brief defines the recruiter’s work as understanding the applicant pipeline, browsing candidates, judging candidates from imperfect information and moving them through stages. `BRIEF.md`

## Prompt:

19/08/2026, 15:43:59

![final design direction.png](https://chatgpt.com/backend-api/estuary/content?id=file_000000006538820aaaf1cf3c2888376f&ts=496471&p=fs&cid=1&sig=9771f38e4a776233f44b1b1f786794de2841f1040198f26b2151648034456bf0&v=0)

![happy-path-flow.png](https://chatgpt.com/backend-api/estuary/content?id=file_00000000cc7481f48acbb789bb13fa6b&ts=496471&p=fs&cid=1&sig=d57636d1ace475ab6ace96c97853294a803fc879533ff1a38e06b31c9ef1b45f&v=0)

After the analysis here is my final design direction. Idea is to combine 3 and 5.&#x20;

Why?

1. 3 captures nicely, on almost all the criteria, but works only if "recruiter know what they need to focus on"
2. In order to know "what recruiter needs to focus on", 5 interaction can help with task/goal based queues. These tasks/goals based queues could be system suggested based on the some common goals among which the recruiter chooses in the first step.
3. Second image represents the "happy path". At this stage, we are not focusing on "error paths" or "failure modes".

Your job is to criticise my judgment. Keep the critique short and avoid length explanations and over-explanations

## Response:

19/08/2026, 15:44:05

Content:

Your direction is much stronger than the previous explorations, but I would challenge **one assumption and two framing choices**.

## 1. The biggest assumption: "the recruiter knows their goal"

Your combination assumes:

> System suggests common goals → recruiter chooses a goal → system creates queue

The weak point is the first step.

You are solving:

> "Help recruiter decide what to focus on."

But the goal selection still assumes the recruiter already understands what kind of work needs attention.

For example:

- "Review new applicants"
- "Find interview candidates"
- "Clear backlog"

These are obvious goals.

But what if the recruiter opens the tool and thinks:

> "I just know I have 150 applicants. Where should I start?"

The system still needs an orientation layer before goals become useful.

**Question:**
Are the goals meant to represent:

- recruiter intentions ("I want to review candidates"), or
- system-discovered needs ("These candidates need attention")?

Those are very different.

---

## 2. Be careful with "system generates common goals"

This is where your design slightly conflicts with your own principle:

> Everything needs to be user informed.

The system can suggest goals, but the recruiter should understand:

- Why is this goal shown?
- What candidates will appear?
- What criteria created this queue?

Otherwise the goal becomes a black box disguised as a helpful shortcut.

I would phrase the principle closer to:

> "The system proposes ways to organise work, but the recruiter understands and controls the criteria."

---

## 3. The combination of 3 and 5 is conceptually good, but the hierarchy needs clarification

Right now the flow is:

Goal → Queue → Candidate → Judgement

I think the missing piece is:

**Goal → Why this queue exists → Queue → Candidate**

The recruiter needs a bridge between the goal and the candidates.

Example:

"Review applications"

↓

"Showing 83 candidates currently in Applied stage, ordered by application date"

↓

Candidate list

Now the recruiter understands the system's reasoning.

Without that middle explanation, the queue feels magical.

---

## 4. "Prioritise candidates" might still be the wrong framing

Your guiding principles say:

> How do we help the recruiter prioritise candidates?

I would challenge the word "prioritise".

Because prioritising candidates implies:

> Candidate A deserves attention more than Candidate B.

That can drift towards judgement.

Your product seems better positioned as:

> **How do we help the recruiter prioritise their work?**

Small wording difference, big product implication.

You prioritise:

- review tasks
- queues
- stages
- workflow states

Not:

- people
- candidate quality
- hiring potential

---

## 5. Your happy path is missing an important human decision point

The flow:

Goal → Queue → Candidate → Details → Status change / Next candidate

is clean.

But I would add one conceptual step:

Candidate → **Recruiter forms judgement**

The reason is subtle.

The product is not:

> "Candidate information leads to status change."

It is:

> "Candidate information supports human judgement, which leads to status change."

That keeps the product principle visible.

---

## My verdict

The direction is strong. I would keep:

✅ Goal-based entry  
✅ Review queue concept  
✅ Candidate workspace  
✅ Human judgement ownership

I would adjust:

1. Change **candidate prioritisation** → **work prioritisation**
2. Add transparency between goal and queue
3. Make the system suggest organisation methods, not decide importance
4. Make judgement an explicit human step

The core concept I would carry forward:

> **The recruiter chooses how they want to organise their work. The system helps create a focused review queue and provides enough context for confident judgement.**

One question I would answer before moving to wireframes:

**What are the 3 to 5 initial goals the recruiter can choose from, and what objective rule creates each queue?**

That answer will reveal whether this model is genuinely transparent or just hiding prioritisation behind a goal picker.

## Prompt:

19/08/2026, 16:03:52

here is my initial goals list,

candidates who are still in “applied” stage stage == “applied” , sort by “applied_at”\
candidates needing interview scheduling stage == “in_review” , sort by “applied_at”\
Candidates stuck in “in_review” for more than a week. stage == “in_review”, today - “applied_at” > 7, then sort by the difference\
Prepare for an interview stage == “interview”

Your job is to&#x20;

1. help me validate them and brainstorm more if needed.&#x20;
2. For each one, tell me your rationale

Output: Expected output format

Verdict:&#x20;

Rationale:

## Response:

19/08/2026, 16:03:55

Content:

## 1. Candidates who are still in “Applied” stage

**Rule:** `stage == "applied", sort by applied_at`

### Verdict:

**Keep. Strong candidate goal.**

### Rationale:

This is the strongest goal because it maps directly to the recruiter's likely starting point.

The recruiter has a growing pool of incoming applications. The goal helps answer:

> "What should I review first?"

It is also highly defensible because:

- Stage exists in the API.
- Application date exists.
- It does not require guessing candidate quality.
- It does not make a hiring judgement.

This is a **workflow prioritisation**, not a candidate prioritisation.

Potential improvement:

Rename from:

> Candidates who are still in "Applied" stage

to:

> **Review new applications**

Why?

The recruiter thinks in terms of tasks, not database states.

---

## 2. Candidates needing interview scheduling

**Rule:** `stage == "in_review", sort by applied_at`

### Verdict:

**Questionable. Needs reframing.**

### Rationale:

The intention is good, but the rule does not match the goal.

A candidate being in `in_review` does not necessarily mean they need interview scheduling.

There is a hidden assumption:

> "Everyone in review is ready for interview."

The data does not support that.

The stage names are:

`applied → in_review → interview → offer`

So a candidate in `in_review` may mean:

- recruiter has not judged them yet
- recruiter is still reading applications
- recruiter needs more information
- recruiter intends to reject them

You are skipping the judgement step.

A better version:

### Alternative:

**Review candidates awaiting decision**

Rule:

`stage == "in_review", sort by applied_at`

This aligns with the actual workflow:

> "These candidates need my attention."

Then after judgement, the recruiter decides whether they move to interview.

---

## 3. Candidates stuck in “in_review” for more than a week

**Rule:** `stage == "in_review", today - applied_at > 7, sort by difference`

### Verdict:

**Useful idea, but technically risky.**

### Rationale:

The product intention is good:

> Surface candidates that may require attention.

This is closer to workload awareness.

However, the rule has a problem.

You are assuming:

> Application age = time waiting for review.

That may not be true.

Example:

Candidate applied 20 days ago.

Recruiter reviewed them yesterday.

They are still in `in_review`.

Your system would incorrectly say:

> "This candidate is stuck."

The API does not appear to provide:

- last reviewed date
- last updated date
- stage changed date

So the product cannot confidently know they are stuck.

This conflicts with your transparency principle.

### Alternative:

Rename:

> Candidates waiting longest in review

Rule:

`stage == "in_review", sort by applied_at ascending`

This is factual.

The recruiter can interpret whether it requires attention.

The system does not make the judgement.

---

## 4. Prepare for an interview

**Rule:** `stage == "interview"`

### Verdict:

**Keep. Strong candidate goal.**

### Rationale:

This is a good example of a goal-based queue because the recruiter's intention is clear.

The recruiter is not asking:

> "Who should I interview?"

They are asking:

> "I have interviews coming up. Help me prepare."

This is a fundamentally different workflow.

It also maps cleanly to the available data.

Potential improvement:

Rename:

> **Prepare upcoming interviews**

The word "upcoming" is slightly better because it communicates an action.

---

# Additional goals I would consider

## 5. Review oldest applications

### Verdict:

**Add. Strong.**

### Rule:

`sort by applied_at ascending`

### Rationale:

This is a simple queue strategy.

It addresses:

> "I don't know where to start."

without making assumptions about candidate quality.

It also works well when the recruiter has no explicit goal.

---

## 6. Review incomplete applications

### Verdict:

**Consider adding.**

### Rule:

Candidates with blank application answers or missing contact information.

### Rationale:

This directly uses one of the assignment constraints.

The brief intentionally includes incomplete candidate data.

This goal helps the recruiter resolve uncertainty.

However, be careful:

Incomplete information does not mean bad candidate.

The purpose is:

> "These candidates need clarification."

Not:

> "These candidates are weaker."

---

## 7. Recently added candidates

### Verdict:

**Consider adding.**

### Rule:

`sort by applied_at descending`

### Rationale:

This represents a common recruiter workflow:

> "What came in recently?"

It is different from "Review new applications".

"Applied stage" tells you status.

"Recently added" tells you recency.

Both are useful.

---

## 8. All candidates needing review

### Verdict:

**Add as the default fallback.**

### Rule:

`stage == "applied" OR stage == "in_review"`

### Rationale:

This might actually be your most important goal.

Because the recruiter's real question is often:

> "Show me the work I still need to do."

It avoids forcing the recruiter to understand pipeline states first.

---

# Revised goal list I would recommend

| Goal                                | Rule                                          | Confidence |
| ----------------------------------- | --------------------------------------------- | ---------- |
| Review new applications             | `stage == applied`, sort by applied_at        | Strong     |
| Review candidates awaiting decision | `stage == in_review`, sort by applied_at      | Strong     |
| Prepare upcoming interviews         | `stage == interview`                          | Strong     |
| Review oldest applications          | all candidates sorted by applied_at ascending | Strong     |
| Review incomplete applications      | missing answers/contact details               | Medium     |
| Recently added candidates           | sort by applied_at descending                 | Medium     |
| All pending reviews                 | `stage == applied OR in_review`               | Strong     |

---

## One challenge to your current mental model

Your goal list currently mixes two types of goals:

### Intent-based goals

"What do I want to do?"

Examples:

- Prepare upcoming interviews
- Review new applications

### System-detected situations

"What does the system think needs attention?"

Examples:

- Candidates stuck for a week
- Candidates needing interview scheduling

I would favour **intent-based goals** because they preserve recruiter control.

The system can suggest:

> "You may want to review these 20 applications."

But the recruiter should understand why.

The safest principle is:

> **Goals organise work. They should not secretly encode judgement.**

Your strongest initial version would probably have 3-4 goals, not 10. Too many goals recreates the original problem: giving the recruiter another decision tree before they start.

## Prompt:

19/08/2026, 16:16:45

in the revised goals list, what is your rationale behind the confidence score?

## Response:

19/08/2026, 16:16:46

Content:

The confidence score was not a judgement of **how useful the goal is**. It was a judgement of **how defensible the goal is given the product principles, available data, and assignment constraints**.

I was essentially asking:

> "Can we confidently build this goal without making assumptions about recruiter intent, candidate quality, or unavailable data?"

The criteria behind the confidence score were:

| Criterion                | Question                                                        |
| ------------------------ | --------------------------------------------------------------- |
| Data grounding           | Does the API/data clearly support this?                         |
| Recruiter intent clarity | Would a recruiter naturally think in this goal?                 |
| Principle alignment      | Does it preserve recruiter judgement and agency?                |
| Assumption risk          | Does it require us to infer something the system does not know? |
| Scope fit                | Is it worth building within the assignment constraints?         |

---

## Strong confidence

Means:

> The goal maps cleanly to the workflow, uses available data, and does not introduce risky assumptions.

### Review new applications

**Why strong**

Data:

- `stage == applied`
- `applied_at`

Recruiter intent:

- Very natural. Recruiters commonly need to process incoming applications.

Principle alignment:

- Helps organise work.
- Does not judge candidates.

Risk:

- Very low.

The system is simply saying:

> "Here are applications waiting to be reviewed."

Not:

> "These candidates are good."

---

### Review candidates awaiting decision

**Why strong**

Data:

- `stage == in_review`
- `applied_at`

Recruiter intent:

- Matches the actual workflow.

The system is not saying:

> "Interview these people."

It is saying:

> "These candidates are currently in your review process."

This is important because it preserves the judgement boundary.

---

### Prepare upcoming interviews

**Why strong**

Data:

- `stage == interview`

Recruiter intent:

- Very clear.

The recruiter already made the judgement to move them into interview.

The product is supporting preparation, not influencing selection.

This is probably the safest goal because the decision has already happened.

---

### Review oldest applications

**Why strong**

Data:

- `applied_at`

Principle alignment:

- It helps answer:

> "Where should I start?"

without pretending to know candidate importance.

The system is applying an operational rule:

> "Older items have waited longer."

Not:

> "Older candidates are better/worse."

---

# Medium confidence

Means:

> Useful, but requires more interpretation or depends on assumptions.

---

### Review incomplete applications

**Why medium**

The data probably supports it.

The brief explicitly says candidates can have:

- missing emails
- missing phones
- blank answers

`BRIEF.md`

So technically it is possible.

The uncertainty is around recruiter intent.

Question:

Does a recruiter actually want a queue of incomplete applications?

Possible interpretations:

1. "I need to clarify missing information."
2. "These candidates are problematic."
3. "These applications are unfinished."

The first is valid.

The second and third are assumptions.

So the goal needs careful wording.

Better:

> Review applications with missing information

rather than:

> Review incomplete applications

The first is neutral.

---

### Recently added candidates

**Why medium**

Data support:

- Strong.

Recruiter intent:

- Plausible.

But the question is:

Is recency itself meaningful?

A recruiter might care about:

- new applications arriving today,
- oldest waiting applications,
- candidates already being reviewed.

"Recently added" is a useful view, but it is not necessarily a work priority.

It answers:

> "What is new?"

not:

> "What needs attention?"

So I would keep it, but not make it a primary goal.

---

# The one I would reconsider: All pending reviews

I marked this strong, but after reflecting, I would downgrade it slightly to **strong/medium**.

## All pending reviews

Rule:
`stage == applied OR stage == in_review`

Why?

It is very logical.

It probably represents:

> "Show me everything I still need to work on."

But there is a hidden assumption:

That the recruiter considers both states equally actionable.

Maybe they do.

Maybe they don't.

For example:

- Applied = untouched applications.
- In_review = actively being evaluated.

A recruiter might want them separated.

So I would probably rename it:

> **Continue candidate reviews**

and let the recruiter choose between:

- New applications
- Candidates under review

---

# If I were ranking the goals by confidence now

| Goal                                         | Confidence  | Reason                                  |
| -------------------------------------------- | ----------- | --------------------------------------- |
| Prepare upcoming interviews                  | Very high   | Clear intent, decision already made     |
| Review new applications                      | Very high   | Direct workflow need                    |
| Review candidates awaiting decision          | Very high   | Supports judgement without replacing it |
| Review oldest applications                   | High        | Simple operational prioritisation       |
| Continue candidate reviews                   | Medium-high | Useful but combines different states    |
| Review applications with missing information | Medium      | Data exists, intent needs validation    |
| Recently added candidates                    | Medium      | Useful view, weaker priority signal     |

---

One thing I would add: **confidence is not the same as importance.**

For example:

"Review applications with missing information" may be lower confidence, but it could be a very valuable edge case because the assignment specifically tests handling imperfect information.

A good MVP goal set does not only maximise confidence. It balances:

- core workflow value,
- principle alignment,
- and assignment-specific constraints.

My current top 3 for the first version would still be:

1. **Review new applications**
2. **Review candidates awaiting decision**
3. **Prepare upcoming interviews**

Then add: 4. **Review oldest applications**

because these four together create a complete recruitment workflow without introducing hidden judgement.

## Prompt:

19/08/2026, 16:24:41

Here is my final prioritised list

1. Prepare for an interview
2. Review candidate awaiting decision
3. Review new candidates
4. Review incomplete applications

If time allows

5. Review oldest applications.

Now based on this information, help me put this in an md file which will describe user flow and product features to an AI agent to make sure that implementation stays as per the principles and behaviours (refers to earlier file created)

## Response:

19/08/2026, 16:24:46

Content:

I created the `user-flow-and-product-features.md` file.

I structured it as an implementation guide for an AI agent, while keeping it at the product reasoning layer:

- Selected interaction model and why it combines **Review Queue + Candidate Workspace** with **Goal-based entry**
- Happy path user flow
- Prioritised goals with:
  - purpose
  - queue logic
  - rationale
- Product boundaries to prevent scope drift
- AI implementation checks to ensure future decisions stay aligned with the principles and behaviours file

I intentionally avoided adding implementation details such as API failure handling, loading states, error recovery, etc. Those belong in the engineering constraints layer rather than this product-flow layer.

Download:

[Download `user-flow-and-product-features.md`](sandbox:/mnt/data/user-flow-and-product-features.md)

The structure is aligned with the earlier product principles: supporting recruiter judgement, organising work rather than judging candidates, and making the reasoning behind queues understandable. The assignment also emphasises that the recruiter needs to browse candidates, judge imperfect information, and move candidates through stages, while prioritising a well-reasoned slice over broad feature coverage. `BRIEF.md`

Cite: Assignment brief used as source context. `BRIEF.md`

---

Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)
