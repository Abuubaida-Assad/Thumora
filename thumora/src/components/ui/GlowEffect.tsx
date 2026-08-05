import { motion } from "framer-motion";
import { cn } from "../../lib/cn";

interface GlowEffectProps {
  color?: "blue" | "blue-light";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap: Record<string, string> = {
  sm: "w-64 h-64",
  md: "w-96 h-96",
  lg: "w-[500px] h-[500px]",
  xl: "w-[800px] h-[800px]",
};

const colorMap: Record<string, string> = {
  blue: "from-[#2563EB]/20 via-[#2563EB]/10 to-transparent",
  "blue-light": "from-[#60A5FA]/20 via-[#60A5FA]/10 to-transparent",
};

export function GlowEffect({
  color = "blue",
  size = "lg",
  className,
}: GlowEffectProps) {
  return (
    <motion.div
      className={cn(
        "pointer-events-none absolute rounded-full bg-gradient-to-b blur-3xl",
        sizeMap[size],
        colorMap[color],
        className
      )}
      animate={{ scale: [1, 1.05, 1], opacity: [0.6, 0.8, 0.6] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
