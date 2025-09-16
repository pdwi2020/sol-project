// app/(app)/settings/page.tsx
import Header from "@/components/dashboard/Header";
import ProfileSettings from "@/components/settings/ProfileSettings";
import AccountSettings from "@/components/settings/AccountSettings";
import NotificationSettings from "@/components/settings/NotificationSettings";
import ThemeSettings from "@/components/settings/ThemeSettings";

export default function SettingsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 flex-1 flex flex-col min-h-0">
      <Header userName="Amanda" title="Settings" />
      <div className="flex-1 overflow-y-auto space-y-6 pb-6">
        <ProfileSettings />
        <AccountSettings />
        <NotificationSettings />
        <ThemeSettings />
      </div>
    </div>
  );
}
