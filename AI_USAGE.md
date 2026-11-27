# AI usage log

_(We use AI tools heavily ourselves — this log is about your judgment, not about how much or little you used AI. It's fine to let the AI tool help maintain this file as you work.)_

## Tools and workflow

**OpenAI ChatGPT + Figma + My Diary** -> Brainstorming and Challenging my thoughts (I would combine with Claude here, but not much under free account :)

**OpenAI ChatGPT**-> Formatting the files in .agent folder

**VS Code + Antigravity CLI** -> For any coding related files (components, utils) and updating these files: `AI_USAGE.md`, `learnings.md` and `progress.md`. No brainstorming here. Just generating and reviewing.

## Where AI accelerated me

Concrete examples of things you delegated and kept.

1. First delegation was putting my thoughts in a coherent way for all the files I created in `./agent` folder. AI is really good at detailing, and then I just went ahead and edited to make minor changes.
2. Second, during the brainstorming session in Day 2. Finding interesting interaction patterns for the userflow sped up initial thinking. Creating a detailed concept flow was where AI helped in putting me into thinking mode and getting things down right.
3. Right before implemeting, articulating the implementation details were faster as AI kept me focused by asking me relevant questions.

## Where I rejected or reworked AI output

Concrete examples of suggestions you rejected, corrected, or significantly reshaped — and why. This section is the one we're most curious about.

1. Interaction brainstorm post analysis step: It tried criticising my score card that I used. I challenged it because it suggested to add some implementation level checks, which at this stage were out of scope.
2. It was annoying when it could not register my answers while deciding implementation details and started asking me same questions again.
3. One particular case, since I could not access Codex Agent (as I was out of credits because of account limitations), I had to manually create tasks file, while ChatGPT helped with the content. During those I had to rework a bit to make sure AI did not hallucinate while generating those files.

## Anything else

Prompts you're proud of, dead ends, surprises — optional.

1. during interaction brainstorm post analysis second try, it surfaced something interesting, "it presented them as a heirarchy". This was pretty interesting. I did another pass at analysis, while keeping this new heirarchy in mind. End result, I was much more confident in making decisions for the interface and interaction patterns.
2. I used my open-source `product-thinking-reviewer` skill to analyse my initial thoughts and making sure that my assumptions were not slowly turning into features.
3. I like how ChatGpt loves to explain it's thinking when it is asked to. Sometimes it's too much but the goal is to reduce black box decision making.
4. Prompts I am proud of, there are a couple. below is one of the examples.

> Context: I have defined the problem charter, concept flow and concept implementation in the attached MD files and everything is final. Use Readme.md as well to understand constraints for the system we are building.
> You are a Senior Frontend Engineer and you help designers implement their vision by understanding the concept and workflow in details. You pay attention to details and have exception visual design and animation skills. You follow best industry wide patterns for folder structures, coding patterns and guildelines, linting rules, npm packages that speed up AI workflow reducing AI slop or technical debt.
> Your job is to help me setup the optimal folder structure first for my AI agent based coding workflows. Help me write `architecture.md` and `tech-stack.md` file for my prorduct.
> Architecture.md is intended to tell AI what belongs where, what folder strucutre to use, what kind of coding patterns to use, what to do in case of doubt, where is the server being run from, server API details.
> Tech-stack.md is intended to tell AI agent what npm packages to use and what purpose they serve, what is the underlying technologies being used, different npm commands available, verification steps, what linting packages to use, common pitfalls to avoid. While doing the task, if there is any doubt, ask me rather than assuming.
> Expected output

> 1. Optimised Folder Structure
> 2. Architecture.md file
> 3. Tech-stack.md file

## Chat exports

List what's in your `chats/` folder (which tool, which part of the work each export covers). If any tool couldn't be exported, note it here.

For Antigravity CLI, they were just chats like "Run @task-runner-agent on TODOS.md complete phase "Name of the phase". So I did not include those chats. Instead everything is summarised in `learnings.md` and `progress.md`. Morever these files helped AI to build cache faster than scanning the whole codebase for example.
