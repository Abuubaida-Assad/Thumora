import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { Hero } from "../components/sections/Hero";
import { Partners } from "../components/sections/Partners";
import { Features } from "../components/sections/Features";
import { AIShowcase } from "../components/sections/AIShowcase";
import { Templates } from "../components/sections/Templates";
import { HowItWorks } from "../components/sections/HowItWorks";
import { Stats } from "../components/sections/Stats";
import { Testimonials } from "../components/sections/Testimonials";
import { Pricing } from "../components/sections/Pricing";
import { FAQ } from "../components/sections/FAQ";
import { CTA } from "../components/sections/CTA";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <Features />
        <AIShowcase />
        <Templates />
        <HowItWorks />
        <Stats />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
