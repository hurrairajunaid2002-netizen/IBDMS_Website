import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export function Input({ className, type, error, ...props }: InputProps) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-md border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors duration-200",
        "focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-400",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-slate-50",
        error
          ? "border-red-400 focus:ring-red-500/40"
          : "border-slate-200 hover:border-slate-300",
        className
      )}
      {...props}
    />
  );
}
