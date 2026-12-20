import { getRouteApi } from "@tanstack/react-router";

import {
  EventPlanner,
  type StatusFilter,
} from "@/components/blocks/events/event-planner";
import type { EventsSearch } from "@/routes/events";

const routeApi = getRouteApi("/events");

export function EventsPage() {
  const search = routeApi.useSearch();
  const navigate = routeApi.useNavigate();

  // Typing and filtering replace the current history entry. Opening an event
  // pushes one, so the back button closes the details dialog.
  function updateSearch(next: Partial<EventsSearch>, replace = true) {
    void navigate({ search: (prev) => ({ ...prev, ...next }), replace });
  }

  function handleStatusFilterChange(status: StatusFilter) {
    if (status === "All") {
      updateSearch({ status: undefined });
      return;
    }

    updateSearch({ status });
  }

  return (
    <main className="flex min-h-svh justify-center px-6 py-16 sm:items-center">
      <EventPlanner
        query={search.q ?? ""}
        onQueryChange={(q) => updateSearch({ q: q || undefined })}
        statusFilter={search.status ?? "All"}
        onStatusFilterChange={handleStatusFilterChange}
        selectedEventId={search.event ?? null}
        onSelectedEventIdChange={(id) =>
          updateSearch({ event: id ?? undefined }, id === null)
        }
      />
    </main>
  );
}
