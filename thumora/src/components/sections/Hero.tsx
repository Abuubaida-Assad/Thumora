import { motion } from "framer-motion";
import { Sparkles, Zap, Target, MonitorPlay } from "lucide-react";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { Container } from "../layout/Container";
import { GlowEffect } from "../ui/GlowEffect";

const floatingCards = [
  {
    icon: Zap,
    label: "1.9s Generation",
    position: "top-4 -right-8 lg:top-0 lg:-right-16",
    delay: 0,
  },
  {
    icon: Target,
    label: "98% CTR Boost",
    position: "-bottom-4 -left-8 lg:-bottom-8 lg:-left-12",
    delay: 0.5,
  },
  {
    icon: MonitorPlay,
    label: "4K Ultra HD Export",
    position: "-bottom-8 -right-4 lg:-bottom-4 lg:-right-8",
    delay: 1,
  },
];

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <GlowEffect color="blue" size="xl" className="-top-48 -left-48" />
      <GlowEffect color="blue-light" size="lg" className="-bottom-32 -right-32" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Badge icon={<Sparkles size={14} />} className="mb-6">
              AI Thumbnail Generator
            </Badge>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
              Create{" "}
              <span className="text-gradient">Scroll-Stopping</span>{" "}
              AI Thumbnails <span className="text-gradient">in Seconds</span>
            </h1>

            <p className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-[#94A3B8]">
              Describe your idea in plain text and let Thumora&apos;s AI generate
              stunning, high-conversion YouTube thumbnails. No design skills, no
              expensive software, no wasted time.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="primary" size="lg" icon={<Sparkles size={18} />}>
                Generate Free
              </Button>
              <Button variant="secondary" size="lg">
                Explore Templates
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-3">
              <div className="flex -space-x-2">
                {["#2563EB", "#3B82F6", "#60A5FA"].map((color, i) => (
                  <div
                    key={i}
                    className="h-9 w-9 rounded-full border-2 border-[#050816] ring-1 ring-white/10"
                    style={{ background: `linear-gradient(135deg, ${color}, #1D4ED8)` }}
                  />
                ))}
              </div>
              <p className="text-sm text-[#94A3B8]">
                <span className="font-semibold text-white">100K+</span> creators
                already building with Thumora
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative glass rounded-2xl p-5 shadow-[0_0_60px_rgba(37,99,235,0.15)]">
              <div className="flex items-center gap-2 mb-4 px-1">
                <div className="h-3 w-3 rounded-full bg-red-500/60" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
                <div className="h-3 w-3 rounded-full bg-green-500/60" />
                <span className="ml-2 text-xs text-white/40 font-mono">thumora.ai/generate</span>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 mb-4">
                <p className="text-sm text-white/50">
                  epic gaming thumbnail, dark fantasy castle, neon fire, warrior
                  silhouette, cinematic lighting...
                </p>
              </div>

              <div className="flex items-center gap-3 mb-4 px-1">
                <div className="flex gap-1">
                  {[0, 0.2, 0.4].map((delay, i) => (
                    <motion.div
                      key={i}
                      className="h-2 w-2 rounded-full bg-[#3B82F6]"
                      animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
                      transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        delay,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </div>
                <span className="text-xs text-white/40">AI is generating...</span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  "from-blue-800 to-cyan-600",
                  "from-indigo-800 to-blue-500",
                  "from-slate-800 to-blue-600",
                ].map((gradient, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.15, duration: 0.4 }}
                    className={`aspect-video rounded-lg bg-gradient-to-br ${gradient} relative overflow-hidden`}
                  >
                    <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded bg-black/60 px-1.5 py-0.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                      <span className="text-[9px] text-white/80">AI</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {floatingCards.map((card) => (
              <motion.div
                key={card.label}
                className={`absolute ${card.position} glass rounded-xl px-4 py-3 z-20`}
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: card.delay,
                  ease: "easeInOut",
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]/15">
                    <card.icon size={16} className="text-[#60A5FA]" />
                  </div>
                  <span className="text-sm font-semibold text-white whitespace-nowrap">{card.label}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
