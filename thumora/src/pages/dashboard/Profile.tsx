import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { User, Mail, Edit3, Shield, Crown, Trash2, Zap } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { Avatar } from "../../components/ui/Avatar";
import { Card } from "../../components/ui/Card";
import { Modal } from "../../components/ui/Modal";

export default function Profile() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  if (!user) return null;

  const handleSave = () => {
    updateUser({ name, avatar: name.slice(0, 2).toUpperCase() });
    setIsEditing(false);
    toast.success("Profile updated!");
  };

  const handleDelete = () => {
    logout();
    navigate("/");
    toast.success("Account deleted");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Profile</h1>
        <p className="text-sm text-[#94A3B8] mt-1">Manage your account and subscription</p>
      </div>

      <Card padding="lg">
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Avatar initials={user.avatar} size="lg" />
          <div className="flex-1 text-center sm:text-left">
            {isEditing ? (
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                icon={<User size={16} />}
                className="mb-2"
              />
            ) : (
              <h2 className="text-xl font-semibold text-white">{user.name}</h2>
            )}
            <p className="text-sm text-[#94A3B8]">{user.email}</p>
            <p className="mt-1 text-xs text-[#60A5FA] capitalize">{user.plan} plan</p>
          </div>
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <Button variant="primary" size="sm" onClick={handleSave}>Save</Button>
                <Button variant="ghost" size="sm" onClick={() => setIsEditing(false)}>Cancel</Button>
              </>
            ) : (
              <Button variant="secondary" size="sm" icon={<Edit3 size={14} />} onClick={() => setIsEditing(true)}>
                Edit
              </Button>
            )}
          </div>
        </div>
      </Card>

      <Card padding="lg">
        <h3 className="mb-4 text-lg font-semibold text-white flex items-center gap-2">
          <Crown size={18} className="text-[#60A5FA]" />
          Subscription
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#94A3B8]">Current Plan</span>
            <span className="rounded-full bg-[#2563EB]/10 px-3 py-1 text-xs font-medium text-[#60A5FA] capitalize">
              {user.plan}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#94A3B8]">Credits Remaining</span>
            <span className="text-sm font-medium text-white flex items-center gap-1">
              <Zap size={12} className="text-[#60A5FA]" />
              {user.creditsRemaining.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#94A3B8]">Storage</span>
            <span className="text-sm font-medium text-white">
              {user.storageUsed} / {user.storageLimit} GB
            </span>
          </div>
          <div className="pt-2">
            <Button variant="primary" icon={<Crown size={14} />} className="w-full justify-center">
              Upgrade to Pro
            </Button>
          </div>
        </div>
      </Card>

      <Card padding="lg">
        <h3 className="mb-4 text-lg font-semibold text-white flex items-center gap-2">
          <Shield size={18} className="text-[#60A5FA]" />
          Connected Accounts
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <Mail size={16} className="text-[#94A3B8]" />
              <span className="text-sm text-white">{user.email}</span>
            </div>
            <span className="text-xs text-[#10B981]">Connected</span>
          </div>
          <div className="flex items-center justify-between py-2 border-t border-white/[0.06]">
            <div className="flex items-center gap-3">
              <svg className="h-4 w-4 text-[#94A3B8]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
              <span className="text-sm text-white">GitHub</span>
            </div>
            <Button variant="secondary" size="sm">Connect</Button>
          </div>
        </div>
      </Card>

      <Card padding="lg" className="border-red-500/20">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-red-400 flex items-center gap-2">
              <Trash2 size={18} />
              Danger Zone
            </h3>
            <p className="text-sm text-[#94A3B8] mt-1">
              Permanently delete your account and all data
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={() => setShowDeleteModal(true)}
            className="border-red-500/30 text-red-400 hover:bg-red-500/10"
          >
            Delete Account
          </Button>
        </div>
      </Card>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Account"
      >
        <p className="text-sm text-[#94A3B8] mb-4">
          Are you sure you want to delete your account? This action cannot be undone. All your thumbnails, credits, and data will be permanently removed.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={() => setShowDeleteModal(false)}>Cancel</Button>
          <Button variant="secondary" onClick={handleDelete} className="border-red-500/30 text-red-400 hover:bg-red-500/10">
            Delete Forever
          </Button>
        </div>
      </Modal>
    </div>
  );
}
