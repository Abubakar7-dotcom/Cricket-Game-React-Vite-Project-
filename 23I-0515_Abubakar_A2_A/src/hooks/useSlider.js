import { useRef, useState, useEffect } from 'react';

export function useSlider(active, speed = 0.4) {
  const posRef = useRef(0);
  const dirRef = useRef(1);
  const rafRef = useRef(null);
  const [pos, setPos] = useState(0);

  useEffect(() => {
    if (!active) {
      cancelAnimationFrame(rafRef.current);
      return;
    }
    let last = null;
    function tick(ts) {
      if (last !== null) {
        const dt = (ts - last) / 1000;
        posRef.current += dirRef.current * speed * dt;
        if (posRef.current >= 1) { posRef.current = 1; dirRef.current = -1; }
        if (posRef.current <= 0) { posRef.current = 0; dirRef.current = 1; }
        setPos(posRef.current);
      }
      last = ts;
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [active, speed]);

  return { pos, posRef, dirRef };
}
