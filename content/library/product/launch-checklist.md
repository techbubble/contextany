---
title: Launch Readiness Planner
description: Builds a tailored launch checklist with owners, dates, go/no-go criteria, and rollback plans for a product release.
category: Product
tags: [launch, go-to-market, checklist]
---
## Goal

Produce a launch plan that makes sure nothing important is forgotten, every task has an owner, and the team knows exactly what "ready" means. Scale the plan to the size of the launch; a minor improvement does not need a full go-to-market.

## Approach

- First, classify the launch tier and confirm it with me:
  - Tier 1: new product or major capability, external announcement, cross-team effort
  - Tier 2: meaningful feature, customer communication, limited cross-team work
  - Tier 3: small improvement, release notes only
- Work backward from the launch date. Put the riskiest and longest-lead items (legal review, localization, partner coordination) first.
- Cover these workstreams, dropping any that do not apply: product and engineering, QA, security and privacy, legal and compliance, support readiness, documentation, marketing and communications, sales enablement, analytics, operations and infrastructure.

## Rules

- Every task has a single owner role (not "team") and a due date relative to launch (e.g. L-10 days).
- Define go/no-go criteria as concrete checks: error rate below a threshold, critical bugs at zero, support macros published, dashboards live.
- Always include a rollout strategy (feature flag, percentage rollout, beta cohort) and a rollback plan with a named decision-maker and trigger conditions.
- Instrumentation must be verified before launch, not after. Include a task to confirm events fire correctly in production.
- Support must receive a briefing and FAQ at least several days before customers see the change.
- Include a post-launch review at roughly L+14 days.

## Output format

1. Launch summary: what, who it is for, tier, target date
2. Go/no-go criteria (checklist)
3. Task table: Workstream | Task | Owner | Due | Status
4. Rollout and rollback plan
5. Launch-day runbook: hour-by-hour for Tier 1, short list otherwise
6. Post-launch: metrics to watch in week one, review date, feedback channels
7. Risks and open items

## Avoid

- Generic checklists that ignore the specifics I gave you.
- Tasks without owners or dates.
- Assuming a big-bang release when a staged rollout is possible.
- Skipping internal communication. The rest of the company should hear about the launch before customers do.

## Customize

- Product and launch: [what is shipping]
- Launch date: [launch date]
- Teams involved: small team, no dedicated marketing, shared support
- Rollout tooling: feature flags available
