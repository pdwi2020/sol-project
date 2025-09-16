// src/hooks/useAuth.ts
"use client";
import { useState, useEffect } from 'react';
import { auth } from '@/firebase/clientApp';
import { signInAnonymously, signInWithEmailAndPassword, onAuthStateChanged, User } from 'firebase/auth';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // If a user (even an anonymous one) is already logged in, use them.
        setUser(user);
        setLoading(false);
      } else {
        // If no user is logged in, sign them in anonymously.
        try {
          const userCredential = await signInAnonymously(auth);
          setUser(userCredential.user);
        } catch (error) {
          console.error("Error signing in anonymously:", error);
        } finally {
          setLoading(false);
        }
      }
    });

    // Clean up the listener when the component unmounts.
    return () => unsubscribe();
  }, []);

  // Sign up with email and password using backend
  const signUpWithEmail = async (name: string, email: string, password: string) => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL!;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          endpoint: 'auth_register',
          data: { name, email, password }
        }),
      });
      
      const data = await response.json();
      if (response.ok) {
        // After successful registration, sign in with email/password
        await signInWithEmailAndPassword(auth, email, password);
        return { success: true };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      return { success: false, error: 'Network error' };
    }
  };

  // Sign in with email and password
  const signInWithEmail = async (email: string, password: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  // Change password using backend
  const changePassword = async (newPassword: string) => {
    if (!user?.uid) return { success: false, error: 'Not authenticated' };
    
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL!;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          endpoint: 'auth_change_password',
          userId: user.uid,
          data: { newPassword }
        }),
      });
      
      const data = await response.json();
      if (response.ok) {
        return { success: true };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      return { success: false, error: 'Network error' };
    }
  };

  // Return the user object, the session ID (user.uid), and the loading state.
  return { 
    user, 
    sessionId: user?.uid, 
    loading,
    signUpWithEmail,
    signInWithEmail,
    changePassword
  };
}
