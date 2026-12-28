import type { Metadata } from "next";

import { Chat } from "./_components/chat";
import { conversations } from "./_components/data";

export const metadata: Metadata = {
  title: "Customer Support Chat with shadcn/ui",
  description: "Read a customer’s conversation alongside their company details and draft a reply or an internal note.",
  alternates: {
    canonical: "/chat",
  },
};

export default function Page() {
  return <Chat conversations={conversations} />;
}
