import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { getFirebaseServices, isFirebaseConfigured } from "../lib/firebase/client";
import { checkIsAdminClaim, logoutStudentAccount } from "../lib/firebase/auth";
import { loadOrCreateProfile } from "../lib/firebase/repositories";
import type { UserProfile } from "../types/user";

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  isAdmin: boolean;
  loading: boolean;
  error: string | null;
  isFirebaseReady: boolean;
  refreshProfile: () => Promise<void>;
  setProfileLocal: (profile: UserProfile) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const syncUser = async (currentUser: User | null) => {
    if (!currentUser) {
      setUser(null);
      setProfile(null);
      setIsAdmin(false);
      setLoading(false);
      return;
    }
    setUser(currentUser);
    try {
      const [adminClaim, prof] = await Promise.all([
        checkIsAdminClaim(currentUser),
        loadOrCreateProfile(
          currentUser.uid,
          currentUser.email ?? "",
          currentUser.displayName ?? ""
        ),
      ]);
      setIsAdmin(adminClaim);
      setProfile(prof);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load user profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const { auth } = getFirebaseServices();
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      void syncUser(nextUser);
    });
    return () => unsub();
  }, []);

  const refreshProfile = async () => {
    if (user) await syncUser(user);
  };

  const logout = async () => {
    await logoutStudentAccount();
    setUser(null);
    setProfile(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isAdmin,
        loading,
        error,
        isFirebaseReady: isFirebaseConfigured,
        refreshProfile,
        setProfileLocal: setProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
