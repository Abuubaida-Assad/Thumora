import { Zap, HardDrive, Image, Crown } from "lucide-react";
import { motion } from "framer-motion";
import type { AuthUser } from "../../../types";

interface UsageCardProps {
  user: AuthUser | null;
}

export function UsageCard({ user }: UsageCardProps) {
  if (!user) return null;

  const storagePercent = (user.storageUsed / user.storageLimit) * 100;
  const creditPercent = (user.creditsRemaining / 2000) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6 mt-8"
    >
      <h3 className="mb-4 text-sm font-semibold text-white">Usage Overview</h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-white/[0.02] p-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap size={16} className="text-[#60A5FA]" />
            <span className="text-xs text-[#94A3B8]">Credits</span>
          </div>
          <p className="text-lg font-bold text-white">{user.creditsRemaining.toLocaleString()}</p>
          <div className="mt-2 h-1.5 rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full rounded-full bg-[#2563EB]"
              initial={{ width: 0 }}
              animate={{ width: `${creditPercent}%` }}
              transition={{ duration: 1, delay: 0.2 }}
            />
          </div>
        </div>

        <div className="rounded-xl bg-white/[0.02] p-4">
          <div className="flex items-center gap-2 mb-2">
            <HardDrive size={16} className="text-[#60A5FA]" />
            <span className="text-xs text-[#94A3B8]">Storage</span>
          </div>
          <p className="text-lg font-bold text-white">{user.storageUsed} / {user.storageLimit} GB</p>
          <div className="mt-2 h-1.5 rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full rounded-full bg-[#10B981]"
              initial={{ width: 0 }}
              animate={{ width: `${storagePercent}%` }}
              transition={{ duration: 1, delay: 0.4 }}
            />
          </div>
        </div>

        <div className="rounded-xl bg-white/[0.02] p-4">
          <div className="flex items-center gap-2 mb-2">
            <Image size={16} className="text-[#60A5FA]" />
            <span className="text-xs text-[#94A3B8]">Today</span>
          </div>
          <p className="text-lg font-bold text-white">12</p>
          <p className="text-xs text-[#94A3B8]">generations today</p>
        </div>

        <div className="rounded-xl bg-white/[0.02] p-4">
          <div className="flex items-center gap-2 mb-2">
            <Crown size={16} className="text-[#60A5FA]" />
            <span className="text-xs text-[#94A3B8]">Plan</span>
          </div>
          <p className="text-lg font-bold text-white capitalize">{user.plan}</p>
          <p className="text-xs text-[#94A3B8]">Upgrade for more</p>
        </div>
      </div>
    </motion.div>
  );
}
