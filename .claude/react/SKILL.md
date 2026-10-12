---
description: React conventions — Server Components first, composition, hooks, state management, forms.
---

Prefer Server Components. Client Components only when required (useState, useEffect, DOM/Browser API, event listeners).

Prefer composition over inheritance. Split large components into smaller ones.

One hook file per feature: use-product.ts.

Server state in Server Components / React Cache. Client state in Zustand. Never Zustand for server data.

Forms: prefer Server Actions + React Hook Form + Zod.
