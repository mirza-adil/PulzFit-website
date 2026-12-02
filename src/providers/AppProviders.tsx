import type { ReactNode } from "react";
import { LazyMotion, MotionConfig } from "framer-motion";

// Animation features download in their own chunk after first render; until they
// arrive, m.* components render as plain elements in their initial state.
const loadMotionFeatures = () => import("@/lib/motionFeatures").then((mod) => mod.default);

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    // strict: using the full `motion` component anywhere throws, so the bundle saving can't silently regress
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
