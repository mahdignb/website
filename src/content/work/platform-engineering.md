---
title: Breaking Up a Legacy .NET Monolith
summary: A change to a shared service used to mean updating the same integration in several applications. I worked on making that code easier to reuse and its behavior easier to trace.
tags: [Redis, OpenTelemetry, .NET]
order: 4
---
## Consistent traffic protection

As the platform grew, traffic protection had to work consistently across services. I worked on rate controls and abuse mitigation while preserving capacity for legitimate requests.

## Following a message

An API can return quickly even while delivery slows down. I added tracing from the API to the provider and set up alerts for failures, queue growth and p99 latency. Those signals help distinguish a slow provider from a backlog in our own workers.

## Separating shared code

I extracted reusable .NET clients into NuGet packages so applications could share service contracts. Moving from a monolith to modular services let new integrations start with a shared client rather than another copy of the same request and error handling.
