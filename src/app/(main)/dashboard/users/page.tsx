import type { Metadata } from "next";

import { users } from "./_components/data";
import { Users } from "./_components/users";

export const metadata: Metadata = {
  title: "User Directory with shadcn/ui",
  description: "Find people across teams and workspaces, check their roles, and see who has a pending invitation.",
  alternates: {
    canonical: "/dashboard/users",
  },
};

export default function Page() {
  return <Users users={users} />;
}
