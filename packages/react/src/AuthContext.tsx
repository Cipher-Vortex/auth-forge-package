import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string | number;
  email?: string;
  roles?: string[];
  permissions?: string[];
  emailVerified?: boolean;
}

export interface AuthContextType {
  user: User | null;
  session: any | null;
  isLoading: boolean;
  login: (token: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthForgeProvider({ children, fetchUser }: { children: ReactNode, fetchUser: () => Promise<{ user: User | null, session: any }> }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchUser().then((data) => {
      setUser(data.user);
      setSession(data.session);
      setIsLoading(false);
    }).catch(() => {
      setUser(null);
      setSession(null);
      setIsLoading(false);
    });
  }, [fetchUser]);

  const login = async (token: string) => {
    // In a real implementation, you'd store the token/cookie and fetch the user
    const data = await fetchUser();
    setUser(data.user);
    setSession(data.session);
  };

  const logout = async () => {
    setUser(null);
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ user, session, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
