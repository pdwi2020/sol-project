// src/hooks/useBookmarks.ts
"use client";
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';

export interface Bookmark {
  id?: string;
  title: string;
  url?: string;
  type: string;
  created_at?: any;
}

export function useBookmarks() {
  const { user } = useAuth();
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBookmarks = useCallback(async () => {
    if (!user?.uid) return;
    
    try {
      setLoading(true);
      const apiUrl = process.env.NEXT_PUBLIC_API_URL!;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          endpoint: 'bookmarks',
          userId: user.uid,
          method: 'GET'
        }),
      });
      
      const data = await response.json();
      if (response.ok) {
        setBookmarks(data.bookmarks);
        setError(null);
      } else {
        setError(data.error || 'Failed to fetch bookmarks');
      }
    } catch (err) {
      setError('Network error');
      console.error('Error fetching bookmarks:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.uid]);

  const addBookmark = useCallback(async (bookmarkData: Omit<Bookmark, 'id'>) => {
    if (!user?.uid) return false;
    
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL!;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          endpoint: 'bookmarks',
          userId: user.uid,
          method: 'POST',
          data: bookmarkData
        }),
      });
      
      if (response.ok) {
        await fetchBookmarks();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Error adding bookmark:', err);
      return false;
    }
  }, [user?.uid, fetchBookmarks]);

  useEffect(() => {
    if (user?.uid) {
      fetchBookmarks();
    }
  }, [user?.uid, fetchBookmarks]);

  return {
    bookmarks,
    loading,
    error,
    addBookmark,
    refreshBookmarks: fetchBookmarks
  };
}