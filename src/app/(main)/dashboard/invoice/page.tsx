import { Save, Send } from "lucide-react";

import { createScreenMetadata } from "@/app/social/screen-metadata";
import { Button } from "@/components/ui/button";

import { Invoice } from "./_components/invoice";

export const metadata = createScreenMetadata({
  title: "Invoice Generator with shadcn/ui",
  description: "Create and print a client invoice with a live preview of line items, taxes, discounts, and the total.",
  canonical: "/dashboard/invoice",
});

export default function Page() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl leading-none font-medium tracking-tight">Create New Invoice</h1>
          <p className="text-muted-foreground text-sm">
            Add invoice details, review the preview, and send it to your client.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" variant="outline">
            <Save data-icon="inline-start" />
            Save as Draft
          </Button>
          <Button type="button">
            <Send data-icon="inline-start" />
            Send Invoice
          </Button>
        </div>
      </div>

      <Invoice />
    </div>
  );
}
