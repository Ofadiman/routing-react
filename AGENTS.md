# AGENTS.md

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
