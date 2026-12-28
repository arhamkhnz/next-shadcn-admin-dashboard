import { createScreenMetadata } from "@/app/social/screen-metadata";

import { users } from "./_components/data";
import { Users } from "./_components/users";

export const metadata = createScreenMetadata({
  title: "User Directory with shadcn/ui",
  description: "Find people across teams and workspaces, check their roles, and see who has a pending invitation.",
  canonical: "/dashboard/users",
});

export default function Page() {
  return <Users users={users} />;
}
