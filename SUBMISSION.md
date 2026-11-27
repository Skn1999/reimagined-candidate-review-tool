# Submission

## What I built and what I prioritized

Which parts of the brief did you build, stub, or skip — and why in that order? What did you decide mattered most for the recruiter?

The problem I focused on was not the steps in the recruitment workflow. Problem discovery helped me understand that the uncertainty could be the main frustration created between the different steps.

During exploration, two main recruiter needs became clear:

1. "I don't know where to focus my attention."
2. "I need enough context to quickly review candidates and make a judgement."

Therefore, I prioritised helping recruiters organise their attention first, followed by supporting the candidate review workflow.

The core product idea became:

> Help recruiters understand where work needs attention, choose what they want to focus on, and review candidates with enough context to make their own judgement.

I avoided building automated prioritisation or candidate recommendations. The system should organise work, not decide candidate quality or hiring outcomes (Main guiding principle).

The final workflow combines:

**Attention Map → Goal → Queue → Review Session → Candidate Workspace → Judgement**

The reasoning behind this workflow:

- Attention Map helps recruiters understand the current state of their workload.
- Goals allow recruiters to choose "What Should I Focus On?".
- Queues transform a large candidate pool into a focused review activity.
- Candidate Workspace supports judgement by presenting relevant candidate context.

The prioritised **goals** were:

1. Prepare for an interview
2. Review candidates awaiting decision
3. Review new candidates
4. Review incomplete applications

Then later on when time allowed:

5. Review oldest applications

These goals were selected because they represent common recruitement intentions while staying within the available data and avoiding assumptions about candidate quality.

The main trade-off was depth over breadth. Instead of building a complete ATS workflow, I focused on one coherent journey from understanding workload to reviewing candidates and taking action.

Thought process documented here:

