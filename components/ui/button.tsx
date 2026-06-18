"use client";

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40 disabled:pointer-events-none disabled:opacity-40 cursor-pointer select-none",
  {
    variants: {
      variant: {
        default:
          "bg-red-600 text-white hover:bg-red-700 shadow-sm hover:shadow-md",
        outline:
          "border border-border-strong text-text-primary bg-white hover:bg-surface hover:border-red-300",
        ghost:
          "text-text-secondary hover:text-text-primary hover:bg-surface-raised",
        destructive:
          "bg-red-50 text-red-700 border border-red-200 hover:bg-red-100",
        secondary:
          "bg-surface-raised text-text-primary border border-border hover:border-border-strong",
        link: "text-red-600 underline-offset-4 hover:underline p-0 h-auto",
        glass:
          "glass-card text-text-primary hover:border-red-200 hover:shadow-md",
      },
      size: {
        sm:      "h-8 px-3 text-xs rounded-md",
        default: "h-10 px-4 py-2",
        lg:      "h-11 px-6 text-base",
        xl:      "h-12 px-8 text-base font-semibold",
        icon:    "h-9 w-9",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { buttonVariants };
