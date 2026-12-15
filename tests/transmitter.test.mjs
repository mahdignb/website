import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chartY, cycle, latencyAt, poster, routingAt, spike } from '../src/lib/transmitter.ts';

test('the primary slows, is isolated and retries before the circuit opens', () => {
  const steady = routingAt(spike - 1);
  assert.equal(steady.primary, 'Closed');
  assert.equal(steady.latency, 24);
  assert.equal(routingAt(spike).policies[0], 'Isolated');
  assert.equal(routingAt(3_500).policies[1], 'Retrying');
  for (let t = spike; t < 4_500; t += 25) {
    assert.ok(latencyAt(t + 25) >= latencyAt(t));
    assert.equal(routingAt(t).policies[2], 'Closed');
  }
  const tripped = routingAt(4_500);
  assert.equal(tripped.latency, 4_200);
  assert.deepEqual(tripped.policies.slice(1, 4), ['Stopped', 'Open', 'Waiting']);
  assert.equal(tripped.backup, false);
});

test('AutoSwitch reroutes traffic and restores p99 without clearing the failed route', () => {
  assert.equal(routingAt(6_500).policies[3], 'Switching');
  assert.equal(routingAt(6_500).focus, 3);
  assert.equal(routingAt(7_249).backup, false);
  assert.equal(routingAt(7_250).backup, true);
  for (let t = 7_250; t < 8_100; t += 25) assert.ok(latencyAt(t + 25) <= latencyAt(t));
  for (const t of [8_100, poster, 10_499]) {
    const state = routingAt(t);
    assert.equal(state.beat, 4);
    assert.equal(state.primaryMs, 4_200);
    assert.equal(state.standby, 'Fallback · healthy');
    assert.equal(state.policies[3], 'Fallback route');
    assert.equal(state.latency, 26);
  }
});

test('traffic stays on backup until a successful probe, then the loop joins smoothly', () => {
  assert.equal(routingAt(10_500).policies[2], 'Half-open');
  assert.equal(routingAt(11_400).policies[3], '200 OK');
  assert.equal(routingAt(12_199).backup, true);
  assert.equal(routingAt(12_200).primary, 'Closed');
  assert.equal(routingAt(12_200).backup, false);
  assert.equal(latencyAt(cycle), latencyAt(0));
  assert.ok(Math.abs(chartY(cycle) - chartY(0)) < 1e-6);
});
