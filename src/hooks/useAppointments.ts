// src/hooks/useAppointments.ts
"use client";
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { DashboardDataManager } from '@/lib/dashboardData';

export interface Appointment {
  id?: string;
  name: string;
  role: string;
  time: string;
  date: any;
  initial: string;
  status: string;
  created_at?: any;
}

export function useAppointments() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAppointments = useCallback(async () => {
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
              endpoint: 'appointments',
              userId: user.uid,
              method: 'GET'
            }),
          });
          
          const data = await response.json();
          if (response.ok) {
            setAppointments(data.appointments);
            setError(null);
            return;
          }
        } catch (apiErr) {
          console.log('Appointments API failed, using sample data:', apiErr);
        }
      }
      
      // Fallback to sample data
      const sampleData = DashboardDataManager.getSampleAppointments();
      setAppointments(sampleData);
      setError(null);
    } catch (err) {
      setError('Failed to load data');
      console.error('Error in useAppointments:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.uid]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  return {
    appointments,
    loading,
    error,
    refreshAppointments: fetchAppointments
  };
}