// src/hooks/useExercises.ts
"use client";
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { DashboardDataManager } from '@/lib/dashboardData';

export interface Exercise {
  id?: string;
  name: string;
  category: string;
  progress: number;
  time_spent: string;
  sessions_completed: number;
  home_sessions: number;
  created_at?: any;
}

export function useExercises() {
  const { user } = useAuth();
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchExercises = useCallback(async () => {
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
              endpoint: 'exercises',
              userId: user.uid,
              method: 'GET'
            }),
          });
          
          const data = await response.json();
          if (response.ok) {
            setExercises(data.exercises);
            setError(null);
            return;
          }
        } catch (apiErr) {
          console.log('Exercises API failed, using sample data:', apiErr);
        }
      }
      
      // Fallback to sample data
      const sampleData = DashboardDataManager.getSampleExercises();
      setExercises(sampleData);
      setError(null);
    } catch (err) {
      setError('Failed to load data');
      console.error('Error in useExercises:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.uid]);

  useEffect(() => {
    fetchExercises();
  }, [fetchExercises]);

  return {
    exercises,
    loading,
    error,
    refreshExercises: fetchExercises
  };
}