import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "../ui/Button";
import { Container } from "../layout/Container";
import { GlowEffect } from "../ui/GlowEffect";

export function CTA() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1220] via-[#050816] to-[#050816]" />
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <GlowEffect
        color="blue"
        size="xl"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      />

      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Create Your Next{" "}
            <span className="text-gradient">Viral Thumbnail</span>?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Join over 100,000 creators who generate scroll-stopping thumbnails
            in seconds with Thumora. Start your free trial today —
            no credit card required.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="white"
              size="lg"
              icon={<Sparkles size={18} />}
            >
              Start Generating Free
            </Button>
            <Button variant="secondary" size="lg">
              Browse Templates
            </Button>
          </div>
          <p className="mt-4 text-xs text-[#94A3B8]">
            7-day free trial · No credit card required · Cancel anytime
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
