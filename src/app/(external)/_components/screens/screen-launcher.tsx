"use client";

import { useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { type ScreenIconName, screenCount, screenGroups } from "@/config/screen";
import { getEventProps } from "@/lib/analytics";

type Stack = readonly [left: ScreenIconName, center: ScreenIconName, right: ScreenIconName];

const featured: Stack[] = [
  ["finance", "chat", "analytics"],
  ["mail", "finance", "default"],
  ["tasks", "products", "ecommerce"],
  ["kanban", "logistics", "profile"],
  ["signup-split", "mail", "pos"],
];

function MiniApp({ icon, className }: { icon: ScreenIconName; className: string }) {
  return (
    <Image
      src={`/screen-illustrations/${icon}.svg`}
      alt=""
      width={64}
      height={64}
      unoptimized
      draggable={false}
      className={cn(
        "from-card to-muted ring-foreground/10 relative shrink-0 rounded-[24%] bg-linear-to-b",
        "from-35% shadow-sm ring-1 motion-safe:transition-transform motion-safe:duration-200",
        className,
      )}
    />
  );
}

function ScreenLinks() {
  return (
    <div className="grid w-full max-w-5xl grid-cols-4 gap-y-6 self-center sm:grid-cols-7 sm:gap-y-8 lg:gap-y-10">
      {screenGroups.map(({ name: group, screens }) => (
        <ul key={group} aria-label={group} className="contents">
          {screens.map((screen) => {
            const { name, href, icon } = screen;
            const label = "label" in screen ? screen.label : name;
            const isAuth = href.startsWith("/auth/");
            const accessibleName = name.toLowerCase().includes(label.toLowerCase()) ? name : `${label} — ${name}`;

            return (
              <li key={href}>
                <Link
                  href={href}
                  prefetch={false}
                  aria-label={label === name ? undefined : accessibleName}
                  {...getEventProps("Screen Clicked", { source: "Landing Page - Screens", screen: name, group })}
                  className="group/app focus-visible:outline-ring mx-auto flex w-fit min-w-12 flex-col items-center gap-2 rounded-xl text-center focus-visible:outline-2 focus-visible:outline-offset-4 lg:gap-3"
                >
                  <MiniApp
                    icon={icon}
                    className="size-12 motion-safe:group-hover/app:-translate-y-1 motion-safe:group-hover/app:scale-110 motion-safe:group-focus-visible/app:-translate-y-1 motion-safe:group-focus-visible/app:scale-110 motion-safe:group-active/app:scale-95 md:size-14 lg:size-18"
                  />
                  <span
                    className={cn(
                      "text-foreground/85 group-hover/app:text-foreground group-focus-visible/app:text-foreground",
                      "text-[0.6875rem] leading-4 font-medium tracking-tight text-balance min-[24rem]:text-xs",
                      "md:text-[0.8125rem] md:leading-5 lg:text-[0.9375rem]",
                      isAuth && "max-[24rem]:max-w-11",
                    )}
                  >
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}

export function ScreenLauncher() {
  const [index, setIndex] = useState(0);
  const [left, center, right] = featured[index];

  return (
    <>
      <h2
        id="screens"
        aria-label={`Explore ${screenCount} screens`}
        className="flex scroll-mt-12 items-center justify-center gap-2 text-[clamp(1.25rem,7.6vw,2.75rem)] leading-none font-semibold tracking-tighter whitespace-nowrap sm:gap-3"
      >
        Explore{" "}
        <Button
          type="button"
          variant="ghost"
          aria-label="Show another set of screen icons"
          onClick={() => setIndex((current) => (current + 1) % featured.length)}
          className="focus-visible:ring-ring relative h-[1.1em] min-h-11 w-[2.14em] cursor-pointer border-0 p-0 [font:inherit] hover:bg-transparent active:not-aria-[haspopup]:translate-y-0 dark:hover:bg-transparent"
        >
          <MiniApp icon={left} className="absolute left-0 size-[0.85em] -rotate-12" />
          <MiniApp icon={right} className="absolute right-0 size-[0.85em] rotate-12" />
          <MiniApp key={center} icon={center} className="motion-safe:animate-in motion-safe:zoom-in-90 size-[1.04em]" />
        </Button>{" "}
        {screenCount} screens
      </h2>
      <ScreenLinks />
    </>
  );
}
