import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionWrapper } from "../ui/SectionWrapper";
import { SectionTitle } from "../layout/SectionTitle";
import { faqItems } from "../../data/faq";
import { cn } from "../../lib/cn";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <SectionWrapper id="faq" className="bg-[#0B1220]/50">
      <SectionTitle
        badge="FAQ"
        title="Frequently Asked Questions"
        description="Everything you need to know about Thumora and AI-powered thumbnail generation."
      />
      <div className="mx-auto max-w-3xl">
        <div className="grid grid-cols-1 gap-3">
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={cn(
                  "rounded-2xl border transition-all duration-300",
                  isOpen
                    ? "border-[#2563EB]/30 bg-[#111827] shadow-[0_0_20px_rgba(37,99,235,0.05)]"
                    : "border-white/[0.06] bg-[#111827]/60 hover:border-white/[0.12]"
                )}
              >
                <button
                  onClick={() => toggle(i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm font-semibold text-white sm:text-base">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-[#94A3B8]"
                  >
                    <Plus size={16} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-[#94A3B8]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
