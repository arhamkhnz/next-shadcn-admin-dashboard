import { cn } from "cn";

import { rootUser } from "@/data/users";
import { getInitials } from "@/lib/utils";

export function PreviewAvatar({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "bg-muted text-muted-foreground relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-full",
        "after:border-border text-sm after:absolute after:inset-0 after:rounded-full after:border",
        "after:mix-blend-darken dark:after:mix-blend-lighten",
        className,
      )}
    >
      {getInitials(rootUser.name)}
      {/* biome-ignore lint/performance/noImgElement: Keep this small remote avatar entirely static. */}
      <img
        src={rootUser.avatar}
        alt=""
        width={32}
        height={32}
        loading="lazy"
        className="absolute inset-0 size-full object-cover"
      />
    </span>
  );
}
