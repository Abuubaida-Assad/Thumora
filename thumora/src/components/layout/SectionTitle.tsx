import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Badge } from "../ui/Badge";
import { cn } from "../../lib/cn";

interface SectionTitleProps {
  badge?: string;
  badgeIcon?: ReactNode;
  title: ReactNode;
  description?: string;
  centered?: boolean;
  className?: string;
}

export function SectionTitle({
  badge,
  badgeIcon,
  title,
  description,
  centered = true,
  className,
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={cn(
        "mb-16 max-w-2xl",
        centered && "mx-auto text-center",
        className
      )}
    >
      {badge && (
        <div className={cn("mb-4", centered && "flex justify-center")}>
          <Badge icon={badgeIcon}>{badge}</Badge>
        </div>
      )}
      {typeof title === "string" ? (
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      ) : (
        <div className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </div>
      )}
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-[#94A3B8]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
