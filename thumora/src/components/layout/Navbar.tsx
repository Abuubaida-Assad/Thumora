import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/Button";
import { cn } from "../../lib/cn";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Templates", href: "#templates" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Community", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 50);

    const scrollPos = window.scrollY + 100;
    for (const link of navLinks) {
      const el = document.getElementById(link.href.slice(1));
      if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
        setActiveSection(link.href.slice(1));
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollTo = (href: string) => {
    setIsMobileOpen(false);
    const el = document.getElementById(href.slice(1));
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-[#050816]/80 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_1px_24px_rgba(0,0,0,0.3)]"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between lg:h-18">
            <a
              href="#hero"
              onClick={(e) => { e.preventDefault(); scrollTo("#hero"); }}
              className="text-xl font-extrabold tracking-tight text-white"
            >
              THUMORA
            </a>

            <div className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="relative px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
                >
                  {link.label}
                  {activeSection === link.href.slice(1) && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-[#3B82F6]"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="hidden items-center gap-3 lg:flex">
              <Button variant="ghost" size="sm" href="/login">
                Log In
              </Button>
              <Button variant="primary" size="sm" href="/register">
                Get Started
              </Button>
            </div>

            <button
              className="flex lg:hidden text-white p-2"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-0 right-0 z-40 overflow-hidden bg-[#050816]/95 backdrop-blur-xl border-b border-white/[0.08] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-6">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => scrollTo(link.href)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-left text-base font-medium transition-colors",
                    activeSection === link.href.slice(1)
                      ? "bg-[#2563EB]/10 text-[#60A5FA]"
                      : "text-white/70 hover:text-white hover:bg-white/[0.03]"
                  )}
                >
                  {link.label}
                </motion.button>
              ))}
              <div className="mt-4 flex flex-col gap-3 border-t border-white/[0.08] pt-4">
                <Button variant="ghost" size="md" className="justify-center" href="/login">
                  Log In
                </Button>
                <Button variant="primary" size="md" className="justify-center" href="/register">
                  Get Started
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
