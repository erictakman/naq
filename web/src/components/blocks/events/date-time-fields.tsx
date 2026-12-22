"use client";

import * as React from "react";
import { CalendarIcon, ClockIcon } from "@coolicons/react/line/round";

import WheelList from "@/components/lab/inertial-wheel-list";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverPopup, PopoverTrigger } from "@/components/ui/popover";
import {
  DATE_PRESETS,
  formatDateValue,
  formatTimeValue,
  fromDateValue,
  TIME_LABELS,
  TIME_VALUES,
  timeIndex,
  toDateValue,
} from "@/lib/date-time";
import { cn } from "@/lib/utils";

// The two halves of "date & time" for the create/edit event forms.
//
// Both are a button that says what is currently set plus a popover that changes
// it: a coss Calendar with the same presets the command palette offers, and the
// inertial wheel for the time - a fifteen-minute grid is a drum, not a text
// field, and the wheel commits when its snap settles.
//
// Values stay plain strings on the draft; see @/lib/date-time.

const TRIGGER =
  "flex min-h-9 w-full items-center gap-2 rounded-lg border border-input bg-background px-[calc(--spacing(3)-1px)] text-left text-sm text-foreground shadow-xs/5 ring-ring/24 transition-shadow outline-none focus-visible:border-ring focus-visible:ring-[3px] sm:min-h-8 dark:bg-input/32";

export function DateField({
  className,
  label = "Date",
  onValueChange,
  value,
}: {
  className?: string;
  label?: string;
  onValueChange: (value: string) => void;
  value: string;
}): React.ReactElement {
  const [open, setOpen] = React.useState(false);
  const selected = fromDateValue(value);

  function commit(next: string) {
    onValueChange(next);
    setOpen(false);
  }

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger
        aria-label={value ? `${label}: ${formatDateValue(value)}` : label}
        className={cn(TRIGGER, className)}
      >
        <CalendarIcon className="size-3.5 shrink-0 text-muted-foreground" />
        <span
          className={cn("truncate", value === "" && "text-muted-foreground/72")}
        >
          {value === "" ? "Pick a date" : formatDateValue(value)}
        </span>
      </PopoverTrigger>
      {/* The popup pads itself down to p-2 once it sees a calendar inside. */}
      <PopoverPopup align="start">
        <div className="flex flex-col">
          <div className="flex flex-wrap gap-1 pb-2">
            {DATE_PRESETS.map((preset) => (
              <button
                className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-foreground outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
                key={preset.value}
                onClick={() => commit(preset.date)}
                title={preset.hint}
                type="button"
              >
                {preset.value}
              </button>
            ))}
          </div>
          <Calendar
            defaultMonth={selected}
            mode="single"
            onSelect={(date: Date | undefined) => {
              if (date) {
                commit(toDateValue(date));
              }
            }}
            selected={selected}
          />
        </div>
      </PopoverPopup>
    </Popover>
  );
}

export function TimeField({
  className,
  label,
  onValueChange,
  value,
}: {
  className?: string;
  label: string;
  onValueChange: (value: string) => void;
  value: string;
}): React.ReactElement {
  const [open, setOpen] = React.useState(false);

  // The wheel reports every frame it moves; only a settled snap is a choice.
  const handleWheelState = React.useCallback(
    (state: { index: number; settled: boolean }) => {
      if (!state.settled) {
        return;
      }
      const next = TIME_VALUES[state.index];
      if (next && next !== value) {
        onValueChange(next);
      }
    },
    [onValueChange, value]
  );

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger
        aria-label={value ? `${label}: ${formatTimeValue(value)}` : label}
        className={cn(TRIGGER, className)}
      >
        <ClockIcon className="size-3.5 shrink-0 text-muted-foreground" />
        <span
          className={cn("truncate", value === "" && "text-muted-foreground/72")}
        >
          {value === "" ? "Pick a time" : formatTimeValue(value)}
        </span>
      </PopoverTrigger>
      <PopoverPopup align="start">
        <WheelList
          initialIndex={timeIndex(value)}
          items={TIME_LABELS}
          label={label}
          onStateChange={handleWheelState}
        />
      </PopoverPopup>
    </Popover>
  );
}
