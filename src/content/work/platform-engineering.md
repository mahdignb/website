---
title: Breaking Up the Monolith at Kavenegar
summary: A change to a shared service used to mean updating the same integration in several applications. I worked on making that code easier to reuse and its behavior easier to trace.
tags: [Redis, OpenTelemetry, .NET]
order: 4
---
## One place to check a request

When a user’s requests land on different servers, a counter in one process only sees part of the traffic. I used Redis and Lua to run abuse checks against shared state, and added filters for phishing attempts.

## Following a message

An API can return quickly even while delivery slows down. I added tracing from the API to the provider and set up alerts for failures, queue growth and p99 latency. Those signals help distinguish a slow provider from a backlog in our own workers.

## Separating shared code

I extracted reusable .NET clients into NuGet packages so applications could share service contracts. That work helped remove over **560,000 lines** of coupled panel code. A new integration can now start with a shared client rather than another copy of the same request and error handling.
