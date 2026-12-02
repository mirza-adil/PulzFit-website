import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface CounterProps {
  to: number;
  /** Where the count-up starts when it plays. */
  from?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * A number that counts up when scrolled into view.
 *
 * The server-rendered HTML (and anything that never runs JS) always shows the
 * real value. After hydration, the counter resets to `from` only if it is still
 * below the fold, where the reset can't be seen, and counts up when it scrolls
 * in. Already-visible counters and reduced-motion users keep the static value.
 */
export function Counter({
  to,
  from = 0,
  duration = 1.6,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(to);
  const [armed, setArmed] = useState(false);

  // Decide once, right after hydration, whether to play the count-up
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia(REDUCED_MOTION).matches) return;
    if (el.getBoundingClientRect().top > window.innerHeight) {
      setValue(from);
      setArmed(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount-only decision
  }, []);

  useEffect(() => {
    if (!armed || !inView) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(from + (to - from) * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      setValue(to);
    };
  }, [armed, inView, to, from, duration]);

  const formatted = value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
