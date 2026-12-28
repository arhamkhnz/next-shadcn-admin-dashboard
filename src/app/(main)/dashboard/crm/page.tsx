import { createScreenMetadata } from "@/app/social/screen-metadata";

import { KpiCards } from "./_components/kpi-cards";
import { OpportunitiesSection } from "./_components/opportunities-section";
import { PipelineActivity } from "./_components/pipeline-activity";
import { TaskReminders } from "./_components/task-reminders";

export const metadata = createScreenMetadata({
  title: "CRM Dashboard with shadcn/ui",
  description: "Follow deals through the sales pipeline, spot opportunities at risk, and review upcoming meetings.",
  canonical: "/dashboard/crm",
});

export default function Page() {
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <KpiCards />
      <PipelineActivity />
      <TaskReminders />
      <OpportunitiesSection />
    </div>
  );
}
