import type { ReactNode } from "react";

import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type PreviewCardProps = {
  title: string;
  description: string;
  actions: ReactNode;
  children: ReactNode;
};

export function PreviewCard({ title, description, actions, children }: PreviewCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="leading-none">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        <CardAction className="flex items-center gap-2">{actions}</CardAction>
      </CardHeader>
      {children}
    </Card>
  );
}

export function PreviewAction({ icon: Icon, children }: { icon?: LucideIcon; children: string }) {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      tabIndex={-1}
      aria-disabled="true"
      className="cursor-pointer has-data-[icon=inline-start]:pl-2.5"
    >
      {Icon && <Icon aria-hidden data-icon="inline-start" />}
      {children}
    </Button>
  );
}