(Figjam File)[https://www.figma.com/board/ANFPZ0VdOGFrCYmn6ZMhXc/TalentAdore-Task-Assignment?node-id=0-1&t=uzx3uUoXd7SlTaMS-1]

## Methodology Followed

I followed a product and systems thinking approach, moving from understanding the problem space towards implementation decisions.

> User goals → workflows → assumptions → constraints → scope → architecture → failure modes → success criteria.

#### Step 1: DISCOVER PROBLEM

1. Some time spent to understand the brief. Created initial `problem-charter.md`. Made assumptions and identified questions. Questions sent for answers.
2. Meanwhile, worked on User-workflow and brainstormed. Main goal `identify friction points` to understand where design can provide value.
3. In order to challenge my understanding, used `product-thinking-reviewer` skill (custom made by me, available on npm).

#### Step 2: DEFINE PRINCIPLES AND BEHAVIOURS

1. Used OpenAI to analyse the first draft of principles to make sure that I am not turning assumptions into requirements.

#### Step 3: BRAINSTORMING INTERACTION PATTERNS

1. Used OpenAI for challenging my interaction patterns ratings, later challenge my combined user-flow created, against the principles set in the beginning.
2. End result, user-workflow to implement validated against the problem, principles and behaviour set in 2.

#### Step 4: GO DEEP INTO INTERACTION AND IMPLEMENTATION DETAILS

1. Used OpenAI for quickly brainstorm and speed up the process of articulation. By now I already had an idea what to focus on. Goal here was to articulate it better for AI Coding agents to understand.

#### Step 5: AI AGENTS TAKE OVER

1. With every context set and uncertainties reduced, separate tasks files were created for AI agent and then they were compeleted
2. From time to time I kept checking on details, while I also wrote this file.

## Key decisions and tradeoffs

#### First Decision - Candidate centric or queue centric flow?

My initial flow is `candidate-centric`. AI challenged with `queue-centric` workflow. This was expected.

**Decision**: Decision was made to be `candidate-centric`, based on principles of **prioritisation** and **supporting decision-making** following **Find → Inspect → Judge → Act → Continue** loop.

#### Second Decision - Overview Underspecified

In the Step 1, AI prompted me to define `Overview` stage better. Key decision taken -> Use `Workload Awareness Approach`.

**Decision**: Workload awareness approach because of **prioritisation** principle.

#### Third Decision - Client-side data enrichment?

During brainstorming, idea to enrich info with like last accessed, last reviewed, etc. but client side and then data hydration

**Decision**: Dropped due to time limit, as it needed more brainstorming in whether keeping two different systems in-sync makes sense.

#### Fourth Decision - Choosing Interaction patterns

I drew and brainstormed several ideas. Used below guiding princples

1. Does it reduce coginitive load?
2. Does it preserve context?
3. Does it support judgement?
4. Is the workload visible?

**Decision**: The final direction combined two ideas:

1. Goal-based entry point.
2. Review Queue + Candidate Workspace.

The reason was:

- Goal-based entry helps recruiters decide what type of work they want to perform.
- Review Queue helps transform a large candidate pool into a focused activity.
- Candidate Workspace provides enough context for judgement.

#### Fifth Decision - Interaction Details

At several stages during articulation, AI suggested options which I was not truly on board with. Reason they were sometimes going against the principles we had set initially.

**Decision**: I prioritised solutions where:

- The recruiter understands why something is shown.
- The recruiter controls the final judgement.
- The system supports the workflow without becoming a decision-maker.

#### Sixth Decision - Choosing Visual Design

**Decision**: I prioritised solving the workflow problem over creating a completely custom visual language. t's equally important, but my decision was to go with industry proven package here like Linear, allowing more time to be spent on the product problem itself.

## Professional practices

Which practices you applied here (testing, accessibility, etc.), which you skipped for time, and why.

1. Focused on desktop implementation because the primary workflow involves reviewing multiple candidates and managing queues, which is a context where desktop provides more space for information comparison.
2. Kept accessibility considerations in check while implementing, including keyboard navigation, focus management, and screen-reader considerations.
3. Focused only on unit testing due to time constraints. As integration testing would require more deliberation.
4. Moreover for UI testing, using playwright would be another best practice, if time allowed
5. Last I would give more time to the copy used in the interface because the words can impact how recruiter sees this system. The goal was to position the product as a thoughtful workflow supporter rather than a black-box decision maker. In Future, it could be extended to have AI capabilities with some data enrichment.

## Handling the unreliable API - WRITTEN BY AI BASED ON THE DISCUSSION

- **Automatic retry with backoff**: Every API call goes through a `withRetry()` wrapper in `apiClient.js`. Server errors (5xx) and network failures retry up to 2 times with exponential backoff (300ms → 900ms). Client errors (400, 404) fail immediately.
- **Why this works well here**: The mock server fails every 5th request deterministically. A single retry bumps the request counter past the failing slot, so the user almost never sees an error on the landing page anymore.
- **Goal preservation on failure**: When queue generation fails, the Redux slice stores the goal from `action.meta.arg` during both `pending` and `rejected` states. This means the Retry button always has the goal context.
- **Card-shaped loading skeletons**: The Attention Map shows 4 skeleton cards that mirror the real `WorkflowStateCard` layout, each with a small circular spinner. This gives structural preview + active-loading feedback instead of generic grey blocks.
- **Context-preserving error states**: When requests fail after retries, the UI preserves recruiter context (active goal, candidate position, stage) and shows `ErrorMessage` components with explicit `RetryAction` buttons rather than unmounting the entire view.

## Handling imperfect data - FILLED BY AI, DECIDED BY SUMIT

- **Neutral Fallback Presentation**: Missing fields (such as phone numbers or emails) are rendered with clear, neutral placeholder text (e.g., _"Phone not provided"_, _"Email unavailable"_) rather than breaking layout or leaving unexplained blank gaps. Functional links (`mailto:`, `tel:`) are conditionally bound only when data exists.
- **Unanswered Questions Handling**: In `ApplicationAnswers`, answered questions preserve formatting with `whitespace-pre-wrap`, while missing or blank answers are explicitly rendered with a neutral _"No answer provided by candidate"_ notice and visual indicator.
- **Data Normalization**: Timestamps are parsed and normalized to human-readable dates (`formatApplicationDate` using `en-GB` format: e.g., _"14 Jan 2024"_), and raw stage strings (`in_review`) are mapped to clean human labels (`STAGE_LABELS`).
- **Objective Missing Information Audit**: `CandidateWorkspace` includes a `MissingInformation` section that non-judgmentally lists missing contact or application items. When the recruiter selects the _"Review incomplete applications"_ goal, this section is highlighted as a contextual focus area without applying automated penalties or negative scoring.

## Issues I ran into

1. I had to work with making decisions on assumptions because waiting for email reply was slowing me. I would normally discuss these with a teammate before jumping into interface exploration. Give the time constraint, this was expected.
2. Sometimes as the context grew, maintaining consistency across conversations became harder. Splitting work into smaller contexts and maintaining markdown files helped keep decisions and principles aligned.
3. At the end, even with instructions, the UI felt pretty flat. Accessibilty was dealt with but I think visually it could be improved.
4. Even with careful instrucitons, the AI agent tried to build too optimistic UI for API error handling. Having not enough time I had to sacrifice optimising for it.

## With more time and resources

What would you do next, in priority order? Feel free to think beyond code: design, process, backend changes you'd request.

1. Spend some more time validating with team if the problem and scope and constraints I identified are what everybody aligns on
2. Spend more time on interaction pattern exploration and some prototype testing, before actually committing to fully coding the workflows
3. Then spend some time on full integrations testing and separating work between AI agent and packages.
4. Polishing the interface, especially using colors and icons only wherever necessray, so they are more natural. There are some AI skills for this, but i did not explore them.
5. Last, optimise for the API calls being made so that API failure can be reduced, probably using tanQuery for some client side caching where makes sense.

## Time spent

**Day 1** : More Brainstorming Focused - 5.5 hrs

1. First 2.5 hours, Focused on problem understanding, discovery, defining workflows, and establishing product principles. During these hours, files generated are `problem-charter.md`, `product-principles-and-behaviours.md`. Also, I kept filling `SUBMISSION.md` as well.

- --- MANDATORY COFFEE BREAK ;) -----

1. Second around 3 hours spent on `Explore` phase.
   1. Drew and inspected different interaction patterns. Then challenged my score card using AI (to see if I missed something).
   2. Created a combined interaction flow. Asked AI to challenge it again.
   3. settled on `Intent-based` prioritisation and brainstorming with AI to make sure the goals, at any point, take away authority from the recruiter.
2. Wrote notes in the Submission and AI usage file. Later to be reformatted using AI.

**Day 2** : Implementation, code review and cleaning up the submission and ai usage files. - 5 hrs.

1. Interface Brainstorming. Now we are clear on the flow, so goal now is to make the interface move like a breeze, like it was intentional. First brainstorming session with chatGPT. End result, defined `.agent/implementation/concept-flow.md` file.
2. Move to nailing down implementation detals from concept flow. AI helped a lot in articulating.
3. Last step implementing using AI agent
4. Last 1 hrs spent to test workflow, common accessibility, and write the md files for submission
