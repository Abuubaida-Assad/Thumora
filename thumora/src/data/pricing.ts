export interface PricingPlan {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    monthlyPrice: 9,
    yearlyPrice: 7,
    description:
      "Perfect for new creators getting started with AI-powered thumbnails.",
    features: [
      "50 AI generations per month",
      "720p export quality",
      "5 template categories",
      "Basic prompt enhancement",
      "Standard support",
      "Watermark-free downloads",
    ],
    highlighted: false,
    cta: "Start Free",
  },
  {
    name: "Pro",
    monthlyPrice: 29,
    yearlyPrice: 23,
    description:
      "Built for serious creators who need professional results at scale.",
    features: [
      "Unlimited AI generations",
      "4K Ultra HD export",
      "All 12 template categories",
      "Advanced prompt enhancement",
      "Face integration & blending",
      "One-click variations (6 per prompt)",
      "All aspect ratios included",
      "Priority support",
    ],
    highlighted: true,
    cta: "Go Pro",
  },
  {
    name: "Business",
    monthlyPrice: 79,
    yearlyPrice: 63,
    description:
      "For teams and agencies managing multiple channels at enterprise scale.",
    features: [
      "Everything in Pro",
      "Team collaboration (5 seats)",
      "Custom brand style training",
      "API access for automation",
      "Bulk generation (100+ at once)",
      "Dedicated account manager",
      "Commercial usage license",
      "99.9% uptime SLA",
    ],
    highlighted: false,
    cta: "Contact Sales",
  },
];
