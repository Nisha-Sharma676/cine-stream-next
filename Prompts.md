# Prompts Used 

## Project: Cine-Stream Next.js Migration

### 1. Understanding Next.js
- Explain Next.js 15 App Router and its file-based routing.
- Explain the difference between Server Components and Client Components.

### 2. Migration and Debugging
- Help troubleshoot errors during migration from React SPA to Next.js.
- Explain how to configure TMDB API requests in Next.js.
- Help debug TMDB API connection errors.

### 3. Movie Features
- Explain how to fetch popular movies in a Server Component.
- Help implement interactive movie search using a Client Component.
- Explain dynamic routing using /movie/[id].
- Help implement movie details and dynamic metadata.

### 4. Navigation
- Help create a reusable Navbar component.
- Help resolve incorrect component import paths.

### 5. Testing
- Help identify and resolve build errors.
- Explain how to test homepage, movie details, search, and favorites pages.

## 6. Redux Toolkit Implementation 

- Explain Redux Toolkit and its benefits in a Next.js 15 application.
- Help configure Redux Store using configureStore.
- Explain how to create Redux slices using createSlice.
- Help migrate Favorites functionality from local state to Redux.
- Explain how to use useDispatch and useSelector in Client Components.
- Help implement localStorage persistence for favorite movies.
- Explain how to manage global movie filters using Redux.
- Help implement genre and rating filters with reset functionality.
- Explain useMemo and useCallback for performance optimization.
- Help implement a global theme manager using Redux.
- Help implement Dark Mode and Light Mode toggle.
- Help debug Redux integration and React hook import errors.
- Explain how to verify Redux actions and state using Redux DevTools.
- Help run ESLint and Next.js production build checks.
- Explain Git staging, commit, and push commands.

## 7. Jest and React Testing Library Implementation

- Explain Jest and React Testing Library and their role in frontend testing.
- Help install and configure Jest with Next.js 15.
- Explain the purpose of the jsdom testing environment.
- Help configure `jest.config.js` and `jest.setup.js`.
- Explain how to write unit tests for React components.
- Help test Navbar component rendering and navigation links.
- Help test MovieSearch component and its initial movie rendering.
- Explain how to test user interactions using `userEvent`.
- Help test movie search input, genre filtering, and favorite functionality.
- Explain how to mock API fetch requests without using an active internet connection.
- Help test successful API responses and API error handling.
- Explain how to test the Next.js homepage.
- Help configure Redux Provider for component testing.
- Explain code coverage: statements, branches, functions, and lines.
- Help generate coverage reports using `npm test -- --coverage`.
- Help achieve the minimum 70% code coverage requirement.
- Help debug Jest configuration and test failures.
- Explain how to run all test suites using `npm test -- --runInBand`.
- Help prepare a testing demonstration and GitHub submission.

## 8. Storybook Component Development and Documentation

- Explain Storybook and its role in isolated UI component development.
- Help configure Storybook with Next.js 15 using the `@storybook/nextjs-vite` framework.
- Explain Storybook configuration in `.storybook/main.mjs` and `.storybook/preview.jsx`.
- Help create reusable Button, Input Field, and MovieCard components.
- Help write stories for each component using Storybook CSF.
- Explain how to define Primary, Secondary, Disabled, Default, and Error component states.
- Help configure Args and Controls to dynamically modify component properties.
- Explain how to add Light and Dark theme switching using globalTypes and decorators.
- Help configure component CSS for Storybook previews.
- Explain how to run Storybook separately from the Next.js application using `npm run storybook`.
- Help generate a static Storybook build using `npm run build-storybook`.
- Help configure Vercel deployment using `storybook-static` as the output directory.
- Help troubleshoot Storybook build and deployment errors.
- Explain Git commands for staging, committing, and pushing Storybook files.
- Help verify the deployed Storybook URL and test all component stories.
