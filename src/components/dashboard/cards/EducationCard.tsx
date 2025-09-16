// components/dashboard/cards/EducationCard.tsx
import GlassCard from "../ui/GlassCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWind, faBrain } from "@fortawesome/free-solid-svg-icons";

export default function EducationCard() {
  return (
    <GlassCard>
      <p className="font-semibold text-gray-600 dark:text-gray-300">Educational Sources</p>
      <div className="flex items-baseline gap-x-2 mt-2">
        <p className="text-4xl font-bold">22</p>
        <p className="text-sm font-semibold text-red-500">-3%</p>
      </div>
      <div className="mt-4 space-y-3">
        <div className="flex items-center gap-x-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
            <FontAwesomeIcon icon={faWind} className="text-blue-500 dark:text-blue-400" />
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Breathing and meditation techniques
          </p>
        </div>
        <div className="flex items-center gap-x-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
            <FontAwesomeIcon icon={faBrain} className="text-blue-500 dark:text-blue-400" />
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300">Identifying sources of stress</p>
        </div>
      </div>
    </GlassCard>
  );
}