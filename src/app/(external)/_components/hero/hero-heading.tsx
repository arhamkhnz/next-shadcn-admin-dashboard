"use client";

import { type DOMAttributes, useEffect, useRef, useState } from "react";

import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { getEventProps } from "@/lib/analytics";

import { editions, type Technology, TechnologyIcon } from "../editions/edition-options";
import styles from "./hero-heading.module.css";

const frameworks = [...new Set(editions.map((edition) => edition.framework))];
const libraries = [...new Set(editions.map((edition) => edition.library))];
const rotationDelay = 3200;

const tileClassName = `grid size-[0.82em] flex-none place-items-center rounded-[24%] p-[0.11em]
  inset-ring-1 inset-ring-foreground/9 shadow-[0_0.035em_0.08em] shadow-foreground/8`;

// Balance the shortest and longest names while keeping the prefix and logo stationary.
const stackClassName = `flex h-auto w-full cursor-pointer gap-[0.2em] rounded-[0.2em] border-0 p-0 ps-[0.42em]
  [font:inherit] transition-shadow hover:bg-transparent hover:text-inherit dark:hover:bg-transparent
  active:not-aria-[haspopup]:translate-y-0 any-pointer-coarse:min-h-11`;

function StackOption({ tech, active }: { tech: Technology; active: boolean }) {
  const { name, color } = tech;
  const isFramework = "viewBox" in tech;

  return (
    <span
      className={cn(
        "col-start-1 row-start-1 flex items-center gap-[0.2em]",
        (name === "Next.js" || name === "Base UI" || name === "UI SDK") && "tracking-[-0.021em]",
        (name === "TanStack" || name === "React Aria") && "tracking-[-0.059em]",
        !active && styles.inactive,
      )}
    >
      <span className={cn(tileClassName, color, styles.icon)}>
        <TechnologyIcon tech={tech} />
      </span>{" "}
      <span className={styles.label}>
        {name}
        {!isFramework && "."}
      </span>
    </span>
  );
}

export function HeroHeading() {
  const heading = useRef<HTMLHeadingElement>(null);
  const [index, setIndex] = useState(0);
  const [canRotate, setCanRotate] = useState(false);
  const [interaction, setInteraction] = useState<"pointer" | "keyboard" | null>(null);
  const { framework, library, repository } = editions[index];
  const label = `${framework.name} with ${library.name}`;
  const alternateIndex = editions.findIndex((edition) => edition.framework !== framework);

  const endPress = () => {
    if (interaction === "pointer") setInteraction(null);
  };
  const rotationEvents: DOMAttributes<HTMLElement> = {
    onPointerDown: () => setInteraction("pointer"),
    onPointerUp: endPress,
    onPointerCancel: endPress,
    onPointerLeave: endPress,
    onFocus: (event) => {
      if (event.currentTarget.matches(":focus-visible")) setInteraction("keyboard");
    },
    onKeyDown: () => setInteraction("keyboard"),
    onBlur: () => setInteraction((current) => (current === "keyboard" ? null : current)),
  };

  useEffect(() => {
    const element = heading.current;
    if (!element) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;

    function updateRotation() {
      setCanRotate(inView && !document.hidden && !motion.matches);
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateRotation();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", updateRotation);
    motion.addEventListener("change", updateRotation);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateRotation);
      motion.removeEventListener("change", updateRotation);
    };
  }, []);

  useEffect(() => {
    if (!canRotate || interaction) return;

    // Step back so the first automatic change shows TanStack alongside Base UI.
    const timer = window.setTimeout(() => {
      setIndex((index + editions.length - 1) % editions.length);
    }, rotationDelay);
    return () => window.clearTimeout(timer);
  }, [canRotate, index, interaction]);

  return (
    <h1
      ref={heading}
      id="hero-title"
      className="text-foreground/96 text-[min((100vw-2rem)/10.5,3.125rem)] leading-[1.09] font-[615] tracking-[-0.045em] sm:text-[min(7.8vw,5rem)]"
      aria-label={`An admin dashboard built with ${framework.name} and ${library.name}.`}
    >
      <span className="flex items-center justify-center gap-[0.2em] whitespace-nowrap">
        An admin{" "}
        <Tooltip>
          <TooltipTrigger asChild>
            <a
              {...rotationEvents}
              {...getEventProps("GitHub Clicked", { source: "Landing Page - Hero", edition: editions[index].label })}
              href={repository}
              target="_blank"
              rel="noreferrer"
              className={cn(
                tileClassName,
                "bg-foreground focus-visible:outline-ring focus-visible:outline-2 focus-visible:outline-offset-4",
                "any-pointer-coarse:relative any-pointer-coarse:after:absolute any-pointer-coarse:after:top-1/2",
                "any-pointer-coarse:after:inset-x-[min(0px,50%-1.375rem)] any-pointer-coarse:after:-translate-y-1/2",
                "any-pointer-coarse:after:h-[min(1.09em,2.75rem)]",
              )}
            >
              <span className="sr-only">View {label} on GitHub</span>
              <span aria-hidden className="bg-background size-[87%] rounded-full" />
            </a>
          </TooltipTrigger>
          <TooltipContent side="bottom" sideOffset={10}>
            {label} on GitHub
          </TooltipContent>
        </Tooltip>{" "}
        dashboard
      </span>{" "}
      <Button
        {...rotationEvents}
        type="button"
        variant="ghost"
        className={stackClassName}
        aria-label={`built with ${framework.name}. Switch framework`}
        disabled={alternateIndex === -1}
        onClick={() => setIndex(alternateIndex)}
      >
        <span>built with</span>{" "}
        <span className="grid items-center justify-items-start" aria-hidden>
          {frameworks.map((tech) => (
            <StackOption key={tech.name} tech={tech} active={framework === tech} />
          ))}
        </span>
      </Button>{" "}
      <Button
        {...rotationEvents}
        type="button"
        variant="ghost"
        className={stackClassName}
        aria-label={`and ${library.name}. Show next edition`}
        onClick={() => setIndex((index + 1) % editions.length)}
      >
        <span>and</span>{" "}
        <span className="grid items-center justify-items-start" aria-hidden>
          {libraries.map((tech) => (
            <StackOption key={tech.name} tech={tech} active={library === tech} />
          ))}
        </span>
      </Button>
    </h1>
  );
}
