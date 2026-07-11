import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "peer w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 pt-6 pb-2 text-sm text-foreground outline-none transition-colors placeholder:text-transparent focus:border-violet-400/60",
        className
      )}
      placeholder=" "
      {...props}
    />
  )
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "peer w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 pt-6 pb-2 text-sm text-foreground outline-none transition-colors placeholder:text-transparent focus:border-violet-400/60",
        className
      )}
      placeholder=" "
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
