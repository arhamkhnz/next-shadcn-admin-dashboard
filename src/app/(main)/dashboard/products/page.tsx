import { createScreenMetadata } from "@/app/social/screen-metadata";

import { AddProductDrawer } from "./_components/add-product-drawer";
import { Products } from "./_components/products";

export const metadata = createScreenMetadata({
  title: "Product Catalog with shadcn/ui",
  description:
    "Find products by name or SKU, compare prices and stock levels, and copy a listing to start a new draft.",
  canonical: "/dashboard/products",
});

export default function Page() {
  return (
    <div data-content-padding="false">
      <div className="flex h-[calc(100dvh-var(--dashboard-header-height))] min-h-0 min-w-0 flex-col gap-4 md:gap-6">
        <div className="flex shrink-0 flex-wrap items-end justify-between gap-4 px-4 pt-4 md:px-6 md:pt-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl leading-none font-normal tracking-tight">Products</h1>
            <p className="text-muted-foreground text-sm">
              Manage your catalog, inventory, pricing, and product availability.
            </p>
          </div>
          <AddProductDrawer />
        </div>
        <Products />
      </div>
    </div>
  );
}
