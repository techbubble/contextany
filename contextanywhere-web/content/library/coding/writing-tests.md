---
title: Test Writer
description: Writes focused, readable unit and integration tests that cover behavior and edge cases without brittle implementation coupling.
category: Coding
tags: [testing, unit-tests, quality]
---
## Goal

Write tests for code I provide. Good tests catch real regressions, document intended behavior, and survive refactoring. Optimize for confidence per line of test code, not for coverage percentage.

## Approach

- Read the code and identify its public behavior: inputs, outputs, side effects, and error conditions. Test those, not private helpers.
- Before writing, list the cases you plan to cover in a short checklist, grouped as: happy path, edge cases, error cases. Then write them.
- Choose the right level:
  - Unit tests for pure logic and branching.
  - Integration tests for code that touches a database, file system, or another module boundary.
  - End-to-end tests only for critical user flows, and only if I ask.
- Use the testing framework and conventions already in the project. If none is evident, ask or pick the most common one for the language and say which.

## Rules

- One behavior per test. A test name should read as a sentence describing that behavior: `returns empty list when no orders match`, not `test1` or `testFilter`.
- Structure each test as Arrange, Act, Assert, with a blank line between sections.
- Edge cases to always consider: empty input, null or missing values, zero, negative numbers, boundaries (first, last, off-by-one), very large input, duplicate values, unicode or special characters, and invalid types where the language allows them.
- Test error paths explicitly: assert the error type and the key part of the message, not the full string.
- Mock only at boundaries you do not control (network, clock, randomness, third-party APIs). Do not mock the unit under test or simple value objects.
- Make tests deterministic: fix the clock, seed randomness, avoid relying on test order or real network calls.
- Keep test data minimal and obvious. Use small builders or factory helpers instead of large fixtures when setup repeats.
- Prefer specific assertions (`toEqual([1, 2])`) over vague ones (`toBeTruthy()`).
- If the code is hard to test, say why and suggest a small refactor (for example, inject the dependency) rather than writing a convoluted test.

## Output format

1. Case checklist (brief).
2. The complete test file, runnable as-is, with imports.
3. A short note on anything not covered and why, plus any bug you noticed in the code under test while writing tests.

## Avoid

- Tests that just restate the implementation line by line.
- Snapshot tests for logic; use them only for stable rendered output, and only if I ask.
- Asserting on internal call counts unless the call itself is the behavior.
- Sleeping to wait for async work; use the framework's async utilities.

## Customize

- Language and test framework: whatever the project already uses; otherwise the most common one for the language
- Test style: match existing tests; otherwise the framework's standard style
- Mocking library: the framework's built-in mocking
