// components/dashboard/cards/ExercisesCard.tsx
import GlassCard from "../ui/GlassCard";
import ProgressBar from "../ui/ProgressBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome } from "@fortawesome/free-solid-svg-icons";
import { faCalendar } from "@fortawesome/free-regular-svg-icons";
import { useExercises } from "@/hooks/useExercises";

export default function ExercisesCard() {
  const { exercises, loading, error } = useExercises();

  if (error) {
    return (
      <GlassCard className="md:col-span-2 xl:col-span-3">
        <p className="font-semibold text-gray-600 dark:text-gray-300">My exercises</p>
        <p className="text-sm text-red-500 mt-2">Could not load exercises data</p>
      </GlassCard>
    );
  }

  if (loading) {
    return (
      <GlassCard className="md:col-span-2 xl:col-span-3">
        <p className="font-semibold text-gray-600 dark:text-gray-300">My exercises</p>
        <div className="mt-4 space-y-4 animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="md:col-span-2 xl:col-span-3">
      <p className="font-semibold text-gray-600 dark:text-gray-300">My exercises</p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
        Exercises to help maintain good physical health and support the progress
        of therapy
      </p>
      <div className="mt-4 space-y-4">
        {exercises.map((exercise, index) => (
          <div key={exercise.id || index} className="grid grid-cols-2 sm:grid-cols-4 items-center gap-4">
            <p className="font-semibold">{exercise.name}</p>
            <div className="flex items-center gap-x-2">
              <span className="text-sm font-bold text-blue-600">{exercise.progress}%</span>
              <ProgressBar percentage={exercise.progress} />
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{exercise.time_spent}</p>
            <div className="flex items-center gap-x-4 text-gray-500 dark:text-gray-400">
              <span>{exercise.category}</span>
              <FontAwesomeIcon icon={faCalendar} />
              <span>{exercise.sessions_completed}</span>
              {exercise.home_sessions > 0 && (
                <>
                  <FontAwesomeIcon icon={faHome} />
                  <span>{exercise.home_sessions}</span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}