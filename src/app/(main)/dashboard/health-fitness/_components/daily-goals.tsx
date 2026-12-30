import { Footprints, Moon } from "lucide-react";

import { Separator } from "@/components/ui/separator";

const labelClassName = "text-muted-foreground flex items-center gap-1.5 text-xs whitespace-nowrap @sm:text-sm";

export function DailyGoals() {
  return (
    <div className="text-2xl/none @sm:text-3xl/none flex max-w-sm gap-5 tabular-nums @sm:gap-8">
      <dl className="grid flex-1 gap-1.5">
        <dt className={labelClassName}>
          <Moon className="size-4" aria-hidden />
          Sleep last night
        </dt>
        <dd className="tracking-tight">
          7<span className="text-base/none ml-0.5">h</span> 42<span className="text-base/none ml-0.5">m</span>
        </dd>
      </dl>

      <Separator orientation="vertical" className="my-1" />

      <dl className="grid flex-1 gap-1.5">
        <dt className={labelClassName}>
          <Footprints className="size-4" aria-hidden />
          Steps today
        </dt>
        <dd className="flex items-center gap-2 tracking-tight @sm:gap-2.5">
          8,642
          <span className="sr-only"> of 10,000 steps</span>
          <svg
            aria-hidden
            className="size-5 -rotate-90 @sm:size-6"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.25"
            strokeLinecap="round"
          >
            <circle cx="16" cy="16" r="13" className="opacity-10" />
            <circle cx="16" cy="16" r="13" pathLength="100" strokeDasharray="86.42 100" />
          </svg>
        </dd>
      </dl>
    </div>
  );
}
