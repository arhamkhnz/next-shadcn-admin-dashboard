import { Subscribe, type Table } from "@tanstack/react-table";

import { Checkbox } from "@/components/ui/checkbox";
import type { DataTableFeatures } from "@/lib/data-table-features";

import type { UserRow } from "./data";

export function SelectAll({ table }: { table: Table<DataTableFeatures, UserRow> }) {
  return (
    <Subscribe
      source={table.atoms.rowSelection}
      selector={() => table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
    >
      {(checked) => (
        <Checkbox
          aria-label="Select all users on this page"
          checked={checked}
          disabled={!table.getRowModel().rows.length}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        />
      )}
    </Subscribe>
  );
}
