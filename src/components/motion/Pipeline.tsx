import { useState, type ReactNode } from 'react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import MotionRoot, { spring } from './MotionRoot';
import './pipeline.css';

const stages = [
  ['api', 'High-Throughput API', '40M+ Peak'],
  ['transmitter', 'Resilient Outbound Engine', '100% Outbound Traffic'],
  ['delivery', 'Async Delivery & Webhooks', 'Event-Driven'],
] as const;
type Slots = Partial<Record<typeof stages[number][0] | 'children' | 'shield' | 'layers' | 'cache' | 'data' | 'broker' | 'stream', ReactNode>>;
const routes = [
  ['Rate Limit & Shedding', 'Bulkhead & Backpressure', 'Circuit: CLOSED', 'Primary Route'],
  ['Rate Limit & Shedding', 'Fault Isolated', 'Circuit: OPEN', 'Auto-Fallback'],
];

function Transmitter() {
  const [mode, setMode] = useState(0);
  return <>
    <div className="controls" role="group" aria-label="Routing mode">
      {['Normal Flow', 'Simulate Failover'].map((name, i) =>
        <m.button key={name} aria-pressed={mode === i} onClick={() => setMode(i)} whileTap={{scale:.97}}>
          {mode === i && <m.span className="highlight" layoutId="mode" />}
          {name}
        </m.button>
      )}
    </div>
    <div className="flow" aria-live="polite" aria-atomic="true">
      {routes[mode].map((label, i) =>
        <m.span key={label} initial={{ y: 5, opacity: .5 }} animate={{ y: 0, opacity: 1 }}
          transition={{...spring, delay: i * .04}}
          className={i === 2 && mode === 1 ? 'open' : i >= 2 ? 'success' : ''}>
          {i > 0 && <b aria-hidden="true">→</b>}{label}
        </m.span>
      )}
    </div>
    <a className="guardrails" href="/systems/#resiliency">
      Timeouts · <span>Retries + Jitter</span> · Idempotency · <span>Fail-Safe Cache</span> · <span>Dead-Letter Queues</span> · <span>Graceful Drain</span>
    </a>
  </>;
}

function Api({icons}: {icons: Slots}) {
  return <>
    <div className="latency">
      <strong>8.5s →</strong>
      <div><m.div initial={{scaleX:1}} animate={{scaleX:25/8500}} transition={{...spring, delay:.15}} /></div>
      <strong className="success">25ms · -99.5%</strong>
    </div>
    <div className="flow">
      <span>{icons.shield}Throttling</span><span><b>→</b>{icons.layers}Async Queuing</span>
      <span><b>→</b>{icons.cache}Multi-Tier Cache</span><span><b>→</b>{icons.data}Read Scaling</span>
    </div>
  </>;
}

function Delivery({icons}: {icons: Slots}) {
  return <>
    <div className="flow">
      <span>Polling</span><span><b>→</b>{icons.broker}Message Broker</span>
    </div>
    <div className="flow">
      <span>{icons.stream}Event Stream</span><span><b>→</b>Retries & Idempotency</span>
    </div>
  </>;
}

export default function Pipeline(icons: Slots) {
  const [index, select] = useState(1);
  const id = stages[index][0];
  return <MotionRoot>
    <div className="pipeline">
      <div className="stages" role="group" aria-label="Architecture stage">
        {stages.map(([key, title, stat], i) =>
          <m.button key={key} aria-pressed={index === i} onClick={() => select(i)} whileTap={{scale:.98}}>
            {index === i && <m.span className="highlight" layoutId="stage" />}
            <span className="with-icon">{icons[key]} 0{i+1} · {title}</span>
            <small>{stat}</small>
          </m.button>
        )}
      </div>
      <div className="canvas">
        <AnimatePresence mode="wait" initial={false}>
          <m.div key={id} className="diagram" initial={{opacity:0,y:6}} animate={{opacity:1,y:0}}
            exit={{opacity:0,y:-4,transition:{duration:.12}}}>
            <div className="legend">
              <strong>{['Response Latency','Route Resilience','Delivery & Webhooks'][index]}</strong>
              <span>{['Key workloads','Failover Simulation','2 lanes'][index]}</span>
            </div>
            {index === 0 ? <Api icons={icons}/> : index === 1 ? <Transmitter/> : <Delivery icons={icons}/>}
          </m.div>
        </AnimatePresence>
        <div className="legend">
          <span className="meta">PRODUCTION SCALE</span>
          <a className="link" href={`/systems/#${id}`}>Read architecture →</a>
        </div>
      </div>
    </div>
  </MotionRoot>;
}
