import { createScreenMetadata } from "@/app/social/screen-metadata";

import { Calendar } from "./_components/calendar";

export const metadata = createScreenMetadata({
  title: "Event Calendar with shadcn/ui",
  description: "See meetings, workshops, and deadlines in one calendar, from a single day to a full month.",
  canonical: "/dashboard/calendar",
});

export default function Page() {
  return <Calendar />;
}
