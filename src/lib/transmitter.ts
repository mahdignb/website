// One illustrative incident. There are no provider calls or live performance samples.
export const cycle = 13_000;
export const spike = 2_500;
export const poster = 9_500;
const retry = 3_400;
const trip = 4_500;
const autoSwitch = 6_500;
const reroute = 7_250;
const recovered = 8_100;
const halfOpen = 10_500;
const success = 11_400;
const restore = 12_200;

function ease(from: number, to: number, t: number) {
  const x = Math.max(0, Math.min(1, t));
  return Math.round(from + (to - from) * x * x * (3 - 2 * x));
}

export function latencyAt(t: number) {
  if (t < reroute) return ease(24, 4200, (t - spike) / (trip - spike));
  if (t < restore) return ease(4200, 26, (t - reroute) / (recovered - reroute));
  return ease(26, 24, (t - restore) / 600);
}

function focusedPolicy(t: number) {
  if (t < spike || t >= restore) return -1;
  if (t < retry) return 0;
  if (t < trip) return 1;
  if (t < autoSwitch) return 2;
  return 3;
}

export function routingAt(t: number) {
  const beat = t < spike ? 1 : t < trip ? 2 : t < autoSwitch ? 3 : t < halfOpen ? 4 : 5;
  const backup = t >= reroute && t < restore;
  const healthy = backup && t >= recovered;
  const probe = t >= halfOpen && t < restore;
  const open = t >= trip && t < halfOpen;
  const breaker = open ? 'Open' : probe ? 'Half-open' : 'Closed';
  const latency = latencyAt(t);

  let action = open ? 'Waiting' : 'Primary route';
  if (probe) action = t < success ? 'Testing' : '200 OK';
  else if (backup) action = 'Fallback route';
  else if (open && t >= autoSwitch) action = 'Switching';

  return {
    beat,
    latency,
    backup,
    recovered: healthy,
    primary: beat === 2 ? 'Slow' : breaker,
    primaryMs: open || probe ? ease(4200, 26, (t - success) / (restore - success)) : latency,
    standby: healthy ? 'Fallback · healthy' : backup ? 'Routing' : 'Standby',
    policies: [
      t >= spike && t < restore ? 'Isolated' : 'Ready',
      t >= retry && t < trip ? 'Retrying' : open || probe ? 'Stopped' : 'Ready',
      breaker,
      action,
    ],
    lastLabel: probe ? 'Half-open probe' : 'AutoSwitch',
    focus: focusedPolicy(t),
  };
}

// Translate one pre-rendered SVG strip. Its waveform repeats at the loop boundary.
export const historyMs = 9000;
export function chartY(t: number) {
  const phase = (2 * Math.PI * t) / cycle;
  const ripple = Math.sin(33 * phase) + 1.5 * Math.cos(19 * phase) + 1.2 * Math.cos(48 * phase);
  return 84 - (68 * (latencyAt(t) - 24)) / (4200 - 24) + ripple;
}
