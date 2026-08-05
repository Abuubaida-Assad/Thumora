import { Menu, Search, Zap, Bell, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/Button";
import { Avatar } from "../ui/Avatar";
import { Dropdown } from "../ui/Dropdown";
import { useAuth } from "../../context/AuthContext";

interface TopNavbarProps {
  onMenuClick: () => void;
  sidebarCollapsed: boolean;
}

export function TopNavbar({ onMenuClick }: TopNavbarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/[0.06] bg-[#050816]/80 backdrop-blur-xl px-4 lg:px-6">
      <button
        onClick={onMenuClick}
        className="flex lg:hidden text-white/60 hover:text-white p-1 cursor-pointer"
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      <div className="hidden sm:flex flex-1 max-w-md">
        <div className="relative w-full">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Search thumbnails..."
            className="w-full rounded-[14px] border border-white/[0.08] bg-white/[0.04] py-2 pl-10 pr-4 text-sm text-white placeholder:text-white/30 focus:border-[#2563EB]/50 focus:outline-none focus:ring-1 focus:ring-[#2563EB]/30"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <div className="hidden md:flex items-center gap-1.5 rounded-full bg-[#111827]/60 border border-white/[0.06] px-3 py-1.5">
          <Zap size={14} className="text-[#60A5FA]" />
          <span className="text-xs font-medium text-white">
            {user?.creditsRemaining?.toLocaleString() || 0} Credits
          </span>
        </div>

        <Button variant="secondary" size="sm" icon={<Sparkles size={14} />}>
          Upgrade
        </Button>

        <button className="relative p-2 text-white/60 hover:text-white cursor-pointer" aria-label="Notifications">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <Dropdown
          trigger={
            <Avatar initials={user?.avatar || "U"} size="sm" />
          }
        >
          <div className="py-1">
            <div className="px-4 py-3 border-b border-white/[0.06]">
              <p className="text-sm font-medium text-white">{user?.name}</p>
              <p className="text-xs text-[#94A3B8]">{user?.email}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/dashboard/profile")}
              className="w-full px-4 py-2 text-left text-sm text-[#94A3B8] hover:text-white hover:bg-white/[0.04]"
            >
              Profile
            </button>
            <button
              type="button"
              onClick={() => navigate("/dashboard/settings")}
              className="w-full px-4 py-2 text-left text-sm text-[#94A3B8] hover:text-white hover:bg-white/[0.04]"
            >
              Settings
            </button>
            <div className="border-t border-white/[0.06] my-1" />
            <button
              type="button"
              onClick={() => { logout(); navigate("/login"); }}
              className="w-full px-4 py-2 text-left text-sm text-red-400 hover:text-red-300 hover:bg-white/[0.04]"
            >
              Log Out
            </button>
          </div>
        </Dropdown>
      </div>
    </header>
  );
}
