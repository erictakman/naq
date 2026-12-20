// Date and time values for the create/edit event forms.
//
// Values stay plain strings on the draft: "YYYY-MM-DD" and 24-hour "HH:MM".

const DEFAULT_TIME_INDEX = 36; // 09:00

const pad = (value: number) => String(value).padStart(2, "0");

function twelveHour(hour: number): number {
  if (hour % 12 === 0) {
    return 12;
  }

  return hour % 12;
}

function meridiem(hour: number): "AM" | "PM" {
  if (hour < 12) {
    return "AM";
  }

  return "PM";
}

// Local parts, not toISOString: the calendar hands back local midnight, and in
// any timezone east of UTC that serialises as the day before.
export function toDateValue(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function fromDateValue(value: string): Date | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    return undefined;
  }

  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

export function addDays(offset: number): Date {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date;
}

const dateLabelFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
});

export function formatDateValue(value: string): string {
  const date = fromDateValue(value);
  if (!date) {
    return "";
  }

  return dateLabelFormatter.format(date);
}

export const DATE_PRESETS = [
  { value: "Today", offset: 0 },
  { value: "Tomorrow", offset: 1 },
  { value: "Next week", offset: 7 },
  { value: "Next month", offset: 30 },
].map((preset) => ({
  ...preset,
  hint: dateLabelFormatter.format(addDays(preset.offset)),
  date: toDateValue(addDays(preset.offset)),
}));

// Every quarter hour of the day. The wheel takes labels, so the value grid and
// the label grid are built together and indexed by position.
export const TIME_VALUES: string[] = [];
export const TIME_LABELS: string[] = [];
for (let minutes = 0; minutes < 24 * 60; minutes += 15) {
  const hour = Math.floor(minutes / 60);
  const minute = pad(minutes % 60);
  TIME_VALUES.push(`${pad(hour)}:${minute}`);
  TIME_LABELS.push(`${twelveHour(hour)}:${minute} ${meridiem(hour)}`);
}

export function formatTimeValue(value: string): string {
  const index = TIME_VALUES.indexOf(value);
  if (index !== -1) {
    return TIME_LABELS[index];
  }

  const match = /^(\d{1,2}):(\d{2})$/.exec(value);
  if (!match) {
    return "";
  }

  const hour = Number(match[1]);
  return `${twelveHour(hour)}:${match[2]} ${meridiem(hour)}`;
}

// The nearest quarter hour at or before the value - the wheel has to land
// somewhere even when the draft carries a time off the grid.
export function timeIndex(value: string): number {
  const exact = TIME_VALUES.indexOf(value);
  if (exact !== -1) {
    return exact;
  }

  const match = /^(\d{1,2}):(\d{2})$/.exec(value);
  if (!match) {
    return DEFAULT_TIME_INDEX;
  }

  const minutes = Number(match[1]) * 60 + Number(match[2]);
  return Math.min(Math.floor(minutes / 15), TIME_VALUES.length - 1);
}
