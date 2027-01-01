"use client";

import { useState } from "react";

import { format, parseISO } from "date-fns";
import { Bar, BarChart, BarStack, CartesianGrid, XAxis, YAxis } from "recharts";

import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { attendanceData } from "./data";

function OnLeaveIndicator() {
  // A larger viewBox fits more stripes into the small legend and tooltip markers.
  return (
    <svg aria-hidden="true" className="on-leave shrink-0 rounded-[2px]" viewBox="0 0 14 14">
      <rect width="100%" height="100%" fill="url(#hr-on-leave-pattern)" />
    </svg>
  );
}

const chartConfig = {
  present: {
    label: "Present",
    color: "var(--chart-2)",
  },
  onLeave: {
    label: "On leave",
    color: "var(--chart-2)",
    icon: OnLeaveIndicator,
  },
  absent: {
    label: "Absent",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig;

export function AttendanceOverview() {
  const [period, setPeriod] = useState("month");
  const chartData = period === "week" ? attendanceData.slice(-5) : attendanceData;

  return (
    <Card className="min-w-0 gap-2 xl:col-span-2">
      <CardHeader>
        <CardTitle>Attendance overview</CardTitle>
        <CardAction>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger size="sm" aria-label="Attendance period">
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper" align="end">
              <SelectGroup>
                <SelectItem value="week">This week</SelectItem>
                <SelectItem value="month">This month</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-72 w-full" aria-label="Daily employee attendance">
          <BarChart accessibilityLayer data={chartData} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
            <defs>
              <pattern
                id="hr-on-leave-pattern"
                width="4"
                height="4"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="4" height="4" fill="var(--color-onLeave)" />
                <line x1="2" y1="0" x2="2" y2="4" className="stroke-primary/60" strokeWidth="1.25" />
              </pattern>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              minTickGap={24}
              tickFormatter={(value: string) => format(parseISO(value), "MMM d")}
            />
            <YAxis tickLine={false} axisLine={false} width={36} domain={[0, 300]} ticks={[0, 75, 150, 225, 300]} />
            <ChartTooltip
              cursor={{ fill: "var(--muted)", fillOpacity: 0.5 }}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => format(parseISO(String(value)), "EEEE, d MMM yyyy")}
                  className="min-w-48"
                />
              }
            />
            <ChartLegend
              verticalAlign="top"
              itemSorter={null}
              content={<ChartLegendContent className="flex-wrap justify-start pb-6 [&_.on-leave]:size-2" />}
            />
            <BarStack radius={[3, 3, 0, 0]}>
              <Bar dataKey="present" fill="var(--color-present)" maxBarSize={32} isAnimationActive={false} />
              {/* Paint 1px behind both joins to cover subpixel gaps. BarStack clips the stroke at the sides. */}
              <Bar
                dataKey="onLeave"
                fill="url(#hr-on-leave-pattern)"
                stroke="var(--color-onLeave)"
                strokeWidth={2}
                paintOrder="stroke"
                maxBarSize={32}
                isAnimationActive={false}
              />
              <Bar dataKey="absent" fill="var(--color-absent)" maxBarSize={32} isAnimationActive={false} />
            </BarStack>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
