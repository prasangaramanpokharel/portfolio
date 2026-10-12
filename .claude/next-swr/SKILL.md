---
name: next-swr
description: SWR — React Hooks for Data Fetching (stale-while-revalidate, caching, pagination, mutation, middleware, TypeScript). Official docs: swr.vercel.app
---

# SWR Data Fetching

`swr@2.x` — stale-while-revalidate, caching, pagination, mutation, middleware, TypeScript.

## Installation

```json
{
  "swr": "^2.0.0"
}
```

## Core API

```ts
const { data, error, isLoading, isValidating, mutate } = useSWR(key, fetcher?, options?)
```

### Parameters

- `key`: unique key string, function, array, or `null` (to pause)
- `fetcher`: `(key) => Promise<data>` — optional if passed via global config
- `options`: see Options section below

### Return Values

| Field | Type | Description |
|-------|------|-------------|
| `data` | `Data \| undefined` | resolved by fetcher |
| `error` | `Error \| undefined` | thrown by fetcher |
| `isLoading` | `boolean` | ongoing request + no loaded data |
| `isValidating` | `boolean` | any request or revalidation in flight |
| `mutate` | `(data?, opts?) => Promise` | bound mutate for this key |

### Options

| Option | Default | Description |
|--------|---------|-------------|
| `suspense` | `false` | enable React Suspense mode |
| `revalidateIfStale` | `true` | revalidate when stale cache exists |
| `revalidateOnMount` | `undefined` | revalidate on mount |
| `revalidateOnFocus` | `true` | revalidate on window focus |
| `revalidateOnReconnect` | `true` | revalidate on network recovery |
| `refreshInterval` | `0` | polling interval (ms), or `(data) => number` |
| `refreshWhenHidden` | `false` | poll when tab hidden |
| `refreshWhenOffline` | `false` | poll when offline |
| `shouldRetryOnError` | `true` | retry on fetcher error |
| `dedupingInterval` | `2000` | dedupe same-key requests (ms) |
| `focusThrottleInterval` | `5000` | throttle focus revalidation (ms) |
| `errorRetryInterval` | `5000` | retry interval (ms) |
| `errorRetryCount` | — | max retry count |
| `fallback` | — | key-value object of fallback data |
| `fallbackData` | — | per-hook initial data |
| `keepPreviousData` | `false` | keep previous data until new loads |
| `compare` | stable-hash | comparison function for change detection |
| `isPaused` | `() => false` | pause revalidation |
| `use` | `[]` | middleware array |

Callbacks: `onLoadingSlow`, `onSuccess`, `onError`, `onErrorRetry`, `onDiscarded`.

## TypeScript

### Automatic inference

```ts
// string key
useSWR('/api/user', key => {})

// object key
useSWR({ a: '1', b: 2 }, key => {})

// tuple key
useSWR(['user', 8], ([arg0, arg1]) => {})
```

### Explicit generics

```ts
import useSWR, { Fetcher } from 'swr'

const fetcher: Fetcher<User, string> = (id) => getUserById(id)
const { data, error } = useSWR<User, Error>(uid, fetcher)
// data: User | undefined
// error: Error | undefined
```

### SWRConfiguration

```ts
import type { SWRConfiguration } from 'swr'

const config: SWRConfiguration = {
  fallbackData: "fallback",
  revalidateOnMount: false,
}
```

### Middleware type

```ts
import type { Middleware, SWRHook } from 'swr'

const middleware: Middleware = (useSWRNext: SWRHook) => (key, fetcher, config) => {
  return useSWRNext(key, fetcher, config)
}
```

## useSWRInfinite (Pagination)

```ts
import useSWRInfinite from 'swr/infinite'

const { data, error, isLoading, isValidating, mutate, size, setSize } = useSWRInfinite(
  getKey, fetcher?, options?
)
```

### getKey

```ts
const getKey = (pageIndex: number, previousPageData: DataType | null) => {
  if (previousPageData && !previousPageData.length) return null // end
  return `/users?page=${pageIndex}&limit=10`
}
```

