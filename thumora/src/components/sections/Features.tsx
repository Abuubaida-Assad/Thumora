import { motion } from "framer-motion";
import {
  Wand2,
  Sparkles,
  CopyPlus,
  UserPlus,
  MonitorUp,
  LayoutPanelTop,
} from "lucide-react";
import { SectionWrapper } from "../ui/SectionWrapper";
import { SectionTitle } from "../layout/SectionTitle";
import { Card } from "../ui/Card";
import { features } from "../../data/features";

const icons = [Wand2, Sparkles, CopyPlus, UserPlus, MonitorUp, LayoutPanelTop];

export function Features() {
  return (
    <SectionWrapper id="features" className="bg-[#0B1220]/50">
      <SectionTitle
        badge="Features"
        title="Everything You Need to Create Professional Thumbnails"
        description="Powerful AI tools designed specifically for content creators who demand speed, quality, and creative control."
      />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, i) => {
          const Icon = icons[i];
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card hover padding="lg">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2563EB]/10 ring-1 ring-[#2563EB]/20">
                  <Icon size={28} className="text-[#60A5FA]" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#94A3B8]">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
