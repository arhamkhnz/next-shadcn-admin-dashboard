import type { ReactTable } from "@tanstack/react-table";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyDescription } from "@/components/ui/empty";
import type { DataTableFeatures } from "@/lib/data-table-features";

import type { UserRow } from "./data";
import { SelectRow } from "./select-row";
import { StatusBadge, UserActions, UserAvatar } from "./users-columns";

export function UsersGrid({ table }: { table: ReactTable<DataTableFeatures, UserRow> }) {
  const { rows } = table.getRowModel();

  return (
    <div className="@container px-4">
      <div className="grid gap-4 @min-[31rem]:grid-cols-2 @min-[47rem]:grid-cols-3 @min-[63rem]:grid-cols-4">
        {rows.map((row) => {
          const user = row.original;

          return (
            <Card
              key={row.id}
              className="border-border/60 ring-muted/60 data-[state=selected]:bg-muted min-w-0 border ring-4 transition-colors"
              data-state={table.state.rowSelection[row.id] ? "selected" : undefined}
            >
              <CardHeader className="gap-2.5">
                <div className="flex items-start justify-between">
                  <UserAvatar name={user.name} lastActive={user.lastActive} />
                  <SelectRow row={row} className="size-3.5" />
                </div>
                <div className="grid gap-0.5 wrap-anywhere">
                  <CardTitle className="leading-tight tracking-tight">
                    <UserActions name={user.name} showName />
                  </CardTitle>
                  <CardDescription className="text-[13px] leading-5">{user.email}</CardDescription>
                </div>
              </CardHeader>

              <CardContent className="grid gap-3 text-[13px] leading-5 wrap-anywhere">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="grid gap-0.5">
                    <span className="leading-none">{user.role}</span>
                    <span className="text-muted-foreground">{user.team}</span>
                  </div>
                  <StatusBadge status={user.status} compact />
                </div>
                <dl className="grid gap-3">
                  <div className="grid gap-0.5">
                    <dt className="text-muted-foreground text-xs">Workspace</dt>
                    <dd>{user.workspace.join(", ") || "—"}</dd>
                  </div>
                  <div className="grid gap-0.5">
                    <dt className="text-muted-foreground text-xs">Joined</dt>
                    <dd className="tabular-nums">{user.joinedDate}</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          );
        })}
        {!rows.length && (
          <Empty className="col-span-full border">
            <EmptyDescription>No results.</EmptyDescription>
          </Empty>
        )}
      </div>
    </div>
  );
}
