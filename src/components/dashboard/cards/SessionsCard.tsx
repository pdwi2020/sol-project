// components/dashboard/cards/SessionsCard.tsx
import GlassCard from "../ui/GlassCard";
import { useAnalytics } from "@/hooks/useAnalytics";

export default function SessionsCard() {
  const { sessionAnalytics, loading, error } = useAnalytics();

  if (error) {
    return (
      <GlassCard>
        <p className="font-semibold text-gray-600 dark:text-gray-300">Therapeutic Sessions</p>
        <p className="text-sm text-red-500 mt-2">Could not load session data</p>
      </GlassCard>
    );
  }

  if (loading) {
    return (
      <GlassCard>
        <p className="font-semibold text-gray-600 dark:text-gray-300">Therapeutic Sessions</p>
        <div className="flex items-baseline gap-x-2 mt-2">
          <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
        </div>
      </GlassCard>
    );
  }

  const count = sessionAnalytics?.count ?? 0;
  const changePercent = sessionAnalytics?.change_percent ?? 0;
  const isPositive = changePercent >= 0;

  return (
    <GlassCard>
      <p className="font-semibold text-gray-600 dark:text-gray-300">Therapeutic Sessions</p>
      <div className="flex items-baseline gap-x-2 mt-2">
        <p className="text-4xl font-bold">{count}</p>
        <p className={`text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-500'}`}>
          {isPositive ? '+' : ''}{changePercent}%
        </p>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
        Sessions were held this month
      </p>
    </GlassCard>
  );
}