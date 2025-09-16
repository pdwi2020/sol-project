// components/dashboard/cards/SessionsCard.tsx
import GlassCard from "../ui/GlassCard";

export default function SessionsCard() {
  return (
    <GlassCard>
      <p className="font-semibold text-gray-600 dark:text-gray-300">Therapeutic Sessions</p>
      <div className="flex items-baseline gap-x-2 mt-2">
        <p className="text-4xl font-bold">6</p>
        <p className="text-sm font-semibold text-green-600">+5%</p>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
        Sessions were held this month
      </p>
    </GlassCard>
  );
}