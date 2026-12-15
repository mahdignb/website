---
title: Keeping Bulk SMS Moving During Provider Slowdowns
summary: A growing backlog can mean slow database writes or a slow SMS provider. I used delivery timings to distinguish the two and built automatic failover for provider slowdowns.
tags: [Bulk processing, Backpressure, Failover]
order: 3
---
## Where are messages waiting?

At Kavenegar, we needed to process more bulk messages while keeping delivery reliable when a provider slowed down. Adding workers could help us drain a queue, but it could also put more pressure on a database already struggling to keep up.

I compared queue growth with database insertion rates and provider response times. If insert rates level off as the queue grows, I check for database contention. If writes keep up and provider response times climb, I look at the delivery route.

## Increasing bulk throughput

To spread bulk deliveries across workers, I moved the service from Hangfire to RabbitMQ. That improved throughput. I also reviewed query plans, tuned indexes and worked on bulk inserts to help SQL Server handle the write load.

Repeated reads competed for the same database resources. Caching frequently requested data in Redis reduced the number of trips to the database.

## When a provider still responds but takes too long

An SMS provider can keep returning successful responses while customers wait longer for their messages. I used response time as a signal to switch traffic to a fallback provider automatically. This improved response times for key customers during slowdowns and helped keep messages moving through outages.

Retries help with short interruptions. During a longer outage, repeated calls can tie up workers. I used circuit breakers to limit those calls and isolated each provider’s resources so one failure wouldn’t exhaust capacity for other routes.

## Detecting the next slowdown

I built dashboards and alerts for **p95 and p99 latency**, throughput and failures. Watching the slowest requests alongside the delivery rate helped us spot incidents sooner and identify which part of the system was falling behind.
