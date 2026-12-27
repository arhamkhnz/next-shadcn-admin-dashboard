"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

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
          data-scrolled={scrolled}
          className="bg-background/90 data-[scrolled=true]:border-border/70 pointer-events-auto flex h-17 items-center border-b border-transparent backdrop-blur-xl transition-[height,border-color,box-shadow] duration-200 ease-out data-[scrolled=true]:shadow-sm data-[scrolled=true]:shadow-black/5 motion-reduce:transition-none md:data-[scrolled=false]:h-21"
        >
          {children}
        </header>
      </div>
    </>
  );
}
