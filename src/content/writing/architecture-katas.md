---
title: Architecture Katas
summary: What happens when a service saves a message but crashes before it can publish the delivery event?
tags: [Reliability, Outbox, Inbox]
---
## The delivery contract

A messaging API accepts a request, saves it to a database and publishes an event for a delivery worker. The exercise is to follow one message through three failures and identify what each service can safely do next.

## After the database commit

If the process stops after saving the message, the worker may never hear about it. An outbox records the intent to publish in the same transaction as the message. A separate process can then publish the event after the API restarts.

What happens if that process publishes the event but crashes before marking the outbox entry as sent?

## Before the acknowledgment

A worker can lose its connection to the broker after it processes an event. When the broker delivers the event again, the worker needs a way to recognize it. An inbox of previously seen event IDs can prevent duplicate work if the worker records the ID and the local change in the same transaction.

## After calling an external provider

A provider might accept a message and then time out before the worker receives its response. The inbox alone can’t establish whether delivery happened. Compare the options available when the provider supports an idempotency key, a status lookup or neither.
