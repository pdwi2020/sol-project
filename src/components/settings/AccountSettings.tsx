// components/settings/AccountSettings.tsx
"use client";
import { useState } from "react";
import SettingsCard from "./SettingsCard";
import { useAuth } from "@/hooks/useAuth";

export default function AccountSettings() {
  const { changePassword } = useAuth();
  const [formData, setFormData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (formData.newPassword !== formData.confirmPassword) {
      setError('New passwords do not match');
      return;
    }
    
    setLoading(true);
    const result = await changePassword(formData.newPassword);
    
    if (result.success) {
      setSuccess('Password updated successfully!');
      setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } else {
      setError(result.error || 'Failed to update password');
    }
    setLoading(false);
  };

  return (
    <SettingsCard
      title="Password"
      description="Update your password. It's a good idea to use a strong password that you're not using elsewhere."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="p-3 bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-700 rounded-lg text-red-700 dark:text-red-300 text-sm">
            {error}
          </div>
        )}
        {success && (
          <div className="p-3 bg-green-100 dark:bg-green-900/20 border border-green-300 dark:border-green-700 rounded-lg text-green-700 dark:text-green-300 text-sm">
            {success}
          </div>
        )}
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <label className="text-sm font-medium">Current Password</label>
          <div className="sm:col-span-2">
            <input
              name="currentPassword"
              type="password"
              value={formData.currentPassword}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter current password"
              required
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <label className="text-sm font-medium">New Password</label>
          <div className="sm:col-span-2">
            <input
              name="newPassword"
              type="password"
              value={formData.newPassword}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter new password"
              required
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <label className="text-sm font-medium">Confirm Password</label>
          <div className="sm:col-span-2">
            <input
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Confirm new password"
              required
            />
          </div>
        </div>
        <div className="flex justify-end">
          <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
            {loading ? 'Updating...' : 'Update Password'}
          </button>
        </div>
      </form>
    </SettingsCard>
  );
}