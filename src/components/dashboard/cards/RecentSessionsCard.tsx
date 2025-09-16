// components/dashboard/cards/RecentSessionsCard.tsx
import GlassCard from "../ui/GlassCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";

export default function RecentSessionsCard() {
  return (
    <GlassCard>
      <p className="font-semibold text-gray-600 dark:text-gray-300">Records of recent sessions</p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
        View or download recordings of your sessions for review and analysis
      </p>
      <div className="mt-4 space-y-4">
        <div className="flex items-center gap-x-3">
          <button className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
            <FontAwesomeIcon icon={faPlay} className="text-sm" />
          </button>
          <div>
            <p className="font-semibold text-sm">Protecting personal space</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Dr. McCoy • 45min</p>
          </div>
        </div>
        <div className="flex items-center gap-x-3">
          <button className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
            <FontAwesomeIcon icon={faPlay} className="text-sm" />
          </button>
          <div>
            <p className="font-semibold text-sm">Respectful relationship s3</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Darlene Robertson • 1h 7min</p>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}