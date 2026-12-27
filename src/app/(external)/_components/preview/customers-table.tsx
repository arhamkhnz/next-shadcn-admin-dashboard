import { addMinutes, format, parseISO } from "date-fns";
import {
  ArrowUpDown,
  CalendarDays,
  CircleAlert,
  CircleCheck,
  Clock3,
  CreditCard,
  Download,
  Loader,
  Search,
  UserRound,
  UsersRound,
} from "lucide-react";

import customers from "@/app/(main)/dashboard/default/_components/data.json";
import { Badge } from "@/components/ui/badge";
import { CardContent } from "@/components/ui/card";

import { PreviewAction, PreviewCard } from "./preview-card";

function SelectionBox() {
  return <span aria-hidden className="border-input dark:bg-input/30 mx-auto block size-4 rounded-[4px] border" />;
}

function CustomerRow({ customer }: { customer: (typeof customers)[number] }) {
  const { id, name, status, billing, plan, joined } = customer;
  const joinedAt = addMinutes(parseISO(joined), 9 * 60 + (Number(id) % 12) * 17);

  return (
    <tr className="hover:bg-muted/50 border-b transition-colors *:p-3 *:align-middle last:border-0">
      <td className="pr-0!">
        <SelectionBox />
      </td>
      <td>
        <div className="flex items-center gap-2">
          <span className="bg-muted flex size-8 items-center justify-center rounded-md border">
            <UserRound aria-hidden className="text-muted-foreground size-4" />
          </span>
          <div className="grid min-w-0 gap-0.5">
            <span className="truncate leading-none font-medium">{name}</span>
            <span className="text-muted-foreground truncate text-xs leading-none">#{id}</span>
          </div>
        </div>
      </td>
      <td>
        <Badge variant="outline" className="text-muted-foreground px-1.5">
          {status}
        </Badge>
      </td>
      <td>
        <Badge variant="outline" className="text-muted-foreground px-1.5">
          {billing === "Paid" && (
            <CircleCheck className="stroke-primary-foreground fill-green-500 dark:fill-green-600" />
          )}
          {billing === "Pending" && <Loader />}
          {billing === "Overdue" && <CircleAlert className="text-amber-600 dark:text-amber-500" />}
          {billing === "Trial" && <Clock3 />}
          {billing}
        </Badge>
      </td>
      <td>{plan}</td>
      <td>
        <div className="grid gap-0.5">
          <span>{format(joinedAt, "do MMMM yyyy")}</span>
          <span className="text-muted-foreground text-xs">at {format(joinedAt, "h:mm a")}</span>
        </div>
      </td>
    </tr>
  );
}

export function CustomersTable() {
  return (
    <PreviewCard
      title="18,426 Customers"
      description="Recent customer records with plan, billing, status, and signup activity."
      actions={<PreviewAction icon={Download}>Export</PreviewAction>}
    >
      <CardContent className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            aria-hidden
            className="border-input text-muted-foreground dark:bg-input/30 flex h-7 w-80 items-center gap-1.5 rounded-md border px-2.5"
          >
            <Search className="size-4" />
            Search customers...
          </span>
          <PreviewAction icon={UsersRound}>Status</PreviewAction>
          <PreviewAction icon={CalendarDays}>Joined date</PreviewAction>
        </div>
        <div className="flex items-center gap-2">
          <PreviewAction icon={CreditCard}>Billing</PreviewAction>
          <PreviewAction icon={ArrowUpDown}>Sort</PreviewAction>
        </div>
      </CardContent>
      <CardContent>
        <div className="overflow-hidden rounded-lg border">
          <table aria-label="Recent customers" className="w-full table-fixed text-left whitespace-nowrap">
            {/* Match the dashboard's column widths with a smaller sample of customers. */}
            <colgroup>
              <col className="w-12" />
              <col className="w-70" />
              <col className="w-50" />
              <col className="w-44" />
              <col className="w-39" />
              <col />
            </colgroup>
            <thead className="bg-card">
              <tr className="text-foreground bg-muted/15 hover:bg-muted/50 border-b transition-colors *:h-11 *:p-3 *:text-left *:align-middle *:font-medium">
                <th className="pr-0!" aria-hidden>
                  <SelectionBox />
                </th>
                {["Customer", "Status", "Billing", "Plan", "Joined"].map((label) => (
                  <th key={label} scope="col">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {customers.slice(0, 4).map((customer) => (
                <CustomerRow key={customer.id} customer={customer} />
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </PreviewCard>
  );
}
