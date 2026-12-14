---
title: Architecture Katas
summary: Design exercises exploring the gap between a database commit and message delivery.
tags: [Reliability, Outbox, Inbox]
---
## Planned design exercise

Imagine a service that saves an order and publishes an event. What happens if the process stops immediately after the database commits?

I plan to explore the Outbox pattern as a way to record the intent to publish alongside the order. On the receiving side, I’ll examine the Inbox pattern and the cost of remembering which events have already been processed.

The exercise will compare failure cases: a publisher that crashes after sending, a consumer that loses its acknowledgment and a duplicate that arrives after deduplication records expire.
