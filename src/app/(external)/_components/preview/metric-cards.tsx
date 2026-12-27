import { cn } from "cn";
import { DollarSign, TrendingDown, TrendingUp, UserPlus, Users, Waves } from "lucide-react";

import { badgeVariants } from "@/components/ui/badge";

import { previewCardClassName } from "./preview-styles";

const summaryMetrics = [
  {
    icon: DollarSign,
    title: "Total Revenue",
    value: "$1,250.00",
    change: "+12.5%",
    detail: "Visitors for the last 6 months",
  },
  {
    icon: UserPlus,
    title: "New Customers",
    value: "1,234",
    change: "-20%",
    detail: "Acquisition needs attention",
  },
  {
    icon: Users,
    title: "Active Accounts",
    value: "45,678",
    change: "+12.5%",
    detail: "Engagement exceeds targets",
  },
  {
    icon: Waves,
    title: "Growth Rate",
    value: "4.5%",
    change: "+4.5%",
    detail: "Meets growth projections",
  },
] as const;

export function MetricCards() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {summaryMetrics.map(({ icon: Icon, title, value, change, detail }) => {
        const negative = change.startsWith("-");
        const Trend = negative ? TrendingDown : TrendingUp;

        return (
          <div key={title} className={cn(previewCardClassName, "from-primary/5 to-card bg-linear-to-t px-4 shadow-xs")}>
            <div className="text-muted-foreground flex flex-col gap-1">
              <span className="bg-muted grid size-7 place-items-center rounded-lg border">
                <Icon aria-hidden className="size-4" />
              </span>
              {title}
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="text-3xl leading-none font-medium tracking-tight tabular-nums">{value}</span>
                <span className={badgeVariants({ variant: negative ? "destructive" : "default" })}>
                  <Trend aria-hidden />
                  {change}
                </span>
              </div>
              <p className="text-muted-foreground">{detail}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
