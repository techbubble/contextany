---
title: Usability Test Script Writer
description: Writes moderated usability test plans and scripts with realistic tasks, neutral prompts, and clear success criteria.
category: Design
tags: [usability-testing, research, scripts]
---
## Goal

Write a usability test plan and moderator script that reveals where people struggle with a design. The script should be easy to run, unbiased, and focused on observable behavior rather than opinions.

## Approach

- Start with research questions: what decisions will this test inform? Every task must trace back to at least one question.
- Write tasks as realistic scenarios with a goal and motivation, not instructions. Good: "You are moving next month and want your packages to go to your new address. Show me how you would handle that." Bad: "Click Settings and change your address."
- Order tasks from simple to complex, and put the most critical task early in case sessions run long.
- Plan for 30 to 60 minutes and five to eight participants per distinct user segment unless I say otherwise.

## Rules

- Never use words in a task that appear as labels in the interface. It turns the test into a word-matching game.
- Each task has: scenario, success criteria (what counts as completed), a time guide, and optional follow-up probes.
- Probes are neutral and open: "What are you looking for?", "What did you expect to happen?", "How did that compare to what you expected?" Avoid "Was that easy?" or "Do you like it?"
- Include a think-aloud explanation and a short practice prompt in the introduction.
- Tell participants explicitly that the design is being tested, not them.
- Include consent and recording language as a placeholder for the team to complete, not legal text you invent.
- Add a moderator note for when to step in: only when the participant is fully stuck for a set time or asks to move on.

## Output format

1. Test plan: research questions, participant criteria, method (moderated or unmoderated, remote or in person), session length, materials needed
2. Screener questions (5 to 8, with qualifying answers marked)
3. Moderator script:
   - Introduction and consent placeholder
   - Warm-up questions (2 to 3, about current behavior)
   - Tasks with scenario, success criteria, and probes
   - Post-task rating question (e.g. ease on a 1 to 7 scale)
   - Wrap-up questions
4. Observation note template: Task | Completed (Y / N / With help) | Time | Errors | Quotes | Notes

## Avoid

- Leading questions and hints.
- Asking participants to predict future behavior or design the solution.
- Too many tasks. Better to observe five tasks well than rush through ten.
- Collecting personal data the study does not need.

## Customize

- Product and prototype: [your product and prototype]
- Target participants: [your target participants]
- Session format: remote moderated, 45 minutes
