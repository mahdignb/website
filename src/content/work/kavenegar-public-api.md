---
title: Modernizing a High-Throughput Public API
summary: Moving Kavenegar’s public API from VB.NET to ASP.NET Core brought reported latency down from about 8.5 seconds to 25 milliseconds.
tags: [.NET 8, SQL Server, Observability]
order: 1
---
## Problem

I joined Kavenegar in November 2023. The communications platform handles over 30 million requests a day. The legacy VB.NET public API was slow, and there were no automated tests to catch changes in behavior during a migration.

## Architecture & approach

I migrated the public API to ASP.NET Core on .NET 8. Alongside the runtime change, I optimized SQL Server queries, introduced caching and built automated tests from scratch. I also improved production observability to make it easier to understand where a request spends its time.

Modernization toward .NET 10 is ongoing.

## Technical concepts

- **Query cost:** A faster request handler still waits for the database. Query optimization addresses the cost of each database call.
- **Caching:** Reusing a result can remove the call entirely. The trade-off is deciding how long callers can safely see an older value.
- **Regression testing:** Coverage gives a rough indication of how much code a test suite exercises. The more important question for a public API is whether clients can still rely on its behavior.

## Impact

Reported latency fell from **about 8,500 ms to 25 ms**, a roughly **340×** improvement, or **99.7%** reduction. Automated test coverage grew from **0% to about 60%**.

The latency figures describe the combined modernization work. They don’t isolate the effect of the runtime upgrade, caching or SQL changes individually.
