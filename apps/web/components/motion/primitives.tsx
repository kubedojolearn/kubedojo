"use client";

import { AnimatePresence, motion } from "motion/react";
import { Award, PartyPopper, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { CountUp, useCalmMotion } from "@/components/marketing/motion";
import { cn } from "@/lib/utils";

export { CountUp, Reveal, RevealGroup, RevealItem, Spotlight, useCalmMotion } from "@/components/marketing/motion";

const SPRING_POP = { type: "spring", stiffness: 420, damping: 24 } as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

type DotTone = "success" | "warning" | "highlight" | "muted";

const dotColor: Record<DotTone, string> = {
  success: "bg-success",
  warning: "bg-warning",
  highlight: "bg-highlight",
  muted: "bg-muted-foreground",
};

/** Status dot with a soft pulsing ring when active and motion is enabled. */
export function LiveDot({
  tone = "success",
  pulse = true,
  className,
}: {
  tone?: DotTone;
  pulse?: boolean;
  className?: string;
}) {
  const calm = useCalmMotion();
  return (
    <span aria-hidden className={cn("relative inline-flex size-2 shrink-0 items-center justify-center", className)}>
      {pulse && !calm && (
        <span className={cn("kd-pulse-ring absolute inline-flex size-full rounded-full", dotColor[tone])} />
      )}
      <span className={cn("relative inline-flex size-2 rounded-full", dotColor[tone])} />
    </span>
  );
}

/** Spring-animated icon switcher (e.g. goal status transitions). */
export function SpringSwap({ swapKey, children }: { swapKey: string; children: ReactNode }) {
  const calm = useCalmMotion();
  if (calm) return <>{children}</>;
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={swapKey}
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.6, opacity: 0 }}
        transition={SPRING_POP}
        className="inline-flex shrink-0"
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}

const SPARKS = [
  { x: -36, y: -22, delay: 0.05 },
  { x: 42, y: -26, delay: 0.1 },
  { x: -18, y: -34, delay: 0.15 },
  { x: 20, y: -32, delay: 0.08 },
  { x: 56, y: -8, delay: 0.12 },
  { x: -52, y: -6, delay: 0.16 },
];

/** Celebratory banner shown when every goal in a lab passes. */
export function CelebrationBanner({
  xpAwarded,
  achievements,
}: {
  xpAwarded: number;
  achievements?: { key: string; title: string }[];
}) {
  const calm = useCalmMotion();
  return (
    <motion.div
      initial={calm ? false : { opacity: 0, scale: 0.96, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={calm ? { duration: 0 } : { duration: 0.45, ease: EASE_OUT }}
      className="relative overflow-hidden rounded-xl border border-success/45 bg-gradient-to-br from-success/15 via-success/8 to-card p-4 shadow-md shadow-success/10"
    >
      {!calm && (
        <div aria-hidden className="pointer-events-none absolute top-4 left-6">
          {SPARKS.map((s, i) => (
            <motion.span
              key={i}
              initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
              animate={{ x: s.x, y: s.y, scale: [0, 1.2, 0], opacity: [1, 1, 0] }}
              transition={{ duration: 0.9, delay: s.delay, ease: EASE_OUT }}
              className="absolute size-1.5 rounded-full bg-success"
            />
          ))}
        </div>
      )}
      <p className="relative flex items-center gap-2 font-semibold text-foreground">
        <span className="inline-flex size-6 items-center justify-center rounded-full bg-success/20 text-success">
          <PartyPopper aria-hidden className="size-3.5" />
        </span>
        Every goal passes. Lab complete!
      </p>
      <p className="relative mt-1.5 text-sm text-foreground-secondary">
        {xpAwarded > 0 ? (
          <>
            You earned{" "}
            <strong className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 font-mono text-xs font-semibold text-success">
              <Sparkles aria-hidden className="size-3" />
              <CountUp value={xpAwarded} /> XP
            </strong>
            .
          </>
        ) : (
          "You've already earned this lesson's XP, so this pass adds none."
        )}
      </p>
      {achievements && achievements.length > 0 && (
        <ul className="relative mt-2.5 flex flex-wrap gap-1.5">
          {achievements.map((a, i) => (
            <motion.li
              key={a.key}
              initial={calm ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={calm ? { duration: 0 } : { delay: 0.15 + i * 0.08, duration: 0.35, ease: EASE_OUT }}
              className="inline-flex items-center gap-1.5 rounded-full border border-highlight/35 bg-primary-soft px-2.5 py-1 text-xs font-medium text-foreground"
            >
              <Award aria-hidden className="size-3.5 text-highlight" />
              Achievement unlocked: <strong>{a.title}</strong>
            </motion.li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}
