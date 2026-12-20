import { ShowcasePage } from "@/components/blocks/showcase/showcase-page";
import { ToastProvider } from "@/components/ui/toast";

// Toasts need a provider above the buttons that raise them. It lives here,
// not in main.tsx, until the app itself starts using toasts.
export function ComponentsPage() {
  return (
    <ToastProvider>
      <ShowcasePage />
    </ToastProvider>
  );
}
