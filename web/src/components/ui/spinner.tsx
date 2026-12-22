import { SpinnerIcon } from "@coolicons/react/line/round";
import type React from "react";
import { cn } from "@/lib/utils";

export function Spinner({
  className,
  ...props
}: React.ComponentProps<typeof SpinnerIcon>): React.ReactElement {
  return (
    <SpinnerIcon
      aria-label="Loading"
      className={cn("animate-spin", className)}
      role="status"
      {...props}
    />
  );
}
