import { SimpleIcon } from "@/components/simple-icon";

import type { Technology } from "./edition-options";

export function TechnologyIcon({ tech }: { tech: Technology }) {
  if ("viewBox" in tech) {
    return (
      <svg aria-hidden viewBox={tech.viewBox} className="size-auto h-full fill-current">
        {/* Invert the icon cutout so the tile supplies the background. */}
        <path fillRule="evenodd" d={`M0 0H24V24H0Z ${tech.icon.path}`} />
      </svg>
    );
  }

  return <SimpleIcon icon={tech.icon} aria-hidden className="size-full fill-current" />;
}
