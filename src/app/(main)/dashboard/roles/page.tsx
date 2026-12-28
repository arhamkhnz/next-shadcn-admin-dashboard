import { createScreenMetadata } from "@/app/social/screen-metadata";

import { Roles } from "./_components/roles";
import { roles } from "./_components/roles-table/data";

export const metadata = createScreenMetadata({
  title: "Roles and Permissions with shadcn/ui",
  description: "Compare access levels, identify who owns each role, and see which roles are due for review.",
  canonical: "/dashboard/roles",
});

export default function Page() {
  return <Roles roles={roles} />;
}
