import { createScreenMetadata } from "@/app/social/screen-metadata";

import { tasks } from "./_components/data";
import { Tasks } from "./_components/tasks";

export const metadata = createScreenMetadata({
  title: "Task Manager with shadcn/ui",
  description: "Find high-priority tasks in the backlog and see which bugs and features are already in progress.",
  canonical: "/dashboard/tasks",
});

export default function Page() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-3xl tracking-tight">Welcome back!</h2>
        <p className="text-muted-foreground">Here's a list of your tasks for this month!</p>
      </div>
      <Tasks data={tasks} />
    </div>
  );
}
