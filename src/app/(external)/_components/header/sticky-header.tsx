"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

import { cn } from "cn";

export function StickyHeader({ children }: { children: ReactNode }) {
  const marker = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Let Next.js suspend smooth anchor scrolling during route changes.
    const root = document.documentElement;
    root.dataset.scrollBehavior = "smooth";
    return () => root.removeAttribute("data-scroll-behavior");
  }, []);

  useEffect(() => {
    if (!marker.current) return;

    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(marker.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={marker} aria-hidden className="pointer-events-none -mb-4 h-4" />
      {/* Reserve the expanded height so compacting the header never moves the page. */}
      <div className="pointer-events-none sticky top-0 z-40 md:min-h-21">
        <header
          className={cn(
            "bg-background/90 pointer-events-auto flex h-17 items-center border-b backdrop-blur-xl",
            "transition-[height,border-color,box-shadow] duration-200 ease-out motion-reduce:transition-none",
            scrolled ? "border-border/70 shadow-sm shadow-black/5" : "border-transparent md:h-21",
          )}
        >
          {children}
        </header>
      </div>
    </>
  );
}
