import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import type { ReactNode } from "react";
import { Container } from "../layout/Container";
import { cn } from "../../lib/cn";

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
  noPadding?: boolean;
}

export function SectionWrapper({
  id,
  children,
  className,
  noPadding = false,
}: SectionWrapperProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6 }}
      className={cn(
        "relative overflow-hidden",
        !noPadding && "py-24 lg:py-32",
        className
      )}
    >
      <Container>{children}</Container>
    </motion.section>
  );
}
