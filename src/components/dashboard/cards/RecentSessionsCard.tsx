// components/dashboard/cards/RecentSessionsCard.tsx
"use client";
import { useState, useEffect } from "react";
import GlassCard from "../ui/GlassCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { DashboardDataManager } from "@/lib/dashboardData";

export default function RecentSessionsCard() {
  const [recentSessions, setRecentSessions] = useState(DashboardDataManager.getSampleRecentSessions());

  const formatDate = (date: Date) => {
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <GlassCard>
      <p className="font-semibold text-gray-600 dark:text-gray-300">Records of recent sessions</p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
        View or download recordings of your sessions for review and analysis
      </p>
      <div className="mt-4 space-y-4">
        {recentSessions.map((session) => (
          <div key={session.id} className="flex items-center gap-x-3">
            <button className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center flex-shrink-0 hover:bg-blue-600 transition-colors">
              <FontAwesomeIcon icon={faPlay} className="text-sm" />
            </button>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{session.title}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {session.therapist} • {session.duration} • {formatDate(session.date)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}