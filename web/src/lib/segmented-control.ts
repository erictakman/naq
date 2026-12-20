import { cva } from "class-variance-authority";

export type SegmentedControlSize = "default" | "lg" | "sm";

export const segmentedControlItemSizeClassNames: Record<
  SegmentedControlSize,
  string
> = {
  default: "h-8 px-[calc(--spacing(3)-1px)]",
  lg: "h-9 px-[calc(--spacing(3.5)-1px)]",
  sm: "h-7 px-[calc(--spacing(2.5)-1px)]",
};

export const segmentedControlRootClassName =
  "relative z-0 flex w-fit items-center justify-center rounded-field bg-muted p-1 inset-ring inset-ring-border";

export const segmentedControlItemLayoutClassName =
  "gap-1.5 [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0";

export const segmentedControlItemVariants = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control border border-transparent font-ui text-base font-medium whitespace-nowrap text-muted-foreground outline-2 outline-transparent transition-[outline-color] select-none hover:bg-transparent hover:text-foreground focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-64 data-disabled:pointer-events-none data-disabled:opacity-64 sm:text-sm",
    segmentedControlItemLayoutClassName,
  ],
  {
    defaultVariants: {
      size: "default",
    },
    variants: {
      size: segmentedControlItemSizeClassNames,
      state: {
        checked:
          "data-checked:bg-card data-checked:text-foreground data-checked:shadow-bevel dark:data-checked:bg-input",
        current:
          "aria-[current=page]:bg-card aria-[current=page]:text-foreground aria-[current=page]:shadow-bevel dark:aria-[current=page]:bg-input",
        pressed:
          "data-pressed:bg-card data-pressed:text-foreground data-pressed:shadow-bevel dark:data-pressed:bg-input",
      },
    },
  }
);
