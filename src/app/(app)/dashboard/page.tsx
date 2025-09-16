// app/(app)/dashboard/page.tsx
"use client";
import { useState, useEffect } from "react";
import Header from "@/components/dashboard/Header";
import EducationCard from "@/components/dashboard/cards/EducationCard";
import EmotionalStateCard from "@/components/dashboard/cards/EmotionalStateCard";
import ExercisesCard from "@/components/dashboard/cards/ExercisesCard";
import ProgressCard from "@/components/dashboard/cards/ProgressCard";
import RecentSessionsCard from "@/components/dashboard/cards/RecentSessionsCard";
import SessionsCard from "@/components/dashboard/cards/SessionsCard";
import UpcomingCard from "@/components/dashboard/cards/UpComingCard";
import UrgentSupportCard from "@/components/dashboard/cards/UrgentSupportCard";
import { DashboardDataManager } from "@/lib/dashboardData";
import { useProfile } from "@/hooks/useProfile";

export default function DashboardPage() {
  const { profile } = useProfile();
  const [dashboardData, setDashboardData] = useState<any>(null);

  useEffect(() => {
    // Load dashboard data on component mount
    const loadDashboardData = async () => {
      const data = await DashboardDataManager.populateAllDashboardData('sample-user');
      setDashboardData(data);
    };
    
    loadDashboardData();
  }, []);

  // Use profile name if available, otherwise use sample data
  const userName = profile?.name || DashboardDataManager.getSampleUserProfile().name;

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Header userName={userName} />
      
      {/* Dashboard Summary Banner */}
      {dashboardData && (
        <div className="mb-6 glass-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-4">Welcome back, {userName}! 👋</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-500">{DashboardDataManager.getDashboardSummary().totalSessions}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Sessions</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-500">{DashboardDataManager.getDashboardSummary().completedGoals}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Goals Completed</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-500">{DashboardDataManager.getDashboardSummary().currentStreak}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Day Streak</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-500">{DashboardDataManager.getDashboardSummary().wellnessScore}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Wellness Score</p>
            </div>
          </div>
        </div>
      )}
      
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