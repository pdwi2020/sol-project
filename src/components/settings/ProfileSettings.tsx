// components/settings/ProfileSettings.tsx
"use client";
import { useState } from "react";
import SettingsCard from "./SettingsCard";
import { useProfile } from "@/hooks/useProfile";

export default function ProfileSettings() {
  const { profile, updateProfile, loading } = useProfile();
  const [formData, setFormData] = useState({
    name: profile?.name || '',
    email: profile?.email || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await updateProfile(formData);
    if (success) {
      alert("Profile settings saved!");
    } else {
      alert("Failed to save profile settings");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };

  if (loading) {
    return (
      <SettingsCard title="Profile" description="Loading...">
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </SettingsCard>
    );
  }

  return (
    <SettingsCard
      title="Profile"
      description="This information will be displayed publicly so be careful what you share."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <label htmlFor="name" className="text-sm font-medium">Full Name</label>
          <div className="sm:col-span-2">
            <input 
              type="text" 
              id="name" 
              value={formData.name}
              onChange={handleInputChange}
              className="form-input" 
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <div className="sm:col-span-2">
            <input 
              type="email" 
              id="email" 
              value={formData.email}
              onChange={handleInputChange}
              className="form-input" 
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
          <label className="text-sm font-medium mt-2">Photo</label>
          <div className="sm:col-span-2 flex items-center gap-x-4">
            <img src="https://placehold.co/48x48/e2e8f0/64748b?text=A" alt="Profile" className="w-12 h-12 rounded-full" />
            <button type="button" className="text-sm font-semibold text-blue-600 hover:underline">Change</button>
          </div>
        </div>
        <div className="flex justify-end">
          <button type="submit" className="btn-primary">Save</button>
        </div>
      </form>
    </SettingsCard>
  );
}