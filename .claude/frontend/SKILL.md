---
description: Frontend component organization — page UI, shared UI, layout UI separation.
---

Components render UI only. No business logic. No direct fetching in deeply nested components.

Prefer Server Components + Composition.

Keep page-specific UI in components/pages/. Shared UI in components/ui/. Layout UI in components/layout/.
