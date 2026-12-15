import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import MotionRoot from './MotionRoot';
import { contacts } from '../../links';

export default function CopyEmail({ icon, check }: { children?: ReactNode; icon?: ReactNode; check?: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const email = contacts.Email.slice(7);
  useEffect(() => {
    if (!copied) return;
    const reset = window.setTimeout(() => setCopied(false), 1500);
    return () => window.clearTimeout(reset);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.prompt('Copy this email address:', email);
    }
  }

  return (
    <MotionRoot>
      <div className="with-icon">
        <a className="font-mono" href={contacts.Email}>{email}</a>
        <m.button type="button" className="copy" aria-label="Copy email address" onClick={copy} whileTap={{ scale: 0.94 }}>
          <AnimatePresence initial={false}>
            <m.span key={String(copied)} className={copied ? 'success' : ''}
              initial={{ opacity: 0, scale: 0.85, y: 3 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: -3 }}>
              {copied ? <>{check} Copied</> : icon}
            </m.span>
          </AnimatePresence>
        </m.button>
        <span className="sr-only" role="status">{copied && 'Email copied'}</span>
      </div>
    </MotionRoot>
  );
}
