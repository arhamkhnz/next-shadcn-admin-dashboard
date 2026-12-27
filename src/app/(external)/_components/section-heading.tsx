import type { ReactNode } from "react";

import { cn } from "cn";

type SectionHeadingProps = {
  id: string;
  compact?: boolean;
  children: ReactNode;
};

export function SectionHeading({ id, compact, children }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className={cn(
        compact ? "text-[clamp(1.625rem,8vw,2.75rem)]" : "text-[clamp(2rem,7.6vw,2.75rem)]",
        "flex scroll-mt-12 items-center justify-center gap-2 leading-none font-semibold tracking-tighter sm:gap-3",
      )}
    >
      {children}
    </h2>
  );
}

export function SectionIcon({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden
      className="bg-primary text-primary-foreground grid size-[0.92em] place-items-center rounded-[24%] shadow-sm *:size-[0.6em]"
    >
      {children}
    </span>
  );
}
