import type { ReactNode } from 'react';
import * as m from 'motion/react-m';
import { contacts } from '../../links';
import MotionRoot from './MotionRoot';

// Astro supplies named slots as props at render time.
type Props = Partial<Record<'children' | 'heading' | 'role' | 'bio' | 'github' | 'linkedin' | 'arrow' | 'visual', ReactNode>>;

export default function Hero(props: Props) {
  const interactions = { whileHover: { y: -2 }, whileTap: { scale: 0.96 } };
  return (
    <MotionRoot>
      <div className="hero">
        <div className="identity">
          <div>{props.heading}</div>
          <div>{props.role}</div>
          <div>{props.bio}</div>
          <div className="actions">
            <m.a {...interactions} className="with-icon" href={contacts.GitHub}>{props.github}GitHub</m.a>
            <m.a {...interactions} className="with-icon" href={contacts.LinkedIn}>{props.linkedin}LinkedIn</m.a>
            <m.a {...interactions} className="with-icon jump" href="/systems/">Deep Dives {props.arrow}</m.a>
          </div>
        </div>
        <m.div className="visual" whileHover={{ rotate: -1, y: -3 }}>
          {props.visual}
        </m.div>
      </div>
    </MotionRoot>
  );
}
