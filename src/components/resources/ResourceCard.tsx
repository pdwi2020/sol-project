// src/components/resources/ResourceCard.tsx
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

type ResourceCardProps = {
  title: string;
  description: string;
  icon: IconDefinition;
  href: string;
};

export default function ResourceCard({
  title,
  description,
  icon,
  href,
}: ResourceCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-card p-6 rounded-xl flex items-start space-x-4 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
        <FontAwesomeIcon
          icon={icon}
          className="text-2xl text-blue-500 dark:text-blue-400"
        />
      </div>
      <div>
        <h3 className="font-bold text-lg mb-1">{title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {description}
        </p>
      </div>
    </a>
  );
}
