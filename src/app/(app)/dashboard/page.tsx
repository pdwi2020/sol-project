// app/(app)/dashboard/page.tsx
import Header from "@/components/dashboard/Header";
import EducationCard from "@/components/dashboard/cards/EducationCard";
import EmotionalStateCard from "@/components/dashboard/cards/EmotionalStateCard";
import ExercisesCard from "@/components/dashboard/cards/ExercisesCard";
import ProgressCard from "@/components/dashboard/cards/ProgressCard";
import RecentSessionsCard from "@/components/dashboard/cards/RecentSessionsCard";
import SessionsCard from "@/components/dashboard/cards/SessionsCard";
import UpcomingCard from "@/components/dashboard/cards/UpComingCard";
import UrgentSupportCard from "@/components/dashboard/cards/UrgentSupportCard";

export default function DashboardPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Header userName="Amanda" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {/* Row 1 */}
        <ProgressCard />
        <EducationCard />
        <SessionsCard />
        <UpcomingCard />

        {/* Row 2 */}
        <EmotionalStateCard />
        <UrgentSupportCard />

        {/* Row 3 */}
        <ExercisesCard />

        {/* Row 4 */}
        <RecentSessionsCard />
      </div>
    </div>
  );
}