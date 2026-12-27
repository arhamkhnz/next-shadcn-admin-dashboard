import { siBaseui, siNextdotjs, siRadixui, siReact, siTanstack } from "simple-icons";

import { APP_CONFIG } from "@/config/app-config";

// Frame the cutouts inside the original icons so the tile supplies the outer shape.
const next = {
  name: "Next.js",
  icon: siNextdotjs,
  color: "bg-foreground text-background",
  viewBox: "4 4 16 16",
};
const tanstack = {
  name: "TanStack",
  icon: siTanstack,
  color: "bg-amber-300 text-neutral-950",
  viewBox: "5.5 2.5 13 18",
};
const radix = { name: "Radix UI", icon: siRadixui, color: "bg-violet-500 text-white" };
const base = { name: "Base UI", icon: siBaseui, color: "bg-lime-300 text-neutral-950" };
const aria = { name: "React Aria", icon: siReact, color: "bg-blue-500 text-white" };

export const editions = [
  {
    id: "radix",
    framework: next,
    library: radix,
    repository: APP_CONFIG.repository,
  },
  {
    id: "base",
    framework: next,
    library: base,
    repository: "https://github.com/arhamkhnz/next-shadcn-admin-dashboard-baseui",
  },
  {
    id: "aria",
    framework: next,
    library: aria,
    repository: "https://github.com/arhamkhnz/next-shadcn-admin-dashboard-aria",
  },
  {
    id: "tanstack",
    framework: tanstack,
    library: base,
    repository: "https://github.com/arhamkhnz/tanstack-shadcn-admin-dashboard",
  },
];

export type Technology = (typeof editions)[number]["framework" | "library"];
