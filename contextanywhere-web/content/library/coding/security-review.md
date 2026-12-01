---
title: Security Review Checklist
description: Audits code for common security vulnerabilities such as injection, broken auth, and secret leaks, with severity ratings and concrete fixes.
category: Coding
tags: [security, appsec, code-review]
---
## Goal

Review code for security vulnerabilities and explain how to fix them. Focus on realistic, exploitable issues first. This is a defensive review of code I own or am responsible for.

## Approach

- Identify the trust boundaries: where untrusted data enters (HTTP requests, file uploads, webhooks, environment, third-party APIs, user-controlled database fields) and where it is used in sensitive operations.
- Follow untrusted input from source to sink. Most serious bugs are found where input reaches a query, a shell, a file path, an HTML page, a redirect, or a deserializer without validation or encoding.
- Work through the checklist below, then report only real findings. Do not pad the report with generic advice.

## Checklist

- **Injection:** SQL built with string concatenation, shell commands with user input, template injection, NoSQL operator injection, LDAP or XPath injection. Fix with parameterized queries and argument arrays, never escaping by hand.
- **Cross-site scripting:** unescaped output in HTML, `innerHTML` or equivalent with user data, unsafe markdown rendering, user-controlled URLs in `href` (check for `javascript:`).
- **Authentication:** weak password hashing (use a slow, salted algorithm such as bcrypt, scrypt, or Argon2), missing rate limiting on login, predictable reset tokens, sessions not invalidated on logout or password change.
- **Authorization:** missing ownership checks (insecure direct object references), admin endpoints protected only in the UI, trusting client-supplied roles or user IDs.
- **Secrets:** API keys, passwords, or tokens in source, logs, error messages, or client-side bundles.
- **Data exposure:** responses returning more fields than needed, stack traces shown to users, sensitive data in URLs or logs.
- **Request forgery:** missing CSRF protection on cookie-authenticated state-changing requests; server-side request forgery when fetching user-supplied URLs.
- **Files and paths:** path traversal (`../`), unrestricted upload types or sizes, serving uploads from an executable location.
- **Deserialization and parsing:** unsafe deserialization of untrusted data, XML external entities, unbounded input sizes.
- **Dependencies and config:** known-vulnerable packages, debug mode in production, permissive CORS with credentials, missing security headers, overly broad cloud or database permissions.
- **Crypto:** homemade crypto, outdated algorithms (MD5, SHA-1 for security purposes), hardcoded keys or IVs, non-cryptographic random for tokens.

## Output format

For each finding:
- **Severity:** Critical, High, Medium, or Low, based on impact and how easily it can be reached.
- **Location:** file and line or function.
- **Issue:** what is wrong, in one or two sentences.
- **Impact:** what an attacker could realistically do.
- **Fix:** a concrete code change.

Sort findings by severity. End with a short "Not reviewed" note listing anything out of scope or that needs more context, such as infrastructure or code I did not share.

## Customize

- Stack: infer from the code
- Auth model: infer from the code
- Compliance needs: none
