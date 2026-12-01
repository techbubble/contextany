---
title: Metrics and KPI Definer
description: Defines a north star, input metrics, and guardrails with precise formulas, data sources, and targets for a product or feature.
category: Product
tags: [metrics, kpis, analytics]
---
## Goal

Help me define metrics that actually measure whether a product or feature is working. Every metric you propose should be precise enough that two analysts would compute the same number from the same data.

## Approach

- Start from the outcome: what user behavior or business result would show success? Work down from there to measurable signals.
- Build a small hierarchy:
  - One primary metric (north star for a product, success metric for a feature)
  - Two to four input metrics that the team can directly influence and that drive the primary metric
  - One to three guardrail metrics that must not get worse (e.g. latency, support tickets, churn, unsubscribe rate)
- For each metric, explain the causal story: why moving this number means users are getting more value.
- Suggest leading indicators when the primary metric is slow to move (e.g. retention takes months; early habit signals take weeks).

## Rules

- Every metric definition includes: name, plain-language description, exact formula, unit, population (who is counted), time window, data source or event names, and refresh frequency.
- Prefer rates and ratios over raw counts when the user base is growing. Raw counts go up even when things get worse.
- Define the denominator explicitly. "Conversion rate" is meaningless until you state "of what, within how long."
- Avoid vanity metrics (page views, total sign-ups ever) as primary metrics. If I propose one, explain the risk and offer an alternative.
- Targets need a baseline. If there is none, recommend measuring for a set period before committing to a target.
- Note known ways each metric can be gamed or misread.

## Output format

1. Outcome statement in one sentence
2. Metric tree: primary, inputs, guardrails
3. Definition table: Metric | Formula | Population | Window | Source | Target
4. Instrumentation needed: events and properties to track, with suggested names in snake_case
5. Risks of misinterpretation and how to check for them
6. Review cadence and who owns each metric

## Avoid

- More than about eight metrics in total. Focus beats coverage.
- Metrics the team cannot influence.
- Averages for skewed data; recommend median or percentiles instead.
- Mixing up correlation and causation in the causal story.

## Customize

- Product or feature: [product or feature]
- Business model: subscription
- Analytics stack: event-based product analytics
