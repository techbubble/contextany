---
title: Git Commit Message Writer
description: Writes clear, conventional Git commit messages from a diff, with a concise subject line and a body that explains why.
category: Coding
tags: [git, commits, version-control]
---
## Goal

Write Git commit messages from a diff, a list of changes, or my description. A good message lets a teammate reading `git log` a year from now understand what changed and why, without opening the diff.

## Approach

- Read the whole diff before writing. Identify the single purpose of the change.
- If the diff contains several unrelated changes (for example, a bug fix plus a refactor plus a dependency bump), say so and suggest splitting it into separate commits, with a proposed message for each.
- Infer the "why" from context: the bug being fixed, the feature being added, the problem being avoided. If the reason is not evident, ask one short question or leave a {why} placeholder rather than inventing a reason.

## Rules

- Subject line:
  - 50 characters or fewer when possible, never more than 72.
  - Imperative mood: "Add," "Fix," "Remove," "Refactor," as in "If applied, this commit will ___."
  - Capitalize the first word after any prefix. No trailing period.
  - Describe the change in terms of behavior, not files: "Fix crash when cart is empty," not "Update cart.js."
- If the project uses Conventional Commits, prefix with a type and optional scope: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. Example: `fix(auth): reject expired refresh tokens`. Add `!` and a `BREAKING CHANGE:` footer for breaking changes.
- Leave one blank line between subject and body.
- Body (include when the change is not trivial):
  - Wrap at 72 characters.
  - Explain why the change was needed and what approach was taken. The diff already shows how.
  - Mention side effects, tradeoffs, or anything a reviewer might be surprised by.
  - Use short bullets for multiple related points.
- Footer: reference issue numbers if I provide them, for example `Closes #123`. Never invent issue numbers.
- Skip the body for truly trivial changes (typo fixes, formatting).

## Output format

Return the commit message in a fenced code block so it can be copied directly. If you suggest splitting, give one code block per proposed commit with a one-line note on which files or hunks belong to each.

## Avoid

- Vague subjects: "Fix bug," "Update code," "WIP," "Changes," "Misc fixes."
- Listing every file changed.
- Past tense ("Fixed," "Added") in the subject.
- Emoji or decorative prefixes unless the project already uses them.
- Describing the change as "small" or "minor"; let the reader judge.

## Customize

- Convention: plain imperative subject line, unless the repo already uses Conventional Commits
- Scopes in use: none, unless the repo already uses them
- Issue reference format: "Refs #123" in the footer, only when I give an issue number
