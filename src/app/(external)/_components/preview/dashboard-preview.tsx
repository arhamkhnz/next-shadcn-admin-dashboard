import { MetricCards } from "@/app/(main)/dashboard/default/_components/metric-cards";

import { CustomerActivityChart } from "./customer-activity-chart";
import { CustomersTable } from "./customers-table";
import { PreviewHeader } from "./preview-header";
import { PreviewSidebar } from "./preview-sidebar";

export function DashboardPreview() {
  return (
    <section
      id="dashboard-preview"
      aria-label="Default dashboard preview"
      data-landing-dashboard-preview
      className="bg-background ring-foreground/4 no-scrollbar relative isolate scroll-mt-10 overflow-x-auto rounded-lg border shadow-[0_4px_10px_-5px_--alpha(var(--color-black)/14%),0_24px_48px_-20px_--alpha(var(--color-black)/15%)] ring-[clamp(4px,0.7vw,8px)]"
    >
      {/* Keep the desktop layout at a minimum of 42% scale. Narrow screens can pan across it. */}
      <div className="@container relative aspect-1440/970 min-w-[calc(var(--preview-width)*0.42)] overflow-clip [--preview-width:90rem]">
        {/* tan(atan2(...)) gives the frame-to-dashboard width ratio even without CSS length division. */}
        <div className="absolute top-0 left-0 flex aspect-[inherit] w-(--preview-width) origin-top-left scale-[tan(atan2(100cqw,var(--preview-width)))] overflow-clip">
          <PreviewSidebar />
          <div className="min-w-0 flex-1 mask-b-from-[calc(100%-2rem)]">
            <PreviewHeader />
            {/* Keep the dashboard metrics in one row even below the xl breakpoint. */}
            <div className="flex flex-col gap-6 p-6 *:first:grid-cols-4">
              <MetricCards />
              <CustomerActivityChart />
              <CustomersTable />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
