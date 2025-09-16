// components/dashboard/cards/EmotionalStateCard.tsx
"use client";
import { useState } from "react";

const tabs = ["Week", "Month", "Year"];

export default function EmotionalStateCard() {
  const [activeTab, setActiveTab] = useState("Week");

  return (
    <div className="glass-card rounded-2xl p-6 md:col-span-2">
      <div className="flex justify-between items-center">
        <p className="font-semibold text-gray-600 dark:text-gray-300">Emotional State</p>
        <div className="text-sm bg-white/50 dark:bg-white/10 p-1 rounded-lg flex">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`tab-item px-3 py-1 rounded-md ${
                activeTab === tab ? "active" : ""
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      {/* ... rest of the card content ... */}
    </div>
  );
}