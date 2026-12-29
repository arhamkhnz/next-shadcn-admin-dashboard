import { Droplet, GlassWater, ScanHeart, Wind } from "lucide-react";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function KpiStrip() {
  return (
    <section
      aria-label="Daily health summary"
      className="bg-border ring-foreground/10 col-span-full grid grid-cols-2 gap-px overflow-hidden rounded-xl ring-1 @4xl:col-span-4"
    >
      <Card size="sm" className="min-h-32 rounded-none ring-0">
        <CardHeader>
          <div className="bg-muted text-foreground flex h-7 w-fit items-center gap-1.5 rounded-md px-2">
            <ScanHeart aria-hidden className="size-4 text-red-500 dark:text-red-400" />
            <Separator orientation="vertical" className="my-2" />
            <span className="text-foreground/75 text-xs">8:15 AM</span>
          </div>
        </CardHeader>
        <CardContent className="mt-auto">
          <dl className="grid gap-1">
            <dt className="text-muted-foreground text-xs">Blood pressure</dt>
            <dd className="text-lg/none tracking-tight">
              118/76 <span className="text-muted-foreground text-xs tracking-normal">mmHg</span>
            </dd>
          </dl>
        </CardContent>
      </Card>

      <Card size="sm" className="min-h-32 rounded-none ring-0">
        <CardHeader>
          <div className="bg-muted text-foreground flex h-7 w-fit items-center gap-1.5 rounded-md px-2">
            <Wind aria-hidden className="size-4 text-violet-600 dark:text-violet-400" />
            <Separator orientation="vertical" className="my-2" />
            <span className="text-foreground/75 text-xs">7:04 AM</span>
          </div>
        </CardHeader>
        <CardContent className="mt-auto">
          <dl className="grid gap-1">
            <dt className="text-muted-foreground text-xs">Blood oxygen</dt>
            <dd className="text-lg/none tracking-tight">
              98<span className="text-muted-foreground text-xs tracking-normal">%</span>
            </dd>
          </dl>
        </CardContent>
      </Card>

      <Card size="sm" className="min-h-32 rounded-none ring-0">
        <CardHeader>
          <div className="bg-muted text-foreground flex h-7 w-fit items-center gap-1.5 rounded-md px-2">
            <Droplet aria-hidden className="size-4 text-orange-600 dark:text-orange-400" />
            <Separator orientation="vertical" className="my-2" />
            <span className="text-foreground/75 text-xs">7:30 AM</span>
          </div>
        </CardHeader>
        <CardContent className="mt-auto">
          <dl className="grid gap-1">
            <dt className="text-muted-foreground text-xs">Glucose</dt>
            <dd className="text-lg/none tracking-tight">
              92 <span className="text-muted-foreground text-xs tracking-normal">mg/dL</span>
            </dd>
          </dl>
        </CardContent>
      </Card>

      <Card size="sm" className="min-h-32 rounded-none ring-0">
        <CardHeader>
          <div className="bg-muted text-foreground flex h-7 w-fit items-center gap-1.5 rounded-md px-2">
            <GlassWater aria-hidden className="size-4 text-blue-600 dark:text-blue-400" />
            <Separator orientation="vertical" className="my-2" />
            <span className="text-foreground/75 text-xs">1:20 PM</span>
          </div>
        </CardHeader>
        <CardContent className="mt-auto">
          <dl className="grid gap-1">
            <dt className="text-muted-foreground text-xs">Water intake</dt>
            <dd className="text-lg/none tracking-tight">
              1.8 <span className="text-muted-foreground text-xs tracking-normal">L</span>
            </dd>
          </dl>
        </CardContent>
      </Card>
    </section>
  );
}
