"use client";

import { type ComponentProps, useId } from "react";

import { usePathname } from "next/navigation";

import { cn } from "cn";
import { ArrowUpRight, CodeXml, Database, X } from "lucide-react";
import { siGithub } from "simple-icons";

import { EditionIcon, editions } from "@/app/(external)/_components/editions/edition-options";
import { SimpleIcon } from "@/components/simple-icon";
import { Button } from "@/components/ui/button";
import { PopoverDescription, PopoverHeader, PopoverTitle } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { APP_CONFIG } from "@/config/app-config";
import { screens } from "@/config/screen";
import { getEventProps } from "@/lib/analytics";

import { screenGuides } from "./screen-guides";

function GuideLink({ children, ...props }: ComponentProps<"a">) {
  return (
    <Button asChild variant="ghost" className="h-7 justify-start rounded-md border-0 px-1.5! font-normal">
      <a {...props} target="_blank" rel="noreferrer">
        {children}
        <ArrowUpRight
          data-icon="inline-end"
          className="text-muted-foreground ml-auto opacity-0 group-hover/button:opacity-100 group-focus-visible/button:opacity-100 any-pointer-coarse:opacity-100"
        />
      </a>
    </Button>
  );
}

type ScreenGuideProps = Pick<ComponentProps<typeof Button>, "className" | "variant">;

export function ScreenGuide({ className, variant }: ScreenGuideProps) {
  const pathname = usePathname();
  const popoverId = useId();
  const guide = APP_CONFIG.showScreenGuide ? screenGuides[pathname] : undefined;

  // The standalone apps already include the guide inside their dashboard previews.
  if (pathname === "/dashboard/mail" || pathname === "/dashboard/chat") return null;
  if (!guide && !pathname.startsWith("/dashboard/")) return null;

  const label = guide ? "Code & editions" : "Editions";
  const title = `${label} on GitHub`;
  const folder = `main/src/app/%28main%29${pathname}`;
  const eventParams = {
    source: guide ? "Screen Guide" : "Dashboard - Header",
    screen: screens.find(({ href }) => href === pathname)?.name ?? "Other",
  };

  return (
    <>
      <Button
        type="button"
        variant={variant}
        size="icon"
        className={cn("print:hidden", className)}
        popoverTarget={popoverId}
        aria-haspopup="dialog"
        aria-label={title}
        title={title}
      >
        <SimpleIcon icon={siGithub} aria-hidden className="size-4 fill-current" />
      </Button>

      <dialog
        key={pathname}
        id={popoverId}
        popover="auto"
        aria-modal={false}
        aria-labelledby={`${popoverId}-title`}
        className={cn(
          "bg-popover text-popover-foreground ring-foreground/10 flex-col gap-2.5 rounded-lg p-2.5 text-left text-sm shadow-md ring-1 outline-hidden open:flex print:hidden!",
          "fixed inset-0 m-auto h-fit max-h-[calc(100%-0.5rem)] w-72 max-w-[calc(100vw-1rem)] overflow-y-auto overscroll-contain",
          // Align to the trigger's end, then try its start or center on the roomier side.
          "[position-area:block-end_span-inline-start]",
          "[position-try:most-height_flip-block,flip-inline,flip-block_flip-inline,bottom,top]",
          "supports-[position-area:bottom]:inset-auto supports-[position-area:bottom]:mx-0 supports-[position-area:bottom]:my-1",
          "transition transition-discrete duration-100 ease-out motion-reduce:transition-none",
          "not-open:scale-95 not-open:opacity-0 starting:scale-95 starting:opacity-0",
        )}
      >
        <PopoverHeader className="relative">
          <PopoverTitle id={`${popoverId}-title`} className="pr-8">
            {guide?.title ?? label}
          </PopoverTitle>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="absolute -top-1 -right-1.5"
            popoverTarget={popoverId}
            popoverTargetAction="hide"
            aria-label={`Close ${label.toLowerCase()}`}
          >
            <X />
          </Button>
          {guide && <PopoverDescription>{guide.description}</PopoverDescription>}
        </PopoverHeader>

        {guide && (
          <>
            <div className="-mx-1.5 flex flex-col">
              <GuideLink
                href={`${APP_CONFIG.repository}/tree/${folder}`}
                {...getEventProps("View Source Clicked", eventParams)}
              >
                <CodeXml data-icon="inline-start" />
                View source
              </GuideLink>
              {guide.sampleData && (
                <GuideLink
                  href={`${APP_CONFIG.repository}/blob/${folder}/${guide.sampleData}`}
                  {...getEventProps("Sample Data Clicked", eventParams)}
                >
                  <Database data-icon="inline-start" />
                  Sample data
                </GuideLink>
              )}
            </div>
            <Separator />
          </>
        )}

        <div className="-mx-1.5 flex flex-col">
          {guide && <p className="text-muted-foreground px-1.5 pb-1 text-xs font-medium">Editions</p>}
          {editions.map(({ id, framework, library, repository, label: edition }) => {
            const { icon, name } = id === "tanstack" ? framework : library;

            return (
              <GuideLink key={id} href={repository} {...getEventProps("GitHub Clicked", { ...eventParams, edition })}>
                <EditionIcon icon={icon} data-icon="inline-start" className="size-4 fill-current" />
                {name}
              </GuideLink>
            );
          })}
        </div>
      </dialog>
    </>
  );
}
