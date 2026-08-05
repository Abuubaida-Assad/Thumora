import { useState } from "react";
import { motion } from "framer-motion";
import CountUp from "../../lib/countup";
import { Check } from "lucide-react";
import { SectionWrapper } from "../ui/SectionWrapper";
import { SectionTitle } from "../layout/SectionTitle";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { pricingPlans } from "../../data/pricing";
import { cn } from "../../lib/cn";

export function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <SectionWrapper id="pricing" className="bg-[#0B1220]/30">
      <SectionTitle
        badge="Pricing"
        title="Simple, Transparent Pricing"
        description="Start with a free trial. No hidden fees. Cancel anytime. Upgrade or downgrade as your channel grows."
      />

      <div className="mb-12 flex items-center justify-center gap-4">
        <span
          className={cn(
            "text-sm font-medium transition-colors cursor-pointer",
            !isYearly ? "text-white" : "text-[#94A3B8]"
          )}
          onClick={() => setIsYearly(false)}
        >
          Monthly
        </span>
        <button
          onClick={() => setIsYearly(!isYearly)}
          className="relative h-8 w-14 rounded-full bg-white/[0.08] p-1 transition-colors hover:bg-white/[0.12]"
          aria-label="Toggle billing period"
        >
          <motion.div
            className="h-6 w-6 rounded-full bg-[#2563EB] shadow-[0_0_12px_rgba(37,99,235,0.5)]"
            animate={{ x: isYearly ? 24 : 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          />
        </button>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "text-sm font-medium transition-colors cursor-pointer",
              isYearly ? "text-white" : "text-[#94A3B8]"
            )}
            onClick={() => setIsYearly(true)}
          >
            Yearly
          </span>
          <span className="rounded-full bg-[#10B981]/10 px-2 py-0.5 text-[10px] font-semibold text-[#10B981]">
            Save 20%
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3 max-w-5xl mx-auto">
        {pricingPlans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className={cn(
              "relative",
              plan.highlighted && "md:-mt-4 md:mb-4"
            )}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                <Badge className="bg-[#2563EB]/20 border-[#3B82F6]/30 text-[#60A5FA]">
                  Most Popular
                </Badge>
              </div>
            )}
            <Card
              padding="lg"
              className={cn(
                "flex flex-col h-full",
                plan.highlighted &&
                  "border-[#2563EB]/30 shadow-[0_0_40px_rgba(37,99,235,0.1)]"
              )}
            >
              <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
              <p className="mt-1 text-sm text-[#94A3B8]">{plan.description}</p>

              <div className="mt-6 mb-8">
                <span className="text-5xl font-extrabold text-white">
                  $
                  <CountUp
                    start={isYearly ? plan.monthlyPrice : plan.yearlyPrice}
                    end={isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                    duration={0.4}
                  />
                </span>
                <span className="text-[#94A3B8]">/month</span>
                {isYearly && (
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    Billed ${plan.yearlyPrice * 12}/year
                  </p>
                )}
              </div>

              <ul className="flex-1 space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-[#94A3B8]"
                  >
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-[#10B981]"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.highlighted ? "primary" : "secondary"}
                size="lg"
                className="w-full justify-center"
              >
                {plan.cta}
              </Button>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
