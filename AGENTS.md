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

## JSX String Concatenation

Any user-visible string that is concatenated in JSX must be built using template literals rather than mixing JSX expressions with literal text.

```tsx
// Correct
<p>{`${user.address.street}, ${user.address.suite}, ${user.address.city} ${user.address.zipcode}`}</p>

// Incorrect — do not concatenate via separate JSX expressions
<p>{user.address.street}, {user.address.suite}, {user.address.city}{" "}{user.address.zipcode}</p>
```

## Cypress Component Tests

Cypress component tests should be co-located with the source code they test. Place the test file next to the component file using the `.cy.tsx` extension.

```
// Correct
src/components/UserDetails.tsx
src/components/UserDetails.cy.tsx

// Incorrect
cypress/component/UserDetails.cy.tsx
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
