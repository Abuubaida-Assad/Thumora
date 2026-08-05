import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Wand2,
  Image,
  LayoutGrid,
  History,
  User,
  Settings,
  Crown,
  ChevronLeft,
  ChevronRight,
  Zap,
} from "lucide-react";
import { cn } from "../../lib/cn";
import { Avatar } from "../ui/Avatar";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  { to: "/dashboard/generate", icon: Wand2, label: "Generate" },
  { to: "/dashboard/gallery", icon: Image, label: "Gallery" },
  { to: "/dashboard/templates", icon: LayoutGrid, label: "Templates" },
  { to: "/dashboard/history", icon: History, label: "History" },
  { to: "/dashboard/profile", icon: User, label: "Profile" },
  { to: "/dashboard/settings", icon: Settings, label: "Settings" },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const { user } = useAuth();

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 256 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="hidden lg:flex flex-col border-r border-white/[0.06] bg-[#0B1220] shrink-0 overflow-hidden"
    >
      <div className="flex h-16 items-center justify-between px-4 border-b border-white/[0.06]">
        {!collapsed && (
          <NavLink to="/dashboard" className="text-lg font-extrabold text-white tracking-tight">
            THUMORA
          </NavLink>
        )}
        {collapsed && (
          <NavLink to="/dashboard" className="mx-auto text-lg font-extrabold text-white">
            T
          </NavLink>
        )}
      </div>

      <nav className="flex-1 space-y-1 px-2 py-4">
        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) =>
            cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
              isActive
                ? "bg-[#2563EB]/10 text-[#60A5FA] border-r-0"
                : "text-[#94A3B8] hover:text-white hover:bg-white/[0.03]"
            )
          }
        >
          <LayoutDashboard size={20} className="shrink-0" />
          {!collapsed && <span>Dashboard</span>}
        </NavLink>

        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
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
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/[0.06] px-2 py-3">
        <NavLink
          to="/dashboard/profile"
          className={({ isActive }) =>
            cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
              isActive
                ? "bg-[#2563EB]/10 text-[#60A5FA]"
                : "text-[#94A3B8] hover:text-white hover:bg-white/[0.03]"
            )
          }
        >
          <Crown size={20} className="shrink-0" />
          {!collapsed && <span>Upgrade</span>}
        </NavLink>

        {!collapsed && user && (
          <div className="mt-3 rounded-xl bg-[#111827]/60 px-3 py-3">
            <div className="flex items-center gap-3">
              <Avatar initials={user.avatar} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-medium text-white">{user.name}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <div className="h-1.5 flex-1 rounded-full bg-white/[0.08]">
                    <div
                      className="h-full rounded-full bg-[#2563EB]"
                      style={{ width: `${(user.storageUsed / user.storageLimit) * 100}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-white/30">
                    {user.storageUsed}/{user.storageLimit}GB
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-xs text-[#60A5FA]">
              <Zap size={12} />
              <span>{user.creditsRemaining.toLocaleString()} credits</span>
            </div>
          </div>
        )}
      </div>

      <button
        onClick={onToggle}
        className="flex h-10 items-center justify-center border-t border-white/[0.06] text-white/40 hover:text-white transition-colors cursor-pointer"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </motion.aside>
  );
}
