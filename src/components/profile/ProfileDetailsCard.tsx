// src/components/profile/ProfileDetailsCard.tsx
"use client";
import SettingsCard from "@/components/settings/SettingsCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen } from "@fortawesome/free-solid-svg-icons";

export default function ProfileDetailsCard() {
  return (
    <SettingsCard
      title="Profile Details"
      description="This is how your profile appears to therapists and on your public-facing pages."
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <img
            src="https://placehold.co/96x96/e2e8f0/64748b?text=A"
            alt="Profile Avatar"
            className="w-24 h-24 rounded-full border-4 border-white/20 shadow-lg"
          />
          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-bold">Amanda</h2>
            <p className="text-gray-500 dark:text-gray-400">
              amanda@example.com
            </p>
            <button className="mt-2 text-sm font-semibold text-blue-500 hover:underline">
              Change Avatar
            </button>
          </div>
          <button className="btn-primary sm:ml-auto mt-4 sm:mt-0">
            <FontAwesomeIcon icon={faPen} className="mr-2" />
            Edit Profile
          </button>
        </div>
        <div>
          <label htmlFor="bio" className="block text-sm font-medium mb-2">
            Your Bio
          </label>
          <textarea
            id="bio"
            rows={4}
            className="form-input w-full"
            placeholder="Tell us a little about yourself..."
            defaultValue="Dedicated to personal growth and mental wellness. Exploring mindfulness and CBT techniques to build resilience and find balance."
          ></textarea>
        </div>
      </div>
    </SettingsCard>
  );
}
