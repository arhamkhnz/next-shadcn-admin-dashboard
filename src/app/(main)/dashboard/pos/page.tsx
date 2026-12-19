import type { Metadata } from "next";

import { Register } from "./_components/register";

export const metadata: Metadata = {
  title: "Point of Sale Dashboard with shadcn/ui",
  description: "Browse products, manage held orders, and preview retail checkout with card, cash, and split payments.",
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
