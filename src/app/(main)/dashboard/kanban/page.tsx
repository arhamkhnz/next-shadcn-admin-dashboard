import { Suspense } from "react";

import type { Metadata } from "next";

import { initialBoard } from "./_components/data";
import { Kanban } from "./_components/kanban";

export const metadata: Metadata = {
  title: "Kanban Board with shadcn/ui",
  description: "Move tasks from idea to release and see what’s in development or testing on a Kanban board.",
  alternates: {
    canonical: "/dashboard/kanban",
  },
};

export default function Page() {
  return (
    <div data-content-padding="false">
      <Suspense fallback={null}>
        <Kanban initialBoard={initialBoard} />
      </Suspense>
    </div>
  );
}
