import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

interface CardProps {
  children: ReactNode;
  padding?: "default" | "lg" | "none";
  hover?: boolean;
  className?: string;
  as?: "div" | "button";
  onClick?: () => void;
}

const paddingStyles: Record<string, string> = {
  default: "p-6",
  lg: "p-8",
  none: "p-0",
};

export function Card({
  children,
  padding = "default",
  hover = false,
  className,
  as = "div",
  onClick,
}: CardProps) {
  const classes = cn(
    "bg-[#111827] border border-white/[0.08] rounded-[20px] overflow-hidden",
    paddingStyles[padding],
    hover &&
      "transition-all duration-300 hover:border-[#2563EB]/30 hover:shadow-[0_0_30px_rgba(37,99,235,0.1)]",
    className
  );

  if (as === "button") {
    return (
      <motion.button
        className={cn(classes, "w-full text-left cursor-pointer")}
        whileHover={hover ? { y: -4 } : undefined}
        onClick={onClick}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <motion.div
      className={classes}
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
