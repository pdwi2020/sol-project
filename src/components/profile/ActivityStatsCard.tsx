// src/components/profile/ActivityStatsCard.tsx
import SettingsCard from "@/components/settings/SettingsCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faComments,
  faDumbbell,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";

const StatItem = ({
  icon,
  label,
  value,
}: {
  icon: IconDefinition;
  label: string;
  value: string;
}) => (
  <div className="glass-card p-4 rounded-xl flex items-center space-x-4 bg-white/20 dark:bg-white/5">
    <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
      <FontAwesomeIcon
        icon={icon}
        className="text-xl text-blue-500 dark:text-blue-400"
      />
    </div>
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      <p className="text-lg font-bold">{value}</p>
    </div>
  </div>
);

export default function ActivityStatsCard() {
  return (
    <SettingsCard
      title="Activity Summary"
      description="An overview of your engagement and progress on Solace.ai."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatItem icon={faComments} label="Total Sessions" value="28" />
        <StatItem icon={faDumbbell} label="Exercises Completed" value="152" />
        <StatItem
          icon={faCalendarCheck}
          label="Member Since"
          value="Aug 2024"
        />
      </div>
    </SettingsCard>
  );
}
