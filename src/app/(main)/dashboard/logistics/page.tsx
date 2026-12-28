import { createScreenMetadata } from "@/app/social/screen-metadata";

import { Logistics } from "./_components/logistics";

// Import this stylesheet in any page or component that renders country flag classes.
import "@/styles/flag-icons/flags.css";

export const metadata = createScreenMetadata({
  title: "Logistics Dashboard with shadcn/ui",
  description: "Follow shipments by road, air, or sea. Check the route map and spot delays or customs holds.",
  canonical: "/dashboard/logistics",
});

export default function Page() {
  return <Logistics />;
}
