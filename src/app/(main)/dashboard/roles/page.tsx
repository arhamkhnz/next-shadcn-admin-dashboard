import type { Metadata } from "next";

import { Roles } from "./_components/roles";
import { roles } from "./_components/roles-table/data";

export const metadata: Metadata = {
  title: "Roles and Permissions with shadcn/ui",
  description: "Compare access levels, identify who owns each role, and see which roles are due for review.",
  alternates: {
    canonical: "/dashboard/roles",
  },
};

export default function Page() {
  return <Roles roles={roles} />;
}
