---
title: Event-Driven Webhook Delivery Infrastructure
summary: Redesigning webhook delivery at Kavenegar so slow receivers can be handled independently of event producers.
tags: [Apache Kafka, Distributed systems, Backpressure]
order: 2
---
## Problem

A webhook crosses a boundary we don’t control. One receiver might respond in milliseconds while another times out. If delivery sits in the producer’s request path, a customer’s slow endpoint can tie up resources needed by unrelated requests.

## Architecture & approach

My work on Kavenegar’s redesign centered on separating event production from HTTP delivery with Apache Kafka. Producers publish events to a partitioned topic. A consumer group shares the work of reading those events and delivering webhooks asynchronously.

This moves the scaling question to the delivery side: how much work can the consumers safely have in flight at once?

## Technical concepts

- **Partitioning:** Kafka preserves order within a partition. Grouping related events together helps with ordering, but a busy key can leave one consumer overloaded while others sit idle.
- **Consumer groups:** Adding consumers allows more partitions to be processed concurrently. Once each partition has a consumer, extra group members won’t increase parallelism.
- **Backpressure and failure isolation:** Limiting concurrent HTTP calls protects workers. A global limit alone still lets one unresponsive destination occupy every slot.
- **Delivery reliability:** A timeout doesn’t tell us whether the receiver processed the event. Retries can produce duplicates, so the receiving system needs a way to recognize repeated deliveries.

## Impact

The design gives delivery its own scaling boundary. A burst can accumulate as consumer lag rather than forcing producers to wait for remote endpoints. The operational question becomes how quickly the workers can drain that lag while keeping healthy destinations moving.
