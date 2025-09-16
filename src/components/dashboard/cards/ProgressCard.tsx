// components/dashboard/cards/ProgressCard.tsx
import GlassCard from "../ui/GlassCard";
import ProgressBar from "../ui/ProgressBar";

export default function ProgressCard() {
  return (
    <GlassCard className="flex flex-col justify-between">
      <p className="font-semibold text-gray-600 dark:text-gray-300">Progress Tracking</p>
      <div>
        <div className="flex items-baseline gap-x-2">
          <p className="text-4xl font-bold">14</p>
          <p className="text-sm font-semibold text-green-600"> +5%</p>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Therapy goals achieved over the last 3 months
        </p>
        <div className="mt-4">
          <ProgressBar percentage={75} />
        </div>
      </div>
    </GlassCard>
  );
}