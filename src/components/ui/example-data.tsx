import { cn } from "@/lib/utils";

/**
 * Visible "Example data" label for mockups that show sample figures (sleep score,
 * heart rate, recovery, ...), so nobody reads them as real or typical readings.
 */
export function ExampleData({ className, children = "Example data" }: { className?: string; children?: string }) {
  return (
    <p className={cn("text-xs font-medium tracking-wide text-muted-foreground", className)}>
      {children}
    </p>
  );
}
