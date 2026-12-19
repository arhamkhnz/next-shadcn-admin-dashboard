"use client";

import { useState } from "react";

import { Catalog } from "./catalog";
import { Checkout } from "./checkout";
import { CheckoutDrawer } from "./checkout-drawer";
import { RegisterHeader } from "./register-header";
import { useRegister } from "./use-register";

export function Register() {
  const { order, setOrder, available, add, complete, summary, ...header } = useRegister();
  const [method, setMethod] = useState("Card");
  const checkout = { order, change: setOrder, available, complete, summary, method, setMethod };

  return (
    <>
      <RegisterHeader {...header} hasItems={order.items.length > 0} />
      <div className="grid min-h-0 flex-1 grid-rows-1 gap-5 @4xl:grid-cols-[minmax(0,2fr)_minmax(21rem,1fr)]">
        <Catalog available={available} add={add} />
        <div className="hidden min-h-0 @4xl:grid">
          <Checkout {...checkout} />
        </div>
      </div>
      <CheckoutDrawer {...checkout} />
    </>
  );
}
