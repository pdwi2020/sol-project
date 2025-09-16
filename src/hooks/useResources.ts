// src/hooks/useResources.ts
"use client";
import { useState, useEffect, useCallback } from 'react';
import { DashboardDataManager } from '@/lib/dashboardData';

export interface Resource {
  id?: string;
  title: string;
  category: string;
  icon: string;
  engagement_count: number;
  created_at?: any;
}

export interface ResourceStats {
  total: number;
  change_percent: number;
}

export function useResources() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [stats, setStats] = useState<ResourceStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchResources = useCallback(async () => {
    try {
      setLoading(true);
      
      // Try API first
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL!;
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            endpoint: 'resources',
            method: 'GET'
          }),
        });
        
        const data = await response.json();
        if (response.ok) {
          setResources(data.resources);
          setStats(data.stats);
          setError(null);
          return;
        }
      } catch (apiErr) {
        console.log('Resources API failed, using sample data:', apiErr);
      }
      
      // Fallback to sample data
      const sampleData = DashboardDataManager.getSampleResources();
      setResources(sampleData.resources);
      setStats(sampleData.stats);
      setError(null);
    } catch (err) {
      setError('Failed to load data');
      console.error('Error in useResources:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchResources();
  }, [fetchResources]);

  return {
    resources,
    stats,
    loading,
    error,
    refreshResources: fetchResources
  };
}