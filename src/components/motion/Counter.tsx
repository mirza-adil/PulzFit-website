import { useEffect, useRef } from "react";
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
 *
 * Frames are written straight to the span's text node, so the animation never
 * re-renders React (the homepage runs several of these at once). Writing nodeValue
 * (not textContent) keeps the text node React rendered, so later renders still update it.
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
  const armed = useRef(false);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  const format = (n: number) =>
    `${prefix}${n.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`;

  const write = (el: HTMLSpanElement, n: number) => {
    if (el.firstChild) el.firstChild.nodeValue = format(n);
  };

  // Arm the count-up only when the counter approaches from below while still off
  // screen. Deciding at mount isn't enough: a jump straight into view after
  // hydration (/#heart, restored scroll position) would show 0 and count up.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia(REDUCED_MOTION).matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (entry.boundingClientRect.top > window.innerHeight) {
          write(el, from);
          armed.current = true;
        }
      },
      // Fires once the counter is within half a screen below the fold
      { rootMargin: "0px 0px 50% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount-only setup
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !armed.current || !inView) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      write(el, from + (to - from) * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      write(el, to);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- write/format only depend on the listed props
  }, [inView, to, from, duration]);

  return (
    <span ref={ref} className={className}>
      {format(to)}
    </span>
  );
}
