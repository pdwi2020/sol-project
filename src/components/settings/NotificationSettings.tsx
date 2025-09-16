// components/settings/NotificationSettings.tsx
"use client";
import { useState, useEffect } from "react";
import SettingsCard from "./SettingsCard";
import { useAuth } from "@/hooks/useAuth";

const Toggle = ({ 
  label, 
  description, 
  checked, 
  onChange 
}: { 
  label: string, 
  description: string, 
  checked: boolean,
  onChange: (checked: boolean) => void 
}) => (
    <div className="flex justify-between items-center">
        <div>
            <p className="font-medium">{label}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              className="sr-only peer" 
              checked={checked}
              onChange={(e) => onChange(e.target.checked)}
            />
            <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
        </label>
    </div>
);

export default function NotificationSettings() {
  const { user } = useAuth();
  const [preferences, setPreferences] = useState({
    email: true,
    push: true,
    weekly_summary: false
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPreferences = async () => {
      if (!user?.uid) return;
      
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL!;
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            endpoint: 'notification_preferences',
            userId: user.uid,
            method: 'GET'
          }),
        });
        
        const data = await response.json();
        if (response.ok) {
          setPreferences(data.preferences);
        }
      } catch (err) {
        console.error('Error fetching preferences:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPreferences();
  }, [user?.uid]);

  const updatePreference = async (key: string, value: boolean) => {
    if (!user?.uid) return;
    
    const newPreferences = { ...preferences, [key]: value };
    setPreferences(newPreferences);
    
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL!;
      await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          endpoint: 'notification_preferences',
          userId: user.uid,
          method: 'PUT',
          data: newPreferences
        }),
      });
    } catch (err) {
      console.error('Error updating preferences:', err);
      // Revert on error
      setPreferences(preferences);
    }
  };

  if (loading) {
    return (
      <SettingsCard title="Notifications" description="Loading...">
        <div className="animate-pulse space-y-6">
          <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </SettingsCard>
    );
  }

  return (
    <SettingsCard
      title="Notifications"
      description="Manage how you receive notifications from Solace.ai."
    >
      <div className="space-y-6">
        <Toggle 
          label="Email Notifications" 
          description="Get emails about your account, sessions, and updates." 
          checked={preferences.email}
          onChange={(checked) => updatePreference('email', checked)}
        />
        <Toggle 
          label="Push Notifications" 
          description="Receive push notifications on your devices for real-time alerts." 
          checked={preferences.push}
          onChange={(checked) => updatePreference('push', checked)}
        />
        <Toggle 
          label="Weekly Summary" 
          description="Receive a weekly summary of your progress and activities." 
          checked={preferences.weekly_summary}
          onChange={(checked) => updatePreference('weekly_summary', checked)}
        />
      </div>
    </SettingsCard>
  );
}