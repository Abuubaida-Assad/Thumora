import { useState } from "react";
import toast from "react-hot-toast";
import { Bell, Moon, Globe, Shield, Download, Trash2 } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Select } from "../../components/ui/Select";

const languageOptions = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
];

export default function Settings() {
  const [language, setLanguage] = useState("en");

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Settings</h1>
        <p className="text-sm text-[#94A3B8] mt-1">Manage your preferences</p>
      </div>

      <Card padding="lg">
        <h3 className="mb-4 text-lg font-semibold text-white flex items-center gap-2">
          <Bell size={18} className="text-[#60A5FA]" />
          Notifications
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-white">Email Notifications</p>
              <p className="text-xs text-[#94A3B8]">Receive updates about your generations</p>
            </div>
            <button
              type="button"
              onClick={() => toast.success("Toggled!")}
              className="relative h-6 w-11 rounded-full bg-[#2563EB] p-0.5 cursor-pointer"
            >
              <span className="block h-5 w-5 translate-x-5 rounded-full bg-white shadow-sm transition-transform" />
            </button>
          </div>
          <div className="flex items-center justify-between py-2 border-t border-white/[0.06]">
            <div>
              <p className="text-sm font-medium text-white">Push Notifications</p>
              <p className="text-xs text-[#94A3B8]">Get notified when generation completes</p>
            </div>
            <button
              type="button"
              onClick={() => toast.success("Toggled!")}
              className="relative h-6 w-11 rounded-full bg-white/[0.08] p-0.5 cursor-pointer"
            >
              <span className="block h-5 w-5 rounded-full bg-white shadow-sm transition-transform" />
            </button>
          </div>
        </div>
      </Card>

      <Card padding="lg">
        <h3 className="mb-4 text-lg font-semibold text-white flex items-center gap-2">
          <Moon size={18} className="text-[#60A5FA]" />
          Appearance
        </h3>
        <div className="flex items-center justify-between py-2">
          <div>
            <p className="text-sm font-medium text-white">Dark Mode</p>
            <p className="text-xs text-[#94A3B8]">Always enabled for Thumora</p>
          </div>
          <button
            type="button"
            className="relative h-6 w-11 rounded-full bg-[#2563EB]/50 p-0.5 cursor-default"
          >
            <span className="block h-5 w-5 translate-x-5 rounded-full bg-white shadow-sm" />
          </button>
        </div>
      </Card>

      <Card padding="lg">
        <h3 className="mb-4 text-lg font-semibold text-white flex items-center gap-2">
          <Globe size={18} className="text-[#60A5FA]" />
          Language
        </h3>
        <Select
          options={languageOptions}
          value={language}
          onChange={(v) => { setLanguage(v); toast.success("Language updated!"); }}
          className="max-w-xs"
        />
      </Card>

      <Card padding="lg">
        <h3 className="mb-4 text-lg font-semibold text-white flex items-center gap-2">
          <Shield size={18} className="text-[#60A5FA]" />
          Privacy & Data
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-white">Export Data</p>
              <p className="text-xs text-[#94A3B8]">Download all your thumbnails and history</p>
            </div>
            <Button variant="secondary" size="sm" icon={<Download size={14} />} onClick={() => toast.success("Export started!")}>
              Export
            </Button>
          </div>
          <div className="flex items-center justify-between py-2 border-t border-white/[0.06]">
            <div>
              <p className="text-sm font-medium text-red-400 flex items-center gap-1.5">
                <Trash2 size={14} />
                Delete Account
              </p>
              <p className="text-xs text-[#94A3B8]">Permanently delete your account</p>
            </div>
            <Button variant="secondary" size="sm" className="border-red-500/30 text-red-400 hover:bg-red-500/10">
              Delete
            </Button>
          </div>
        </div>
      </Card>

      <p className="text-center text-xs text-[#94A3B8] py-4">
        Thumora v1.0.0 · Built for creators
      </p>
    </div>
  );
}
