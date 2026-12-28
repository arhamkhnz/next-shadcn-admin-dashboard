import { createScreenMetadata } from "@/app/social/screen-metadata";

import { Chat } from "./_components/chat";
import { conversations } from "./_components/data";

export const metadata = createScreenMetadata({
  title: "Customer Support Chat with shadcn/ui",
  description: "Read a customer’s conversation alongside their company details and draft a reply or an internal note.",
  canonical: "/chat",
});

export default function Page() {
  return <Chat conversations={conversations} />;
}
