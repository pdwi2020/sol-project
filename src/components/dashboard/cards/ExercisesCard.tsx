// components/dashboard/cards/ExercisesCard.tsx
import GlassCard from "../ui/GlassCard";
import ProgressBar from "../ui/ProgressBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome } from "@fortawesome/free-solid-svg-icons";
import { faCalendar } from "@fortawesome/free-regular-svg-icons";

export default function ExercisesCard() {
  return (
    <GlassCard className="md:col-span-2 xl:col-span-3">
      <p className="font-semibold text-gray-600 dark:text-gray-300">My exercises</p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
        Exercises to help maintain good physical health and support the progress
        of therapy
      </p>
      <div className="mt-4 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 items-center gap-4">
          <p className="font-semibold">Gratitude journal</p>
          <div className="flex items-center gap-x-2">
            <span className="text-sm font-bold text-blue-600">98%</span>
            <ProgressBar percentage={98} />
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">6h 32min</p>
          <div className="flex items-center gap-x-4 text-gray-500 dark:text-gray-400">
            <span>Positive thinking</span>
            <FontAwesomeIcon icon={faCalendar} />
            <span>16</span>
            <FontAwesomeIcon icon={faHome} />
            <span>3</span>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 items-center gap-4">
          <p className="font-semibold">The power of awareness</p>
          <div className="flex items-center gap-x-2">
            <span className="text-sm font-bold text-blue-600">55%</span>
            <ProgressBar percentage={55} />
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">11h 40min</p>
          <div className="flex items-center gap-x-4 text-gray-500 dark:text-gray-400">
            <span>Mindfulness</span>
            <FontAwesomeIcon icon={faCalendar} />
            <span>7</span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}