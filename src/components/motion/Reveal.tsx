import type { ReactNode } from 'react';
import * as m from 'motion/react-m';
import MotionRoot from './MotionRoot';

type Props = { children: ReactNode; lift?: boolean; delay?: number };

export default function Reveal({ children, lift = false, delay = 0 }: Props) {
  return (
    <MotionRoot>
      <m.div
        className="reveal"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 28, delay } }}
        viewport={{ once: true, amount: 0.2 }}
        whileHover={lift ? { y: -2 } : undefined}
      >
        {children}
      </m.div>
    </MotionRoot>
  );
}
