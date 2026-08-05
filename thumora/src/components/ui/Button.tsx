import { motion } from "framer-motion";
import type { ReactNode, MouseEvent } from "react";
import { cn } from "../../lib/cn";

interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost" | "white";
  size?: "sm" | "md" | "lg";
  href?: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
}

const variantStyles: Record<string, string> = {
  primary:
    "bg-[#2563EB] text-white hover:bg-[#3B82F6] shadow-[0_0_20px_rgba(37,99,235,0.25)] hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] border border-[#2563EB]",
  secondary:
    "border border-white/20 text-white hover:border-[#3B82F6]/50 hover:bg-white/[0.03]",
  ghost: "text-white/70 hover:text-white hover:bg-white/[0.05]",
  white:
    "bg-white text-[#050816] hover:bg-white/90 shadow-[0_4px_24px_rgba(255,255,255,0.1)]",
};

const sizeStyles: Record<string, string> = {
  sm: "h-9 px-4 text-sm gap-1.5",
  md: "h-11 px-6 text-sm gap-2",
  lg: "h-13 px-8 text-base gap-2.5",
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  icon,
  children,
  className,
  disabled,
  onClick,
  type = "button",
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-[14px] font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]/50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const content = (
    <>
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={classes}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      disabled={disabled}
      onClick={onClick}
      type={type}
    >
      {content}
    </motion.button>
  );
}
