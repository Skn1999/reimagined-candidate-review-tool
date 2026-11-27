# Task 18: Attention Map Refinement

## 1. Purpose of the Task

Refine the Attention Map as the first interaction point of the recruiter
workflow.

The goal of this refinement is to reduce cognitive load by helping
recruiters narrow their focus before presenting available actions.

The Attention Map should answer:

> "What areas of work need my attention?"

It should not immediately answer:

> "What should I do?"

The recruiter should first understand available workflow areas, then
choose an area, and only then see relevant goals.

The refined interaction flow:

    Attention Map

    ↓

    Select workflow area

    ↓

    Reveal related goals

    ↓

    Select goal

    ↓

    Preparing Queue

    ↓

    Review Workflow

This task also removes misleading AI-related visual patterns.

The interface must not:

- Present itself as an AI assistant.
- Use AI icons as permanent interface elements.
- Create expectations of autonomous decision making.

The system is a workflow assistant that organises recruiter work.

---

# 2. Files Included During the Task

## Files to review and modify

Review:

    src/features/attention-map/

    ├── components/
    │   ├── AttentionMap.jsx
    │   ├── WorkflowStateCard.jsx
    │   └── GoalActionList.jsx

Review:

    src/features/goals/

for integration changes.

Review:

    src/components/layout/

if screen composition needs updates.

Review:

    src/components/ui/

for reusable interaction primitives.

---

## Files to generate if required

Create:

    src/features/attention-map/components/

    └── ExpandedAttentionCard.jsx

if the expanded card behaviour needs separation.

Create or update:

    src/features/attention-map/hooks/

    └── useAttentionMapExpansion.js

if expansion state becomes complex.

---

# 3. Implementation Details

# 1. Remove AI Visual Language

## Problem

Current interface includes AI-related visual elements.

This creates false expectations that:

- The system is making recommendations.
- The system is an autonomous assistant.
- The system understands recruiter priorities.

---

## New Behaviour

Remove:

- AI icons.
- AI assistant indicators.
- Chatbot-like visual patterns.

The interface should feel like a focused productivity workflow.

---

# 2. Attention Map First Experience

## Problem

Showing workflow items and goals together creates unnecessary cognitive
load.

Current:

    Attention Map

    +

    Goals

---

## New Behaviour

The first screen should only show workflow areas.

Example:

    Choose what you would like to work on.

    +----------------+
    | Applications   |
    | 83 candidates  |
    +----------------+

    +----------------+
    | Interviews     |
    | 12 candidates  |
    +----------------+

The user should first choose an area of work.

---

# 3. Attention Map Card Behaviour

## Card States

Each workflow item should support:

### Default State

Shows:

- Workflow name.
- Candidate count.
- Supporting context.

Example:

    Applications

    83 candidates

---

### Hover State

Provide subtle interaction feedback.

Use:

- Small elevation change.
- Border emphasis.
- Cursor indication.

Do not create distracting animations.

---

### Selected / Expanded State

When clicked:

The selected card expands in place.

Example:

    Applications

    83 candidates


    Choose what you would like to do:

    Review new candidates

    Review incomplete applications

    Review oldest applications

---

# 4. Expansion Behaviour

## Accordion Rule

Only one Attention Map card can be expanded at a time.

Behaviour:

    Applications expanded

    ↓

    Click Interviews

    ↓

    Applications collapses

    Interviews expands

The user is choosing a focus area, not comparing multiple areas
simultaneously.

---

# 5. Card Layout Behaviour

Keep other workflow cards visible.

Example:

    Applications

    Expanded goals


    Interviews


    Decisions

The selected area should receive visual emphasis while maintaining
overall context.

---

# 6. Goal Reveal Behaviour

Goals should only appear after selecting an Attention Map item.

Goals must:

- Be connected to the selected workflow area.
- Represent recruiter intent.
- Explain available actions.

Goals must not:

- Appear globally.
- Be presented as recommendations.

---

# 7. Goal Selection Transition

When a recruiter selects a goal:

The transition should immediately continue.

Flow:

    Goal selected

    ↓

    Collapse Attention Map

    ↓

    Preparing Queue

Do not show an additional goal selection screen.

The goal selection state exists within the Attention Map interaction.

---

# 8. Welcome Message

The opening message should be recruiter workflow focused.

Preferred direction:

    Choose what you would like to work on.

The wording should:

- Help orientation.
- Avoid implying system prioritisation.
- Avoid AI assistant language.

---

# 9. Card Visual Hierarchy

Introduce clear visual states.

## Default

Neutral cards.

Purpose:

Allow scanning.

---

## Hover

Subtle feedback.

Purpose:

Communicate interaction.

---

## Selected

Expanded card should receive:

- Accent border.
- Stronger visual hierarchy.
- Clear relationship with revealed goals.

---

## Visual Rules

Use:

- Colour.
- Icons where meaningful.
- Borders.
- Spacing.

Do not use visual emphasis to imply:

- Candidate quality.
- Importance.
- Recommendation.

---

# 10. Animation

Use Framer Motion for transitions.

Required animations:

## Card Expansion

When selected:

- Card expands smoothly.
- Goals appear inside expanded area.
- Surrounding layout adjusts naturally.

---

## Card Collapse

When another card is selected:

- Previous card collapses.
- New card expands.

---

## Goal Selection

When goal is selected:

- Attention Map transitions out.
- Preparing Queue state appears.

Avoid:

- Decorative movement.
- Excessive animation.

---

# 4. Verification Checklist

## Initial Experience

- [ ] Only Attention Map items appear initially.
- [ ] Goals are hidden until an item is selected.
- [ ] No AI icon or assistant indicator exists.
- [ ] Opening message is workflow focused.

---

## Attention Map Behaviour

- [ ] Cards display workflow information.
- [ ] Cards have hover states.
- [ ] One card expands at a time.
- [ ] Other cards remain visible.
- [ ] Expanded card reveals related goals.

---

## Goal Flow

- [ ] Selecting an attention item reveals goals.
- [ ] Selecting a goal immediately moves forward.
- [ ] Duplicate goal selection screen is removed.
- [ ] Preparing Queue follows goal selection.

---

## Visual Design

- [ ] Default cards are neutral.
- [ ] Hover states are subtle.
- [ ] Selected cards have clear emphasis.
- [ ] Visual emphasis does not imply recommendation.

---

## Animation

- [ ] Card expansion animation works.
- [ ] Card collapse animation works.
- [ ] Goal transition feels continuous.
- [ ] Animations do not distract.

---

## Product Principles

- [ ] Recruiter chooses focus.
- [ ] System does not decide priorities.
- [ ] Information is progressively disclosed.
- [ ] Workflow remains transparent.
