---
id: installation
title: Installation
sidebar_label: Installation
---

# Installation Guide

## Using the CLI (Recommended)

AuthForge comes with a powerful CLI to quickly scaffold a new authentication setup in your existing project.

```bash
npx @authforge/cli init
```

This will prompt you for:
- Database (MongoDB, PostgreSQL, MySQL, Prisma)
- Strategy (Session, JWT, OAuth)
- Framework (Express, React)

## Manual Installation

### 1. Install Core Packages

```bash
npm install @authforge/core @authforge/express @authforge/react @authforge/adapters
```

### 2. Initialize in your Express Backend

```ts
import express from 'express';
import { AuthForge } from '@authforge/core';
import { PrismaAdapter } from '@authforge/adapters/prisma';
import { authMiddleware } from '@authforge/express';

const authForge = new AuthForge({
  secret: process.env.AUTH_SECRET,
  adapter: new PrismaAdapter(prismaClient)
});

const app = express();

app.use(authMiddleware(authForge));

app.get('/protected', (req, res) => {
  res.json({ user: req.user });
});
```

### 3. Setup React Provider

```tsx
import { AuthForgeProvider } from '@authforge/react';

function App() {
  return (
    <AuthForgeProvider>
      <YourApp />
    </AuthForgeProvider>
  );
}
```
