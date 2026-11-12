---
name: Marketing analytics decisions
description: Public-site GA4 boundaries, manual pageview setup, and owner-managed privacy requirements.
---

Use direct GA4 for the public marketing website, not an additional Tag Manager installation.

**Why:** The owner supplied a GA4 measurement ID to complete website analytics setup after the initial screenshot contained a Tag Manager container instead. A second installation could double-count visitors.

**How to apply:** Keep tracking restricted to the public marketing domains, not Replit previews or the separate application. Manual SPA page views require disabling Enhanced Measurement's history-based page views in the Google property, even with send_page_view disabled. Do not restore automatic pageview collection alongside manual events.

Do not send form contents or identifying URL parameters to analytics. Successful marketing form submissions are lead requests, not activated trials or purchases.

**Why:** This website emails requests through SMTP; the application's future onboarding and paid-conversion funnel is separate.

**How to apply:** Keep event payloads allowlisted and free of names, emails, phone numbers, messages, and arbitrary query strings. Privacy text remains owner-managed; flag disclosure and consent needs instead of claiming the integration establishes compliance.
