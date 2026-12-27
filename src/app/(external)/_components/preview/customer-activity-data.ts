const { sin, cos } = Math;

// The default dashboard samples every 12 hours. When peaks coincide, only the first applies.
function spike(index: number, ...peaks: [interval: number, amount: number][]) {
  for (const [interval, amount] of peaks) {
    if (index % interval === 0) return amount;
  }
  return 0;
}

export const chartValues = Array.from({ length: 180 }, (_, i) => ({
  newCustomers: Math.round(
    9200 +
      1350 * sin(i / 2.8) +
      920 * cos(i / 5.1) +
      840 * sin(i * 1.9) +
      520 * cos(i * 1.3) +
      spike(i, [31, 13200], [23, 8800], [11, 5200]),
  ),
  activeAccounts: Math.round(
    6200 +
      120 * sin(i / 18) +
      80 * cos(i / 26) +
      160 * sin(i * 1.95) +
      90 * cos(i * 1.2) +
      spike(i, [41, 260], [23, 140]),
  ),
  returningUsers: Math.round(
    4550 +
      90 * sin(i / 20) +
      60 * cos(i / 28) +
      90 * cos(i * 1.72) +
      48 * sin(i * 1.08) +
      spike(i, [47, 180], [29, 90]),
  ),
}));

export const chartConfig = {
  newCustomers: { label: "New Customers", color: "var(--chart-1)" },
  activeAccounts: { label: "Active Accounts", color: "var(--chart-2)" },
  returningUsers: { label: "Returning Users", color: "var(--chart-3)" },
} as const;
