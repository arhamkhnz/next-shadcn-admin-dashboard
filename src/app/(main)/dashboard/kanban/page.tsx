import { Suspense } from "react";

import { createScreenMetadata } from "@/app/social/screen-metadata";

import { initialBoard } from "./_components/data";
import { Kanban } from "./_components/kanban";

export const metadata = createScreenMetadata({
  title: "Kanban Board with shadcn/ui",
  description: "Move tasks from idea to release and see what’s in development or testing on a Kanban board.",
  canonical: "/dashboard/kanban",
});

export default function Page() {
  return (
    <div data-content-padding="false">
      <Suspense fallback={null}>
        <Kanban initialBoard={initialBoard} />
      </Suspense>
    </div>
  );
}
