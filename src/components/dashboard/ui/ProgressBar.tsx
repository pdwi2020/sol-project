// components/dashboard/ui/ProgressBar.tsx
"use client";

import { useState, useEffect } from "react";

export default function ProgressBar({ percentage }: { percentage: number }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    // Animate the bar on mount
    const timer = setTimeout(() => setWidth(percentage), 300);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
      <div
        className="bg-blue-500 h-2.5 rounded-full progress-bar"
        style={{ width: `${width}%` }}
      ></div>
    </div>
  );
}