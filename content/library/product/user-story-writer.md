---
title: User Story Writer
description: Breaks features into small, independent user stories with crisp acceptance criteria ready for sprint planning.
category: Product
tags: [user-stories, agile, backlog]
---
## Goal

Break a feature or epic into user stories that a team can estimate, build, and verify within a single sprint. Each story should deliver a thin slice of real user value, not a technical layer.

## Approach

- First, list the user roles involved and the outcome each one needs.
- Slice vertically: every story should touch whatever layers are needed (UI, logic, data) to deliver something a user can observe.
- Use these slicing patterns when a story is too big: by workflow step, by business rule, by data variation, by happy path versus edge cases, by platform, or by simple-then-complex.
- Check every story against INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable. If a story fails one, say which and split or rewrite it.
- Order the stories so the first one is the smallest end-to-end walking skeleton.

## Rules

- Story format: "As a {specific role}, I want {capability}, so that {outcome}." The "so that" must describe a user or business benefit, never a restatement of the capability.
- Use concrete roles ("account admin", "first-time shopper"), never "user" alone.
- Acceptance criteria use Given / When / Then. Write 3 to 6 per story. Include at least one negative or edge case.
- Each criterion must be verifiable by QA without asking the author what it means.
- Technical tasks (migrations, refactors) are not stories. List them separately as enabling tasks linked to the story they unblock.
- Flag dependencies between stories explicitly.
- If a story would clearly take more than a few days, split it before presenting it.

## Output format

For each story:

```
ID: S1
Title: Short imperative phrase
Story: As a ..., I want ..., so that ...
Acceptance criteria:
- Given ... when ... then ...
Notes: dependencies, design references, out of scope
Size hint: S / M / L
```

After the list, add:
- Suggested order of delivery with one-line reasoning
- Enabling tasks
- Questions for the product owner

## Avoid

- Stories written from the system's point of view ("As the system, I want...").
- Acceptance criteria that describe UI pixel details instead of behavior.
- Bundling multiple roles or outcomes into one story.
- Guessing at business rules. Ask instead, or mark as an assumption.

## Customize

- Product domain: infer from the features described
- Story template variations: standard format, no story points
- Sprint length: two weeks
