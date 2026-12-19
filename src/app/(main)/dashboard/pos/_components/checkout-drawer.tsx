import { useState } from "react";

import { ShoppingBag, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

import { Checkout, type CheckoutProps } from "./checkout";
import { formatCurrency } from "./utils";

export function CheckoutDrawer({ complete, ...checkout }: CheckoutProps) {
  const [open, setOpen] = useState(false);

  function charge(method: string) {
    complete(method);
    setOpen(false);
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button className="sticky bottom-2 self-center shadow-lg @4xl:hidden">
          <ShoppingBag data-icon="inline-start" /> View order · {formatCurrency(checkout.summary.total)}
        </Button>
      </DrawerTrigger>
      <DrawerContent className="px-3 pt-1 pb-[max(0.75rem,env(safe-area-inset-bottom))] tabular-nums">
        <DrawerHeader className="sr-only">
          <DrawerTitle>Current order</DrawerTitle>
          <DrawerDescription>Review items, apply a discount, and choose a payment method.</DrawerDescription>
        </DrawerHeader>
        <DrawerClose asChild>
          <Button variant="ghost" size="icon-sm" className="absolute top-1 right-2" aria-label="Close order">
            <X />
          </Button>
        </DrawerClose>
        <div className="mt-3 flex min-h-0 flex-col">
          <Checkout {...checkout} complete={charge} />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
