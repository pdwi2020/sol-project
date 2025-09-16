// components/dashboard/cards/EducationCard.tsx
import GlassCard from "../ui/GlassCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWind, faBrain } from "@fortawesome/free-solid-svg-icons";
import { useResources } from "@/hooks/useResources";

const iconMap: Record<string, any> = {
  wind: faWind,
  brain: faBrain
};

export default function EducationCard() {
  const { resources, stats, loading, error } = useResources();

  if (error) {
    return (
      <GlassCard>
        <p className="font-semibold text-gray-600 dark:text-gray-300">Educational Sources</p>
        <p className="text-sm text-red-500 mt-2">Could not load resources</p>
      </GlassCard>
    );
  }

  if (loading) {
    return (
      <GlassCard>
        <p className="font-semibold text-gray-600 dark:text-gray-300">Educational Sources</p>
        <div className="flex items-baseline gap-x-2 mt-2 animate-pulse">
          <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </GlassCard>
    );
  }

  const total = stats?.total ?? 0;
  const changePercent = stats?.change_percent ?? 0;
  const isPositive = changePercent >= 0;

  return (
    <GlassCard>
      <p className="font-semibold text-gray-600 dark:text-gray-300">Educational Sources</p>
      <div className="flex items-baseline gap-x-2 mt-2">
        <p className="text-4xl font-bold">{total}</p>
        <p className={`text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-500'}`}>
          {isPositive ? '+' : ''}{changePercent}%
        </p>
      </div>
      <div className="mt-4 space-y-3">
        {resources.slice(0, 2).map((resource, index) => (
          <div key={resource.id || index} className="flex items-center gap-x-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <FontAwesomeIcon 
                icon={iconMap[resource.icon] || faBrain} 
                className="text-blue-500 dark:text-blue-400" 
              />
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              {resource.title}
            </p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}