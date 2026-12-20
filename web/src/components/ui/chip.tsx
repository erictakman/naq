import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { VariantProps } from "class-variance-authority";
import type React from "react";
import { cn } from "@/lib/utils";
import { chipVariants } from "@/components/ui/chip-variants";

/**
 * Courier chip: a non-interactive label (a tag, a status, an access level).
 * Badge is the small count/marker; Chip is the word-sized label next to content.
 */

export interface ChipProps extends useRender.ComponentProps<"span"> {
  variant?: VariantProps<typeof chipVariants>["variant"];
  shape?: VariantProps<typeof chipVariants>["shape"];
  size?: VariantProps<typeof chipVariants>["size"];
}

export function Chip({
  className,
  variant,
  shape,
  size,
  render,
  ...props
}: ChipProps): React.ReactElement {
  const defaultProps = {
    className: cn(chipVariants({ variant, shape, size }), className),
    "data-slot": "chip",
  };

  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(defaultProps, props),
    render,
  });
}
