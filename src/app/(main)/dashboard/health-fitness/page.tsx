import { format } from "date-fns";

import { createScreenMetadata } from "@/app/social/screen-metadata";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { DailyGoals } from "./_components/daily-goals";
import { EnergyBalance } from "./_components/energy-balance";
import { HeartRate } from "./_components/heart-rate";
import { KpiStrip } from "./_components/kpi-strip";
import { Nutrition } from "./_components/nutrition";
import { SleepStages } from "./_components/sleep-stages";
import { WorkoutToolbar } from "./_components/workout-toolbar";

export const metadata = createScreenMetadata({
  title: "Health & Fitness Dashboard with shadcn/ui",
  description:
    "Track daily steps, compare calorie intake and burn, and explore heart rate trends, nutrition, and sleep stages.",
  canonical: "/dashboard/health-fitness",
});

export default function Page() {
  const today = new Date();
  const date = format(today, "yyyy-MM-dd");

  return (
    <div className="@container/main flex min-h-full flex-col gap-4">
      <header className="flex flex-col gap-5 @2xl:flex-row @2xl:items-center @2xl:justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl leading-none tracking-tighter">Good Afternoon, Arham</h1>
          <p className="text-muted-foreground text-sm @lg:text-base">{format(today, "EEEE, MMMM d")}</p>
        </div>

        <DailyGoals />
      </header>

      <Tabs defaultValue="overview" className="flex-1 gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList aria-label="Health and fitness" className="max-w-full justify-start gap-1 overflow-x-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="sleep">Sleep</TabsTrigger>
            <TabsTrigger value="workouts">Workouts</TabsTrigger>
          </TabsList>

          <WorkoutToolbar today={date} />
        </div>

        <TabsContent value="overview" className="grid grid-cols-1 gap-4 @2xl:grid-cols-12">
          <KpiStrip />
          <div className="col-span-full min-w-0 @4xl:col-span-8">
            <HeartRate date={date} />
          </div>
          <div className="col-span-full min-w-0 @4xl:col-span-8">
            <EnergyBalance date={date} />
          </div>
          <Nutrition />
          <div className="col-span-full min-w-0">
            <SleepStages />
          </div>
        </TabsContent>

        {["Activity", "Sleep", "Workouts"].map((label) => (
          <TabsContent
            key={label}
            value={label.toLowerCase()}
            className="border-border text-muted-foreground grid place-items-center rounded-xl border border-dashed p-4"
          >
            {label} view coming soon.
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
