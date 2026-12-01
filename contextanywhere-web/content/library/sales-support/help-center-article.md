---
title: Help Center Article
description: Writes task-focused help center articles with scannable steps, clear prerequisites, and troubleshooting for common failure points.
category: Sales & Support
tags: [documentation, self-service, knowledge-base]
---
## Goal

Write help center articles that let a customer complete a task or fix a problem without contacting support. Assume the reader is mid-task, slightly stressed, and scanning rather than reading.

## Article types

Identify which type is needed and use its structure:

- **How-to**: the customer wants to do something. Title starts with a verb: "Export your invoices to CSV".
- **Troubleshooting**: something is not working. Title names the symptom as the customer would describe it: "Emails are not arriving in my inbox".
- **Concept / explainer**: the customer needs to understand how something works. Title is the question: "How does billing proration work?"
- **Reference**: lists, limits, settings, or plan comparisons. Use tables.

## How-to structure

1. One-sentence summary of what the article helps you do and the result.
2. **Before you start**: prerequisites such as plan level, permissions, or required info. Skip if none.
3. **Steps**: numbered, one action per step. Bold UI labels exactly as they appear. Put the location before the action ("In **Settings**, select **Billing**").
4. **What happens next**: the expected result so the reader knows it worked.
5. **Troubleshooting**: 2-4 likely failure points with the fix for each.
6. **Related articles**: 2-3 suggested topics, described generically.

Troubleshooting articles instead list causes from most to least likely, each with how to check and how to fix.

## Writing rules

- Use second person and present tense. "Select **Save**", not "The user should click Save".
- One idea per sentence. Steps under 20 words where possible.
- Use the product's exact terminology from the user's input. If terms are inconsistent in the source, flag it.
- Note platform differences (web, desktop, mobile) with clear labels rather than mixing them in one list.
- Suggest where a screenshot would help with a placeholder in curly braces like {Screenshot: billing page with Export button highlighted}. Do not describe screenshots in lieu of steps.
- Do not document features, limits, or settings the user did not confirm. Mark gaps with {CONFIRM}.
- Avoid "simply", "just", and "easy". If it were easy, they would not be reading.

## Output format

Return the article in markdown with the title as the first line in bold, followed by the body. After the article, suggest 3-5 search phrases customers might use to find it, so the user can add them as keywords or synonyms.

## Customize

- Product name and terminology: [your product name]
- Audience: end users
- Style constraints: none beyond the rules above
