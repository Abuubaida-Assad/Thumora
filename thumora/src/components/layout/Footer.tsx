import { Code2, AtSign, MessageCircle, PlayCircle, ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";
import { cn } from "../../lib/cn";

const footerLinks = {
  Product: [
    { label: "Templates", href: "#templates" },
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Changelog", href: "#" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Tutorials", href: "#" },
    { label: "Blog", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Partners", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "License", href: "#" },
  ],
};

const socials = [
  { icon: AtSign, label: "Twitter", href: "#" },
  { icon: Code2, label: "GitHub", href: "#" },
  { icon: MessageCircle, label: "Discord", href: "#" },
  { icon: PlayCircle, label: "YouTube", href: "#" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#050816]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-1">
            <a href="#" className="text-xl font-extrabold text-white">
              THUMORA
            </a>
            <p className="mt-3 text-sm text-[#94A3B8] leading-relaxed max-w-xs">
              AI-powered thumbnail generation for creators who demand the best. Generate professional YouTube thumbnails in seconds.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.05] text-white/60 transition-colors hover:bg-[#2563EB]/10 hover:text-[#60A5FA]"
                  aria-label={social.label}
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 text-sm font-semibold text-white">{title}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={cn(
                        "text-sm text-[#94A3B8] transition-colors hover:text-white",
                        link.label === "Changelog" && "inline-flex items-center gap-1"
                      )}
                    >
                      {link.label}
                      {link.label === "Changelog" && <ArrowRight size={12} />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <h3 className="mb-4 text-sm font-semibold text-white">
              Stay Updated
            </h3>
            <p className="mb-3 text-sm text-[#94A3B8]">
              Get the latest features and creator tips.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="you@email.com"
                className="h-10 flex-1 rounded-[14px] border border-white/[0.08] bg-white/[0.03] px-4 text-sm text-white placeholder:text-white/30 focus:border-[#2563EB]/50 focus:outline-none focus:ring-1 focus:ring-[#2563EB]/30"
              />
              <Button variant="primary" size="sm">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/[0.08] pt-8">
          <p className="text-center text-sm text-[#94A3B8]">
            &copy; {new Date().getFullYear()} Thumora. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
