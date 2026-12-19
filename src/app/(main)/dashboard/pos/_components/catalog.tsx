import { useRef, useState } from "react";

import Image from "next/image";

import { cn } from "cn";
import { LayoutGrid, List, Plus, ScanBarcode, Search, SlidersHorizontal, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Item } from "@/components/ui/item";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { type Product, products } from "./data";
import { formatCurrency } from "./utils";

const allProducts = "All products";
const categories = [allProducts, ...new Set(products.map((product) => product.category))];

interface CatalogProps {
  available: (product: Product) => number;
  add: (product: Product, size: string) => void;
}

export function Catalog({ available, add }: CatalogProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(allProducts);
  const [view, setView] = useState("grid");
  const [selected, setSelected] = useState<Product | null>(null);
  const grid = view === "grid";

  const search = query.trim().toLowerCase();
  const matches = products.filter((product) => {
    if (!search) return true;
    const terms = [product.name, product.sku, product.material, product.color, product.category];
    return terms.join(" ").toLowerCase().includes(search);
  });
  const groups: Partial<Record<string, Product[]>> = { [allProducts]: matches };
  for (const product of matches) {
    const key = product.category;
    groups[key] ??= [];
    groups[key].push(product);
  }
  const visible = groups[category] ?? [];

  function choose(product: Product, button: HTMLButtonElement) {
    if (product.sizes.length === 1) return add(product, product.sizes[0]);
    addButtonRef.current = button;
    setSelected(product);
  }

  return (
    <section aria-label="Product catalog" className="@container flex min-h-0 min-w-0 flex-col gap-4">
      <div className="flex items-center gap-2">
        <InputGroup className="h-7">
          <InputGroupInput
            ref={searchRef}
            role="searchbox"
            enterKeyHint="search"
            spellCheck={false}
            aria-label="Search products or SKU"
            placeholder="Search products or SKU"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          {query && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-xs"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  searchRef.current?.focus();
                }}
              >
                <X />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
        <Button type="button" size="sm" variant="outline" aria-label="Scan barcode">
          <ScanBarcode data-icon="inline-start" />
          <span className="hidden @md:inline">Scan barcode</span>
        </Button>
        <Button type="button" variant="outline" size="icon-sm" aria-label="Filters">
          <SlidersHorizontal />
        </Button>
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="-ml-1 min-w-0 overflow-x-auto p-1">
          <ToggleGroup
            type="single"
            variant="outline"
            size="sm"
            aria-label="Product category"
            value={category}
            onValueChange={(value) => value && setCategory(value)}
          >
            {categories.map((name) => (
              <ToggleGroupItem key={name} value={name} className="pr-1">
                {name}
                <Badge
                  variant={category === name ? "default" : "secondary"}
                  className="group-hover/toggle:data-[variant=secondary]:border-input rounded-sm px-1.5"
                >
                  {groups[name]?.length ?? 0}
                </Badge>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          aria-label="Catalog layout"
          className="shrink-0"
          spacing={0}
          value={view}
          onValueChange={(value) => value && setView(value)}
        >
          <ToggleGroupItem value="grid" aria-label="Grid view">
            <LayoutGrid />
          </ToggleGroupItem>
          <ToggleGroupItem value="list" aria-label="List view">
            <List />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      {visible.length === 0 && (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No matching products</EmptyTitle>
          </EmptyHeader>
          <Button
            variant="outline"
            onClick={() => {
              setQuery("");
              setCategory(allProducts);
            }}
          >
            Clear filters
          </Button>
        </Empty>
      )}
      <div className={cn("-mr-4 grid overflow-y-auto pr-4", grid ? "grid-cols-2 gap-3 @xl:grid-cols-3" : "gap-2")}>
        {visible.map((product) => {
          const stock = available(product);
          return (
            <Item
              key={product.sku}
              variant="outline"
              className={grid ? "flex-col flex-nowrap items-stretch rounded-xl p-2.5" : "flex-nowrap"}
            >
              <div
                className={
                  grid ? "relative aspect-5/4 w-full shrink-0 overflow-hidden rounded-lg" : "relative size-16 shrink-0"
                }
              >
                <Image
                  fill
                  alt=""
                  src={`/pos/${product.image}.webp`}
                  sizes={grid ? "(max-width: 768px) 45vw, 24vw" : "64px"}
                  className="bg-muted rounded-lg object-cover"
                />
                {grid && (
                  <Badge variant="outline" className="bg-background absolute top-2 left-2 rounded-sm">
                    {stock ? `${stock} in stock` : "Sold out"}
                  </Badge>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-medium tracking-tight">{product.name}</h3>
                <p className="text-muted-foreground truncate text-xs">
                  {product.material} · {product.color}
                </p>
                {!grid && (
                  <p className="text-muted-foreground text-xs">
                    {product.sku} · {stock} in stock
                  </p>
                )}
              </div>
              <div
                className={grid ? "flex flex-wrap items-center justify-between gap-1" : "flex flex-col items-end gap-1"}
              >
                <span className="font-medium tabular-nums">{formatCurrency(product.price)}</span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!stock}
                  aria-label={`Add ${product.name}`}
                  onClick={(event) => choose(product, event.currentTarget)}
                >
                  <Plus data-icon="inline-start" /> Add
                </Button>
              </div>
            </Item>
          );
        })}
      </div>
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            const button = addButtonRef.current;
            if (button?.isConnected && !button.disabled) button.focus();
            else searchRef.current?.focus();
          }}
        >
          <DialogHeader>
            <DialogTitle>{selected?.name}</DialogTitle>
            <DialogDescription>{selected?.color} · Choose a size to add to the order.</DialogDescription>
          </DialogHeader>
          {selected && (
            <ToggleGroup
              type="single"
              variant="outline"
              aria-label="Size"
              className="flex-wrap"
              onValueChange={(size) => {
                add(selected, size);
                setSelected(null);
              }}
            >
              {selected.sizes.map((size) => (
                <ToggleGroupItem key={size} value={size}>
                  {size}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
