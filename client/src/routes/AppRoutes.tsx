import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LandingPage } from '../pages/LandingPage';

// Everything except the landing page is code-split so the public landing chunk
// stays small (no dashboard, onboarding, form or chart code on first load).
const named = <T extends string>(loader: () => Promise<Record<T, React.ComponentType>>, name: T) =>
  lazy(() => loader().then((m) => ({ default: m[name] })));

const LoginPage = named(() => import('../pages/auth/LoginPage'), 'LoginPage');
const RegisterPage = named(() => import('../pages/auth/RegisterPage'), 'RegisterPage');
const ForgotPasswordPage = named(() => import('../pages/auth/ForgotPasswordPage'), 'ForgotPasswordPage');
const SetNewPasswordPage = named(() => import('../pages/auth/SetNewPasswordPage'), 'SetNewPasswordPage');
const VerifyEmailPage = named(() => import('../pages/auth/VerifyEmailPage'), 'VerifyEmailPage');
const OnboardingPage = named(() => import('../pages/OnboardingPage'), 'OnboardingPage');
const DashboardPage = named(() => import('../pages/DashboardPage'), 'DashboardPage');
const DiscoverPage = named(() => import('../pages/DiscoverPage'), 'DiscoverPage');
const MessagesPage = named(() => import('../pages/MessagesPage'), 'MessagesPage');
const PeerProfilePage = named(() => import('../pages/PeerProfilePage'), 'PeerProfilePage');
const ProfileEditPage = named(() => import('../pages/ProfileEditPage'), 'ProfileEditPage');
const VenturesPage = named(() => import('../pages/VenturesPage'), 'VenturesPage');
const MembershipPage = named(() => import('../pages/MembershipPage'), 'MembershipPage');
const PrivacyPage = named(() => import('../pages/PrivacyPage'), 'PrivacyPage');
const TermsPage = named(() => import('../pages/TermsPage'), 'TermsPage');

const RouteFallback: React.FC = () => (
  <div className="min-h-screen bg-paper flex items-center justify-center" role="status">
    <span className="sr-only">Loading…</span>
    <div className="w-6 h-6 rounded-full border-2 border-forest border-t-transparent animate-spin" aria-hidden="true"></div>
  </div>
);

// Guard for routes requiring authentication
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0c1511] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#82dbac] border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

// Guard for dashboard route: requires auth + completed or skipped onboarding
const DashboardRoute: React.FC = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0c1511] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#82dbac] border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  if (user && !user.onboardingCompleted && !user.onboardingSkipped) {
    return <Navigate to="/onboarding" replace />;
  }

  return <DashboardPage />;
};

// Guard for onboarding route: requires auth
const OnboardingRoute: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0c1511] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#82dbac] border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  return <OnboardingPage />;
};

// Guard for auth pages (login/register)
const AuthGuestRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0c1511] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#82dbac] border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (isAuthenticated && user) {
    if (user.onboardingCompleted || user.onboardingSkipped) {
      return <Navigate to="/dashboard" replace />;
    }
    return <Navigate to="/onboarding" replace />;
  }

  return <>{children}</>;
};

export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<RouteFallback />}>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/privacy-policy" element={<Navigate to="/privacy" replace />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/terms-of-service" element={<Navigate to="/terms" replace />} />
      <Route
        path="/auth/login"
        element={
          <AuthGuestRoute>
            <LoginPage />
          </AuthGuestRoute>
        }
      />
      <Route
        path="/auth/register"
        element={
          <AuthGuestRoute>
            <RegisterPage />
          </AuthGuestRoute>
        }
      />
      <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/auth/set-new-password" element={<SetNewPasswordPage />} />
      <Route path="/auth/verify-email" element={<VerifyEmailPage />} />
      <Route
        path="/onboarding"
        element={
          <ProtectedRoute>
            <OnboardingRoute />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardRoute />
          </ProtectedRoute>
        }
      />
      <Route
        path="/discover"
        element={
          <ProtectedRoute>
            <DiscoverPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/messages"
        element={
          <ProtectedRoute>
            <MessagesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile/edit"
        element={
          <ProtectedRoute>
            <ProfileEditPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile/:id"
        element={
          <ProtectedRoute>
            <PeerProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/ventures"
        element={
          <ProtectedRoute>
            <VenturesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings/membership"
        element={
          <ProtectedRoute>
            <MembershipPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </Suspense>
  );
};
