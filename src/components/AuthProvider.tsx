import { useEffect, useMemo, useState } from "react";
import type { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { AuthContext } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Listener first to avoid race conditions
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, nextSession) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      if (loading) setLoading(false);
    });

    // Then fetch existing session
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [loading]);

  const signIn = async (email: string, password: string) => {
    try {
      localStorage.removeItem('supabase.auth.token');
      Object.keys(localStorage).forEach((key) => {
        if (key.startsWith('supabase.auth.') || key.includes('sb-')) localStorage.removeItem(key);
      });
      Object.keys(sessionStorage || {}).forEach((key) => {
        if (key.startsWith('supabase.auth.') || key.includes('sb-')) sessionStorage.removeItem(key);
      });
      try { await supabase.auth.signOut({ scope: 'global' }); } catch (error) {
        console.error('Sign out during cleanup failed:', error);
      }
    } catch (error) {
      console.error('Auth state cleanup failed:', error);
      toast({
        title: "Cleanup Warning",
        description: "Failed to clear previous session data. Sign in may still work.",
        variant: "default"
      });
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (!error) {
      window.location.href = '/';
    }
    return { error: error as Error | null };
  };

  const signUp = async (email: string, password: string) => {
    try {
      localStorage.removeItem('supabase.auth.token');
      Object.keys(localStorage).forEach((key) => {
        if (key.startsWith('supabase.auth.') || key.includes('sb-')) localStorage.removeItem(key);
      });
      Object.keys(sessionStorage || {}).forEach((key) => {
        if (key.startsWith('supabase.auth.') || key.includes('sb-')) sessionStorage.removeItem(key);
      });
      try { await supabase.auth.signOut({ scope: 'global' }); } catch (error) {
        console.error('Sign out during cleanup failed:', error);
      }
    } catch (error) {
      console.error('Auth state cleanup failed:', error);
      toast({
        title: "Cleanup Warning",
        description: "Failed to clear previous session data. Sign up may still work.",
        variant: "default"
      });
    }
    const redirectUrl = `${window.location.origin}/`;
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: redirectUrl },
    });
    return { error: error as Error | null };
  };

  const signOut = async () => {
    try {
      localStorage.removeItem('supabase.auth.token');
      Object.keys(localStorage).forEach((key) => {
        if (key.startsWith('supabase.auth.') || key.includes('sb-')) localStorage.removeItem(key);
      });
      Object.keys(sessionStorage || {}).forEach((key) => {
        if (key.startsWith('supabase.auth.') || key.includes('sb-')) sessionStorage.removeItem(key);
      });
      try { await supabase.auth.signOut({ scope: 'global' }); } catch (error) {
        console.error('Global sign out failed:', error);
        toast({
          title: "Sign Out Warning",
          description: "Could not sign out from all devices. Local session cleared.",
          variant: "default"
        });
      }
    } finally {
      window.location.href = '/login';
    }
  };

  const value = useMemo(
    () => ({ user, session, loading, signIn, signUp, signOut }),
    [user, session, loading, signIn, signUp, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};