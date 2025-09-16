// src/hooks/useProfile.ts
"use client";
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { DashboardDataManager } from '@/lib/dashboardData';

export interface UserProfile {
  name: string;
  email: string;
  bio: string;
  avatar_url: string;
  created_at?: any;
  updated_at?: any;
  preferences?: {
    theme: string;
    notifications: {
      email: boolean;
      push: boolean;
      weekly_summary: boolean;
    };
  };
}

export function useProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);
      
      if (user?.uid) {
        // Try API first
        try {
          const apiUrl = process.env.NEXT_PUBLIC_API_URL!;
          const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              endpoint: 'profile_get',
              userId: user.uid
            }),
          });
          
          const data = await response.json();
          if (response.ok) {
            setProfile(data.profile);
            setError(null);
            return;
          }
        } catch (apiErr) {
          console.log('Profile API failed, using sample data:', apiErr);
        }
      }
      
      // Fallback to sample data
      const sampleData = DashboardDataManager.getSampleUserProfile();
      setProfile(sampleData as UserProfile);
      setError(null);
    } catch (err) {
      setError('Failed to load data');
      console.error('Error in useProfile:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.uid]);

  const updateProfile = useCallback(async (profileData: Partial<UserProfile>) => {
    if (!user?.uid) return false;
    
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL!;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          endpoint: 'profile_update',
          userId: user.uid,
          data: profileData
        }),
      });
      
      const data = await response.json();
      if (response.ok) {
        await fetchProfile(); // Refresh profile data
        return true;
      } else {
        setError(data.error || 'Failed to update profile');
        return false;
      }
    } catch (err) {
      setError('Network error');
      console.error('Error updating profile:', err);
      return false;
    }
  }, [user?.uid, fetchProfile]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  return {
    profile,
    loading,
    error,
    updateProfile,
    refreshProfile: fetchProfile
  };
}