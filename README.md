# AuthForge

**A robust, open-source, Laravel-inspired authentication framework for the modern MERN ecosystem.**

---

AuthForge provides a complete, modular, and developer-friendly authentication and authorization solution for modern web applications. Whether you are building a simple Express API or a complex React single-page application, AuthForge offers everything you need: from basic session management and JWT authentication to advanced Role-Based Access Control (RBAC), OAuth integrations, Single Sign-On (SSO), and WebAuthn (Passkeys).

## Features

- **Modular Architecture:** Only install what you need. Powered by Turborepo and npm workspaces.
- **Core Authentication:** Ready-to-use strategies for JWT, Sessions, and OAuth.
- **Role-Based Access Control (RBAC):** Granular permissions, roles, and policy checks out of the box.
- **Ecosystem Integrations:** First-class support for **Express** (middleware) and **React** (hooks, context, and components).
- **Advanced Auth:** Built-in packages for **WebAuthn (Passkeys)** and **Single Sign-On (SSO)**.
- **Database Agnostic:** Flexible adapters package allows seamless integration with Prisma, Mongoose, TypeORM, and more.
- **CLI Tooling:** Scaffold authentication flows directly into your project via the AuthForge CLI.
- **Fully Typed:** Written in strict TypeScript with complete type definitions.

---

## Project Structure

AuthForge is a monorepo containing multiple packages under the `@authforge/*` namespace:

| Package | Description |
|---|---|
| [`@authforge/core`](packages/core) | Core authentication business logic, classes, and types. |
| [`@authforge/express`](packages/express) | Express middlewares and handlers for effortless integration. |
| [`@authforge/react`](packages/react) | React Context, hooks (`useAuth`), and UI components. |
| [`@authforge/rbac`](packages/rbac) | Role-Based Access Control implementation and guard logic. |
| [`@authforge/jwt`](packages/jwt) | JSON Web Token management and verification. |
| [`@authforge/session`](packages/session) | Stateful session management and cookie handling. |
| [`@authforge/oauth`](packages/oauth) | OAuth 2.0 and OpenID Connect flows. |
| [`@authforge/sso`](packages/sso) | Single Sign-On capabilities. |
| [`@authforge/webauthn`](packages/webauthn) | Passwordless authentication via WebAuthn / Passkeys. |
| [`@authforge/adapters`](packages/adapters) | Database adapters for persistence layers. |
| [`@authforge/shared`](packages/shared) | Shared utilities and constants. |
| [`@authforge/cli`](packages/cli) | Command-line interface for scaffolding AuthForge into your apps. |

---

## Quick Start

### 1. Installation

If you want to use the core capabilities with an Express app, install the core and express packages:

```bash
npm install @authforge/core @authforge/express
```

*(You can also use yarn or pnpm)*

### 2. Basic Setup (Express)

```typescript
import express from 'express';
import { AuthForge } from '@authforge/core';
import { authForgeMiddleware } from '@authforge/express';

const app = express();

// Initialize AuthForge
const auth = new AuthForge({
  secret: process.env.AUTH_SECRET,
  providers: [
    // Add your auth providers here
  ]
});

// Use the middleware to protect routes
app.use(authForgeMiddleware(auth));

app.get('/protected', (req, res) => {
  if (!req.auth?.user) {
    return res.status(401).send("Unauthorized");
  }
  res.send(`Welcome, ${req.auth.user.name}`);
});

app.listen(3000, () => console.log('Server running on port 3000'));
```

### 3. Basic Setup (React)

Install the React bindings:

```bash
npm install @authforge/react
```

Wrap your application in the `AuthProvider`:

```tsx
import { AuthProvider, useAuth } from '@authforge/react';

function App() {
  return (
    <AuthProvider endpoint="http://localhost:3000/auth">
      <UserProfile />
    </AuthProvider>
  );
}

function UserProfile() {
  const { user, isLoading, login, logout } = useAuth();

  if (isLoading) return <div>Loading...</div>;

  if (!user) {
    return <button onClick={() => login()}>Log In</button>;
  }

  return (
    <div>
      <p>Hello, {user.name}!</p>
      <button onClick={() => logout()}>Log Out</button>
    </div>
  );
}
```

---

## Using the AuthForge CLI

The easiest way to bootstrap AuthForge in your project is via our CLI. It interactively generates the necessary boilerplate, connects adapters, and scaffolds routes.

```bash
npx @authforge/cli init
```

*Follow the interactive prompts to configure your authentication stack.*

---

## Monorepo Development Guide

If you wish to contribute or modify AuthForge locally, you can easily spin up the monorepo:

### Prerequisites
- Node.js >= 20.0.0
- npm >= 10.0.0

### Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Cipher-Vortex/auth-forge-package.git
   cd auth-forge-package
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Build the packages:**
   ```bash
   npm run build
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```

### Available Commands
- `npm run build` - Builds all packages and apps using Turborepo.
- `npm run dev` - Runs the development environment with hot-reloading.
- `npm run test` - Runs Vitest test suites across the monorepo.
- `npm run lint` - Lints the codebase using ESLint and Prettier.
- `npm run typecheck` - Runs TypeScript compiler checks.
- `npm run clean` - Cleans up the `dist` folders.

---

## Documentation

Comprehensive documentation covering advanced topics such as Custom Adapters, configuring OAuth providers, utilizing RBAC policies, and more can be found in our [`apps/docs`](apps/docs) application (built with Docusaurus/Nextra).

To view the docs locally:

```bash
cd apps/docs
npm run dev
```

---

## Contributing

We welcome contributions. Please review our [Contributing Guide](CONTRIBUTING.md) (coming soon) for details on our code of conduct, pull request process, and development workflow. 

To create a new package inside the monorepo, use:
```bash
npm init -w packages/<package-name>
```

---

## License

AuthForge is open-source software licensed under the [MIT License](LICENSE).
