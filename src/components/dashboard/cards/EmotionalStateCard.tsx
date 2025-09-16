// components/dashboard/cards/EmotionalStateCard.tsx
"use client";
import { useState, useEffect } from "react";
import { useAnalytics } from "@/hooks/useAnalytics";

const tabs = ["Week", "Month", "Year"];

function getSentimentColor(sentiment: number): string {
  if (sentiment > 0.3) return "text-green-500";
  if (sentiment > -0.3) return "text-yellow-500";
  return "text-red-500";
}

function getSentimentLabel(sentiment: number): string {
  if (sentiment > 0.3) return "Positive";
  if (sentiment > -0.3) return "Neutral";
  return "Negative";
}

export default function EmotionalStateCard() {
  const [activeTab, setActiveTab] = useState("Week");
  const { emotionalState, fetchEmotionalStateAnalytics, loading, error } = useAnalytics();

  useEffect(() => {
    fetchEmotionalStateAnalytics(activeTab.toLowerCase());
  }, [activeTab, fetchEmotionalStateAnalytics]);

  if (error) {
    return (
      <div className="glass-card rounded-2xl p-6 md:col-span-2">
        <p className="font-semibold text-gray-600 dark:text-gray-300">Emotional State</p>
        <p className="text-sm text-red-500 mt-2">Could not load emotional data</p>
      </div>
    );
  }

  if (loading) {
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
        <div className="mt-4 animate-pulse">
          <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
    );
  }

  const avgSentiment = emotionalState?.average_sentiment ?? 0;
  const dataPoints = emotionalState?.data ?? [];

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
      
      <div className="mt-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-2xl font-bold">{getSentimentLabel(avgSentiment)}</p>
            <p className={`text-sm font-semibold ${getSentimentColor(avgSentiment)}`}>
              Avg: {avgSentiment.toFixed(2)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {dataPoints.length} data points
            </p>
          </div>
        </div>
        
        {/* Simple sentiment visualization */}
        <div className="space-y-2">
          {dataPoints.slice(-5).map((point, index) => {
            const date = new Date(point.timestamp.toDate ? point.timestamp.toDate() : point.timestamp);
            return (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">
                  {date.toLocaleDateString()}
                </span>
                <div className="flex items-center gap-2">
                  <span className={getSentimentColor(point.sentiment)}>
                    {getSentimentLabel(point.sentiment)}
                  </span>
                  <span className="text-xs text-gray-400">
                    ({point.sentiment.toFixed(2)})
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}