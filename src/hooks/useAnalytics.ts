// src/hooks/useAnalytics.ts
"use client";
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { DashboardDataManager } from '@/lib/dashboardData';

export interface SessionAnalytics {
  count: number;
  change_percent: number;
  period: string;
}

export interface EmotionalStateData {
  timestamp: any;
  sentiment: number;
  state: string;
}

export interface EmotionalStateAnalytics {
  period: string;
  data: EmotionalStateData[];
  average_sentiment: number;
}

export function useAnalytics() {
  const { user } = useAuth();
  const [sessionAnalytics, setSessionAnalytics] = useState<SessionAnalytics | null>(null);
  const [emotionalState, setEmotionalState] = useState<EmotionalStateAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSessionAnalytics = useCallback(async (period: string = 'month') => {
    try {
      if (user?.uid) {
        // Try API first
        try {
          const apiUrl = process.env.NEXT_PUBLIC_API_URL!;
          const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              endpoint: 'analytics_sessions',
              userId: user.uid,
              data: { period }
            }),
          });
          
          const data = await response.json();
          if (response.ok) {
            setSessionAnalytics(data.sessions);
            return;
          }
        } catch (apiErr) {
          console.log('Session analytics API failed, using sample data:', apiErr);
        }
      }
      
      // Fallback to sample data
      const sampleData = DashboardDataManager.getSampleSessionAnalytics();
      setSessionAnalytics(sampleData);
    } catch (err) {
      console.error('Error fetching session analytics:', err);
    }
  }, [user?.uid]);

  const fetchEmotionalStateAnalytics = useCallback(async (period: string = 'week') => {
    try {
      if (user?.uid) {
        // Try API first
        try {
          const apiUrl = process.env.NEXT_PUBLIC_API_URL!;
          const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              endpoint: 'analytics_emotional_state',
              userId: user.uid,
              data: { period }
            }),
          });
          
          const data = await response.json();
          if (response.ok) {
            setEmotionalState(data.emotional_state);
            return;
          }
        } catch (apiErr) {
          console.log('Emotional analytics API failed, using sample data:', apiErr);
        }
      }
      
      // Fallback to sample data
      const sampleData = DashboardDataManager.getSampleEmotionalData(period);
      setEmotionalState(sampleData);
    } catch (err) {
      console.error('Error fetching emotional state analytics:', err);
    }
  }, [user?.uid]);

  const fetchAllAnalytics = useCallback(async () => {
    setLoading(true);
    await Promise.all([
      fetchSessionAnalytics(),
      fetchEmotionalStateAnalytics()
    ]);
    setLoading(false);
  }, [fetchSessionAnalytics, fetchEmotionalStateAnalytics]);

  useEffect(() => {
    fetchAllAnalytics();
  }, [fetchAllAnalytics]);

  return {
    sessionAnalytics,
    emotionalState,
    loading,
    error,
    fetchSessionAnalytics,
    fetchEmotionalStateAnalytics,
    refreshAnalytics: fetchAllAnalytics
  };
}