---
title: Designing Webhook Delivery for Higher Throughput
summary: We expected to deliver more webhooks per second as traffic grew. I separated delivery from event production so we could add delivery capacity without changing the services that publish events.
tags: [Throughput, Partitioning, Retries]
order: 2
---
## A burst and a busy day are different problems

At Kavenegar, a customer’s endpoint might respond in milliseconds or take several seconds. If the service that produces an event waits for that response, a slow endpoint ties up resources the service needs for the next event.

A queue can absorb a short burst. Sustained growth is harder. If events keep arriving faster than workers can deliver them, customers wait longer for every new webhook. We needed a way to increase delivery throughput as traffic grew.

## Why we chose Kafka

Kafka lets multiple workers read different partitions of the same event stream in parallel. That gave us a way to spread delivery work across more workers as demand increased.

I designed the platform so producers publish events to a partitioned topic. A separate group of workers reads those events and makes the HTTP calls. Producers can move on as soon as they publish an event, even if a customer’s endpoint is unavailable.

## Where adding workers stops helping

Within a consumer group, only one worker reads a given partition at a time. If one partition receives most of the traffic, adding workers can leave that partition overloaded while the others sit idle.

The distinction matters when a backlog grows. If several partitions are falling behind, more workers may help. If the delay is concentrated at one customer’s endpoint, more concurrent requests can make the slowdown worse.

## What changed for customers

I built scheduling and automatic retries into the delivery service. A temporary outage at a customer’s endpoint can now trigger a later delivery attempt without holding up the service that produced the event.

There’s a trade-off. A receiver can process a webhook and lose the connection before its response reaches us. A retry can deliver the same event twice, so receivers need a way to recognize repeats.
