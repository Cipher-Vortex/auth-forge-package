import { AuthForgeConfig, User, AuthSession, DatabaseAdapter } from './types';

export class AuthForge {
  public config: AuthForgeConfig;
  public adapter: DatabaseAdapter | undefined;

  constructor(config: AuthForgeConfig) {
    this.config = {
      sessionMaxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      ...config,
    };
    this.adapter = config.adapter;

    if (this.config.plugins) {
      for (const plugin of this.config.plugins) {
        plugin.initialize(this);
      }
    }
  }

  async validateSession(sessionId: string): Promise<{ user: User | null; session: AuthSession | null }> {
    if (!this.adapter) throw new Error('Database adapter is required');
    const session = await this.adapter.getSession(sessionId);
    if (!session) {
      return { user: null, session: null };
    }
    if (new Date() > session.expiresAt) {
      await this.adapter.deleteSession(sessionId);
      return { user: null, session: null };
    }
    const user = await this.adapter.getUserById(session.userId);
    return { user, session };
  }

  async createSession(userId: string | number): Promise<AuthSession> {
    if (!this.adapter) throw new Error('Database adapter is required');
    const expiresAt = new Date(Date.now() + (this.config.sessionMaxAge || 0));
    return await this.adapter.createSession(userId, expiresAt);
  }

  async invalidateSession(sessionId: string): Promise<void> {
    if (!this.adapter) throw new Error('Database adapter is required');
    await this.adapter.deleteSession(sessionId);
  }
}
