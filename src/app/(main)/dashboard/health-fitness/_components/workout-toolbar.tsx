"use client";

import { useState } from "react";

import { format, parseISO } from "date-fns";
import { Calendar as CalendarIcon, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function WorkoutToolbar({ today }: { today: string }) {
  const [date, setDate] = useState(() => parseISO(today));
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline">
            <CalendarIcon data-icon="inline-start" />
            {format(date, "PPP")}
          </Button>
        </PopoverTrigger>
        <PopoverContent aria-label="Workout date" className="w-auto p-0">
          <Calendar
            mode="single"
            required
            defaultMonth={date}
            selected={date}
            onSelect={(day) => {
              setDate(day);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      <Button type="button" aria-disabled="true">
        <Plus data-icon="inline-start" />
        Log workout
      </Button>
    </div>
  );
}
