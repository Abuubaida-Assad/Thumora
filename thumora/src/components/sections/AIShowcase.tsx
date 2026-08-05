import { motion } from "framer-motion";
import { Zap, Shield, Brain, Building2 } from "lucide-react";
import { SectionWrapper } from "../ui/SectionWrapper";
import { SectionTitle } from "../layout/SectionTitle";

const highlights = [
  {
    icon: Zap,
    title: "Fast Generation",
    description:
      "From prompt to professional thumbnail in under three seconds. Our optimized AI pipeline processes images faster than any competitor on the market.",
  },
  {
    icon: Shield,
    title: "Professional Quality",
    description:
      "Every thumbnail is composed with expert design principles baked in — color theory, visual hierarchy, and composition rules that maximize click-through rates.",
  },
  {
    icon: Brain,
    title: "Smart AI Models",
    description:
      "Trained on millions of high-performing YouTube thumbnails, our models understand what works for each niche — gaming, tech, finance, lifestyle, and more.",
  },
  {
    icon: Building2,
    title: "Commercial Ready",
    description:
      "Full commercial usage rights on every plan. Use your thumbnails across YouTube, social media, merchandise, and marketing without restrictions.",
  },
];

export function AIShowcase() {
  return (
    <SectionWrapper id="ai-showcase">
      <SectionTitle
        badge="AI Showcase"
        title="Powered by Next-Generation AI Models"
        description="See how Thumora's AI engine transforms simple text descriptions into scroll-stopping thumbnails."
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="glass rounded-2xl p-4 sm:p-6 overflow-hidden">
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 mb-5">
              <p className="text-sm text-white/60">
                gaming thumbnail with dark castle and neon fire, warrior
                silhouette...
              </p>
            </div>

            <div className="h-1 w-full rounded-full bg-white/[0.05] mb-5 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA]"
                initial={{ width: "0%" }}
                whileInView={{ width: "78%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                "from-blue-800 to-cyan-500",
                "from-slate-800 to-blue-500",
                "from-blue-900 to-indigo-500",
                "from-cyan-800 to-blue-400",
              ].map((gradient, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.2, duration: 0.5 }}
                  className={`aspect-video rounded-lg bg-gradient-to-br ${gradient} relative overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded bg-black/50 px-1.5 py-0.5">
                    <div className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
                    <span className="text-[10px] text-white/80">Generated</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="absolute -top-3 -right-2 z-20 glass rounded-full px-3 py-1.5">
            <span className="text-xs font-medium text-[#60A5FA] flex items-center gap-1.5">
              <Zap size={12} /> AI Powered
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10 ring-1 ring-[#2563EB]/20">
                <item.icon size={22} className="text-[#60A5FA]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
