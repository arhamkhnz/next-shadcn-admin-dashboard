"use client";
import type { MouseEvent } from "react";

import { type ReactTable, Subscribe } from "@tanstack/react-table";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { DataTableFeatures } from "@/lib/data-table-features";

import type { UserRow } from "./data";

function preventPaginationNavigation(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
}

function getPageNumbers(currentPage: number, pageCount: number) {
  if (pageCount <= 3) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  if (currentPage <= 2) return [1, 2, 3];
  if (currentPage >= pageCount - 1) return [pageCount - 2, pageCount - 1, pageCount];

  return [currentPage - 1, currentPage, currentPage + 1];
}

export function UsersTable({ table, view }: { table: ReactTable<DataTableFeatures, UserRow>; view: "list" | "grid" }) {
  const pageCount = Math.max(table.getPageCount(), 1);
  const currentPage = Math.min(table.state.pagination.pageIndex + 1, pageCount);
  const pageNumbers = getPageNumbers(currentPage, pageCount);
  const rowsPerPage = `${table.state.pagination.pageSize}`;

  return (
    <div className="flex flex-1 flex-col gap-4">
      {view === "grid" ? (
        <>
          <div className="flex items-center gap-2 px-4">
            <Subscribe
              source={table.atoms.rowSelection}
              selector={() =>
                table.getIsAllPageRowsSelected() ||
                (table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected() && "indeterminate")
              }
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
            <span className="text-muted-foreground text-sm">Select all users on this page</span>
          </div>
          <div className="grid gap-4 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => {
                const renderCell = (columnId: string) => {
                  const cell = row.getAllCells().find((candidate) => candidate.column.id === columnId);
                  return cell ? <table.FlexRender cell={cell} /> : null;
                };

                return (
                  <Card
                    key={row.id}
                    size="sm"
                    className="min-w-0 gap-0 p-0 transition-shadow hover:shadow-sm data-[state=selected]:ring-primary/50"
                    data-state={table.state.rowSelection[row.id] ? "selected" : undefined}
                  >
                    <CardHeader className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4">
                      <div className="flex min-w-0 items-center gap-3">
                        {renderCell("select")}
                        {renderCell("name")}
                      </div>
                      {renderCell("actions")}
                    </CardHeader>

                    <CardContent className="grid grid-cols-2 gap-x-4 gap-y-4 border-t px-4 py-4">
                      <div>
                        <div className="text-muted-foreground mb-1 text-xs">Role / team</div>
                        {renderCell("role")}
                      </div>
                      <div>
                        <div className="text-muted-foreground mb-1 text-xs">Status</div>
                        {renderCell("status")}
                      </div>
                      <div>
                        <div className="text-muted-foreground mb-1 text-xs">Workspace</div>
                        {renderCell("workspace")}
                      </div>
                      <div>
                        <div className="text-muted-foreground mb-1 text-xs">Joined</div>
                        {renderCell("joinedDate")}
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            ) : (
              <div className="text-muted-foreground border-border col-span-full rounded-lg border px-4 py-10 text-center text-sm">
                No results.
              </div>
            )}
          </div>
        </>
      ) : (
        <div>
          <Table className="**:data-[slot='table-cell']:px-4 **:data-[slot='table-head']:px-4">
            <TableHeader className="[&_tr]:border-t">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id} className="py-4 font-normal">
                      {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>

            <TableBody>
              {table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    className="border-border/60 hover:bg-white/2.5"
                    data-state={table.state.rowSelection[row.id] && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="px-3 py-4 align-middle">
                        <table.FlexRender cell={cell} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={table.getVisibleLeafColumns().length} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      )}

      <Separator />

      <div className="flex items-center justify-between px-4">
        <div className="text-muted-foreground flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span>Rows per page</span>
            <Select
              value={`${table.state.pagination.pageSize}`}
              onValueChange={(value) => table.setPageSize(Number(value))}
            >
              <SelectTrigger size="sm" className="w-20" id="users-rows-per-page">
                <SelectValue placeholder={rowsPerPage} />
              </SelectTrigger>
              <SelectContent side="top">
                <SelectGroup>
                  {[10, 20, 30, 40, 50].map((pageSize) => (
                    <SelectItem key={pageSize} value={`${pageSize}`}>
                      {pageSize}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <span>
            Page {currentPage} of {pageCount}
          </span>
        </div>

        <Pagination className="mx-0 w-auto justify-start md:justify-end">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                text=""
                className={!table.getCanPreviousPage() ? "pointer-events-none opacity-50" : undefined}
                onClick={(event) => {
                  preventPaginationNavigation(event);
                  table.previousPage();
                }}
              />
            </PaginationItem>
            {pageNumbers[0] > 1 ? (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            ) : null}
            {pageNumbers.map((pageNumber) => (
              <PaginationItem key={`page-${pageNumber}`}>
                <PaginationLink
                  href="#"
                  isActive={table.state.pagination.pageIndex === pageNumber - 1}
                  onClick={(event) => {
                    preventPaginationNavigation(event);
                    table.setPageIndex(pageNumber - 1);
                  }}
                >
                  {pageNumber}
                </PaginationLink>
              </PaginationItem>
            ))}
            {pageNumbers[pageNumbers.length - 1] < pageCount ? (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            ) : null}
            <PaginationItem>
              <PaginationNext
                href="#"
                text=""
                className={!table.getCanNextPage() ? "pointer-events-none opacity-50" : undefined}
                onClick={(event) => {
                  preventPaginationNavigation(event);
                  table.nextPage();
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}
