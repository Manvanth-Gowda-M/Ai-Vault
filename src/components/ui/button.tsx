import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "font-pixel inline-flex items-center justify-center gap-2 whitespace-nowrap border-[3px] text-xs transition-all duration-150 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border-[#2f6070] bg-gradient-to-b from-[#8ee4ff] to-[#4b87ab] text-[#08131c] shadow-[0_10px_24px_rgba(0,0,0,0.25)] hover:-translate-y-[1px]",
        destructive:
          "border-[#68302a] bg-gradient-to-b from-[#e49785] to-[#9e4437] text-[#fff2e7] shadow-[0_10px_24px_rgba(0,0,0,0.25)] hover:-translate-y-[1px]",
        outline:
          "border-[rgba(163,205,255,0.2)] bg-[linear-gradient(180deg,rgba(19,31,45,0.96),rgba(10,16,26,0.98))] text-[#eef5ff] shadow-[0_10px_24px_rgba(0,0,0,0.22)] hover:border-[#7fe7ff]",
        secondary:
          "border-[#7f6230] bg-gradient-to-b from-[#ffd47a] to-[#b48636] text-[#221405] shadow-[0_10px_24px_rgba(0,0,0,0.22)] hover:-translate-y-[1px]",
        ghost:
          "border-transparent bg-transparent text-[#eef5ff] hover:border-[rgba(163,205,255,0.2)] hover:bg-[rgba(15,24,36,0.7)]",
        link:
          "border-transparent bg-transparent p-0 text-[#7fe7ff] underline-offset-4 hover:underline",
        glow:
          "border-[#2d7c71] bg-gradient-to-b from-[#8bffe0] to-[#2dbf95] text-[#061711] shadow-[0_14px_28px_rgba(10,22,28,0.28)] hover:-translate-y-[2px]",
        glass:
          "border-[rgba(163,205,255,0.18)] bg-[linear-gradient(180deg,rgba(22,35,51,0.92),rgba(10,15,25,0.96))] text-[#eef5ff] shadow-[0_10px_24px_rgba(0,0,0,0.22)] hover:border-[#7fe7ff]",
      },
      size: {
        default: "min-h-10 px-4 py-2",
        sm: "min-h-9 px-3 py-1.5 text-[0.68rem]",
        lg: "min-h-12 px-6 py-3",
        xl: "min-h-14 px-8 py-4 text-sm",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
