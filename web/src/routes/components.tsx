import { createRoute } from "@tanstack/react-router";

import { ComponentsPage } from "@/pages/components-page";
import { rootRoute } from "@/routes/root";

export const componentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/components",
  component: ComponentsPage,
});
