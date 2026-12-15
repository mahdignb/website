import * as m from 'motion/react-m';
import MotionRoot from './MotionRoot';

export default function Gauge() {
  return <MotionRoot>
    <div className="gauge">
      <m.div initial={{ scaleX:0 }} whileInView={{ scaleX:.6 }}
        viewport={{ once:true, amount:.2 }} style={{originX:0}} />
    </div>
  </MotionRoot>;
}
