import React, { ReactNode } from 'react';
import { AuthContext, AuthContextType } from './AuthContext';

export function useAuth(): AuthContextType {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthForgeProvider');
  }
  return context;
}

export function useUser() {
  const { user, isLoading } = useAuth();
  return { user, isLoading };
}

export function useSession() {
  const { session, isLoading } = useAuth();
  return { session, isLoading };
}

export function useRole(role: string) {
  const { user } = useAuth();
  return user?.roles?.includes(role) || false;
}

export function usePermission(permission: string) {
  const { user } = useAuth();
  return user?.permissions?.includes(permission) || false;
}

export function useOAuth() {
  // Placeholder for OAuth specific hooks like redirecting to provider
  return {
    signInWithProvider: (provider: string) => {
      window.location.href = `/auth/${provider}`;
    }
  };
}

// Components

export const Auth = ({ children }: { children: ReactNode }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) return null;
  return user ? <>{children}</> : null;
};

export const Guest = ({ children }: { children: ReactNode }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) return null;
  return !user ? <>{children}</> : null;
};

export const Verified = ({ children }: { children: ReactNode }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) return null;
  return user?.emailVerified ? <>{children}</> : null;
};

export const Role = ({ is, children }: { is: string; children: ReactNode }) => {
  const hasRole = useRole(is);
  return hasRole ? <>{children}</> : null;
};

export const Can = ({ do: permission, children }: { do: string; children: ReactNode }) => {
  const hasPermission = usePermission(permission);
  return hasPermission ? <>{children}</> : null;
};

export const Cannot = ({ do: permission, children }: { do: string; children: ReactNode }) => {
  const hasPermission = usePermission(permission);
  return !hasPermission ? <>{children}</> : null;
};
