import { cva } from "class-variance-authority";

export const chipVariants = cva(
  "inline-flex shrink-0 items-center gap-1.5 font-ui font-medium whitespace-nowrap [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  {
    defaultVariants: {
      variant: "neutral",
      shape: "rounded",
      size: "default",
    },
    variants: {
      variant: {
        neutral: "bg-muted-foreground/10 text-muted-foreground",
        primary: "bg-error-muted text-primary",
        info: "bg-info-muted text-info-foreground",
        success: "bg-success-muted text-success-foreground",
        warning: "bg-warning-muted text-warning-foreground",
        error: "bg-error-muted text-error-foreground",
        // The "Invite only" / "Public" pill: a card-coloured lozenge.
        outline: "bg-card text-foreground ring-1 ring-border ring-inset",
      },
      shape: {
        rounded: "rounded-[12px]",
        pill: "rounded-full",
      },
      size: {
        default: "px-3 py-1.5 text-xs leading-4",
        sm: "px-2 py-1 text-[11px] leading-3.5",
      },
    },
  }
);
