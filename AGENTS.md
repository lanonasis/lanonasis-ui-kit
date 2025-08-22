# Repository Guidelines

## Project Structure & Module Organization
- `src/components/`: Library components (workspace, credit-* UI, chat widgets).
- `src/hooks/` and `src/lib/`: Reusable hooks, utilities (e.g., `utils.ts`).
- `.storybook/`: Storybook config; `src/stories/`: examples and templates.
- `src/components/ui/`: Central wrappers (e.g., `button`, `toaster`) for local imports.

## Build, Test, and Development Commands
- Install: `bun install`
- Dev (playground): `bun run dev` — Next dev server for local demos.
- Storybook: `bun run storybook` | Build: `bun run build-storybook`
- Typecheck: `bunx tsc --noEmit`
- Lint: `bun run lint` — Typecheck + ESLint
- Format: `bun run format` — Biome format

## Coding Style & Naming Conventions
- Language: TypeScript. Components in PascalCase (`GlareCard.tsx`).
- Co-locate component stories as `*.stories.tsx`.
- Styling: Tailwind CSS; use `cn` (`src/lib/utils.ts`) for class merging.
- Imports: `@/` alias to `src/*` (see `tsconfig.json`).
- Avoid default exports for shared components; prefer named exports.

## Testing Guidelines
- Framework: Vitest configured (`vitest.config.ts`).
- Naming: `*.test.ts(x)` near sources or under `__tests__/`.
- Run: `bunx vitest` | Coverage: `bunx vitest --coverage`.
- Snapshot updates: `bunx vitest -u`.

## Commit & Pull Request Guidelines
- Commits: Conventional Commits (e.g., `feat(ui): add GlareCard`).
- PRs: description, linked issue, visual diffs (screenshots), and Storybook URL if applicable. Ensure `lint` and `tsc` pass.

## Publishing Notes
- Package is public (`publishConfig.access=public`).
- Distributed files: `src`, `dist`, `README.md`, `LICENSE`.
- Recommended: add a bundler (tsup/rollup) to emit `dist` and wire an `npm run build` before publishing.

