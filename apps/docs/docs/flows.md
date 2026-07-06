---
id: flows
title: Authentication Flows
sidebar_label: Auth Flows
---

# Authentication Flows

AuthForge supports numerous authentication flows. Here are the sequence diagrams for the primary strategies.

## Session-based Authentication

```mermaid
sequenceDiagram
    participant Client
    participant Express
    participant AuthForge Core
    participant Database

    Client->>Express: POST /login { email, password }
    Express->>Database: Verify Credentials
    Database-->>Express: User Object
    Express->>AuthForge Core: createSession(user.id)
    AuthForge Core->>Database: Insert Session
    Database-->>AuthForge Core: Session ID
    AuthForge Core-->>Express: Session Object
    Express-->>Client: Set-Cookie: session_id=...
```

## OAuth Authentication (Google)

```mermaid
sequenceDiagram
    participant Client
    participant Express
    participant Google
    participant Database

    Client->>Express: GET /auth/google
    Express->>Google: Redirect to OAuth Consent
    Google-->>Client: Consent Screen
    Client->>Google: Approves
    Google->>Express: Redirect GET /auth/google/callback?code=...
    Express->>Google: Exchange code for Token & Profile
    Google-->>Express: Profile Data
    Express->>Database: Upsert User by Provider ID
    Express->>AuthForge Core: createSession(user.id)
    AuthForge Core-->>Express: Session Object
    Express-->>Client: Redirect to Dashboard (with Cookie)
```
