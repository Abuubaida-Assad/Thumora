import { cn } from "../../lib/cn";

interface LoaderProps {
  size?: "sm" | "md" | "lg";
  text?: string;
  className?: string;
}

const sizeMap = {
  sm: "h-4 w-4 border-2",
  md: "h-8 w-8 border-[3px]",
  lg: "h-12 w-12 border-4",
};

export function Loader({ size = "md", text, className }: LoaderProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-3", className)}>
      <div
        className={cn(
          "animate-spin rounded-full border-t-[#3B82F6] border-r-transparent border-b-transparent border-l-transparent",
          sizeMap[size]
        )}
      />
      {text && <p className="text-sm text-[#94A3B8]">{text}</p>}
    </div>
  );
}
