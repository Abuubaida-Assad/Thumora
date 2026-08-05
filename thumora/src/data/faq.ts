export interface FAQItem {
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    question: "What exactly is Thumora and how does it work?",
    answer:
      "Thumora is an AI-powered thumbnail generation platform designed specifically for content creators. You describe what you want — a mood, a scene, a style — and our AI model generates professional, high-conversion thumbnails in seconds. No design skills required.",
  },
  {
    question: "How is Thumora different from hiring a designer?",
    answer:
      "Speed, cost, and creative freedom. A designer might take hours or days and charge $30–$150 per thumbnail. Thumora delivers six unique variations in under three seconds for a fraction of the cost. You also get unlimited revisions — tweak your prompt until it's perfect, with no awkward back-and-forth emails.",
  },
  {
    question: "Can I customize the AI-generated thumbnails?",
    answer:
      "Absolutely. Every thumbnail is built in editable layers, so you can tweak colors, text, positioning, and effects after generation. The prompt enhancement feature also suggests improvements to your description, helping you dial in exactly the look you want.",
  },
  {
    question: "What aspect ratios and formats do you support?",
    answer:
      "We support 16:9 (YouTube standard), 1:1 (Instagram square), and 9:16 (Shorts/TikTok) with one-click switching. All exports are available in 720p, 1080p, and 4K Ultra HD. You also get WebP, PNG, and JPEG format options based on your plan.",
  },
  {
    question: "Is there a free trial, and can I cancel anytime?",
    answer:
      "Yes and yes. Every plan starts with a 7-day free trial with full access to all features. You can cancel anytime from your dashboard with no questions asked. If you cancel during the trial, you won't be charged at all.",
  },
  {
    question: "Can I use Thumora thumbnails commercially?",
    answer:
      "Yes. Thumbnails generated on the Pro and Business plans come with a full commercial usage license — you own the rights to every image you create. Starter plan subscribers get a standard creator license suitable for YouTube and personal social media use.",
  },
  {
    question: "How does face integration work, and is it secure?",
    answer:
      "Upload a clear front-facing photo and our AI maps your facial features onto the generated thumbnail with realistic lighting, shadows, and depth. Your photos are encrypted at rest and in transit, processed in isolated sessions, and automatically deleted after generation. We never store or train on your images.",
  },
  {
    question: "What kind of support do you offer?",
    answer:
      "All plans include email support with a response time under 12 hours. Pro subscribers get priority chat support (under 2 hours), and Business customers receive a dedicated account manager with a private Slack channel. We also have extensive documentation and video tutorials available 24/7.",
  },
];
