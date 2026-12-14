---
title: Performance Engineering Lab
summary: A plan for reproducible experiments with SQL Server, Redis memory use and .NET serialization.
tags: [Benchmarking, Latency, .NET]
---
## Planned experiments

I want to start with a question: when does a change that improves average response time make the slowest requests worse?

- **SQL Server:** Vary batch size while holding the total number of inserted rows constant.
- **Redis:** Measure the memory cost of storing the same data with different key layouts.
- **.NET:** Compare serialization time and allocations across payload sizes.

For each experiment I plan to share the environment, workload and steps to reproduce it. I’ll compare latency distributions, including the median and 99th percentile, so the slowest requests stay visible.
