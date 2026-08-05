import SkeletonLib from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { cn } from "../../lib/cn";

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  borderRadius?: string;
  className?: string;
}

export function Skeleton({
  width,
  height = "1rem",
  borderRadius = "8px",
  className,
}: SkeletonProps) {
  return (
    <SkeletonLib
      width={width}
      height={height}
      borderRadius={borderRadius}
      baseColor="#1E293B"
      highlightColor="#334155"
      className={cn(className)}
    />
  );
}
