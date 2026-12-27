"use client";

import { useEffect, useRef, useState } from "react";

import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type MobileNavigationProps = {
  items: { href: string; label: string }[];
};

export function MobileNavigation({ items }: MobileNavigationProps) {
  const [open, setOpen] = useState(false);
  const followingAnchor = useRef<boolean>(false);

  useEffect(() => {
    if (!open) return;

    // The portaled menu stays mounted when the trigger is hidden at md.
    const desktop = window.matchMedia("(min-width: 48rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [open]);

  return (
    <DropdownMenu modal={false} open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button size="icon-lg" variant="outline" aria-label="Navigation" className="md:hidden">
          <Menu />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-48 md:hidden"
        data-landing-overlay
        onCloseAutoFocus={(event) => {
          // Restoring focus to the trigger after a hash change scrolls the page back to the header.
          if (followingAnchor.current) event.preventDefault();
          followingAnchor.current = false;
        }}
      >
        <DropdownMenuGroup>
          {items.map(({ href, label }) => (
            <DropdownMenuItem
              key={href}
              asChild
              className="text-muted-foreground focus:text-foreground min-h-11 cursor-pointer px-3 font-medium underline-offset-4 transition-colors focus:bg-transparent focus-visible:underline"
              onSelect={() => {
                followingAnchor.current = true;
              }}
            >
              <a href={href}>{label}</a>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
