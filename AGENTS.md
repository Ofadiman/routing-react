# AGENTS.md

## Post-Task Checks

After finishing work, always run the following commands:

1. `npm run prettier:fix` — to ensure the code is properly formatted.
2. `npm run typescript:check` — to ensure the TypeScript typing is correct.

## TypeScript Types

Always use the `type` keyword instead of `interface` when defining types.

```typescript
// Correct
type User = {
  id: number;
  name: string;
};

// Incorrect
interface User {
  id: number;
  name: string;
}
```

## JSX Special Characters

Never use HTML escape characters (e.g., `&apos;`, `&quot;`, `&amp;`) in JSX. Use tagged template literals to represent special characters instead.

```tsx
// Correct
<h1>{`${userName}'s Posts`}</h1>

// Incorrect
<h1>{userName}&apos;s Posts</h1>
```

## API Data

Do not simplify or reduce data returned from API responses. Always return the entire object from the loader rather than extracting individual fields, since the full data may be needed later.

```typescript
// Correct
export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${params.userId}`,
  );
  const user: User = await res.json();
  return { user };
}

// Incorrect — do not extract individual fields
export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${params.userId}`,
  );
  const user: User = await res.json();
  return { userName: user.name };
}
```
