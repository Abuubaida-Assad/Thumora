import { motion } from "framer-motion";
import { PlayCircle, Gamepad2, Music2, MessageCircle, PenTool, Notebook, Radio } from "lucide-react";
import { SectionWrapper } from "../ui/SectionWrapper";

const partners = [
  { icon: PlayCircle, label: "YouTube" },
  { icon: Gamepad2, label: "Twitch" },
  { icon: Music2, label: "TikTok" },
  { icon: MessageCircle, label: "Discord" },
  { icon: PenTool, label: "Figma" },
  { icon: Notebook, label: "Notion" },
  { icon: Radio, label: "OBS" },
];

export function Partners() {
  return (
    <SectionWrapper id="partners" className="py-16 lg:py-20 border-t border-white/[0.03]">
      <p className="mb-10 text-center text-sm font-medium text-[#94A3B8]">
        Trusted by creators worldwide
      </p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-4 sm:grid-cols-7 gap-6 items-center justify-items-center"
      >
        {partners.map((partner) => (
          <div
            key={partner.label}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white/[0.04] transition-all duration-300 group-hover:bg-[#2563EB]/10">
              <partner.icon
                size={22}
                className="text-white/40 transition-colors duration-300 group-hover:text-[#60A5FA]"
              />
            </div>
            <span className="text-[10px] sm:text-xs text-white/40 transition-colors duration-300 group-hover:text-white/60">
              {partner.label}
            </span>
          </div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
