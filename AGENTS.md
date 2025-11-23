# Repository Guidelines

## Project Structure & Module Organization
This is a Next.js App Router project. Route entry points and shared layout live in `src/app`, with global styling in `src/app/globals.css`. Reusable presentation blocks sit in `src/components` (`landing` for vertical sections, `ui` for primitives), while cross-cutting helpers (formatters, state utilities) belong in `src/lib`. Static assets and icons should be added under `public` and imported via Next.js asset helpers to preserve optimized builds.

## Build, Test, and Development Commands
- `npm run dev`: launch the hot-reloading dev server at `http://localhost:3000`.
- `npm run build`: create the production bundle using Next.js/TypeScript.
- `npm run start`: serve the production build; mirror deployment behavior for verification.
- `npm run lint`: run ESLint with `eslint.config.mjs`; resolve failures before committing.

## Coding Style & Naming Conventions
Author React components in TypeScript using functional components and hooks. Keep files co-located with their domain (e.g., new hero content in `src/components/landing/Hero.tsx`). Use PascalCase for components, camelCase for utilities, and kebab-case for assets. Tailwind CSS (configured in `tailwind.config.ts`) handles styling—extend via design tokens instead of ad-hoc values, and lean on `clsx`/`tailwind-merge` for conditional classes. Indent with two spaces and allow ESLint to guide formatting; if unsure, run `npm run lint` to surface autofixable issues.

## Testing Guidelines
No automated suite exists yet, so rely on targeted manual QA via `npm run dev` plus browser devtools. When adding automated coverage, colocate component tests under a `__tests__` folder near the source file and follow the naming pattern `<Component>.test.tsx`. Focus on critical flows (navigation, upload interactions) and ensure tests remain deterministic by mocking network or Zustand state.

## Commit & Pull Request Guidelines
Recent history mixes imperative summaries (`Fix page.tsx lint errors`) with Conventional Commits (`feat: Implement Tailwind CSS…`). Prefer the latter: `type(scope): short action`, lowercase type, 72-character limit. Every PR should include a concise description of changes, screenshots or GIFs for UI updates, reproduction steps for bug fixes, and references to tracked issues or TODO items. Before requesting review, confirm `npm run lint` and, if relevant, `npm run build` succeed locally to keep the main branch deployable.
