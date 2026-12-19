import { History, Monitor, Pause } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { registers, type useRegister } from "./use-register";
import { calculateOrderTotals, formatCurrency } from "./utils";

type RegisterHeaderProps = Pick<ReturnType<typeof useRegister>, "register" | "setRegister" | "held" | "switchOrder"> & {
  hasItems: boolean;
};

export function RegisterHeader({ register, setRegister, held, switchOrder, hasItems }: RegisterHeaderProps) {
  return (
    <header className="flex shrink-0 flex-wrap items-center justify-between gap-3">
      <h1 className="text-3xl font-normal tracking-tight">Point of Sale</h1>
      <div className="flex flex-wrap items-center gap-2">
        <Select value={register} onValueChange={setRegister}>
          <SelectTrigger size="sm" aria-label="Register">
            <Monitor />
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper" align="start" className="tabular-nums">
            <SelectGroup>
              <SelectLabel>Switch register</SelectLabel>
              {registers.map((name) => (
                <SelectItem key={name} value={name}>
                  {name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Button size="sm" variant="outline" disabled={!hasItems} onClick={() => switchOrder()}>
          <Pause data-icon="inline-start" /> Hold
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="sm" variant="outline" className="pr-1" disabled={!held.length}>
              <History data-icon="inline-start" /> Held orders
              <Badge
                variant="secondary"
                className="group-hover/button:border-input group-aria-expanded/button:border-input rounded-sm px-1.5"
              >
                {held.length}
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64 tabular-nums">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Resume order</DropdownMenuLabel>
              {held.map((cart) => (
                <DropdownMenuItem key={cart.id} onSelect={() => switchOrder(cart)}>
                  <span className="truncate">
                    #{cart.id} · {cart.items.map((item) => item.product.name).join(", ")}
                  </span>
                  <span className="ml-auto">{formatCurrency(calculateOrderTotals(cart).total)}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
