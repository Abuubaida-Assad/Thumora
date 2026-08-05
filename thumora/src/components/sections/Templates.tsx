import { motion } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { SectionTitle } from "../layout/SectionTitle";
import { Button } from "../ui/Button";
import { templates } from "../../data/templates";

export function Templates() {
  return (
    <SectionWrapper id="templates" className="bg-[#0B1220]/50">
      <SectionTitle
        badge="Templates"
        title="Explore Industry-Leading Templates"
        description="From gaming to finance, our AI adapts to every niche. Click any template to generate similar thumbnails for your channel."
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {templates.map((template, i) => (
          <motion.div
            key={template.category}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="group relative cursor-pointer"
          >
            <div
              className={`aspect-video rounded-xl bg-gradient-to-br ${template.gradient} relative overflow-hidden transition-transform duration-500 group-hover:scale-105`}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
                <span className="text-2xl sm:text-3xl font-extrabold text-white/20 tracking-widest">
                  {template.category.slice(0, 2).toUpperCase()}
                </span>
                <span className="text-xs font-semibold text-white/60">
                  {template.category}
                </span>
              </div>

              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-sm font-semibold text-white">
                  {template.category}
                </span>
                <Button variant="white" size="sm">
                  Generate Similar
                </Button>
              </div>

              <div
                className="absolute bottom-3 left-3 h-1 w-8 rounded-full opacity-60"
                style={{ background: template.accent }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-10 text-center"
      >
        <Button variant="secondary" size="lg">
          View All Templates
        </Button>
      </motion.div>
    </SectionWrapper>
  );
}
