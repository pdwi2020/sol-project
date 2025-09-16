// components/settings/SettingsCard.tsx
import React from "react";

type SettingsCardProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export default function SettingsCard({ title, description, children }: SettingsCardProps) {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{description}</p>
      </div>
      <div className="border-t border-white/20 my-6 -mx-6"></div>
      <div>{children}</div>
    </div>
  );
}