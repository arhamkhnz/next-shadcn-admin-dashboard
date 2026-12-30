"use client";

import { format, minutesToHours, setMinutes, startOfToday } from "date-fns";
import { Moon } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ReferenceLine, useXAxisScale, useYAxisScale, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const chartConfig = {
  Awake: { label: "Awake", color: "var(--color-orange-400)" },
  REM: { label: "REM", color: "var(--color-sky-400)" },
  Core: { label: "Core", color: "var(--color-blue-500)" },
  Deep: { label: "Deep", color: "var(--color-indigo-600)" },
} satisfies ChartConfig;

type Stage = keyof typeof chartConfig;
const stages = Object.keys(chartConfig) as Stage[];
const barHeight = 32;

// Times are minutes relative to midnight. Bedtime is 11:08 PM the night before.
const midnight = startOfToday();
const bedtime = -52;
const ticks = [60, 180, 300];

const periods: { stage: Stage; minutes: number }[] = [
  { stage: "Core", minutes: 18 },
  { stage: "Deep", minutes: 32 },
  { stage: "Core", minutes: 19 },
  { stage: "REM", minutes: 13 },
  { stage: "Awake", minutes: 3 },
  { stage: "Core", minutes: 16 },
  { stage: "Deep", minutes: 26 },
  { stage: "Core", minutes: 34 },
  { stage: "REM", minutes: 18 },
  { stage: "Core", minutes: 12 },
  { stage: "Awake", minutes: 4 },
  { stage: "Core", minutes: 20 },
  { stage: "Deep", minutes: 17 },
  { stage: "Core", minutes: 37 },
  { stage: "REM", minutes: 16 },
  { stage: "Core", minutes: 21 },
  { stage: "Awake", minutes: 2 },
  { stage: "Core", minutes: 29 },
  { stage: "REM", minutes: 24 },
  { stage: "Core", minutes: 26 },
  { stage: "Awake", minutes: 5 },
  { stage: "Core", minutes: 32 },
  { stage: "REM", minutes: 28 },
  { stage: "Core", minutes: 24 },
];

function clock(minutes: number) {
  return format(setMinutes(midnight, minutes), minutes % 60 ? "h:mm a" : "h a");
}

function formatDuration(minutes: number) {
  const hours = minutesToHours(minutes);
  if (!hours) return `${minutes}m`;
  const remaining = minutes % 60;
  return remaining ? `${hours}h ${remaining}m` : `${hours}h`;
}

function buildTimeline() {
  const totals = { Awake: 0, REM: 0, Core: 0, Deep: 0 };
  let end = bedtime;

  const segments = periods.map(({ stage, minutes }) => {
    const start = end;
    end += minutes;
    totals[stage] += minutes;

    return {
      stage,
      range: [start, end],
      lane: stages.indexOf(stage),
      fill: `var(--color-${stage})`,
      timeRange: `${clock(start)} – ${clock(end)}`,
      duration: formatDuration(minutes),
    };
  });

  return { segments, totals, wakeTime: end };
}

const { segments, totals, wakeTime } = buildTimeline();
const asleep = totals.REM + totals.Core + totals.Deep;

function StageTransitions() {
  const x = useXAxisScale();
  const y = useYAxisScale();
  if (!x || !y) return null;

  return (
    <g
      fill="none"
      stroke="var(--color-Core)"
      strokeOpacity={0.32}
      strokeWidth={2}
      strokeLinecap="round"
      pointerEvents="none"
    >
      {segments.slice(1).map(({ range: [start, end], lane }, index) => {
        const previous = segments[index];
        const join = x(start);
        const left = x(previous.range[0]);
        const right = x(end);
        if (join === undefined || left === undefined || right === undefined) return null;

        const from = y(previous.lane);
        const to = y(lane);
        if (from === undefined || to === undefined) return null;

        // Tuck the rounded line caps 1px under each bar.
        const edge = Math.sign(to - from) * (barHeight / 2 - 1);
        const y1 = from + edge;
        const y2 = to - edge;
        const x1 = join - Math.min(7, (join - left) / 2);
        const x2 = join + Math.min(7, (right - join) / 2);
        return <path key={start} d={`M${x1},${y1} C${join},${y1} ${join},${y2} ${x2},${y2}`} />;
      })}
    </g>
  );
}

export function SleepStages() {
  return (
    <Card size="sm" className="@container">
      <CardHeader>
        <CardTitle className="text-foreground/75 flex items-center gap-1.5 font-normal">
          <Moon className="size-4 text-indigo-500" aria-hidden />
          Sleep stages
        </CardTitle>
        <CardDescription className="text-xs tabular-nums">
          <span className="text-foreground text-2xl font-medium tracking-tight">{minutesToHours(asleep)}</span> hr{" "}
          <span className="text-foreground text-2xl font-medium tracking-tight">{asleep % 60}</span> min asleep
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 @xl:flex-row-reverse @xl:gap-5">
        <ChartContainer
          config={chartConfig}
          className="has-focus-visible:ring-ring aspect-auto h-52 min-w-0 rounded-md has-focus-visible:ring-2 @xl:flex-1"
        >
          <BarChart
            aria-label="Last night's sleep stages from bedtime to wake-up"
            layout="vertical"
            data={segments}
            margin={{ top: 1, left: 1, right: 1 }}
          >
            <CartesianGrid vertical={false} horizontalValues={[-0.5, 0.5, 1.5, 2.5, 3.5]} stroke="var(--border)" />
            <XAxis
              type="number"
              domain={[bedtime, wakeTime]}
              ticks={[bedtime, ...ticks, wakeTime]}
              tickFormatter={clock}
              interval="preserveStartEnd"
              minTickGap={12}
              axisLine={false}
              tickLine={false}
              tickMargin={6}
              height={24}
            />
            {/* A numeric lane keeps repeated visits to a stage on the same row. */}
            <YAxis type="number" dataKey="lane" domain={[-0.5, 3.5]} interval={0} hide />
            {ticks.map((time) => (
              <ReferenceLine key={time} x={time} stroke="var(--border)" strokeDasharray="3 3" zIndex={100} />
            ))}
            <StageTransitions />
            <ChartTooltip
              shared={false}
              content={({ active, payload }) => (
                <ChartTooltipContent
                  className="min-w-48"
                  active={active}
                  nameKey="stage"
                  payload={payload.map((item) => ({ ...item, value: undefined }))}
                  labelClassName="order-last flex justify-between gap-4 text-black tabular-nums dark:text-foreground"
                  labelFormatter={(_, [item]) => (
                    <>
                      {item.payload.timeRange}
                      <div>{item.payload.duration}</div>
                    </>
                  )}
                />
              )}
            />
            <Bar dataKey="range" barSize={barHeight} radius={4} minPointSize={2} />
          </BarChart>
        </ChartContainer>
        <dl className="grid grid-cols-2 gap-2 text-xs tabular-nums @sm:grid-cols-4 @xl:mb-6 @xl:grid-cols-1 @xl:gap-0">
          {stages.map((stage) => (
            <div key={stage} className="grid grid-cols-[auto_1fr] content-center gap-x-2">
              <dt className="text-muted-foreground contents">
                <span
                  className="row-span-2 w-1.5 self-center rounded-full"
                  style={{ height: barHeight, backgroundColor: chartConfig[stage].color }}
                />
                {stage}
              </dt>
              <dd className="font-medium">{formatDuration(totals[stage])}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
