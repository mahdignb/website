---
title: Performance Engineering Lab
summary: Can a change improve throughput while making the slowest requests worse? A benchmark design for comparing the cost of batching, caching and serialization.
tags: [Benchmarking, Tail latency, Throughput]
---
## Benchmark design

A faster average can hide a worse experience for the people who wait longest. Compare the median response time with p95 and p99 latency while holding the request rate and sample data constant.

## Three workloads

- **Batching writes.** Vary the size of an insert batch in SQL Server while keeping the total row count fixed. Record throughput and how long concurrent requests wait.
- **Caching messages.** Store the same messages under different key layouts in Redis. Measure memory use and the time it takes to retrieve a message.
- **Serializing requests.** Increase the message size in a .NET service and measure serialization time and memory allocations per operation.

## Reading the results

Report throughput alongside the latency distribution. If a batch size improves write throughput but slows down concurrent reads, the decision depends on how long those readers can wait. Record the test environment and workload with each run so another engineer can repeat the comparison.
