import { motion } from "framer-motion";
import CountUp from "../../lib/countup";
import { SectionWrapper } from "../ui/SectionWrapper";
import { useCountUpTrigger } from "../../hooks/useCountUp";

const stats = [
  { value: 100, suffix: "K+", label: "Creators" },
  { value: 5, suffix: "M+", label: "Generated Images" },
  { value: 99, suffix: "%", label: "Satisfaction Rate" },
  { value: 20, suffix: "M+", label: "Downloads" },
];

export function Stats() {
  const { ref, inView } = useCountUpTrigger();

  return (
    <SectionWrapper id="stats" className="py-20 lg:py-24 bg-[#0B1220]/30">
      <div
        ref={ref}
        className="grid grid-cols-2 gap-6 md:gap-8 lg:grid-cols-4"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative flex flex-col items-center rounded-2xl border border-white/[0.06] bg-[#111827]/60 p-6 text-center lg:p-8"
          >
            <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.08)_0%,transparent_70%)]" />
            <span className="relative z-10 text-4xl font-extrabold text-white sm:text-5xl">
              <CountUp
                start={0}
                end={inView ? stat.value : 0}
                duration={2.5}
                separator=","
              />
              {stat.suffix}
            </span>
            <span className="relative z-10 mt-2 text-sm font-medium text-[#94A3B8]">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
