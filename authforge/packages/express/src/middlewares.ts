import { AuthForge } from '@authforge/core';
import type { Request, Response, NextFunction } from 'express';

// Extend Express Request
declare global {
  namespace Express {
    interface Request {
      user?: any;
      session?: any;
      authForge?: AuthForge;
    }
  }
}

export function authMiddleware(authForge: AuthForge) {
  return async (req: Request, res: Response, next: NextFunction) => {
    req.authForge = authForge;
    const sessionId = req.headers.authorization?.split(' ')[1] || req.cookies?.session_id;

    if (sessionId) {
      const { user, session } = await authForge.validateSession(sessionId);
      if (user && session) {
        req.user = user;
        req.session = session;
      }
    }
    next();
  };
}

export function auth() {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    next();
  };
}

export function guest() {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.user) {
      return res.status(403).json({ error: 'Forbidden for authenticated users' });
    }
    next();
  };
}

export function verified() {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !req.user.emailVerified) {
      return res.status(403).json({ error: 'Email verification required' });
    }
    next();
  };
}

export function role(requiredRole: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !req.user.roles?.includes(requiredRole)) {
      return res.status(403).json({ error: `Requires role: ${requiredRole}` });
    }
    next();
  };
}

export function permission(requiredPermission: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !req.user.permissions?.includes(requiredPermission)) {
      return res.status(403).json({ error: `Requires permission: ${requiredPermission}` });
    }
    next();
  };
}

export function twoFactor() {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !req.session?.tfaVerified) {
      return res.status(403).json({ error: 'Two-factor authentication required' });
    }
    next();
  };
}
