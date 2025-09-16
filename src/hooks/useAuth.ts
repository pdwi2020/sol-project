// src/hooks/useAuth.ts
import { useState, useEffect } from 'react';
import { auth } from '@/firebase/clientApp';
import { signInAnonymously, onAuthStateChanged, User } from 'firebase/auth';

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

  // Return the user object, the session ID (user.uid), and the loading state.
  return { user, sessionId: user?.uid, loading };
}
