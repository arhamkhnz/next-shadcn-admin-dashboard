import { cn } from "cn";
import { ChevronDown } from "lucide-react";

import { chartConfig, chartValues } from "./customer-activity-data";
import { previewActionClassName, previewCardClassName } from "./preview-styles";

const legend = ["activeAccounts", "newCustomers", "returningUsers"] as const;
const last = chartValues.length - 1;
const width = last * 6;
const height = 242;
const maximum = Math.ceil(Math.max(...chartValues.map((point) => point.newCustomers)) / 2000) * 2000;

function y(value: number) {
  return height * (1 - value / maximum);
}

// Natural cubic spline on evenly spaced samples, matching the dashboard's type="natural" curves.
// Solve for the slopes once, then let SVG's smooth cubic command reflect each previous control point.
function naturalPath(key: keyof typeof chartConfig) {
  const points = chartValues.map((point) => y(point[key]));
  const slopes = [1.5 * (points[1] - points[0])];
  const weights = [0.5];
  for (let i = 1; i <= last; i++) {
    const diagonal = (i === last ? 2 : 4) - weights[i - 1];
    weights[i] = 1 / diagonal;
    slopes[i] = (3 * (points[Math.min(i + 1, last)] - points[i - 1]) - slopes[i - 1]) / diagonal;
  }
  for (let i = last - 1; i >= 0; i--) slopes[i] -= weights[i] * slopes[i + 1];

  let path = `M0 ${points[0].toFixed(2)}C2 ${(points[0] + slopes[0] / 3).toFixed(2)}`;
  for (let i = 1; i <= last; i++) {
    const controlY = (points[i] - slopes[i] / 3).toFixed(2);
    path += `${i === 1 ? " " : "S"}${6 * i - 2} ${controlY} ${6 * i} ${points[i].toFixed(2)}`;
  }
  return path;
}

const customers = naturalPath("newCustomers");
const accounts = naturalPath("activeAccounts");
const returning = naturalPath("returningUsers");

// Half-day samples at the 1,088px dashboard plot's tick positions.
const ticks = [5, 18, 32, 46, 61, 75, 89, 104, 119, 133, 147, 161, last];
const end = new Date().setHours(23, 59, 59, 999);
const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });

function ChartFilter({ label, className }: { label: string; className: string }) {
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-disabled="true"
      className={cn(
        "border-input hover:bg-muted flex h-7 cursor-pointer items-center justify-between rounded-md border",
        "dark:bg-input/30 dark:hover:bg-input/50 pr-2 pl-2.5 text-sm transition-colors select-none active:translate-y-px",
        className,
      )}
    >
      {label}
      <ChevronDown aria-hidden className="text-muted-foreground size-4" />
    </button>
  );
}

export function CustomerActivityChart() {
  return (
    <div className={previewCardClassName}>
      <div className="flex items-start justify-between gap-1 px-4">
        <div className="flex flex-col gap-1">
          <p className="font-heading text-base leading-none font-medium">Customer Activity</p>
          <p className="text-muted-foreground">Customer activity for the last 3 months</p>
        </div>
        <div className="flex items-center gap-2">
          <ChartFilter label="3 months" className="w-28" />
          <ChartFilter label="All segments" className="w-32" />
          <button type="button" tabIndex={-1} aria-disabled="true" className={previewActionClassName}>
            View report
          </button>
        </div>
      </div>

      <div className="flex h-72 flex-col px-4 text-xs">
        <div className="mb-5 flex justify-end gap-4 pb-3">
          {legend.map((key) => (
            <span key={key} className="flex items-center gap-1.5">
              <span className="size-2 rounded-xs" style={{ backgroundColor: chartConfig[key].color }} />
              {chartConfig[key].label}
            </span>
          ))}
        </div>
        <svg
          className="min-h-0 w-full flex-1"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <linearGradient id="preview-new-customers" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={chartConfig.newCustomers.color} stopOpacity={0.36} />
              <stop offset="95%" stopColor={chartConfig.newCustomers.color} stopOpacity={0.04} />
            </linearGradient>
          </defs>
          {[0, 0.25, 0.5, 0.75, 1].map((tick) => (
            <path key={tick} d={`M0 ${height * tick}H${width}`} className="stroke-border/50" strokeOpacity={0.5} />
          ))}
          <path d={`${customers}V${height}H0Z`} fill="url(#preview-new-customers)" />
          <g fill="none" className="*:[vector-effect:non-scaling-stroke]">
            <path d={customers} stroke={chartConfig.newCustomers.color} strokeWidth={1.25} />
            <path d={accounts} stroke={chartConfig.activeAccounts.color} strokeWidth={1.4} />
            <path d={returning} stroke={chartConfig.returningUsers.color} strokeWidth={1.2} />
          </g>
        </svg>
        <div aria-hidden className="text-muted-foreground relative h-7.5 pt-2.5">
          {ticks.map((index) => (
            <span
              key={index}
              className="absolute -translate-x-1/2 whitespace-nowrap last:-translate-x-full"
              style={{ left: `${(index / last) * 100}%` }}
            >
              {shortDate.format(end - (last - index) * 12 * 60 * 60 * 1000)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
