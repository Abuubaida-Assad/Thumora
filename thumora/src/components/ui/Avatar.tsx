import { cn } from "../../lib/cn";

interface AvatarProps {
  initials: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-16 w-16 text-xl",
};

export function Avatar({ initials, src, size = "md", className }: AvatarProps) {
  if (src) {
    return (
      <img
        src={src}
        alt="Avatar"
        className={cn("rounded-full object-cover", sizeMap[size], className)}
      />
    );
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] font-bold text-white",
        sizeMap[size],
        className
      )}
    >
      {initials.slice(0, 2).toUpperCase()}
    </div>
  );
}
