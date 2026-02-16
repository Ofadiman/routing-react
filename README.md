# routing-react

A learning project built to explore React Router in SPA mode, containerize a React application with Docker, push images to Docker Hub, and run Cypress E2E tests against the containerized app in CI/CD.

## Why This Project Exists

This project was created as a hands-on playground to understand:

- How React Router v7 works with file-based routing in SPA mode.
- How to build a production Docker image for a React application and push it to Docker Hub.
- How to run Cypress E2E tests against a containerized application in a GitLab CI/CD pipeline.

## Tech Stack

- **React 19** with **TypeScript**
- **React Router 7** (SPA mode, file-based routing)
- **TanStack React Query** for client-side data fetching
- **Tailwind CSS 4** for styling
- **Cypress 15** for component and E2E testing
- **Vite 7** as the build tool
- **Docker** for containerization
- **GitLab CI/CD** for continuous integration

## Features

### React Router SPA

The app uses React Router v7 in SPA mode (`ssr: false`) with file-based routing. It fetches data from the [JSONPlaceholder](https://jsonplaceholder.typicode.com) API and provides two routes:

- `/` — displays a grid of users.
- `/users/:userId/posts` — displays a selected user's posts.

### Cypress Testing

The project includes both component tests and E2E tests:

- **Component tests** are co-located with the source code (e.g., `src/components/UserDetails.cy.tsx`).
- **E2E tests** live in `cypress/e2e/` and verify full navigation flows against a running application.

Available scripts:

| Script                            | Description                                   |
| --------------------------------- | --------------------------------------------- |
| `npm run cypress:component`       | Run component tests in headless mode          |
| `npm run cypress:component:watch` | Open component tests in Electron (watch mode) |
| `npm run cypress:e2e`             | Run E2E tests in headless mode                |
| `npm run cypress:e2e:watch`       | Open E2E tests in Electron (watch mode)       |

### Docker

The application is containerized using a Node.js-based Docker image. The container builds the app, then serves the static SPA on port 3000 using the `serve` package.

```bash
docker image build -t routing-react .
docker container run -p 3000:3000 --rm routing-react
```

### CI/CD Pipeline

The GitLab CI/CD pipeline has four stages:

| Stage         | Jobs                                          | Description                                                               |
| ------------- | --------------------------------------------- | ------------------------------------------------------------------------- |
| `prepare`     | `install`                                     | Installs and caches npm dependencies                                      |
| `prerelease`  | `prettier`, `typescript`, `cypress component` | Runs formatting checks, type checking, and component tests                |
| `release`     | `build`                                       | Builds the Docker image and pushes it to Docker Hub                       |
| `postrelease` | `cypress e2e`                                 | Runs E2E tests against the Docker container deployed in the release stage |

## Development

```bash
npm install
npm run dev
```

The dev server runs on `http://localhost:5173`.

## Production

```bash
npm run build
npm run start
```

The production server runs on `http://localhost:3000`.
