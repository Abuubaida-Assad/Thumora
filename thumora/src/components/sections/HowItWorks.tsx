import { motion } from "framer-motion";
import { PencilLine, Palette, Wand2, Download } from "lucide-react";
import { SectionWrapper } from "../ui/SectionWrapper";
import { SectionTitle } from "../layout/SectionTitle";

const steps = [
  {
    number: "01",
    icon: PencilLine,
    title: "Describe Your Idea",
    description:
      "Type what you envision — a scene, a mood, a character. Our prompt enhancer fills in the creative gaps automatically.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Choose a Style",
    description:
      "Pick from 12 industry templates or let AI select the best style for your niche based on trending designs.",
  },
  {
    number: "03",
    icon: Wand2,
    title: "AI Generates Instantly",
    description:
      "Our neural network creates six unique thumbnail variations in under three seconds with professional composition.",
  },
  {
    number: "04",
    icon: Download,
    title: "Download & Publish",
    description:
      "Export in 4K across any aspect ratio. Upload directly to YouTube and start attracting more clicks immediately.",
  },
];

export function HowItWorks() {
  return (
    <SectionWrapper id="how-it-works">
      <SectionTitle
        badge="How It Works"
        title="Create Thumbnails in 4 Simple Steps"
        description="From idea to published thumbnail in under a minute. No complex software, no design expertise required."
      />
      <div className="relative">
        <div className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-[2px]">
          <motion.div
            className="h-full bg-gradient-to-r from-[#2563EB]/60 via-[#3B82F6]/40 to-transparent"
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
          />
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative flex flex-col items-center text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  delay: 0.2 + i * 0.15,
                }}
                className="relative z-10 mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] shadow-[0_0_30px_rgba(37,99,235,0.3)]"
              >
                <step.icon size={30} className="text-white/80" />
                <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#050816] text-xs font-bold text-[#60A5FA] ring-1 ring-[#2563EB]/30">
                  {i + 1}
                </span>
              </motion.div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#94A3B8] max-w-xs">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
