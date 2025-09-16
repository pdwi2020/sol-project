// components/settings/NotificationSettings.tsx
"use client";
import SettingsCard from "./SettingsCard";

const Toggle = ({ label, description, defaultChecked = false }: { label: string, description: string, defaultChecked?: boolean }) => (
    <div className="flex justify-between items-center">
        <div>
            <p className="font-medium">{label}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" value="" className="sr-only peer" defaultChecked={defaultChecked} />
            <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
        </label>
    </div>
);

export default function NotificationSettings() {
  return (
    <SettingsCard
      title="Notifications"
      description="Manage how you receive notifications from Solace.ai."
    >
      <div className="space-y-6">
        <Toggle label="Email Notifications" description="Get emails about your account, sessions, and updates." defaultChecked />
        <Toggle label="Push Notifications" description="Receive push notifications on your devices for real-time alerts." defaultChecked />
        <Toggle label="Weekly Summary" description="Receive a weekly summary of your progress and activities." />
      </div>
    </SettingsCard>
  );
}