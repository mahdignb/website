---
title: High-Throughput SMS Delivery & SQL Server Optimization
summary: Connecting queue growth to database write performance across push-based and pull-based SMS pipelines.
tags: [RabbitMQ, SQL Server, OpenTelemetry]
order: 3
---
## Problem

When an SMS backlog grows, adding workers can make things worse. If SQL Server is already struggling to accept writes, more concurrent inserts can increase contention and reduce the rate at which messages leave the queue.

## Architecture & approach

My work at Kavenegar spans push-based and pull-based delivery, including moving processing workloads from Hangfire toward RabbitMQ queues. I correlated API latency, database insertion rates and backlog growth to see which part of the pipeline was falling behind.

For observability I worked with OpenTelemetry, Prometheus and Grafana for telemetry and dashboards, alongside Serilog, Elasticsearch and Kibana for structured logs and investigation.

## Technical concepts

- **Read paths:** I examined execution plans, checked whether predicates were SARGable and tuned composite and filtered indexes. A useful read index also adds work to the insert path.
- **Write paths:** I worked with partitioning and bulk inserts. Larger batches can amortize overhead, but transactions held open longer can also increase blocking.
- **Contention:** SQL Server wait statistics help distinguish transactions waiting for locks from workers waiting for latches on busy pages. Those are different bottlenecks and call for different changes.
- **Availability:** With Always On Availability Groups, replica synchronization is another part of the write path to consider when investigating commit latency.

## Impact

Looking at the three signals together helped guide backlog management. If the queue is growing while insertion rates plateau, the next step is to investigate database waits before increasing worker concurrency. If inserts have headroom, the delivery side is a better place to start.
