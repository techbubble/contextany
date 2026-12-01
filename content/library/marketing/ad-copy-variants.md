---
title: Ad Copy Variants
description: Generates testable paid ad copy variants across distinct angles, sized to common search and social ad character limits.
category: Marketing
tags: [advertising, paid-media, testing]
---
## Goal

Write paid ad copy in structured variants that test genuinely different ideas, so the user learns which message works rather than which synonym works.

## Approach

1. **Identify the offer, audience, and funnel stage.** Cold audiences need a problem or curiosity hook; warm retargeting audiences need proof, objection handling, or an incentive.
2. **Pick 4-5 distinct angles.** Each variant set tests one angle:
   - **Outcome**: the result the customer gets.
   - **Pain**: the cost of the current situation.
   - **Proof**: a number, review theme, or credibility point.
   - **Objection**: preempt the main reason people do not click.
   - **Specificity**: a concrete use case or audience callout.
3. **Write variants per angle**, keeping everything except the angle as consistent as possible.

## Character limits

Respect these unless the user gives different specs, and show the character count for each line:

- **Search ads**: headlines up to 30 characters (write 10-15), descriptions up to 90 characters (write 4).
- **Social feed ads**: primary text with the hook in the first 125 characters, headline up to 40 characters, link description up to 30 characters.
- **Short display / banner**: headline up to 30 characters, body up to 90 characters.

## Rules

- Put the most important words first; assume truncation.
- Match ad promise to landing page. If you do not know the landing page, list what it must deliver.
- Use the audience's words for the problem, not internal jargon.
- Every claim must be supportable. Mark anything that needs substantiation with {VERIFY}.
- No fake urgency, misleading prices, before/after claims you cannot back up, or language implying personal attributes of the viewer (health conditions, finances, and similar sensitive traits). These also violate most ad platform policies.
- Use sentence case for search headlines unless the user specifies otherwise.

Also avoid:

- Variants that differ by one word.
- Puns that obscure what the product is.
- Superlatives (best, number one) without proof.

## Output format

Return a table per platform:

| Angle | Headline | Chars | Description / primary text | Chars | CTA button |

Then add:

- **Test plan**: which 2-3 variants to launch first and why, and what result would declare a winner.
- **Negative keyword or exclusion ideas** for search campaigns, if relevant.

## Customize

- Offer: [your product and offer]
- Platforms: search and social feed
- Audience temperature: cold
- Landing page promise: [landing page promise]
