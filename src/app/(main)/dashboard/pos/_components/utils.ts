import type { Order } from "./data";

export function calculateOrderTotals({ items, discount }: Order) {
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.product.price, 0);
  const savings = Math.round((subtotal * discount) / 100);
  const tax = Math.round((subtotal - savings) * 0.08);
  return { subtotal, savings, tax, total: subtotal - savings + tax };
}

const usdFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function formatCurrency(cents: number) {
  return usdFormatter.format(cents / 100);
}

export function countUnitsBySku(orders: Order[], previous: Record<string, number> = {}) {
  const counts = { ...previous };
  for (const { items } of orders) {
    for (const { product, quantity } of items) {
      counts[product.sku] = (counts[product.sku] ?? 0) + quantity;
    }
  }
  return counts;
}
