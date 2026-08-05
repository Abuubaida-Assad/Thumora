import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router-dom";
import { X, Wand2, Image, LayoutGrid, History, User, Settings, Crown } from "lucide-react";
import { cn } from "../../lib/cn";

const navItems = [
  { to: "/dashboard/generate", icon: Wand2, label: "Generate" },
  { to: "/dashboard/gallery", icon: Image, label: "Gallery" },
  { to: "/dashboard/templates", icon: LayoutGrid, label: "Templates" },
  { to: "/dashboard/history", icon: History, label: "History" },
  { to: "/dashboard/profile", icon: User, label: "Profile" },
  { to: "/dashboard/settings", icon: Settings, label: "Settings" },
  { to: "/dashboard/profile", icon: Crown, label: "Upgrade" },
];

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed left-0 top-0 bottom-0 z-50 w-72 border-r border-white/[0.06] bg-[#0B1220] lg:hidden"
          >
            <div className="flex h-16 items-center justify-between px-4 border-b border-white/[0.06]">
              <span className="text-lg font-extrabold text-white">THUMORA</span>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.05] text-white/60 hover:text-white cursor-pointer"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="space-y-1 px-3 py-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to + item.label}
                  to={item.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                      isActive
                        ? "bg-[#2563EB]/10 text-[#60A5FA]"
                        : "text-[#94A3B8] hover:text-white hover:bg-white/[0.03]"
                    )
                  }
                >
                  <item.icon size={20} className="shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
