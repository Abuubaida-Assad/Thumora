export interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  review: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Marcus Rivera",
    role: "Gaming Creator · 2.4M Subscribers",
    avatar: "MR",
    review:
      "Thumora completely transformed my thumbnail workflow. What used to take me hours in Photoshop now takes 30 seconds, and my CTR jumped from 6% to 14% within the first month.",
    rating: 5,
  },
  {
    name: "Aisha Chen",
    role: "Tech Reviewer · 890K Subscribers",
    avatar: "AC",
    review:
      "The face integration feature is unreal. I upload a selfie and Thumora places me perfectly into any scene. It's saved me thousands in designer fees and looks more professional than anything I've commissioned.",
    rating: 5,
  },
  {
    name: "David Okonkwo",
    role: "Finance Educator · 1.1M Subscribers",
    avatar: "DO",
    review:
      "I was skeptical about AI thumbnails looking generic, but Thumora's variations are genuinely creative. Each one feels custom-made, and the prompt enhancement actually taught me better design principles.",
    rating: 5,
  },
  {
    name: "Sarah Mitchell",
    role: "Travel Vlogger · 450K Subscribers",
    avatar: "SM",
    review:
      "The aspect ratio switcher alone is worth the subscription. I create one thumbnail and instantly get versions for YouTube, Instagram, and TikTok. My cross-platform engagement has never been higher.",
    rating: 5,
  },
  {
    name: "James Park",
    role: "Podcast Host · 320K Subscribers",
    avatar: "JP",
    review:
      "Clean, minimal thumbnails that actually stand out in the feed. Thumora understands design principles better than most human designers I've worked with. The 4K export quality is flawless.",
    rating: 5,
  },
  {
    name: "Elena Vasquez",
    role: "Educational Creator · 680K Subscribers",
    avatar: "EV",
    review:
      "My educational thumbnails used to be boring text-on-background affairs. Now they have depth, emotion, and visual storytelling that makes complex topics feel accessible. Subscriber growth has doubled.",
    rating: 5,
  },
];