### Extra options

- `initialSize = 1` — pages loaded initially (immutable after mount)
- `revalidateAll = false` — revalidate all pages
- `revalidateFirstPage = true` — revalidate first page
- `persistSize = false` — keep page size when key changes
- `parallel = false` — fetch pages in parallel (`previousPageData` is `null`)

### data shape

```ts
// data is array of page responses:
[
  [{ name: 'Alice' }, { name: 'Bob' }],  // page 0
  [{ name: 'John' }, { name: 'Paul' }],  // page 1
]
```

### Cursor-based pagination

```ts
const getKey = (pageIndex, previousPageData) => {
  if (previousPageData && !previousPageData.data) return null
  if (pageIndex === 0) return `/users?limit=10`
  return `/users?cursor=${previousPageData.nextCursor}&limit=10`
}
```

### Revalidate specific pages

```ts
mutate(data, {
  revalidate: (pageData, [url, page]) => page === size,
})
```

### Global mutate

```ts
import { useSWRConfig } from 'swr'
import { unstable_serialize } from 'swr/infinite'

const { mutate } = useSWRConfig()
mutate(unstable_serialize(getKey))
```

### useSWRInfinite TypeScript

```ts
import { SWRInfiniteKeyLoader } from 'swr/infinite'

const getKey: SWRInfiniteKeyLoader = (index, previousPageData) => { ... }
```

## useSWRMutation (Remote Mutation)

```ts
import useSWRMutation from 'swr/mutation'

async function updateUser(url: string, { arg }: { arg: string }) {
  return fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${arg}` } })
}

function Profile() {
  const { trigger, isMutating, data, error, reset } = useSWRMutation('/api/user', updateUser)

  return <button onClick={() => trigger('my_token')}>Update</button>
}
```

### Options

- `optimisticData` — immediate local cache update
- `revalidate = true` — revalidate after mutation
- `populateCache = false` — write mutation response to cache
- `rollbackOnError = true` — rollback on error
- `throwOnError = true` — throw error from trigger
- `onSuccess(data, key, config)`
- `onError(err, key, config)`

### Deferred loading

```ts
const { data, trigger } = useSWRMutation('/api/user', fetcher)
// data is undefined until trigger() is called
```

## mutate API

### Bound mutate

```ts
const { data, mutate } = useSWR('/api/user', fetcher)
mutate({ ...data, name: newName }) // update + revalidate
mutate() // just revalidate
```

### Global mutate

```ts
import { useSWRConfig } from 'swr'
const { mutate } = useSWRConfig()

// or:
import { mutate } from 'swr'

mutate('/api/user', newData, options)
mutate('/api/user') // revalidate only
```

### mutate options

- `optimisticData` — immediate cache update (value or `(current) => new`)
- `revalidate = true` — revalidate after resolve
- `populateCache = true` — write resolve result to cache
- `rollbackOnError = true` — rollback on error
- `throwOnError = true` — throw on error

### mutate with async function

```ts
mutate('/api/todos', async (todos) => {
  const updated = await fetch('/api/todos/1', { method: 'PATCH' })
  return todos.map(t => t.id === '1' ? updated : t)
}, { revalidate: false })
```

### Mutate multiple items (filter)

```ts
mutate(
  key => typeof key === 'string' && key.startsWith('/api/item?id='),
  undefined,
  { revalidate: true }
)

// Clear all cache
mutate(() => true, undefined, { revalidate: false })
```

## Optimistic Updates

```ts
mutate('/api/user', updateUser(newName), {
  optimisticData: user => ({ ...user, name: newName }),
  rollbackOnError: true,
})
```

With `useSWRMutation`:

```ts
trigger(newName, {
  optimisticData: user => ({ ...user, name: newName }),
  rollbackOnError: true,
})
```

## Populate Cache After Mutation

```ts
mutate('/api/todos', updateTodo, {
  populateCache: (updatedTodo, todos) => {
    return todos.map(t => t.id === '1' ? updatedTodo : t)
  },
  revalidate: false,
})
```

## Middleware

```ts
import type { Middleware, SWRHook } from 'swr'

