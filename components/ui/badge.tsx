import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:     "bg-red-50 text-red-700 border border-red-200",
        secondary:   "bg-slate-100 text-slate-600 border border-slate-200",
        success:     "bg-green-50 text-green-700 border border-green-200",
        warning:     "bg-amber-50 text-amber-700 border border-amber-200",
        info:        "bg-blue-50 text-blue-700 border border-blue-200",
        outline:     "border border-slate-200 text-slate-600 bg-white",
        destructive: "bg-red-100 text-red-800 border border-red-300",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export function BloodGroupBadge({
  group,
  className,
  selected,
  dim,
  onClick,
}: {
  group: string;
  className?: string;
  selected?: boolean;
  dim?: boolean;
  onClick?: () => void;
}) {
  return (
    <span
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center w-12 h-12 rounded-full text-sm font-bold border-2 transition-all duration-200",
        selected
          ? "bg-red-600 text-white border-red-600 shadow-md shadow-red-200"
          : dim
          ? "bg-slate-50 border-slate-200 text-slate-300"
          : "bg-white text-slate-800 border-slate-200 hover:border-red-400 hover:text-red-600 hover:bg-red-50 cursor-pointer",
        className
      )}
    >
      {group}
    </span>
  );
}
