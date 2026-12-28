import { cn } from "cn";
import { PanelLeft, Search, Settings } from "lucide-react";
import { siGithub } from "simple-icons";

import { ThemeSwitcher } from "@/app/(main)/dashboard/_components/header/theme-switcher";
import { buttonVariants } from "@/components/ui/button";
import { APP_CONFIG } from "@/config/app-config";

import { PreviewAvatar } from "./preview-avatar";

export function PreviewHeader() {
  return (
    <div className="flex h-12 items-center justify-between border-b pr-6 pl-5">
      <div aria-hidden className="flex items-center gap-4 text-sm select-none">
        <span className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "rounded-lg")}>
          <PanelLeft />
        </span>
        <span className="bg-border h-4 w-px" />
        <span className="text-muted-foreground flex items-center gap-1.5 border border-transparent">
          <Search className="size-4" />
          Search
          <kbd className="bg-muted inline-flex h-5 items-center gap-1 rounded border px-1.5 text-[10px] font-medium">
            <span className="text-xs">⌘</span>J
          </kbd>
        </span>
      </div>
      <div className="flex items-center gap-2">
        {/* Leave room for separate tap targets at the preview's minimum scale of 42%. */}
        <div className="flex gap-2 *:relative *:after:absolute *:after:-inset-1 max-lg:gap-7 max-lg:pr-2 max-lg:*:after:-inset-x-3.5 max-lg:*:after:-top-2 max-lg:*:after:h-15">
          <a href="#editions" className={buttonVariants({ size: APP_CONFIG.showScreenGuide ? "default" : "icon" })}>
            <svg aria-hidden data-icon="inline-start" viewBox="0 0 24 24" className="size-5 fill-current">
              <path d={siGithub.path} />
            </svg>
            {APP_CONFIG.showScreenGuide ? "Code & editions" : <span className="sr-only">Editions</span>}
          </a>
          <a href="#customize" aria-label="Explore dashboard preferences" className={buttonVariants({ size: "icon" })}>
            <Settings aria-hidden />
          </a>
          <ThemeSwitcher />
        </div>
        <PreviewAvatar />
      </div>
    </div>
  );
}