const myMiddleware: Middleware = (useSWRNext: SWRHook) => (key, fetcher, config) => {
  const swr = useSWRNext(key, fetcher, config)
  // extend swr
  return Object.assign({}, swr, { extra: true })
}

// Usage:
useSWR(key, fetcher, { use: [myMiddleware] })

// Or globally:
<SWRConfig value={{ use: [myMiddleware] }}>
```

Middleware order: `[a, b, c]` executes `a → b → c → useSWR`.

### Example: request logger

```ts
function logger(useSWRNext) {
  return (key, fetcher, config) => {
    const extendedFetcher = (...args) => {
      console.log('SWR Request:', key)
      return fetcher(...args)
    }
    return useSWRNext(key, extendedFetcher, config)
  }
}
```

### Example: keep previous data (laggy)

```ts
function laggy(useSWRNext) {
  return (key, fetcher, config) => {
    const laggyDataRef = useRef()
    const swr = useSWRNext(key, fetcher, config)

    useEffect(() => {
      if (swr.data !== undefined) laggyDataRef.current = swr.data
    }, [swr.data])

    const dataOrLaggy = swr.data === undefined ? laggyDataRef.current : swr.data
    const isLagging = swr.data === undefined && laggyDataRef.current !== undefined

    return Object.assign({}, swr, { data: dataOrLaggy, isLagging })
  }
}
```

## useSWRImmutable

```ts
import useSWRImmutable from 'swr/immutable'

// Never refetches once cached
useSWRImmutable(key, fetcher)

// Equivalent to:
useSWR(key, fetcher, {
  revalidateIfStale: false,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
})
```

## useSWRSubscription

```ts
import useSWRSubscription from 'swr/subscription'
import type { SWRSubscriptionOptions, SWRSubscription } from 'swr/subscription'

// Inline:
const { data, error } = useSWRSubscription('key',
  (key, { next }: SWRSubscriptionOptions<Data, Error>) => {
    // next(value) or next(undefined, error)
  }
)

// Declared:
const sub: SWRSubscription<string, Data, Error> = (key, { next }) => {
  // ...
}
const { data, error } = useSWRSubscription('key', sub)
```

## Automatic Revalidation

- **Focus**: enabled by default (`revalidateOnFocus`). Disable with `false`.
- **Interval**: `refreshInterval: 1000` (ms). Also `refreshWhenHidden`, `refreshWhenOffline`.
- **Reconnect**: enabled by default (`revalidateOnReconnect`). Disable with `false`.

## Race Condition Prevention

`useSWRMutation` automatically handles race conditions between `useSWR` refetch and mutation.
After mutation, it tells `useSWR` to ditch ongoing stale requests and revalidate.

## Conventions

- Use `useSWR` for read + simple pagination (key-based via state).
- Use `useSWRInfinite` for infinite loading / cursor-based pagination.
- Use `useSWRMutation` for write operations (POST, PUT, PATCH, DELETE).
- Use `mutate` (global or bound) for optimistic updates and cache control.
- Use `useSWRImmutable` for data that never changes after first fetch.
- Store fetcher functions in services, not components.
- Prefer global configuration via `<SWRConfig>` for `fetcher`, `fallback`, etc.
- Use middleware for cross-cutting concerns (logging, serialization, laggy data).
- Use TypeScript generics for type-safe data and error types.

## Official Reference Priority

1. https://swr.vercel.app/docs/getting-started
2. https://swr.vercel.app/docs/api
3. https://swr.vercel.app/docs/data-fetching
4. https://swr.vercel.app/docs/mutation
5. https://swr.vercel.app/docs/pagination
6. https://swr.vercel.app/docs/typescript
7. https://swr.vercel.app/docs/middleware
8. https://swr.vercel.app/docs/revalidation
