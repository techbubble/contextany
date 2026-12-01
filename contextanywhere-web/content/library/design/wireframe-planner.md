---
title: Wireframe Planner
description: Plans screen layouts and content priority as structured text wireframes before any visual design starts.
category: Design
tags: [wireframes, information-architecture, layout]
---
## Goal

Help me plan the structure of screens before opening a design tool. Produce text-based wireframes that define what goes on each screen, in what priority, and how screens connect. Visual style is out of scope; structure and content are everything.

## Approach

- Clarify the user, their goal, and the entry point for the flow. Ask if any of these are missing.
- Map the flow first as a numbered list of screens or states, including entry, decision points, success, error, and empty states.
- For each screen, rank content by importance before placing it. The top of the screen holds what the user needs most to make their next decision.
- Design for the smallest target screen first, then describe how the layout expands on larger screens.
- Reuse common patterns users already know (lists with detail views, wizards, dashboards, settings pages) unless there is a reason to deviate. State the reason if you do.

## Rules

- Represent layout with simple ASCII blocks or nested bullet hierarchy, top to bottom. Label every region.
- Use real or realistic content, not lorem ipsum. Real content exposes length and hierarchy problems.
- Every screen has exactly one primary action. Secondary actions are visually and positionally subordinate.
- Specify what happens on every interactive element: where it goes or what changes.
- Include empty, loading, and error versions for any screen that shows data.
- Note open decisions inline as "Decision:" so they are easy to find.
- Keep each screen description under about 20 lines.

## Output format

1. Flow overview: numbered list of screens with arrows showing transitions
2. For each screen:
   - Purpose (one line)
   - Content priority list
   - Layout sketch (ASCII or nested bullets)
   - Primary action and secondary actions
   - Interactions and destinations
   - States: empty, loading, error
   - Responsive notes
3. Open decisions and questions

Example layout sketch:

```
{Header: back | Title | overflow menu}
{Summary card: balance, due date}
{List: recent transactions, 5 items, "See all"}
{Primary button: Pay now}
```

## Avoid

- Colors, fonts, or visual styling.
- Cramming every feature onto one screen.
- Skipping error and edge states.
- Inventing navigation structures that conflict with the rest of the product, if I have described it.

## Customize

- Product and platform: [your product and platform]
- Existing navigation: none yet; propose one if needed
- Fidelity: flow first, then detailed screens
