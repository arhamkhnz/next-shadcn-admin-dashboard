import { siNextdotjs, siReact, siShadcnui, siTailwindcss, siTanstack, siTypescript } from "simple-icons";

import { SimpleIcon } from "@/components/simple-icon";

const technologies = [
  { name: "Next.js", icon: siNextdotjs },
  { name: "TanStack", icon: siTanstack },
  { name: "React", icon: siReact },
  { name: "TypeScript", icon: siTypescript },
  { name: "Tailwind CSS", icon: siTailwindcss },
  { name: "shadcn/ui", icon: siShadcnui },
];

export function TechStack() {
  return (
    <ul
      id="tech-stack"
      aria-label="Technologies across Studio Admin editions"
      className="text-muted-foreground grid grid-cols-2 gap-x-6 gap-y-4 justify-self-center py-10 text-sm font-medium min-[28rem]:grid-cols-3 sm:py-12 md:flex lg:gap-14 lg:text-base"
    >
      {technologies.map(({ name, icon }) => (
        <li className="flex items-center gap-2 whitespace-nowrap" key={name}>
          <SimpleIcon icon={icon} aria-hidden className="fill-current" />
          {name}
        </li>
      ))}
    </ul>
  );
}
