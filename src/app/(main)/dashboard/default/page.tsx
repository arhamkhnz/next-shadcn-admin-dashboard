import { createScreenMetadata } from "@/app/social/screen-metadata";

import { MetricCards } from "./_components/metric-cards";
import { PerformanceOverview } from "./_components/performance-overview";
import { SubscriberOverview } from "./_components/subscriber-overview";

export const metadata = createScreenMetadata({
  title: "Business Dashboard with shadcn/ui",
  description: "Track revenue and customer growth, review recent signups, and find accounts with overdue payments.",
  canonical: "/dashboard/default",
});

export default function Page() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <MetricCards />
      <PerformanceOverview />
      <SubscriberOverview />
    </div>
  );
}
