// src/hooks/useGoals.ts
"use client";
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { DashboardDataManager } from '@/lib/dashboardData';

export interface Goal {
  id?: string;
  title: string;
  progress: number;
  status: string;
  created_at?: any;
  updated_at?: any;
}

export interface GoalsStats {
  total: number;
  completed: number;
  progress_percentage: number;
}

export function useGoals() {
  const { user } = useAuth();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [stats, setStats] = useState<GoalsStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchGoals = useCallback(async () => {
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
              endpoint: 'goals',
              userId: user.uid,
              method: 'GET'
            }),
          });
          
          const data = await response.json();
          if (response.ok) {
            setGoals(data.goals);
            setStats(data.stats);
            setError(null);
            return;
          }
        } catch (apiErr) {
          console.log('API failed, using sample data:', apiErr);
        }
      }
      
      // Fallback to sample data
      const sampleStats = DashboardDataManager.getSampleGoalsStats();
      setStats(sampleStats);
      setGoals([]); // Goals array not needed for stats display
      setError(null);
    } catch (err) {
      setError('Failed to load data');
      console.error('Error in useGoals:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.uid]);

  useEffect(() => {
    fetchGoals();
  }, [fetchGoals]);

  return {
    goals,
    stats,
    loading,
    error,
    refreshGoals: fetchGoals
  };
}