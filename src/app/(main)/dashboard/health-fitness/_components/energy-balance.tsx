"use client";

import { useState } from "react";

import { format, parseISO, subDays } from "date-fns";
import { ChartLine, Flame, Square } from "lucide-react";
import { Bar, CartesianGrid, ComposedChart, Line, XAxis, YAxis } from "recharts";

import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { energyData } from "./energy-data";

const chartConfig = {
  intake: { label: "Intake (kcal)", color: "var(--color-blue-500)" },
  burn: { label: "Total burn (kcal)", color: "var(--color-emerald-500)" },
} satisfies ChartConfig;

const rangeFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });
const balanceFormat = new Intl.NumberFormat("en-US", { signDisplay: "exceptZero" });
const axisProps = { axisLine: false, tickLine: false, tickMargin: 8 };

export function EnergyBalance({ date }: { date: string }) {
  const [days, setDays] = useState(14);
  const today = parseISO(date);
  // Browsers and Node can use different spaces around the date range separator.
  const range = rangeFormat.formatRange(subDays(today, days), subDays(today, 1)).replace(/\s/g, " ");
  const data = energyData.slice(-days).map(({ daysAgo, intake, burn }) => {
    const day = subDays(today, daysAgo);
    return {
      intake,
      burn,
      tick: format(day, days === 7 ? "EEE" : "d"),
      summary: `${format(day, "EEE, MMM d")} · Balance ${balanceFormat.format(intake - burn)} kcal`,
    };
  });

  function average(metric: keyof typeof chartConfig) {
    const total = data.reduce((sum, day) => sum + day[metric], 0);
    return Math.round(total / data.length).toLocaleString("en-US");
  }

  return (
    <Card size="sm" className="@container h-full">
      <CardHeader className="items-center">
        <div className="flex flex-col gap-1 @md:flex-row @md:items-center @md:gap-3">
          <CardTitle className="text-foreground/75 flex items-center gap-1.5 font-normal">
            <Flame className="size-4 text-orange-500" aria-hidden />
            Energy balance
          </CardTitle>
          <Separator orientation="vertical" className="hidden @md:block" />
          <span className="text-muted-foreground text-xs">{range}</span>
        </div>
        <CardAction>
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            spacing={0}
            aria-label="Energy balance period"
            value={String(days)}
            onValueChange={(value) => value && setDays(Number(value))}
          >
            {[7, 14, 30].map((period) => (
              <ToggleGroupItem key={period} value={String(period)} aria-label={`Last ${period} days`}>
                {period}D
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <dl className="flex flex-wrap gap-x-6 gap-y-2 tabular-nums @md:gap-x-14" aria-live="polite">
          <div className="grid gap-1">
            <dt className="text-muted-foreground flex items-center gap-1.5 text-xs">
              <Square size={10} fill={chartConfig.intake.color} stroke="none" aria-hidden />
              Avg. intake
            </dt>
            <dd className="text-2xl font-medium tracking-tight">
              {average("intake")}{" "}
              <span className="text-muted-foreground text-xs font-normal tracking-normal">kcal/day</span>
            </dd>
          </div>
          <div className="grid gap-1">
            <dt className="text-muted-foreground flex items-center gap-1.5 text-xs">
              <ChartLine size={14} color={chartConfig.burn.color} aria-hidden />
              Avg. total burn
            </dt>
            <dd className="text-2xl font-medium tracking-tight">
              {average("burn")}{" "}
              <span className="text-muted-foreground text-xs font-normal tracking-normal">kcal/day</span>
            </dd>
          </div>
        </dl>
        <ChartContainer
          config={chartConfig}
          className="has-focus-visible:ring-ring aspect-auto h-48 w-full rounded-md has-focus-visible:ring-2"
        >
          <ComposedChart
            data={data}
            aria-label={`Daily calorie intake and estimated total burn for ${range}`}
            barCategoryGap="19%"
            margin={{ top: 8, right: 2 }}
          >
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis {...axisProps} dataKey="tick" minTickGap={12} interval="preserveStartEnd" />
            <YAxis
              {...axisProps}
              orientation="right"
              width="auto"
              ticks={[0, 1000, 2000, 3000]}
              domain={[0, 3000]}
              tickFormatter={(value) => value.toLocaleString("en-US")}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent labelFormatter={(_, [item]) => item.payload.summary} />}
            />
            <Bar dataKey="intake" fill="var(--color-intake)" fillOpacity={0.85} maxBarSize={46} radius={[5, 5, 0, 0]} />
            <Line
              dataKey="burn"
              stroke="var(--color-burn)"
              strokeWidth={2.5}
              dot={{ fill: "var(--color-burn)", stroke: "var(--card)", strokeWidth: 1.5, r: days === 30 ? 2.5 : 4 }}
              activeDot={{ r: 5 }}
            />
          </ComposedChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
