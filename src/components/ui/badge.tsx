import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "font-pixel inline-flex items-center border-2 px-2.5 py-1 text-[0.68rem]",
  {
    variants: {
      variant: {
        default: "border-[#355427] bg-[#7db047] text-[#13200d]",
        secondary: "border-[#5b4422] bg-[#c69a52] text-[#1f1407]",
        destructive: "border-[#4a1713] bg-[#b54330] text-[#fff2e7]",
        outline: "border-[#496135] bg-[#1e2b18] text-[#edf5d8]",
        glow: "border-[#355427] bg-[#b4e46d] text-[#13200d]",
        cyan: "border-[#1f5c57] bg-[#66c4b4] text-[#0b1c1a]",
        emerald: "border-[#2e5e2a] bg-[#71c067] text-[#0e1e0d]",
        amber: "border-[#6a4a1d] bg-[#d4a956] text-[#241506]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
