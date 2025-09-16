// app/(app)/profile/page.tsx
import Header from "@/components/dashboard/Header";
import ActivityStatsCard from "@/components/profile/ActivityStatsCard";
import ProfileDetailsCard from "@/components/profile/ProfileDetailsCard";

export default function ProfilePage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 flex-1 flex flex-col min-h-0">
      <Header userName="Amanda" title="My Profile" />
      <div className="flex-1 overflow-y-auto space-y-6 pb-6">
        <ProfileDetailsCard />
        <ActivityStatsCard />
      </div>
    </div>
  );
}
