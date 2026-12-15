---
title: Public API Modernization & Performance
summary: Kavenegar’s public API averaged 30M+ requests a day and handled 40M+ on Black Friday. I migrated it from VB.NET to ASP.NET Core on .NET 8.
tags: [API design, Compatibility, Regression testing]
order: 2
---
## Protecting client integrations

An error code can determine whether a client retries a message. While retiring SOAP and updating authentication, I used xUnit to check response formats and error codes. Automated test coverage rose from **0% to 60%+**.

## What belongs on the request path?

Key customers waited for a database insert before receiving a tracking ID. I moved writes to background workers with `System.Threading.Channels`. For those customers, reported API response time fell from **8.5 seconds to about 25 milliseconds**. Delivery continued asynchronously.

I cached frequent reads with FusionCache and Redis, routed reports through a read-only SQL Server context and enforced request limits with fixed windows and token buckets.

[Read the latency walkthrough](/writing/incidents/#response).
