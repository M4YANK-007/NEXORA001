# NEXORA — React Capstone

A responsive React/Vite learning project covering PE-I and PE-II patterns: routing, shared state, forms, UI components, REST APIs, asynchronous states, search, debounce, sorting, pagination, infinite scrolling, CRUD, testing foundations and deployment configuration.

## Run locally
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Add an OMDb API key to `VITE_OMDB_API_KEY` to enable Movie Search. GitHub and JSONPlaceholder demos work without a key.
6. Run `npm run dev`.

## Features
- React components, props, hooks, React Router and responsive page structure.
- Context API theme and Zustand shopping cart with browser localStorage persistence, quantity controls, live totals and a demo checkout confirmation.
- Modals, tabs, dropdowns, toast patterns, searchable/filterable/sortable component catalogue.
- Registration form with field validation.
- GitHub Profile Viewer: live REST API, loading/error/retry, repository sorting and pagination.
- Movie Search: OMDb third-party API, debounced search, loading and error states.
- Infinite Feed: JSONPlaceholder API with IntersectionObserver infinite loading.
- CRUD Task Manager: create/read/update/delete, search, sort and browser localStorage persistence.
- Performance: `React.memo`, `useMemo`, debounced input and route-level `React.lazy`/`Suspense`.
- Vitest + Jest-compatible React Testing Library unit/UI test foundations.
- Vercel and Netlify SPA routing configuration.

## Commands
- `npm run dev` — development server
- `npm run build` — production build
- `npm run preview` — preview production build
- `npm test` — interactive test runner
- `npm run test:run` — run tests once

## Deployment
Build with `npm run build`. Deploy the `dist` folder to Vercel or Netlify. The included `vercel.json` and `netlify.toml` configure SPA route rewrites.

## Environment variables
- `VITE_API_BASE_URL` (optional; defaults to GitHub API)
- `VITE_OMDB_API_KEY` (required for Movie Search)

Only public client-safe keys belong in Vite environment variables: values prefixed with `VITE_` are exposed to the browser. Do not put private secrets in this file.

## Notes and limitations
- Registration is client-side validation only; it does not create a real account. A secure backend/authentication service is needed for real registration.
- CRUD tasks and shopping cart data are stored in this browser's localStorage and are not shared across devices.
- Shop checkout is a frontend demonstration only; it does not collect payment or create a server-side order.
- OMDb requires a free/paid API key according to its current terms.
- GitHub API has unauthenticated rate limits.
- The dashboard overview retains its demo data; GitHub and feed pages demonstrate real fetch-based API workflows.
- Infinite scroll is demonstrated in the feed page. Pagination is demonstrated in the GitHub repositories page.
- The project demonstrates UI and test patterns, not a production security-reviewed application.
