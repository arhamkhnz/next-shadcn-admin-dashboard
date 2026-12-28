import type { Metadata } from "next";

import { Register } from "./_components/register";

export const metadata: Metadata = {
  title: "Point of Sale with shadcn/ui",
  description: "Build a retail order, hold it for later, and resume the sale to try a simulated checkout.",
  alternates: { canonical: "/dashboard/pos" },
};

export default function Page() {
  return (
    <div
      data-content-padding="false"
      className="@container h-[calc(100dvh-var(--dashboard-header-height))] p-4 tabular-nums md:p-6"
    >
      <div className="flex h-full flex-col gap-3">
        <Register />
      </div>
    </div>
  );
}
