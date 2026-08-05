import { forwardRef } from "react";
import type { TextareaHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  maxChars?: number;
  currentChars?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, maxChars, currentChars = 0, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="mb-1.5 block text-sm font-medium text-[#94A3B8]">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={cn(
            "w-full min-h-[120px] resize-y rounded-[14px] border bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-all duration-200 focus:outline-none",
            error
              ? "border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500/30"
              : "border-white/[0.08] focus:border-[#2563EB]/50 focus:ring-1 focus:ring-[#2563EB]/30",
            className
          )}
          {...props}
        />
        <div className="mt-1.5 flex items-center justify-between">
          {error ? (
            <p className="text-xs text-red-400">{error}</p>
          ) : (
            <span />
          )}
          {maxChars && (
            <span
              className={cn(
                "text-xs",
                currentChars > maxChars ? "text-red-400" : "text-white/30"
              )}
            >
              {currentChars}/{maxChars}
            </span>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
