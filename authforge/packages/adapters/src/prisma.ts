import type { DatabaseAdapter, User, AuthSession } from '@authforge/core';

export class PrismaAdapter implements DatabaseAdapter {
  constructor(private prismaClient: any) {}

  async getUserById(id: string | number): Promise<User | null> {
    return this.prismaClient.user.findUnique({ where: { id } });
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return this.prismaClient.user.findUnique({ where: { email } });
  }

  async createUser(data: Partial<User>): Promise<User> {
    return this.prismaClient.user.create({ data });
  }

  async createSession(userId: string | number, expiresAt: Date): Promise<AuthSession> {
    return this.prismaClient.session.create({
      data: {
        userId,
        expiresAt,
      },
    });
  }

  async getSession(sessionId: string): Promise<AuthSession | null> {
    return this.prismaClient.session.findUnique({ where: { id: sessionId } });
  }

  async deleteSession(sessionId: string): Promise<void> {
    await this.prismaClient.session.delete({ where: { id: sessionId } });
  }

  async updateSession(sessionId: string, data: Partial<AuthSession>): Promise<AuthSession> {
    return this.prismaClient.session.update({
      where: { id: sessionId },
      data,
    });
  }
}
