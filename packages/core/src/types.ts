export interface User {
  id: string | number;
  email?: string;
  username?: string;
  roles?: string[];
  permissions?: string[];
  [key: string]: any;
}

export interface AuthSession {
  id: string;
  userId: string | number;
  expiresAt: Date;
  [key: string]: any;
}

export interface AuthForgeConfig {
  secret: string;
  sessionMaxAge?: number;
  plugins?: AuthPlugin[];
  adapter?: DatabaseAdapter;
}

export interface DatabaseAdapter {
  getUserById(id: string | number): Promise<User | null>;
  getUserByEmail(email: string): Promise<User | null>;
  createUser(data: Partial<User>): Promise<User>;
  createSession(userId: string | number, expiresAt: Date): Promise<AuthSession>;
  getSession(sessionId: string): Promise<AuthSession | null>;
  deleteSession(sessionId: string): Promise<void>;
  updateSession(sessionId: string, data: Partial<AuthSession>): Promise<AuthSession>;
}

export interface AuthPlugin {
  name: string;
  initialize(authForge: any): void;
}
