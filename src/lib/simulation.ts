// Fluid models for the interactive examples. Rates are per second.
// Each active consumer has 100 concurrent HTTP slots. A failure requeues the event.
export function webhookRates(
  traffic: number,
  consumers: number,
  partitions: number,
  latency: number,
  failure: number,
  reservedSlots = 0,
) {
  const active = Math.min(consumers, partitions);
  const slots = Math.max(0, active * 100 - reservedSlots);
  const attempts = (slots * 1000) / latency;
  const capacity = Math.floor((attempts * (100 - failure)) / 100);
  return { active, capacity, net: traffic - capacity };
}

export function advance(queue: number, net: number, seconds: number) {
  return Math.max(0, queue + net * seconds);
}

// A 5 ms write plus an illustrative coordination cost for pairs of competing writers.
export function databaseRate(workers: number, contention: number) {
  const latency = 5 * (1 + (contention * workers * (workers - 1)) / 64);
  return { latency, rate: Math.round((workers * 1000) / latency) };
}
