import { cn } from "cn";

import { buttonVariants } from "@/components/ui/button";

export const previewCardClassName =
  "bg-card text-card-foreground ring-foreground/10 flex flex-col gap-4 overflow-hidden rounded-xl py-4 text-sm ring-1";

export const previewActionClassName = cn(buttonVariants({ variant: "outline", size: "sm" }), "cursor-pointer");
