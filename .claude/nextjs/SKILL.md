---
description: Next.js App Router conventions — Server Components, Route Handlers, Server Actions, streaming, caching.
---

Always follow official Next.js docs. Use App Router. Prefer Server Components. Client Components only when required (useState, useEffect, DOM/Browser API, event listeners).

Prefer Server Actions and Route Handlers. Use Streaming, Suspense, Dynamic Import, Image/Font Optimization, Metadata API.

Never use Pages Router. Never create custom fetch wrappers that bypass Next.js cache.

Use fetch() with cache/next.revalidate/revalidateTag/revalidatePath/unstable_cache().
