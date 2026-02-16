I would like to add a /users page to the application that will retrieve the list of users from https://jsonplaceholder.typicode.com/ and display the entire list at once. The link to this page should be located in the main navigation at the top of the page.

---

The JSON placeholder API allows you to retrieve a list of posts and filter posts belonging only to a selected user. I would like the user's posts page to open when I click on the user's tab. Ideally, the URL should look like this: /users/:userId/posts. I would like to display the list of posts as a vertical list of items centered on the page.

---

I’d like to create an `AGENTS.md` file that instructs the AI agent on how to write code in this project. In this file, I want to specify that the agent should always use the `type` keyword rather than `interface` when defining types in the application. I also want to include a rule that the agent must never use escape characters (e.g., `&apos;`) in JSX and should instead use tagged template literals to represent special characters.

---

I’d like to refactor the scripts: rename `format:check` to `prettier:check`, `format:fix` to `prettier:fix`, and `types:check` to `typescript:check`.

---

At the very beginning of `AGENTS.md`, I’d like to add a note that after finishing work the agent should run `npm run prettier:fix` to ensure the code is properly formatted and `npm run typescript:check` to ensure the TypeScript typing is correct.

---

Read the entire source code written so far and make sure it aligns with the practices declared in `AGENTS.md`.

---

I’d like to extend the `AGENTS.md` documentation with a note that any user-visible string that is concatenated in JSX must be built using template literals. For example, this is an incorrect concatenation: `{user.address.street}, {user.address.suite}, {user.address.city}{" "}{user.address.zipcode}`, and it should instead look like this: `{`${user.address.street}, ${user.address.suite}, ${user.address.city} ${user.address.zipcode}`}`.

---

I’d like to do a refactor in the application: on the home page, I want to render a list of users. I’d also like to remove the `<Counter />` component because I no longer need it.

---

You forgot to remove the `@src/routes/users.tsx` file, which is now no longer needed. Update the meta tags in `@src/routes/index.ts`. Add the missing `description` meta tag to `@src/routes/user-posts.tsx`.

---

I’m manually testing how the page behaves on a slow internet connection. If I set the network speed to 3G in Chrome DevTools, the page loads very slowly. The problem is that it currently doesn’t display any spinners to indicate to the user that something is happening in the background. What are the options for solving this problem in React Router?

---

I installed the `ky` library, which I want to use to create an HTTP client that I will use to communicate with the JSONPlaceholder API. The HTTP client should be located in `@src/api/jsonplaceholder.ts`.

---

I installed React Query and I’d like to refactor the code so that instead of `clientLoader` it uses `useQuery`.

---

Create a dedicated `<Spinner />` component that renders a real, simple spinner, and use it everywhere in the application where asynchronous data is being loaded.

---

Extract the logic responsible for rendering user details into a `UserDetails` component and write Cypress component tests for it. The component must be pure.

---

Add a note to `AGENTS.md` that Cypress component tests should be located as close to the source code as possible. For example, if the component is `src/components/UserDetails.tsx`, the tests should be in `src/components/UserDetails.cy.tsx`.

---

You implemented the types incorrectly in the `UserDetails` component. This component uses a type defined in the API layer, which violates separation of concerns. Components in the `components/` folder must define their own types they need to function. Add a note about this to `AGENTS.md`.

---

The type in the `UserDetails` component should be exported and used in the automated tests for this component. The `UserDetailsProps` type defines unnecessary nesting of the `user` object, which doesn’t make sense in the context of the component. The `UserDetails` component has no wrapping element, so rendering it elsewhere breaks the layout.

---

The implementation in the `UserDetails` component is now correct. When rendering the component, always pass props explicitly rather than using the spread operator on the `user` object, because that may cause additional, unnecessary props to be passed in the future. After updating the component usage, also update `AGENTS.md` so it contains the corrected examples in the **Component Types** section.

---

Add automated tests for the `Spinner` component. Add the `data-test-id="spinner"` attribute to the component, and in the Cypress test, add an assertion that this test id is present in the DOM after rendering the component.

---

Extract the logic responsible for rendering a user post from `src/routes/user-posts.tsx` into a `Post` component.

---

I’d like to add a note to `AGENTS.md` about generating mocked data. The agent should generate real sentences in English rather than using lorem ipsum, because lorem ipsum is hard for humans to understand when tests fail. The generated sentences can be fun facts about animals, planet Earth, or sports.

---

I’d like to add Cypress E2E tests to the project. Locally, I’m running the environment on `localhost:5173`, and I want to run the tests against that page first. In the tests, I want to verify visiting the home page where 10 users should be rendered, then navigating to the posts of a selected user and verifying that 10 posts are rendered as well. Finally, I want to test navigation back to the home page using the "Home" button.

---

All tests failed. Add commands to `package.json` that allow running Cypress component tests and E2E tests in watch mode using the Electron browser.

---

I’d like to add running E2E tests to my CI/CD configuration. I want to add a new stage called `postrelease`, in which I will run the Docker container built in the `build` stage and expose the application on port 3000. Then I will run the E2E tests against that environment. How can I do that?
