import { createRoute } from "@tanstack/react-router";

import { type EventStatus, eventStatuses } from "@/lib/events";
import { EventsPage } from "@/pages/events-page";
import { rootRoute } from "@/routes/root";

export type EventsSearch = {
  q?: string;
  status?: EventStatus;
  event?: string;
};

// An empty or non-string param is treated as absent.
function nonEmptyString(value: unknown): string | undefined {
  if (typeof value !== "string" || value === "") {
    return undefined;
  }

  return value;
}

// Search params come straight from the URL, so anything unexpected is dropped
// rather than trusted.
function parseEventsSearch(search: Record<string, unknown>): EventsSearch {
  const { q, status, event } = search;

  return {
    q: nonEmptyString(q),
    status: eventStatuses.find((value) => value === status),
    event: nonEmptyString(event),
  };
}

export const eventsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/events",
  validateSearch: parseEventsSearch,
  component: EventsPage,
});
