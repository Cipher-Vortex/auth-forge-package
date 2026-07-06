---
id: architecture
title: Architecture
sidebar_label: Architecture
---

# AuthForge Architecture

AuthForge is built as a highly modular, extensible, and type-safe authentication framework for the MERN stack. Drawing inspiration from Laravel's robust ecosystem, it is split into specialized packages.

## Monorepo Structure

AuthForge uses a Turborepo-powered pnpm workspace consisting of the following packages:

- **@authforge/core**: The heart of the framework. Contains the primary `AuthForge` class, interfaces, and core session validation logic.
- **@authforge/adapters**: Database layer. Includes abstractions for MongoDB, PostgreSQL, MySQL, Prisma, and Redis.
- **@authforge/express**: Express.js middleware suite for session validation, route protection, and role checks.
- **@authforge/react**: Frontend React components and hooks (`<Auth>`, `<Guest>`, `useUser()`).
- **@authforge/jwt**: JWT issuance, signing, and verification plugin.
- **@authforge/session**: Stateful session management plugin using Redis or database storage.
- **@authforge/oauth**: Provider integration (Google, GitHub, Apple, etc.).
- **@authforge/sso**: SAML and OIDC enterprise SSO integrations.
- **@authforge/webauthn**: Passkey and WebAuthn support.
- **@authforge/rbac**: Role-Based Access Control logic, inspired by Laravel Gates and Policies.
- **@authforge/cli**: Scaffolding tools to generate boilerplate.

## Data Flow

1. **Client Request**: A client (e.g., React SPA) makes a request with an Auth credential (Session Cookie or Bearer Token).
2. **Express Middleware**: The `@authforge/express` middleware intercepts the request.
3. **Core Validation**: The middleware defers to `@authforge/core` which uses the configured **Adapter** to fetch the session/user.
4. **Context Injection**: The validated User object is attached to `req.user`.
5. **Authorization (RBAC)**: Subsequent middlewares (`role()`, `permission()`) check `req.user.roles` against required privileges.

## Extensibility (Plugins)

The framework is highly extensible. A custom plugin can be registered by conforming to the `AuthPlugin` interface and passing it to the `AuthForge` configuration on initialization.
