import { useState, useEffect } from 'react';
import { auth } from '../services/firebase/config';
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut as firebaseSignOut, User } from 'firebase/auth';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('[useAuth] Setting up auth listener...');
    
    // Safety timeout: if auth doesn't respond in 5 seconds, stop loading
    const timeout = setTimeout(() => {
      console.log('[useAuth] Timeout reached, stopping loading state');
      setLoading(false);
    }, 5000);

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log('[useAuth] Auth state changed:', user ? `User: ${user.email}` : 'No user');
      clearTimeout(timeout);
      setUser(user);
      setLoading(false);
    });

    return () => {
      clearTimeout(timeout);
      unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    console.log('[useAuth] Signing in:', email);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signUp = async (email: string, password: string) => {
    console.log('[useAuth] Signing up:', email);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signOut = async () => {
    console.log('[useAuth] Signing out');
    return firebaseSignOut(auth);
  };

  return { user, loading, signIn, signUp, signOut };
}
