"use client";

import { Square, Utensils } from "lucide-react";
import { Label, Pie, PieChart } from "recharts";

import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const chartConfig = {
  protein: { label: "Protein", color: "var(--color-violet-500)" },
  carbs: { label: "Carbs", color: "var(--color-amber-400)" },
  fat: { label: "Fat", color: "var(--color-cyan-500)" },
} satisfies ChartConfig;

const macros = [
  { key: "protein", grams: 86, kcal: 344, fill: "var(--color-protein)" },
  { key: "carbs", grams: 158, kcal: 632, fill: "var(--color-carbs)" },
  { key: "fat", grams: 56, kcal: 504, fill: "var(--color-fat)" },
] as const;
const calorieGoal = 2200;
const consumed = macros.reduce((total, macro) => total + macro.kcal, 0);
const remaining = calorieGoal - consumed;

export function Nutrition() {
  return (
    <Card size="sm" className="col-span-full @4xl:col-span-4">
      <CardHeader>
        <CardTitle className="text-foreground/75 flex items-center gap-1.5 font-normal">
          <Utensils className="size-4 text-violet-500" aria-hidden />
          Nutrition today
        </CardTitle>
        <CardAction className="text-muted-foreground self-center text-xs tabular-nums">
          <span className="text-foreground font-medium">{remaining.toLocaleString("en-US")}</span> kcal left
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-center gap-5">
        <ChartContainer config={chartConfig} className="aspect-auto h-44 w-full tabular-nums">
          <PieChart aria-label={`Share of ${consumed} calories consumed by macronutrient`}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel nameKey="key" />} />
            <Pie
              data={macros}
              dataKey="kcal"
              nameKey="key"
              innerRadius="77%"
              outerRadius="100%"
              startAngle={90}
              endAngle={-270}
              paddingAngle={3}
              cornerRadius={4}
              stroke="none"
            >
              <Label position="center" dy={-9} className="fill-foreground text-2xl font-medium tracking-tight">
                {consumed.toLocaleString("en-US")}
              </Label>
              <Label position="center" dy={15} className="fill-muted-foreground text-xs">
                {`of ${calorieGoal.toLocaleString("en-US")} kcal`}
              </Label>
            </Pie>
          </PieChart>
        </ChartContainer>
        <dl className="grid grid-cols-3 gap-2 tabular-nums">
          {macros.map(({ key, grams, kcal }) => (
            <div key={key} className="grid justify-items-center gap-1">
              <dt className="text-muted-foreground flex items-center gap-1.5 text-xs">
                <Square size={10} fill={chartConfig[key].color} stroke="none" aria-hidden />
                {chartConfig[key].label}
              </dt>
              <dd className="flex items-baseline gap-1.5">
                <span className="font-medium">{grams} g</span>
                <span className="text-muted-foreground text-xs">{Math.round((kcal / consumed) * 100)}%</span>
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
