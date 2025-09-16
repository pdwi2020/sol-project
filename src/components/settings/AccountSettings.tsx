// components/settings/AccountSettings.tsx
"use client";
import SettingsCard from "./SettingsCard";
import PasswordField from "@/components/auth/PasswordField";

export default function AccountSettings() {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Password updated!");
    };

  return (
    <SettingsCard
      title="Password"
      description="Update your password. It's a good idea to use a strong password that you're not using elsewhere."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <label className="text-sm font-medium">Current Password</label>
          <div className="sm:col-span-2">
            <PasswordField placeholder="Enter current password" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <label className="text-sm font-medium">New Password</label>
          <div className="sm:col-span-2">
            <PasswordField placeholder="Enter new password" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <label className="text-sm font-medium">Confirm Password</label>
          <div className="sm:col-span-2">
            <PasswordField placeholder="Confirm new password" />
          </div>
        </div>
        <div className="flex justify-end">
          <button type="submit" className="btn-primary">Update Password</button>
        </div>
      </form>
    </SettingsCard>
  );
}