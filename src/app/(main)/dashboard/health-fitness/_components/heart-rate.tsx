"use client";

import { useState } from "react";

import { addMinutes, format, parse, parseISO, setMinutes, subDays } from "date-fns";
import { Heart } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ReferenceLine, XAxis, YAxis } from "recharts";

import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { heartRatePeriods, restingBaseline } from "./heart-data";

const chartConfig = {
  range: {
    label: "Range",
    theme: { light: "var(--color-red-500)", dark: "var(--color-red-400)" },
  },
} satisfies ChartConfig;

type Period = keyof typeof heartRatePeriods;

const timeTicks = [0, 120, 240, 360, 480, 600, 720];
const maxBarSizeByDays: Record<number, number> = { 1: 1, 7: 14, 30: 12 };
const axisProps = { axisLine: false, tickLine: false, tick: { fill: "var(--muted-foreground)" } };
const lineLabel = { offset: 0, stroke: "var(--card)", strokeWidth: 4, paintOrder: "stroke", fontWeight: 500 };

export function HeartRate({ date }: { date: string }) {
  const [days, setDays] = useState<Period>(1);
  const today = parseISO(date);
  const isToday = days === 1;
  const { data, low, high, peak, workout } = heartRatePeriods[days];
  const dateTicks = days === 30 ? [29, 24, 19, 14, 9, 4, 0] : undefined;

  function formatTick(value: number) {
    if (isToday) return format(setMinutes(today, value), "h a");
    return format(subDays(today, value), days === 7 ? "EEE" : "MMM d");
  }

  function formatLabel(value: number | string | undefined) {
    if (value === undefined) return;
    if (typeof value === "number") return format(subDays(today, value), "EEE, MMM d");
    const start = parse(value, "HH:mm", today);
    // The last sample ends at 11:42 AM, three minutes before the full interval ends.
    const end = value === "11:30" ? "11:42 AM" : format(addMinutes(start, 15), "h:mm a");
    return `${format(start, "h:mm a")} – ${end}`;
  }

  return (
    <Card size="sm" className="@container h-full">
      <CardHeader>
        <CardTitle className="text-foreground/75 flex items-center gap-1.5 font-normal">
          <Heart className="size-4 text-red-500 dark:text-red-400" /> Heart rate
        </CardTitle>
        <CardDescription className="text-foreground text-2xl font-medium tracking-tight tabular-nums">
          {low} - {high} <span className="text-muted-foreground text-xs font-normal tracking-normal">BPM</span>
        </CardDescription>
        <CardAction>
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            spacing={0}
            aria-label="Heart rate period"
            value={String(days)}
            onValueChange={(value) => value && setDays(Number(value) as Period)}
          >
            <ToggleGroupItem value="1">Today</ToggleGroupItem>
            <ToggleGroupItem value="7" aria-label="Last 7 days">
              7D
            </ToggleGroupItem>
            <ToggleGroupItem value="30" aria-label="Last 30 days">
              30D
            </ToggleGroupItem>
          </ToggleGroup>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1">
        <ChartContainer
          config={chartConfig}
          className="has-focus-visible:ring-ring aspect-auto min-h-40 w-full rounded-md has-focus-visible:ring-2"
        >
          <BarChart
            aria-label={
              isToday
                ? "Heart rate ranges every 15 minutes today"
                : `Daily heart rate ranges over the last ${days} days`
            }
            data={data}
            barCategoryGap="14%"
            margin={{ top: 16, left: 6 }}
          >
            <CartesianGrid vertical={false} horizontalValues={[90]} stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis
              {...axisProps}
              dataKey="label"
              tickMargin={9}
              interval={days === 7 ? 0 : "preserveStartEnd"}
              minTickGap={14}
              type={isToday ? "number" : "category"}
              domain={isToday ? [0, 720] : undefined}
              ticks={isToday ? timeTicks : dateTicks}
              tickFormatter={formatTick}
            />
            <YAxis
              {...axisProps}
              orientation="right"
              interval={0}
              domain={isToday ? [35, 150] : [25, 175]}
              ticks={[40, 90, 140]}
              tickMargin={8}
              width={36}
            />
            <ReferenceLine
              y={restingBaseline}
              stroke="var(--muted-foreground)"
              strokeDasharray="4 4"
              strokeOpacity={0.6}
              label={{
                ...lineLabel,
                value: `Resting baseline · ${restingBaseline} BPM`,
                position: "insideTopLeft",
                dy: 5,
                className: "fill-foreground/80",
              }}
            />
            <ReferenceLine
              y={peak}
              stroke="var(--color-range)"
              strokeDasharray="4 4"
              strokeOpacity={0.7}
              label={{
                ...lineLabel,
                value: `Peak ${peak} BPM · ${workout}`,
                position: "insideBottomLeft",
                dy: -5,
                className: "fill-red-600 dark:fill-red-400",
              }}
            />
            <ChartTooltip
              content={({ active, payload, label }) => (
                <ChartTooltipContent
                  className="min-w-48 whitespace-nowrap"
                  active={active}
                  payload={payload.map((item) => ({ ...item, value: undefined }))}
                  labelClassName="order-last flex justify-between gap-4 text-black tabular-nums dark:text-foreground"
                  labelFormatter={(_, [item]) => (
                    <>
                      {formatLabel(item.payload.time ?? label)}
                      <div>{item.payload.range.join("–")} BPM</div>
                    </>
                  )}
                />
              )}
            />
            {/* Today's bars use a 1px core and a stroke that scales with the card to keep short ranges rounded. */}
            <Bar
              dataKey="range"
              fill="var(--color-range)"
              stroke="var(--color-range)"
              strokeWidth={isToday ? "clamp(2px, 1.5cqw - 2px, 11px)" : 0}
              radius={7}
              maxBarSize={maxBarSizeByDays[days]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
