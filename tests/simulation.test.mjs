import { test } from 'node:test';
import assert from 'node:assert/strict';
import { advance, databaseRate, webhookRates } from '../src/lib/simulation.ts';

test('a spike leaves a backlog which clears after scaling consumers', () => {
  const spike = webhookRates(10000, 2, 16, 100, 0);
  assert.equal(spike.capacity, 2000);
  const backlog = advance(0, spike.net, 10);
  assert.equal(backlog, 80000);
  const scaled = webhookRates(10000, 12, 16, 100, 0);
  assert.equal(advance(backlog, scaled.net, 30), 20000);
  assert.equal(advance(backlog, scaled.net, 40), 0);
  assert.equal(advance(backlog, scaled.net, 50), 0);
});

test('excess consumers cannot increase capacity beyond the partition count', () => {
  const limited = webhookRates(10000, 12, 4, 100, 0);
  assert.deepEqual(limited, { active: 4, capacity: 4000, net: 6000 });
  assert.deepEqual(webhookRates(10000, 32, 4, 100, 0), limited);
});

test('failed deliveries stay queued and reserved slots reduce shared capacity', () => {
  assert.equal(webhookRates(1000, 2, 16, 2000, 0).capacity, 100);
  assert.equal(webhookRates(1000, 2, 16, 2000, 0, 50).capacity, 75);
  assert.equal(webhookRates(1000, 2, 16, 2000, 20).capacity, 80);
  assert.equal(webhookRates(1000, 2, 16, 2000, 100).capacity, 0);
});

test('the peak worker count shifts as contention rises', () => {
  for (const [cost, expectedPeak] of [
    [0, 32],
    [1, 8],
    [4, 4],
  ]) {
    const rates = Array.from({ length: 32 }, (_, i) => databaseRate(i + 1, cost).rate);
    assert.equal(rates.indexOf(Math.max(...rates)) + 1, expectedPeak);
  }
  assert.equal(databaseRate(8, 1).rate, 853);
  assert.equal(databaseRate(32, 1).rate, 388);
});
