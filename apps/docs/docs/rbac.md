---
id: rbac
title: Role-Based Access Control (RBAC)
sidebar_label: Roles & Permissions
---

# Role-Based Access Control (RBAC)

AuthForge draws inspiration from Laravel's Gates and Policies for managing authorization.

## Express Middleware

AuthForge provides Express middleware for checking roles and permissions out of the box.

```ts
import { role, permission } from '@authforge/express';

// Restrict to specific role
app.post('/admin/settings', role('admin'), (req, res) => {
  // ...
});

// Restrict to specific permission
app.delete('/posts/:id', permission('delete:posts'), (req, res) => {
  // ...
});
```

## React Components

Declarative UI rendering based on roles and permissions:

```tsx
import { Role, Can, Cannot } from '@authforge/react';

function Dashboard() {
  return (
    <div>
      <Role is="admin">
        <AdminPanel />
      </Role>

      <Can do="edit:posts">
        <EditButton />
      </Can>

      <Cannot do="delete:users">
        <span>You do not have permission to delete users.</span>
      </Cannot>
    </div>
  );
}
```

## Defining Policies

Similar to Laravel, you can define Policies to encapsulate complex authorization logic based on the user and the target resource.

```ts
import { definePolicy } from '@authforge/rbac';

export const postPolicy = definePolicy('Post', {
  update: (user, post) => user.id === post.authorId || user.roles.includes('admin'),
  delete: (user, post) => user.roles.includes('admin'),
});
```
