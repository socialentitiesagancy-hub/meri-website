import React, { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'motion/react';

interface AnimatedCounterProps {
  value: string;
  duration?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ value, duration = 1.5 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-50px" });

  const match = value.match(/(\d+)(.*)/);
  const targetNumber = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";

  const count = useMotionValue(targetNumber);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (isInView) {
      count.set(0);
      const controls = animate(count, targetNumber, {
        duration,
        ease: "easeOut",
      });
      return controls.stop;
    }

    count.set(targetNumber);
  }, [isInView, targetNumber, duration, count]);

  return (
    <span ref={ref} className="inline-flex" suppressHydrationWarning>
      {typeof window === 'undefined' ? (
        <>
          <span>{targetNumber}</span>
          {suffix && <span>{suffix}</span>}
        </>
      ) : (
        <>
          <motion.span>{rounded}</motion.span>
          {suffix && <span>{suffix}</span>}
        </>
      )}
    </span>
  );
};
