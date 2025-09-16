// components/settings/ProfileSettings.tsx
"use client";
import SettingsCard from "./SettingsCard";

export default function ProfileSettings() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Profile settings saved!");
  };

  return (
    <SettingsCard
      title="Profile"
      description="This information will be displayed publicly so be careful what you share."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <label htmlFor="name" className="text-sm font-medium">Full Name</label>
          <div className="sm:col-span-2">
            <input type="text" id="name" defaultValue="Amanda" className="form-input" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <div className="sm:col-span-2">
            <input type="email" id="email" defaultValue="amanda@example.com" className="form-input" />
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