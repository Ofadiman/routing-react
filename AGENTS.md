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

## Component Types

Components in the `components/` folder must not import types from the API layer. Each component must define its own types for the props it needs. This ensures components remain decoupled from the API layer and can be reused or tested independently.

```typescript
// Correct — component defines and exports its own prop types
export type UserDetailsProps = {
  name: string;
  username: string;
};

export function UserDetails(props: UserDetailsProps) {
  return <h2>{props.name}</h2>;
}

// Incorrect — component imports a type from the API layer
import type { User } from "../api/jsonplaceholder";

type UserDetailsProps = {
  user: User;
};

export function UserDetails({ user }: UserDetailsProps) {
  return <h2>{user.name}</h2>;
}
```

When rendering a component, always pass props explicitly rather than using the spread operator on a data object. Spreading may forward additional, unnecessary props as the data object grows over time.

```tsx
// Correct — props are passed explicitly
<UserDetails
  name={user.name}
  username={user.username}
/>

// Incorrect — spread may pass unnecessary props
<UserDetails {...user} />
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

## Mocked Data in Tests

When generating mocked data for tests, always use real, readable English sentences. Do not use lorem ipsum or other placeholder text. Readable mock data makes it much easier for humans to understand test failures. The generated sentences can be fun facts about animals, planet Earth, or sports.

```typescript
// Correct — real English sentences
const post: PostProps = {
  title: "Octopuses have three hearts and blue blood",
  body: "Two of their hearts pump blood to the gills, while the third pumps it to the rest of the body.",
};

// Incorrect — lorem ipsum placeholder text
const post: PostProps = {
  title: "Lorem ipsum dolor sit amet",
  body: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.",
};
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
