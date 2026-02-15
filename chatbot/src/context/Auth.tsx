import { useContext, createContext, useState, useMemo, useEffect } from "react";
import supabase from "../lib/supabase";

interface AuthContextType {
  session: any | null | undefined;
  signInUser: (email: string, password: string) => Promise<any>;
  signOut: () => Promise<void>;
  signUpUsingEmailPassword: (email: string, password: string) => Promise<any>;
  signUpUsingGoogle: () => Promise<any>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }: any) => {
  const [session, setSession] = useState<any | null | undefined>(undefined);

  useEffect(() => {
    let mounted = true;

    const fetchSession = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (mounted) setSession(data.session ?? null);
      } catch (err) {
        console.error("error fetching session:", err);
      }
    };

    fetchSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => {
      mounted = false;
      if (listener?.subscription) listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (session) {
      try {
        if (typeof window !== "undefined" && window.location.pathname !== "/home") {
          window.location.replace("/home");
        }
      } catch (err) {
        console.error("Redirect error:", err);
      }
    }
  }, [session]);

  const signInUser = async (email: string, password: string) => {
    // Implement sign-in logic here
    console.log("Signing in user");
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.toLowerCase(),
        password: password,
      });
      if (error) {
        console.error("Sign in error:", error);
        return { success: false, error: error };
      }
      if (data?.session) {
        console.log("Sign in successful, session:", data.session);
        setSession(data.session);
        return { success: true, data: data };
      }
    } catch (error) {
      console.error("Error during sign in:", error);
      return {
        success: false,
        error: error instanceof Error ? error : new Error("Unknown error"),
      };
    }
  };
  const signInUsingGoogle = async () => {
    console.log("SignIn using Google");
    try {
      return await supabase.auth.signInWithOAuth({ provider: "google" });
    } catch (err) {
      console.error("Error with Google sign-in:", err);
      return { error: err };
    } };

  const signOut = async () => {
    // Implement sign-out logic here
    console.log("Signing out user");
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.error("Error signing out", err);
    }
    setSession(null);
  };

  const signUpUsingEmailPassword = async (email: any, password: any) => {
    // Implement sign-up logic here
    console.log("SignUp using Email and Password", email, password);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.toLowerCase(),
        password: password,
      });
      if (error) {
        console.error("Sign up error:", error);
        return { success: false, error: error };
      }
      if (data?.session) {
        console.log("Sign up successful, session:", data.session);
        setSession(data.session);
        return { success: true, data: data };
      }
      return { success: true, data: data };
    } catch (error) {
      console.error("Error during sign up:", error);
      return {
        success: false,
        error: error instanceof Error ? error : new Error("Unknown error"),
      };
    }
  };
  const signUpUsingGoogle = async () => {
    console.log("SignUp using Google");
    try {
      return await supabase.auth.signInWithOAuth({ provider: "google" });
    } catch (err) {
      console.error("Error with Google sign-in:", err);
      return { error: err };
    }
  };

  const value = useMemo(
    () => ({
      session,
      signInUser,
      signOut,
      signUpUsingEmailPassword,
      signUpUsingGoogle,
      signInUsingGoogle,
    }),
    [session],
  );

  return( <AuthContext.Provider value={value}>{children}</AuthContext.Provider>);
};
