"use client";

import { animate, useMotionValue, useTransform, motion } from "motion/react";
import { useEffect } from "react";

/** Counts from the previous value to the new one. The live text stays static for screen readers. */
export function RollingNumber({ value, decimals = 1, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const shown = useMotionValue(value);
  const text = useTransform(shown, (current) => `${current.toFixed(decimals)}${suffix}`);

  useEffect(() => {
    const controls = animate(shown, value, { duration: 0.6, ease: [0.2, 0, 0, 1] });
    return () => controls.stop();
  }, [shown, value]);

  return (
    <>
      <span className="sr-only">{`${value}${suffix}`}</span>
      <motion.span aria-hidden="true" className="tabular-nums">
        {text}
      </motion.span>
    </>
  );
}
