import { cn } from "cn";
import { ChevronRight, EllipsisVertical, Mail, PlusCircle } from "lucide-react";
import { siX } from "simple-icons";

import { AppLogo } from "@/components/app-logo";
import { APP_CONFIG } from "@/config/app-config";
import { rootUser } from "@/data/users";
import { type NavBadge, sidebarItems } from "@/navigation/sidebar/sidebar-items";

import { PreviewAvatar } from "./preview-avatar";

const row = "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground flex h-8 items-center gap-2 rounded-md p-2";

const badgeStyles = {
  new: `border-emerald-600/20 bg-emerald-500/10 text-emerald-700
    dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300`,
  soon: `border-zinc-500/20 bg-zinc-500/10 text-zinc-600
    dark:border-zinc-400/25 dark:bg-zinc-400/10 dark:text-zinc-300`,
  updated: `border-blue-600/20 bg-blue-500/10 text-blue-700
    dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-300`,
} satisfies Record<NavBadge, string>;

export function PreviewSidebar() {
  return (
    <div
      aria-hidden="true"
      className="bg-sidebar text-sidebar-foreground flex h-full w-68 shrink-0 cursor-default flex-col overflow-hidden border-r text-sm select-none"
    >
      <div className={cn(row, "m-2 shrink-0 text-base font-semibold")}>
        <AppLogo className="size-4" />
        {APP_CONFIG.name}
      </div>
      <div className="min-h-0 flex-1 overflow-clip">
        <div className="flex items-center gap-2 p-2">
          <span className="bg-primary text-primary-foreground hover:bg-primary/90 flex h-8 flex-1 items-center gap-2 rounded-md px-2 transition-colors">
            <PlusCircle className="size-4" />
            Quick Create
          </span>
          <span
            title="Inbox"
            className="bg-background hover:bg-muted dark:border-input dark:bg-input/30 dark:hover:bg-input/50 grid size-9 place-items-center rounded-lg border transition-colors"
          >
            <Mail className="size-4" />
          </span>
        </div>
        {sidebarItems.map((group) => (
          <div key={group.id} className="p-2">
            {group.label && (
              <p className="text-sidebar-foreground/70 flex h-8 items-center px-2 text-xs font-medium">{group.label}</p>
            )}
            <ul>
              {group.items.map((item) => (
                <li key={item.id} className="relative">
                  <span
                    className={cn(
                      row,
                      "transition-colors",
                      item.disabled && "pointer-events-none opacity-50",
                      item.id === "default" && "bg-sidebar-accent text-sidebar-accent-foreground font-medium",
                    )}
                  >
                    {item.icon && <item.icon className="size-4 shrink-0" />}
                    <span className="truncate">{item.title}</span>
                    {item.subItems && <ChevronRight className="ml-auto size-4" />}
                  </span>
                  {item.badge && (
                    <span
                      className={cn(
                        "pointer-events-none absolute top-1.5 right-1 flex h-5 items-center rounded-sm border",
                        "px-1.5 text-xs font-medium capitalize",
                        badgeStyles[item.badge],
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex shrink-0 flex-col gap-2 p-2">
        <div className="bg-card text-card-foreground ring-foreground/10 grid gap-1 rounded-xl px-4 py-3 ring-1">
          <p className="font-medium">Have something in mind?</p>
          <p className="text-muted-foreground line-clamp-3">
            Suggest a feature or discuss custom work with me on&nbsp;
            <span className="inline-flex items-center">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="fill-foreground size-3">
                <path d={siX.path} />
              </svg>
            </span>
            &nbsp;or by <span className="text-foreground hover:underline">email</span>.
          </p>
        </div>
        <div className={cn(row, "h-12")}>
          <PreviewAvatar className="grayscale" />
          <div className="grid flex-1 leading-tight">
            <span className="truncate font-medium">{rootUser.name}</span>
            <span className="text-muted-foreground truncate text-xs">{rootUser.email}</span>
          </div>
          <EllipsisVertical className="size-4" />
        </div>
      </div>
    </div>
  );
}
