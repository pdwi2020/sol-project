// components/dashboard/ui/GlassCard.tsx
import React from "react";

type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
};

export default function GlassCard({
  children,
  className = "",
}: GlassCardProps) {
  return <div className={`glass-card p-6 ${className}`}>{children}</div>;
}
