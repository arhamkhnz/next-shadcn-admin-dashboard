import { useMemo, useRef, useState } from "react";

import { toast } from "sonner";

import { initialOrder, type Order, type Product, products } from "./data";
import { calculateOrderTotals, countUnitsBySku, formatCurrency } from "./utils";

export const registers = ["Register 01", "Register 02", "Register 03"];
const emptyOrder: Order = { items: [], discount: 0 };
type HeldOrder = Order & { id: number };

const initialHeld: HeldOrder[] = [
  { id: 1, items: [{ product: products[6], size: "One size", quantity: 1 }], discount: 0 },
  { id: 2, items: [{ product: products[7], size: "L", quantity: 2 }], discount: 5 },
];

export function useRegister() {
  const [register, setRegister] = useState(registers[0]);
  const [order, setOrder] = useState(initialOrder);
  const [held, setHeld] = useState(initialHeld);
  const [sold, setSold] = useState<Record<string, number>>({});
  const nextId = useRef(initialHeld.length + 1);

  const reserved = useMemo(() => countUnitsBySku(held), [held]);
  const soldWithCart = useMemo(() => countUnitsBySku([order], sold), [order, sold]);
  const summary = calculateOrderTotals(order);

  function available({ sku, stock }: Product) {
    return stock - (soldWithCart[sku] ?? 0) - (reserved[sku] ?? 0);
  }

  function switchOrder(next?: HeldOrder) {
    const remaining = held.filter((cart) => cart.id !== next?.id);
    if (order.items.length) remaining.push({ ...order, id: nextId.current++ });
    setHeld(remaining);
    setOrder(next ?? emptyOrder);
    toast.success(next ? "Order resumed" : "Order held");
  }

  function add(product: Product, size: string) {
    if (!available(product)) return;
    const existing = order.items.find((item) => item.product.sku === product.sku && item.size === size);
    const items = existing
      ? order.items.map((item) => (item === existing ? { ...item, quantity: item.quantity + 1 } : item))
      : [...order.items, { product, size, quantity: 1 }];
    setOrder({ ...order, items });
    toast.success(`Added ${product.name} · ${size}`, { duration: 1400 });
  }

  function complete(method: string) {
    setSold(soldWithCart);
    setOrder(emptyOrder);
    toast.success(`Demo sale complete · ${formatCurrency(summary.total)}`, {
      description: `${method} payment · ${register}. Cart cleared and ready for the next order.`,
    });
  }

  return { register, setRegister, order, setOrder, held, switchOrder, available, add, complete, summary };
}
