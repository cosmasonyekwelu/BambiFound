import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// The API client (axios + interceptors) is loaded on demand so it is not part of
// the landing page's critical JS. Pages that need it import it directly.
const loadApi = () => import('../lib/api');

const SESSION_HINT_KEY = 'bf_has_session';
const PUBLIC_NO_AUTH_ROUTES = new Set([
  '/',
  '/privacy',
  '/privacy-policy',
  '/terms',
  '/terms-of-service',
]);

const hasSessionHint = (): boolean => {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem(SESSION_HINT_KEY) === '1';
  } catch {
    return false;
  }
};

const setSessionHint = (active: boolean): void => {
  try {
    if (typeof window === 'undefined') return;
    if (active) window.localStorage.setItem(SESSION_HINT_KEY, '1');
    else window.localStorage.removeItem(SESSION_HINT_KEY);
  } catch {
    // Ignore storage errors (e.g. restricted/private browsing).
  }
};

export interface User {
  id: string;
  email: string;
  fullName: string | null;
  emailVerified: boolean;
  onboardingCompleted: boolean;
  onboardingSkipped: boolean;
  onboardingStep: number;
  onboardingData: Record<string, any>;
  membershipTier?: string;
  membershipExpiresAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: { email: string; password: string }) => Promise<void>;
  register: (data: { email: string; password: string; fullName?: string }) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (updatedFields: Partial<User>) => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const [hasChecked, setHasChecked] = useState<boolean>(false);
  const checkingRef = useRef<boolean>(false);

  // On public marketing/legal pages ("/", "/privacy", "/terms"), skip loading axios
  // and hitting /auth/refresh for visitors without a session hint. Any other route
  // (/auth/*, /dashboard, /onboarding, etc.) always checks the refresh cookie immediately.
  const shouldCheckAuth =
    !hasChecked && (!PUBLIC_NO_AUTH_ROUTES.has(location.pathname) || hasSessionHint());

  useEffect(() => {
    if (!shouldCheckAuth || checkingRef.current) return;
    checkingRef.current = true;
    let cancelled = false;

    const run = async () => {
      try {
        const { api, setAccessToken } = await loadApi();
        const res = await api.post('/auth/refresh');
        if (cancelled) return;
        setAccessToken(res.data.accessToken);
        setUser(res.data.user);
        setSessionHint(true);
      } catch {
        if (cancelled) return;
        const mod = await loadApi().catch(() => null);
        mod?.setAccessToken(null);
        setUser(null);
        setSessionHint(false);
      } finally {
        checkingRef.current = false;
        if (!cancelled) setHasChecked(true);
      }
    };

    void run();
    return () => {
      cancelled = true;
      checkingRef.current = false;
    };
  }, [shouldCheckAuth]);

  const login = async (data: { email: string; password: string }) => {
    const { api, setAccessToken } = await loadApi();
    const res = await api.post('/auth/login', data);
    setAccessToken(res.data.accessToken);
    setUser(res.data.user);
    setSessionHint(true);
    setHasChecked(true);
  };

  const register = async (data: { email: string; password: string; fullName?: string }) => {
    const { api, setAccessToken } = await loadApi();
    const res = await api.post('/auth/register', data);
    setAccessToken(res.data.accessToken);
    setUser(res.data.user);
    setSessionHint(true);
    setHasChecked(true);
  };

  const logout = async () => {
    const { api, setAccessToken } = await loadApi();
    try {
      await api.post('/auth/logout');
    } catch {
      // Ignore errors on logout
    } finally {
      setAccessToken(null);
      setUser(null);
      setSessionHint(false);
      setHasChecked(true);
    }
  };

  const updateUser = (updatedFields: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...updatedFields } : null));
  };

  const refreshUser = async () => {
    const { api } = await loadApi();
    try {
      const res = await api.get('/auth/me');
      setUser(res.data);
    } catch {
      // ignore
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading: shouldCheckAuth,
        login,
        register,
        logout,
        updateUser,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
