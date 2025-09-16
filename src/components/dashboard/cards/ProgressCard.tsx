// components/dashboard/cards/ProgressCard.tsx
import GlassCard from "../ui/GlassCard";
import ProgressBar from "../ui/ProgressBar";
import { useGoals } from "@/hooks/useGoals";

export default function ProgressCard() {
  const { stats, loading, error } = useGoals();

  if (error) {
    return (
      <GlassCard className="flex flex-col justify-between">
        <p className="font-semibold text-gray-600 dark:text-gray-300">Progress Tracking</p>
        <p className="text-sm text-red-500 mt-2">Could not load progress data</p>
      </GlassCard>
    );
  }

  if (loading) {
    return (
      <GlassCard className="flex flex-col justify-between">
        <p className="font-semibold text-gray-600 dark:text-gray-300">Progress Tracking</p>
        <div className="animate-pulse">
          <div className="w-16 h-12 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
          <div className="w-full h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </GlassCard>
    );
  }

  const completedGoals = stats?.completed ?? 0;
  const totalGoals = stats?.total ?? 0;
  const progressPercentage = stats?.progress_percentage ?? 0;

  return (
    <GlassCard className="flex flex-col justify-between">
      <p className="font-semibold text-gray-600 dark:text-gray-300">Progress Tracking</p>
      <div>
        <div className="flex items-baseline gap-x-2">
          <p className="text-4xl font-bold">{completedGoals}</p>
          <p className="text-sm font-semibold text-green-600">of {totalGoals}</p>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Therapy goals achieved
        </p>
        <div className="mt-4">
          <ProgressBar percentage={progressPercentage} />
        </div>
      </div>
    </GlassCard>
  );
}